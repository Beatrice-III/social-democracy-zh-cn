(function () {
  var SAVE_PREFIX = "SocialDemocracyAnAlternateHistory";

  var ZH_VARS = {
    // Parties & abbreviations
    "SPD": "社民党",
    "KPD": "德共",
    "Z": "中央党",
    "BVP": "巴伐利亚人民党",
    "DDP": "民主党",
    "DStP": "国家党",
    "DVP": "人民党",
    "DNVP": "国家人民党",
    "NSDAP": "纳粹党",
    "SAPD": "社会主义工人党",
    "SRPD": "社会共和党",
    "I": "无党派",
    // People / Leaders / Candidates / Ministers
    "Braun": "布劳恩",
    "Breitscheid": "布赖特沙伊德",
    "Brüning": "布吕宁",
    "Empty": "空缺",
    "Hitler": "希特勒",
    "Marx": "马克思",
    "Müller": "穆勒",
    "Papen": "帕彭",
    "Schleicher": "施莱歇尔",
    "Thälmann": "台尔曼",
    "Wels": "韦尔斯",
    "Wirth": "维尔特",
    "Baade": "巴德",
    "Dietrich": "迪特里希",
    "Hermes": "赫尔墨斯",
    "Schiele": "席勒",
    "Adenauer": "阿登纳",
    "Eckener": "埃克纳",
    "Einstein": "爱因斯坦",
    "Gessler": "格斯勒",
    "Göring": "戈林",
    "Seldte": "泽尔特",
    "Curtius": "库尔修斯",
    "Schmidt": "施密特",
    "Hilferding": "希法亭",
    "Hindenburg": "兴登堡",
    "Köhler": "克勒",
    "Moldenhauer": "莫尔登豪尔",
    "Streseman": "施特雷泽曼",
    "Stresemann": "施特雷泽曼",
    "Severing": "泽韦林",
    "von Keudell": "冯·科伊德尔",
    "Hergt": "黑格特",
    "Koch-Weser": "科赫-韦泽",
    "Radbruch": "拉德布鲁赫",
    "Münzenberg": "明岑贝格",
    "Conciliators": "调和派",
    "Brauns": "布劳恩斯",
    "Stegerwald": "施特格瓦尔德",
    "Wissell": "维塞尔",
    "Goebbels": "戈培尔",
    "Bumke (acting)": "布姆克（代理）",
    "Großmann (acting)": "格罗斯曼（代理）",
    "Groener": "格勒纳",
    "Leber": "勒贝尔",
    "Juchacz": "尤哈茨",
    "Mann": "曼",
    "Ossietzky": "奥西茨基",
    "Schumacher": "舒马赫",
    "Joos": "约斯",
    "Kaas": "卡斯",
    // Enemies
    "anti-democratic parties": "反民主政党",
    "bourgeois parties": "资产阶级政党",
    "far right": "极右翼",
    // Ideology
    "centrist": "中间派",
    "labor": "劳工派",
    "left": "左翼派",
    "reformist": "改良派",
    // Curriculum
    "democratic": "民主公民教育",
    "humanist": "人文主义教育",
    "scientific": "科学教育",
    "traditional": "传统教育",
    "vocational": "职业技术教育"
  };

  window._zhVar = function (val) {
    if (val === null || val === undefined || typeof val !== "string") {
      return val;
    }
    if (Object.prototype.hasOwnProperty.call(ZH_VARS, val)) {
      return ZH_VARS[val];
    }
    var trimmed = val.trim();
    if (Object.prototype.hasOwnProperty.call(ZH_VARS, trimmed)) {
      return ZH_VARS[trimmed];
    }
    return val;
  };

  var UI_IDS = {
    zh: {
      "game-title": "社会民主主义：架空历史",
      "main_tab": "概况",
      "politics_tab": "政治",
      "paramilitary_tab": "防务",
      "poll_tab": "民调",
      "stats-link": "资料馆",
      "save-link": "存/读档",
      "options-link": "选项",
      "restart-link": "重新开始",
      "exit-link": "退出",
      "currently_playing_text": "正在播放：",
      "music_header_text": "音乐",
      "volume_label": "音量：",
      "next_song_text": "下一首",
      "settings_text": "设置",
      "language_text": "语言（将重新开始游戏）：",
      "backgrounds_text": "背景图：",
      "event_images_text": "事件插图：",
      "animations_text": "动画效果：",
      "music_text": "音乐：",
      "color_scheme_text": "配色方案：",
      "light_mode_label": "浅色模式",
      "dark_mode_label": "深色模式",
      "font_size_text": "字体大小：",
      "decrease_font_button": "- 缩小",
      "increase_font_button": "+ 放大",
      "import_save_label": "导入存档文件：",
      "saves_header_text": "存档与读档",
      "auto_save_label_0": "自动存档-0",
      "auto_save_label_1": "自动存档-1"
    },
    en: {
      "game-title": "Social Democracy: An Alternate History",
      "language_text": "Language (will restart game):",
      "volume_label": "Volume:",
      "saves_header_text": "Save / Load",
      "auto_save_label_0": "Auto-0",
      "auto_save_label_1": "Auto-1"
    },
    de: {
      "game-title": "Social Democracy: An Alternate History",
      "language_text": "Sprache (startet das Spiel neu):",
      "volume_label": "Lautstärke:",
      "saves_header_text": "Speichern / Laden",
      "auto_save_label_0": "Auto-0",
      "auto_save_label_1": "Auto-1"
    }
  };

  var UI_CLASSES = {
    zh: {
      "delete_button": "删除",
      "export_button": "导出",
      "load_button": "读取",
      "label_on": "开",
      "label_off": "关",
      "close_button": "关闭"
    }
  };

  var ALERT_MAP_ZH = {
    "Saved.": "已保存。",
    "Loaded.": "存档已读取。",
    "No save available.": "没有可用存档。",
    "Saving and loading is currently disabled.": "当前模式下存读档已被禁用。",
    "Polls are not available in historical mode.": "历史模式下无法查看民调。"
  };

  var SAVE_SCENE_FALLBACK = {
    "root": "起始页面",
    "root.start": "开局难度选择",
    "main": "主界面（当前回合）",
    "main.main_easy": "主界面（简单模式）",
    "main.main_hard": "主界面（困难模式）",
    "main.main_historical": "主界面（历史模式）",
    "library": "资料馆",
    "library.menu": "资料馆目录"
  };

  var PARTY_COLORS = {
    "中央党 + 巴伐利亚人民党": "#2f2f2f",
    "社会主义工人党": "#C40000",
    "巴伐利亚人民党": "#69A2BE",
    "国家人民党": "#3F7BC1",
    "社会共和党": "#F4A460",
    "社民党": "#E3000F",
    "人民党": "#D5AC27",
    "民主党": "#DCCA4A",
    "国家党": "#DCCA4A",
    "纳粹党": "#954B00",
    "中央党": "#2f2f2f",
    "德共": "#8B0000",
    "其他": "#8C8C8C"
  };
  var PARTY_COLOR_KEYS = Object.keys(PARTY_COLORS).sort(function (a, b) {
    return b.length - a.length;
  });

  function isChineseActive() {
    if (window.dendryUI && window.dendryUI.language) {
      return window.dendryUI.language === "zh";
    }
    var saved = localStorage[SAVE_PREFIX + "_language"];
    return !saved || saved === "zh";
  }

  function updatePauseButtonLabel(lang) {
    var el = document.getElementById("pause-button-text");
    if (!el) return;
    var isPaused = !!(window.dendryUI && window.dendryUI.currentAudio && window.dendryUI.currentAudio.paused);
    if (lang === "zh") {
      el.textContent = isPaused ? "播放" : "暂停";
    } else if (lang === "de") {
      el.textContent = isPaused ? "Abspielen" : "Pause";
    } else {
      el.textContent = isPaused ? "Play" : "Pause";
    }
  }

  function applyLabels(lang) {
    var idMap = UI_IDS[lang] || {};
    for (var id in idMap) {
      var el = document.getElementById(id);
      if (el) el.textContent = idMap[id];
    }
    var classMap = UI_CLASSES[lang] || {};
    for (var cls in classMap) {
      var elems = document.getElementsByClassName(cls);
      for (var i = 0; i < elems.length; i++) {
        elems[i].textContent = classMap[cls];
      }
    }
    if (lang === "zh") {
      document.title = "社会民主主义：架空历史 - Autumn Chen";
      document.documentElement.lang = "zh-CN";
      if (document.body) document.body.classList.add("lang-zh");
      window.handDescription = "手牌 — 点击卡牌打出。";
      window.deckDescription = "牌堆 — 点击牌堆抽牌。";
      window.pinnedCardsDescription = "顾问卡 — 每 6 个月仅可使用一次行动。";
    } else {
      document.title = "Social Democracy: An Alternate History - Autumn Chen";
      document.documentElement.lang = lang === "de" ? "de" : "en";
      if (document.body) document.body.classList.remove("lang-zh");
      window.handDescription = "Hand - click a card to play.";
      window.deckDescription = "Decks - click a deck to draw a card.";
      window.pinnedCardsDescription = "Advisor cards - actions are only usable once per 6 months.";
    }
    updatePauseButtonLabel(lang);
  }

  function resolveZhSceneTitle(sceneId) {
    if (Object.prototype.hasOwnProperty.call(SAVE_SCENE_FALLBACK, sceneId)) {
      return SAVE_SCENE_FALLBACK[sceneId];
    }
    var scenes = window.dendryUI && window.dendryUI.game && window.dendryUI.game.scenes;
    if (scenes) {
      var sc = scenes[sceneId];
      if (sc && sc.title && sc.title !== "下个月" && sc.title !== "None") {
        return sc.title;
      }
      var dotIdx = sceneId.indexOf(".");
      if (dotIdx > 0) {
        var parentId = sceneId.slice(0, dotIdx);
        var psc = scenes[parentId];
        if (psc && psc.title && psc.title !== "None") {
          if (sc && sc.title && sc.title !== "下个月") {
            return psc.title + " · " + sc.title;
          }
          return psc.title;
        }
      }
      if (sc && sc.title) {
        return sc.title;
      }
    }
    return sceneId;
  }

  function localizeSaveSlots() {
    var lang = window.dendryUI && window.dendryUI.language ? window.dendryUI.language : (isChineseActive() ? "zh" : "en");
    var btns = document.getElementsByClassName("save_button");
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      var txt = b.textContent.trim();
      if (lang === "zh") {
        if (txt === "Save" || txt === "Speichern") b.textContent = "保存";
        else if (txt === "Load" || txt === "Laden") b.textContent = "读取";
      } else if (lang === "de") {
        if (txt === "Save" || txt === "保存") b.textContent = "Speichern";
        else if (txt === "Load" || txt === "读取") b.textContent = "Laden";
      } else {
        if (txt === "Speichern" || txt === "保存") b.textContent = "Save";
        else if (txt === "Laden" || txt === "读取") b.textContent = "Load";
      }
    }
    var infos = document.getElementsByClassName("save_info");
    for (var j = 0; j < infos.length; j++) {
      var info = infos[j];
      var itxt = info.textContent.trim();
      if (lang === "zh") {
        if (itxt === "Empty") {
          info.textContent = "空";
        } else {
          var m = itxt.match(/^([a-zA-Z0-9_.-]+)\s*(\([^)]+\))$/);
          if (m) {
            info.dataset.rawSaveInfo = itxt;
            var label = resolveZhSceneTitle(m[1]);
            if (label && label !== m[1]) {
              info.textContent = "";
              var titleSpan = document.createElement("span");
              titleSpan.style.color = "var(--text-color)";
              titleSpan.style.fontWeight = "500";
              titleSpan.textContent = label;
              var timeSpan = document.createElement("span");
              timeSpan.textContent = " " + m[2];
              info.appendChild(titleSpan);
              info.appendChild(timeSpan);
              info.dataset.translatedFrom = info.textContent.trim();
            }
          }
        }
      } else {
        if (itxt === "空") {
          info.textContent = "Empty";
        } else if (info.dataset.rawSaveInfo && info.dataset.translatedFrom === itxt) {
          info.textContent = info.dataset.rawSaveInfo;
        }
      }
    }
  }

  function stripHtml(html) {
    var tmp = document.createElement("div");
    tmp.innerHTML = html;
    return (tmp.textContent || tmp.innerText || "").trim();
  }

  function splitFirstColonHtml(html) {
    var inTag = false;
    for (var i = 0; i < html.length; i++) {
      var ch = html[i];
      if (ch === "<") inTag = true;
      else if (ch === ">") inTag = false;
      else if (!inTag && ch === "：") {
        return {
          left: html.slice(0, i).trim(),
          right: html.slice(i + 1).trim()
        };
      }
    }
    return null;
  }

  function splitTopLevelSep(html, sep) {
    var parts = [];
    var cur = "";
    var inTag = false;
    for (var i = 0; i < html.length; i++) {
      var ch = html[i];
      if (ch === "<") inTag = true;
      else if (ch === ">") inTag = false;
      if (!inTag && ch === sep) {
        if (cur.trim()) parts.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) parts.push(cur.trim());
    return parts;
  }

  function findPartyColor(text, exactOnly) {
    var clean = text.trim();
    for (var i = 0; i < PARTY_COLOR_KEYS.length; i++) {
      var k = PARTY_COLOR_KEYS[i];
      if (exactOnly) {
        if (clean === k) return PARTY_COLORS[k];
      } else {
        if (clean === k || clean.indexOf(k) === 0) return PARTY_COLORS[k];
      }
    }
    return null;
  }

  function makeDot(color) {
    var dot = document.createElement("i");
    dot.className = "sd-party-dot";
    dot.style.backgroundColor = color;
    return dot;
  }

  function enhanceSidebar() {
    if (!isChineseActive()) return;
    var container = document.getElementById("qualities");
    if (!container) return;

    var nodes = Array.prototype.slice.call(container.children);
    var nextIsReichstag = false;

    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el || el.tagName !== "P") continue;

      var plain = (el.textContent || "").trim();
      var html = (el.innerHTML || "").trim();

      if (!plain) {
        el.style.display = "none";
        continue;
      }

      if (/^\d+年.+/.test(plain) && plain.indexOf("：") === -1) {
        var dateDiv = document.createElement("div");
        dateDiv.className = "sd-date-banner";
        dateDiv.textContent = plain;
        el.replaceWith(dateDiv);
        continue;
      }

      if (plain.indexOf("（若此时") === 0) {
        el.className = "sd-note";
        continue;
      }

      if (plain === "各选民群体详细结果") {
        el.className = "sd-subhead";
        el.textContent = plain;
        continue;
      }

      if (plain === "帝国议会席位构成：") {
        el.className = "sd-subhead";
        nextIsReichstag = true;
        continue;
      }

      if (nextIsReichstag) {
        nextIsReichstag = false;
        var chips = splitTopLevelSep(html, "，");
        if (chips.length > 0) {
          var grid = document.createElement("div");
          grid.className = "sd-party-grid";
          for (var c = 0; c < chips.length; c++) {
            var kv = splitFirstColonHtml(chips[c]);
            if (!kv) continue;
            var chip = document.createElement("span");
            chip.className = "sd-party-chip";
            var col = findPartyColor(stripHtml(kv.left), false);
            if (col) chip.appendChild(makeDot(col));
            var nameSp = document.createElement("span");
            nameSp.className = "sd-chip-name";
            nameSp.innerHTML = kv.left;
            var valSp = document.createElement("strong");
            valSp.className = "sd-chip-val";
            valSp.innerHTML = kv.right;
            chip.appendChild(nameSp);
            chip.appendChild(valSp);
            grid.appendChild(chip);
          }
          el.replaceWith(grid);
          continue;
        }
      }

      // SPD internal faction paragraphs: "<span...>左翼派</span>实力：中等，不满度：中等"
      var fm = html.match(/^([\s\S]+?)实力：([^，]+)，不满度：([\s\S]+)$/);
      if (fm) {
        var card = document.createElement("div");
        card.className = "sd-faction-card";
        var fname = document.createElement("div");
        fname.className = "sd-faction-name";
        fname.innerHTML = fm[1].trim();
        var fmetrics = document.createElement("div");
        fmetrics.className = "sd-faction-metrics";
        var s1 = document.createElement("span");
        s1.innerHTML = "实力：<b></b>";
        s1.querySelector("b").textContent = stripHtml(fm[2]);
        var s2 = document.createElement("span");
        s2.innerHTML = "不满：<b></b>";
        s2.querySelector("b").textContent = stripHtml(fm[3]);
        fmetrics.appendChild(s1);
        fmetrics.appendChild(s2);
        card.appendChild(fname);
        card.appendChild(fmetrics);
        el.replaceWith(card);
        continue;
      }

      // Polls voter demographic rows: "工人：社民党 45%、中央党 12%、..."
      var topKv = splitFirstColonHtml(html);
      if (topKv && topKv.right.indexOf("、") !== -1) {
        var vItems = splitTopLevelSep(topKv.right, "、");
        if (vItems.length > 1) {
          var vcard = document.createElement("div");
          vcard.className = "sd-voter-card";
          var vtitle = document.createElement("div");
          vtitle.className = "sd-voter-title";
          vtitle.innerHTML = topKv.left;
          var vpills = document.createElement("div");
          vpills.className = "sd-voter-pills";
          for (var v = 0; v < vItems.length; v++) {
            var pill = document.createElement("span");
            pill.className = "sd-voter-pill";
            var vPlain = stripHtml(vItems[v]);
            var vCol = findPartyColor(vPlain, false);
            if (vCol) pill.appendChild(makeDot(vCol));
            var vText = document.createElement("span");
            vText.innerHTML = vItems[v];
            pill.appendChild(vText);
            vpills.appendChild(pill);
          }
          vcard.appendChild(vtitle);
          vcard.appendChild(vpills);
          el.replaceWith(vcard);
          continue;
        }
      }

      // Standard Key：Value row
      if (topKv && topKv.left) {
        var row = document.createElement("div");
        row.className = "sd-stat-row";
        var lbl = document.createElement("span");
        lbl.className = "sd-stat-label";
        var exactCol = findPartyColor(stripHtml(topKv.left), true);
        if (exactCol) lbl.appendChild(makeDot(exactCol));
        var lblText = document.createElement("span");
        lblText.innerHTML = topKv.left;
        lbl.appendChild(lblText);
        var val = document.createElement("span");
        val.className = "sd-stat-val";
        val.innerHTML = topKv.right;
        row.appendChild(lbl);
        row.appendChild(val);
        el.replaceWith(row);
      }
    }
  }

  function enhanceContent() {
    if (!isChineseActive()) return;
    var content = document.getElementById("content");
    if (!content) return;
    var ps = content.querySelectorAll("p");
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i];
      var txt = (p.textContent || "").trim();
      if (!txt && !p.querySelector("svg, img, table, input, select, button, .box")) {
        p.style.display = "none";
        continue;
      }
      if (/^(牌堆|手牌|顾问卡|顾问)\s*[—-]/.test(txt)) {
        p.classList.add("sd-card-section-title", "no-indent");
      } else if (txt.length < 160 && /^(总统|总理|帝国议会席位构成|社民党立场|当前政府|下次选举|社民党：\d+%)/.test(txt)) {
        p.classList.add("no-indent");
      }
    }
  }

  function patchDendryUI(ui) {
    if (!ui || ui._zhPatched) return;
    ui._zhPatched = true;
    ui.getGameOverMsg = function () {
      if (window.dendryUI && window.dendryUI.language === "zh") {
        return "游戏结束（重新加载以再次游玩）";
      }
      return "Game Over (reload to read again)";
    };
    var origPopulateSaveSlots = ui.populateSaveSlots.bind(ui);
    ui.populateSaveSlots = function (maxSlots, maxAutoSlots) {
      origPopulateSaveSlots(maxSlots, maxAutoSlots);
      localizeSaveSlots();
    };
  }

  // Wrap window.alert to translate built-in core.js / game.js alerts cleanly
  var origAlert = window.alert ? window.alert.bind(window) : null;
  window.alert = function (msg) {
    if (isChineseActive() && Object.prototype.hasOwnProperty.call(ALERT_MAP_ZH, msg)) {
      msg = ALERT_MAP_ZH[msg];
    }
    return origAlert ? origAlert(msg) : undefined;
  };

  window.loadChinese = function () {
    var ui = window.dendryUI;
    if (!ui) return;
    patchDendryUI(ui);
    window.justLoaded = true;
    ui.language = "zh";
    var prefix = ui.save_prefix || SAVE_PREFIX;
    localStorage[prefix + "_language"] = "zh";
    applyLabels("zh");
    localizeSaveSlots();
    ui.loadGame("game-zh.json");
  };

  var origLoadEnglish = window.loadEnglish;
  window.loadEnglish = function () {
    if (origLoadEnglish) origLoadEnglish.apply(this, arguments);
    applyLabels("en");
    localizeSaveSlots();
  };

  var origLoadGerman = window.loadGerman;
  window.loadGerman = function () {
    if (origLoadGerman) origLoadGerman.apply(this, arguments);
    applyLabels("de");
    localizeSaveSlots();
  };

  var origUpdateSaveButtons = window.updateSaveButtons;
  window.updateSaveButtons = function () {
    if (origUpdateSaveButtons) origUpdateSaveButtons.apply(this, arguments);
    localizeSaveSlots();
  };

  window.onPopulateSaveSlots = function () {
    window.updateSaveButtons();
  };

  var origTogglePausePlay = window.togglePausePlay;
  window.togglePausePlay = function () {
    if (origTogglePausePlay) origTogglePausePlay.apply(this, arguments);
    var lang = window.dendryUI && window.dendryUI.language ? window.dendryUI.language : (isChineseActive() ? "zh" : "en");
    updatePauseButtonLabel(lang);
  };

  var origPopulateOptions = window.populateOptions;
  window.populateOptions = function () {
    if (origPopulateOptions) origPopulateOptions.apply(this, arguments);
    var zhRadio = document.getElementById("chinese");
    if (zhRadio && window.dendryUI && window.dendryUI.language === "zh") {
      zhRadio.checked = true;
    }
  };

  // Format D3 linegraph X-axis month ticks into Chinese and expand viewBox if right labels exceed width
  var MONTH_ABBR = {
    Jan: "1", Feb: "2", Mar: "3", Apr: "4", May: "5", Jun: "6",
    Jul: "7", Aug: "8", Sep: "9", Oct: "10", Nov: "11", Dec: "12"
  };
  if (window.d3 && window.d3.linegraph) {
    var origLinegraph = window.d3.linegraph;
    window.d3.linegraph = function () {
      var chart = origLinegraph.apply(this, arguments);
      var wrapped = function (dataset) {
        chart(dataset);
        if (isChineseActive() && dataset && dataset.selectAll) {
          dataset.selectAll(".tick text").text(function () {
            var txt = this.textContent || "";
            var m = txt.match(/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{4})$/);
            if (m) {
              return m[2] + "年" + MONTH_ABBR[m[1]] + "月";
            }
            return txt;
          });
          dataset.each(function () {
            try {
              var bb = this.getBBox();
              var maxX = Math.ceil(bb.x + bb.width + 14);
              var minX = Math.floor(Math.min(0, bb.x - 4));
              if (maxX > 500) {
                this.setAttribute("viewBox", minX + " 0 " + (maxX - minX) + " 400");
                this.style.width = "100%";
                this.style.height = "auto";
              }
            } catch (e) {}
          });
        }
      };
      ["width", "height", "parties", "partyNames", "partyColors"].forEach(function (fn) {
        wrapped[fn] = function () {
          var res = chart[fn].apply(chart, arguments);
          return res === chart ? wrapped : res;
        };
      });
      return wrapped;
    };
  }

  // Hook sidebar & content enhancers cleanly after game.js runs dendryModifyUI
  function installUiHooks() {
    if (window.updateSidebar && !window.updateSidebar._zhWrapped) {
      var origUpdateSidebar = window.updateSidebar;
      var wrappedUpdateSidebar = function () {
        var res = origUpdateSidebar.apply(this, arguments);
        try { enhanceSidebar(); } catch (e) {}
        return res;
      };
      wrappedUpdateSidebar._zhWrapped = true;
      window.updateSidebar = wrappedUpdateSidebar;
    }
    if (window.onDisplayContent && !window.onDisplayContent._zhWrapped) {
      var origOnDisplayContent = window.onDisplayContent;
      var wrappedOnDisplayContent = function () {
        var res = origOnDisplayContent.apply(this, arguments);
        try { enhanceContent(); } catch (e) {}
        return res;
      };
      wrappedOnDisplayContent._zhWrapped = true;
      window.onDisplayContent = wrappedOnDisplayContent;
    }
  }

  var origModifyUI = window.dendryModifyUI;
  window.dendryModifyUI = function (ui) {
    if (origModifyUI) origModifyUI.apply(this, arguments);
    patchDendryUI(ui);
    installUiHooks();
    if (isChineseActive()) {
      ui.language = "zh";
      applyLabels("zh");
    }
  };

  window.addEventListener("DOMContentLoaded", function () {
    installUiHooks();
    if (isChineseActive()) {
      applyLabels("zh");
    }
  });

  var origOnload = window.onload;
  window.onload = async function () {
    installUiHooks();
    var saved = localStorage[SAVE_PREFIX + "_language"];
    if (!saved || saved === "zh") {
      if (window.dendryUI) {
        patchDendryUI(window.dendryUI);
        window.dendryUI.language = "zh";
      }
      applyLabels("zh");
    }
    if (origOnload) {
      await origOnload.apply(this, arguments);
    }
    installUiHooks();
    if (window.dendryUI) {
      patchDendryUI(window.dendryUI);
      var lang = localStorage[window.dendryUI.save_prefix + "_language"];
      if (!lang || lang === "zh") {
        window.loadChinese();
      } else {
        window.dendryUI.language = lang;
        applyLabels(lang);
        localizeSaveSlots();
      }
    }
  };
})();
