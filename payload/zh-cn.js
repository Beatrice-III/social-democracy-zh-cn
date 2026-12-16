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
      "auto_save_label_0": "自动存档-0",
      "auto_save_label_1": "自动存档-1"
    },
    en: {
      "game-title": "Social Democracy: An Alternate History",
      "language_text": "Language (will restart game):",
      "volume_label": "Volume:",
      "auto_save_label_0": "Auto-0",
      "auto_save_label_1": "Auto-1"
    },
    de: {
      "game-title": "Social Democracy: An Alternate History",
      "language_text": "Sprache (startet das Spiel neu):",
      "volume_label": "Lautstärke:",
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
        if (itxt === "Empty") info.textContent = "空";
      } else {
        if (itxt === "空") info.textContent = "Empty";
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

  // Format D3 linegraph X-axis month ticks into Chinese when language === 'zh'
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

  // Wrap dendryModifyUI so dendryUI is patched as soon as core.js creates it
  var origModifyUI = window.dendryModifyUI;
  window.dendryModifyUI = function (ui) {
    if (origModifyUI) origModifyUI.apply(this, arguments);
    patchDendryUI(ui);
    if (isChineseActive()) {
      ui.language = "zh";
      applyLabels("zh");
    }
  };

  // Apply Chinese labels early on DOMContentLoaded to avoid English UI flicker
  window.addEventListener("DOMContentLoaded", function () {
    if (isChineseActive()) {
      applyLabels("zh");
    }
  });

  // Wrap window.onload so Chinese loads cleanly after game.js initializes settings & save_prefix
  var origOnload = window.onload;
  window.onload = async function () {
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
