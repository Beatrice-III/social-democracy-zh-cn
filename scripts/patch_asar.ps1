param(
    [ValidateSet('install', 'restore')]
    [string]$Action = 'install',
    [string]$GameDir = '',
    [switch]$NonInteractive
)

$ErrorActionPreference = 'Stop'
try {
    [Console]::OutputEncoding = [System.Text.Encoding]::UTF8
    [Console]::InputEncoding = [System.Text.Encoding]::UTF8
} catch {}

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$PatchRoot = Split-Path -Parent $ScriptDir
$PayloadDir = Join-Path $PatchRoot 'payload'
$GameFolderName = 'Social Democracy An Alternate History'
$ExeName = 'social_democracy_alternate_history'

$CSharpSource = @'
using System;
using System.Collections;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Security.Cryptography;
using System.Text;
using System.Web.Script.Serialization;

public static class AsarPatcher
{
    private const int BlockSize = 4194304;

    private sealed class PackedEntry
    {
        public long OrigOffset;
        public string RelPath;
        public long Size;
        public Dictionary<string, object> Entry;
    }

    public static bool HasFile(string asarPath, string fileName)
    {
        try
        {
            long dataOffset;
            Dictionary<string, object> header = ReadHeader(asarPath, out dataOffset);
            object filesObj;
            if (!header.TryGetValue("files", out filesObj)) return false;
            var files = filesObj as Dictionary<string, object>;
            return files != null && files.ContainsKey(fileName);
        }
        catch
        {
            return false;
        }
    }

    public static void Patch(string sourceAsar, string targetAsar, string payloadDir)
    {
        string[] patchNames = new string[] {
            "index.html", "preload.js", "game.css", "zh-cn.js", "game-zh.json"
        };
        var patchSet = new HashSet<string>(patchNames, StringComparer.Ordinal);
        foreach (string name in patchNames)
        {
            string full = Path.Combine(payloadDir, name);
            if (!File.Exists(full))
            {
                throw new FileNotFoundException("缺少汉化载荷文件: " + full);
            }
        }

        long origDataOffset;
        Dictionary<string, object> header = ReadHeader(sourceAsar, out origDataOffset);

        var packed = new List<PackedEntry>();
        CollectPacked(header, "", patchSet, packed);
        packed.Sort((a, b) => a.OrigOffset.CompareTo(b.OrigOffset));

        string dataTmp = targetAsar + ".data.tmp";
        string outTmp = targetAsar + ".tmp";

        try
        {
            long curOffset = 0;
            byte[] buf = new byte[65536];

            using (var srcFs = new FileStream(sourceAsar, FileMode.Open, FileAccess.Read, FileShare.Read))
            using (var dataFs = new FileStream(dataTmp, FileMode.Create, FileAccess.Write, FileShare.None))
            {
                foreach (var item in packed)
                {
                    srcFs.Seek(origDataOffset + item.OrigOffset, SeekOrigin.Begin);
                    long remaining = item.Size;
                    while (remaining > 0)
                    {
                        int toRead = remaining > buf.Length ? buf.Length : (int)remaining;
                        int read = srcFs.Read(buf, 0, toRead);
                        if (read <= 0)
                        {
                            throw new EndOfStreamException("读取原版 app.asar 失败: " + item.RelPath);
                        }
                        dataFs.Write(buf, 0, read);
                        remaining -= read;
                    }
                    item.Entry["offset"] = curOffset.ToString(CultureInfo.InvariantCulture);
                    curOffset += item.Size;
                }

                foreach (string name in patchNames)
                {
                    string fpath = Path.Combine(payloadDir, name);
                    byte[] raw = File.ReadAllBytes(fpath);
                    dataFs.Write(raw, 0, raw.Length);

                    var entry = new Dictionary<string, object>();
                    entry["size"] = raw.Length;
                    entry["offset"] = curOffset.ToString(CultureInfo.InvariantCulture);
                    entry["integrity"] = ComputeIntegrity(raw);
                    SetLeaf(header, name, entry);

                    curOffset += raw.Length;
                }
            }

            string jsonStr = SerializeJson(header);
            byte[] jsonBytes = Encoding.UTF8.GetBytes(jsonStr);
            int jsonSize = jsonBytes.Length;
            int padLen = (4 - (jsonSize % 4)) % 4;
            int paddedJsonSize = jsonSize + padLen;
            int headerSize = 8 + paddedJsonSize;
            int u2 = 4 + paddedJsonSize;

            using (var outFs = new FileStream(outTmp, FileMode.Create, FileAccess.Write, FileShare.None))
            using (var bw = new BinaryWriter(outFs, Encoding.UTF8, true))
            {
                bw.Write((uint)4);
                bw.Write((uint)headerSize);
                bw.Write((uint)u2);
                bw.Write((uint)jsonSize);
                bw.Flush();

                outFs.Write(jsonBytes, 0, jsonBytes.Length);
                for (int i = 0; i < padLen; i++)
                {
                    outFs.WriteByte(0);
                }

                using (var dataRead = new FileStream(dataTmp, FileMode.Open, FileAccess.Read, FileShare.None))
                {
                    byte[] copyBuf = new byte[1048576];
                    int r;
                    while ((r = dataRead.Read(copyBuf, 0, copyBuf.Length)) > 0)
                    {
                        outFs.Write(copyBuf, 0, r);
                    }
                }
            }

            if (File.Exists(targetAsar))
            {
                File.Delete(targetAsar);
            }
            File.Move(outTmp, targetAsar);
        }
        finally
        {
            if (File.Exists(dataTmp))
            {
                try { File.Delete(dataTmp); } catch {}
            }
            if (File.Exists(outTmp))
            {
                try { File.Delete(outTmp); } catch {}
            }
        }
    }

    private static Dictionary<string, object> ReadHeader(string asarPath, out long dataOffset)
    {
        using (var fs = new FileStream(asarPath, FileMode.Open, FileAccess.Read, FileShare.Read))
        using (var br = new BinaryReader(fs, Encoding.UTF8, true))
        {
            uint u0 = br.ReadUInt32();
            uint headerSize = br.ReadUInt32();
            uint u2 = br.ReadUInt32();
            uint jsonSize = br.ReadUInt32();
            if (u0 != 4)
            {
                throw new InvalidDataException("无效的 ASAR 头部格式");
            }
            byte[] jsonBytes = br.ReadBytes((int)jsonSize);
            string jsonStr = Encoding.UTF8.GetString(jsonBytes);
            dataOffset = 8L + headerSize;

            var ser = new JavaScriptSerializer();
            ser.MaxJsonLength = int.MaxValue;
            ser.RecursionLimit = 1000;
            return (Dictionary<string, object>)ser.DeserializeObject(jsonStr);
        }
    }

    private static void CollectPacked(
        Dictionary<string, object> node,
        string prefix,
        HashSet<string> skipFiles,
        List<PackedEntry> packed)
    {
        object filesObj;
        if (!node.TryGetValue("files", out filesObj)) return;
        var files = filesObj as Dictionary<string, object>;
        if (files == null) return;

        foreach (var kv in files)
        {
            string rel = string.IsNullOrEmpty(prefix) ? kv.Key : (prefix + "/" + kv.Key);
            var child = kv.Value as Dictionary<string, object>;
            if (child == null) continue;

            if (child.ContainsKey("files"))
            {
                CollectPacked(child, rel, skipFiles, packed);
            }
            else
            {
                object unpObj;
                if (child.TryGetValue("unpacked", out unpObj) && unpObj is bool && (bool)unpObj)
                {
                    continue;
                }
                if (skipFiles.Contains(rel))
                {
                    continue;
                }
                long off = Convert.ToInt64(child["offset"], CultureInfo.InvariantCulture);
                long sz = Convert.ToInt64(child["size"], CultureInfo.InvariantCulture);
                packed.Add(new PackedEntry {
                    OrigOffset = off,
                    RelPath = rel,
                    Size = sz,
                    Entry = child
                });
            }
        }
    }

    private static void SetLeaf(Dictionary<string, object> root, string relPath, Dictionary<string, object> leaf)
    {
        string[] parts = relPath.Split('/');
        var cur = root;
        for (int i = 0; i < parts.Length - 1; i++)
        {
            var files = (Dictionary<string, object>)cur["files"];
            object next;
            if (!files.TryGetValue(parts[i], out next))
            {
                var dir = new Dictionary<string, object>();
                dir["files"] = new Dictionary<string, object>();
                files[parts[i]] = dir;
                cur = dir;
            }
            else
            {
                cur = (Dictionary<string, object>)next;
            }
        }
        ((Dictionary<string, object>)cur["files"])[parts[parts.Length - 1]] = leaf;
    }

    private static Dictionary<string, object> ComputeIntegrity(byte[] data)
    {
        var blocks = new List<string>();
        string fullHash;
        using (var sha = SHA256.Create())
        {
            fullHash = ToHex(sha.ComputeHash(data));
            if (data.Length == 0)
            {
                blocks.Add(fullHash);
            }
            else
            {
                for (int i = 0; i < data.Length; i += BlockSize)
                {
                    int len = Math.Min(BlockSize, data.Length - i);
                    blocks.Add(ToHex(sha.ComputeHash(data, i, len)));
                }
            }
        }
        var integrity = new Dictionary<string, object>();
        integrity["algorithm"] = "SHA256";
        integrity["hash"] = fullHash;
        integrity["blockSize"] = BlockSize;
        integrity["blocks"] = blocks;
        return integrity;
    }

    private static string ToHex(byte[] bytes)
    {
        var sb = new StringBuilder(bytes.Length * 2);
        for (int i = 0; i < bytes.Length; i++)
        {
            sb.Append(bytes[i].ToString("x2", CultureInfo.InvariantCulture));
        }
        return sb.ToString();
    }

    private static string SerializeJson(object obj)
    {
        var sb = new StringBuilder(65536);
        WriteJsonValue(sb, obj);
        return sb.ToString();
    }

    private static void WriteJsonValue(StringBuilder sb, object val)
    {
        if (val == null)
        {
            sb.Append("null");
            return;
        }
        var s = val as string;
        if (s != null)
        {
            WriteJsonString(sb, s);
            return;
        }
        if (val is bool)
        {
            sb.Append(((bool)val) ? "true" : "false");
            return;
        }
        if (val is int || val is long || val is uint || val is ulong || val is short || val is byte)
        {
            sb.Append(Convert.ToString(val, CultureInfo.InvariantCulture));
            return;
        }
        if (val is double || val is float || val is decimal)
        {
            sb.Append(Convert.ToString(val, CultureInfo.InvariantCulture));
            return;
        }
        var dict = val as IDictionary;
        if (dict != null)
        {
            sb.Append('{');
            bool first = true;
            foreach (DictionaryEntry de in dict)
            {
                if (!first) sb.Append(',');
                first = false;
                WriteJsonString(sb, Convert.ToString(de.Key, CultureInfo.InvariantCulture));
                sb.Append(':');
                WriteJsonValue(sb, de.Value);
            }
            sb.Append('}');
            return;
        }
        var list = val as IEnumerable;
        if (list != null)
        {
            sb.Append('[');
            bool first = true;
            foreach (object item in list)
            {
                if (!first) sb.Append(',');
                first = false;
                WriteJsonValue(sb, item);
            }
            sb.Append(']');
            return;
        }
        WriteJsonString(sb, Convert.ToString(val, CultureInfo.InvariantCulture));
    }

    private static void WriteJsonString(StringBuilder sb, string s)
    {
        sb.Append('"');
        for (int i = 0; i < s.Length; i++)
        {
            char c = s[i];
            switch (c)
            {
                case '"': sb.Append("\\\""); break;
                case '\\': sb.Append("\\\\"); break;
                case '\b': sb.Append("\\b"); break;
                case '\f': sb.Append("\\f"); break;
                case '\n': sb.Append("\\n"); break;
                case '\r': sb.Append("\\r"); break;
                case '\t': sb.Append("\\t"); break;
                default:
                    if (c < 0x20)
                    {
                        sb.Append("\\u");
                        sb.Append(((int)c).ToString("x4", CultureInfo.InvariantCulture));
                    }
                    else
                    {
                        sb.Append(c);
                    }
                    break;
            }
        }
        sb.Append('"');
    }
}
'@

function Resolve-GameDirectory {
    param([string]$InputDir)

    if (-not [string]::IsNullOrWhiteSpace($InputDir)) {
        $cleaned = $InputDir.Trim().Trim('"').Trim("'")
        if (Test-Path (Join-Path $cleaned 'resources\app.asar')) {
            return (Resolve-Path $cleaned).Path
        }
        if ((Split-Path -Leaf $cleaned) -eq 'resources' -and (Test-Path (Join-Path $cleaned 'app.asar'))) {
            return (Split-Path -Parent (Resolve-Path $cleaned).Path)
        }
        throw "指定目录无效（未找到 resources\app.asar）：$cleaned"
    }

    $steamRoots = New-Object System.Collections.Generic.List[string]
    $regChecks = @(
        @{ Path = 'HKCU:\Software\Valve\Steam'; Name = 'SteamPath' },
        @{ Path = 'HKLM:\SOFTWARE\WOW6432Node\Valve\Steam'; Name = 'InstallPath' },
        @{ Path = 'HKLM:\SOFTWARE\Valve\Steam'; Name = 'InstallPath' }
    )
    foreach ($rc in $regChecks) {
        try {
            $prop = Get-ItemProperty -Path $rc.Path -ErrorAction SilentlyContinue
            if ($prop -and $prop.($rc.Name)) {
                $p = ($prop.($rc.Name).ToString() -replace '/', '\').TrimEnd('\')
                if ((Test-Path $p) -and -not $steamRoots.Contains($p)) {
                    $steamRoots.Add($p)
                }
            }
        } catch {}
    }

    $libRoots = New-Object System.Collections.Generic.List[string]
    foreach ($sr in $steamRoots) {
        if (-not $libRoots.Contains($sr)) { $libRoots.Add($sr) }
        $vdfPath = Join-Path $sr 'steamapps\libraryfolders.vdf'
        if (Test-Path $vdfPath) {
            $vdfText = Get-Content -Path $vdfPath -Raw -Encoding UTF8
            $matches = [regex]::Matches($vdfText, '"path"\s+"([^"]+)"')
            foreach ($m in $matches) {
                $lp = ($m.Groups[1].Value -replace '\\\\', '\' -replace '/', '\').TrimEnd('\')
                if ((Test-Path $lp) -and -not $libRoots.Contains($lp)) {
                    $libRoots.Add($lp)
                }
            }
        }
    }

    foreach ($lr in $libRoots) {
        $candidate = Join-Path $lr ("steamapps\common\" + $GameFolderName)
        if (Test-Path (Join-Path $candidate 'resources\app.asar')) {
            return $candidate
        }
    }

    foreach ($drive in @('C', 'D', 'E', 'F', 'G')) {
        foreach ($sub in @(
            "Steam\steamapps\common\$GameFolderName",
            "Program Files (x86)\Steam\steamapps\common\$GameFolderName",
            "Program Files\Steam\steamapps\common\$GameFolderName",
            "SteamLibrary\steamapps\common\$GameFolderName"
        )) {
            $candidate = "${drive}:\$sub"
            if (Test-Path (Join-Path $candidate 'resources\app.asar')) {
                return $candidate
            }
        }
    }

    return $null
}

Write-Host '======================================================' -ForegroundColor Cyan
Write-Host '  《社会民主主义：架空历史》简体中文汉化补丁工具' -ForegroundColor Cyan
Write-Host '======================================================' -ForegroundColor Cyan

$running = Get-Process -Name $ExeName -ErrorAction SilentlyContinue
if ($running) {
    Write-Host '[错误] 检测到游戏正在运行，请先关闭游戏后再执行本操作。' -ForegroundColor Red
    exit 1
}

$resolvedGame = Resolve-GameDirectory -InputDir $GameDir
if (-not $resolvedGame) {
    if ($NonInteractive) {
        Write-Host '[错误] 未能自动定位游戏安装目录，请通过 -GameDir 参数传入目录。' -ForegroundColor Red
        exit 1
    }
    Write-Host '[提示] 未能自动检测到 Steam 游戏安装目录。' -ForegroundColor Yellow
    Write-Host '请将游戏文件夹（Social Democracy An Alternate History）拖入此窗口后回车，或直接粘贴路径：'
    $manual = Read-Host '游戏目录'
    $resolvedGame = Resolve-GameDirectory -InputDir $manual
}

$resDir = Join-Path $resolvedGame 'resources'
$asarPath = Join-Path $resDir 'app.asar'
$bakPath = Join-Path $resDir 'app.asar.bak'

Write-Host "[信息] 已定位游戏目录：$resolvedGame" -ForegroundColor Green

if ($Action -eq 'restore') {
    if (-not (Test-Path $bakPath)) {
        Write-Host '[错误] 未找到备份文件 resources\app.asar.bak。' -ForegroundColor Red
        Write-Host '请在 Steam 库中右键游戏 -> 属性 -> 已安装文件 -> 验证游戏文件的完整性，即可恢复原版。' -ForegroundColor Yellow
        exit 1
    }
    Copy-Item -Path $bakPath -Destination $asarPath -Force
    Remove-Item -Path $bakPath -Force
    Write-Host '[成功] 已从备份还原为英文原版！' -ForegroundColor Green
    exit 0
}

# Install action
if (-not (Test-Path $PayloadDir)) {
    Write-Host "[错误] 未找到补丁 payload 目录：$PayloadDir" -ForegroundColor Red
    exit 1
}

Add-Type -TypeDefinition $CSharpSource -ReferencedAssemblies System.Web.Extensions

$needBackup = $false
if (-not (Test-Path $bakPath)) {
    $needBackup = $true
} elseif (-not [AsarPatcher]::HasFile($asarPath, 'zh-cn.js')) {
    Write-Host '[信息] 检测到游戏已更新或已还原为原版，正在更新原版备份...' -ForegroundColor Yellow
    $needBackup = $true
}

if ($needBackup) {
    Copy-Item -Path $asarPath -Destination $bakPath -Force
    Write-Host "[信息] 已备份原版资源至：$bakPath"
} else {
    Write-Host "[信息] 检测到原版备份，将基于备份重新注入汉化补丁：$bakPath"
}

Write-Host '[信息] 正在注入简体中文补丁（通常只需 1-2 秒）...'
[AsarPatcher]::Patch($bakPath, $asarPath, $PayloadDir)

if (-not (Test-Path $asarPath)) {
    Write-Host '[错误] 生成 app.asar 失败。' -ForegroundColor Red
    exit 1
}

Write-Host ''
Write-Host '[成功] 简体中文汉化补丁安装完成！' -ForegroundColor Green
Write-Host '  - 直接从 Steam 启动游戏即可进入简体中文界面。'
Write-Host '  - 游戏内可在右上角「选项」中随时切回 English / Deutsch。'
Write-Host '  - 如需还原原版，运行「一键还原原版.bat」或在 Steam 中验证文件完整性即可。'
exit 0
