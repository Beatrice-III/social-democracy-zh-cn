$ErrorActionPreference = 'Stop'

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$ProjRoot = Split-Path -Parent $ScriptDir
$OutputsDir = Join-Path $ProjRoot 'outputs'
$WorkDir = Join-Path $ProjRoot 'work'
$StageName = 'SocialDemocracy-ZH-CN-v1.0.0'
$StageRoot = Join-Path $WorkDir $StageName
$ZipPath = Join-Path $OutputsDir "$StageName.zip"

New-Item -ItemType Directory -Force -Path $OutputsDir, $WorkDir | Out-Null
if (Test-Path $StageRoot) { Remove-Item -Path $StageRoot -Recurse -Force }
if (Test-Path $ZipPath) { Remove-Item -Path $ZipPath -Force }

New-Item -ItemType Directory -Force -Path $StageRoot, (Join-Path $StageRoot 'scripts'), (Join-Path $StageRoot 'payload') | Out-Null

Copy-Item -Path (Join-Path $ProjRoot '一键汉化.bat') -Destination (Join-Path $StageRoot '一键汉化.bat') -Force
Copy-Item -Path (Join-Path $ProjRoot '一键还原原版.bat') -Destination (Join-Path $StageRoot '一键还原原版.bat') -Force
Copy-Item -Path (Join-Path $ProjRoot 'README.md') -Destination (Join-Path $StageRoot 'README.md') -Force
Copy-Item -Path (Join-Path $ProjRoot 'LICENSE') -Destination (Join-Path $StageRoot 'LICENSE') -Force
Copy-Item -Path (Join-Path $ProjRoot 'scripts\patch_asar.ps1') -Destination (Join-Path $StageRoot 'scripts\patch_asar.ps1') -Force
Copy-Item -Path (Join-Path $ProjRoot 'payload\*') -Destination (Join-Path $StageRoot 'payload') -Force

Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory($StageRoot, $ZipPath, [System.IO.Compression.CompressionLevel]::Optimal, $true)

Remove-Item -Path $StageRoot -Recurse -Force
$size = (Get-Item $ZipPath).Length
Write-Host "Built release archive: $ZipPath ($size bytes)"
