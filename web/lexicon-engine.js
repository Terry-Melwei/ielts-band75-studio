/* ==========================================================================
   Band 7.5+ IELTS Studio — Context Lexicon Studio V3 Engine
   - Strict 2-Surface Visual Grammar (borderless static metadata vs. clickable controls)
   - 3-Path Word Lifecycle: Known/Dissolve · Learned->Archive · Star Priority
   - Hybrid 4-Tier Answer Judging (Smart Offline + Optional BYOK AI Judge)
   - 4th Section: Advanced Grammar — Complex-Clause Interference Lab (28 drills)
   100% Pure English on Load · Click-to-Unlock Chinese · Offline file:// Ready
   ========================================================================== */
(function (global) {
  "use strict";

  var STORAGE_KEY = "ielts_academic_lexicon_v1";
  var LEITNER_DAYS = [1, 3, 7, 14, 30];

  var SVG_VOLUME =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>';
  var SVG_LOCK =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>';
  var SVG_UNLOCK =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 9.9-1"></path></svg>';
  var SVG_CHECK =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>';
  var SVG_STAR =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>';
  var SVG_STAR_FILL =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>';
  var SVG_DISSOLVE =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18"></path><path d="M6 6l12 12"></path></svg>';
  var SVG_ARROW =
    '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';
  var SVG_CHEVRON =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>';

  /* ========================================================================
     1. Utilities, Audio Chime & Backward-Compatible V3 State
     ======================================================================== */
  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function norm(s) {
    return String(s || "").trim().toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, " ");
  }

  function defaultState() {
    return {
      version: 3,
      status: {}, // "unseen" | "waking" | "learned" | "known"
      starred: {}, // { [lexId]: true }
      srs: {}, // { [lexId]: { box: 1..5, nextDue, reviews, lastReviewed } }
      clozeDone: {},
      drillsCleared: {},
      rewrites: {},
      advProgress: {}, // { [itemId]: { cleared: bool, verdict, draft } }
      prefs: {
        soundOn: true,
        showKnown: false,
        pickerOpen: false
      },
      lastEpId: "s1e1"
    };
  }

  function loadState() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      var parsed = JSON.parse(raw);
      var base = defaultState();
      var rawStatus = (parsed && parsed.status) || {};
      var migratedStatus = {};
      Object.keys(rawStatus).forEach(function (k) {
        // Backward-compat: V2 "active" -> V3 "learned"
        migratedStatus[k] = rawStatus[k] === "active" ? "learned" : rawStatus[k];
      });
      // Backward-compat: V2 "pinned" -> V3 "starred"
      var migratedStarred = Object.assign({}, (parsed && parsed.pinned) || {}, (parsed && parsed.starred) || {});
      return {
        version: 3,
        status: migratedStatus,
        starred: migratedStarred,
        srs: (parsed && parsed.srs) || {},
        clozeDone: (parsed && parsed.clozeDone) || {},
        drillsCleared: (parsed && parsed.drillsCleared) || {},
        rewrites: (parsed && parsed.rewrites) || {},
        advProgress: (parsed && parsed.advProgress) || {},
        prefs: Object.assign({}, base.prefs, (parsed && parsed.prefs) || {}),
        lastEpId: (parsed && parsed.lastEpId) || "s1e1"
      };
    } catch (e) {
      return defaultState();
    }
  }

  function saveState(st) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  function getStatus(st, lexId) {
    return st.status[lexId] || "unseen";
  }

  function addDaysIso(days) {
    var d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString();
  }

  function isSrsDue(rec) {
    if (!rec || !rec.nextDue) return false;
    return new Date(rec.nextDue).getTime() <= Date.now();
  }

  function formatDueLabel(rec) {
    if (!rec || !rec.nextDue) return "Not scheduled";
    var diffMs = new Date(rec.nextDue).getTime() - Date.now();
    if (diffMs <= 0) return "Due now";
    var hrs = Math.ceil(diffMs / 3600000);
    if (hrs < 24) return "In " + hrs + "h";
    return "In " + Math.ceil(hrs / 24) + "d";
  }

  function enrollSrs(st, lexId, boxOverride) {
    var existing = st.srs[lexId];
    var box = typeof boxOverride === "number"
      ? Math.max(1, Math.min(5, boxOverride))
      : (existing ? existing.box : 1);
    var days = LEITNER_DAYS[box - 1] || 1;
    st.srs[lexId] = {
      box: box,
      nextDue: addDaysIso(days),
      reviews: (existing ? existing.reviews : 0) + 1,
      lastReviewed: new Date().toISOString()
    };
  }

  function setWordLifecycle(lexId, nextState) {
    var st = loadState();
    st.status[lexId] = nextState;
    if (nextState === "learned") {
      var curBox = st.srs[lexId] ? st.srs[lexId].box : 0;
      enrollSrs(st, lexId, Math.min(5, Math.max(1, curBox || 1)));
    } else if (nextState === "known") {
      // Excluded from Review Hub & SRS queue
      delete st.srs[lexId];
      delete st.starred[lexId];
    }
    saveState(st);
    return st;
  }

  function toggleStar(lexId) {
    var st = loadState();
    if (st.starred[lexId]) {
      delete st.starred[lexId];
    } else {
      st.starred[lexId] = true;
      if (st.status[lexId] === "known") st.status[lexId] = "waking";
    }
    saveState(st);
    return !!st.starred[lexId];
  }

  function toggleStarFromPractice(lexId) {
    var lx = LEX_MAP[lexId];
    if (!lx) return { starred: false, rescued: false };
    var st = loadState();
    var wasStarred = !!st.starred[lexId];
    var rescued = false;
    if (wasStarred) {
      delete st.starred[lexId];
      saveState(st);
      toast("Removed priority star for '" + lx.headword + "'.");
      return { starred: false, rescued: false };
    }

    var prevStatus = getStatus(st, lexId);
    var prevRec = st.srs[lexId];
    var nowIso = new Date().toISOString();
    st.starred[lexId] = true;

    if (prevStatus === "known") {
      // Smart Known -> Star Rescue: restore underline + enroll immediately due in Leitner Box 1
      st.status[lexId] = "waking";
      st.srs[lexId] = {
        box: 1,
        nextDue: nowIso,
        reviews: prevRec ? prevRec.reviews : 0,
        lastReviewed: nowIso
      };
      rescued = true;
      saveState(st);
      toast("Restored '" + lx.headword + "' from Known & pinned ★ to Review Hub");
    } else if (prevStatus === "learned" && prevRec && prevRec.box >= 2) {
      // Reset Box 2-5 learned word to Box 1 due immediately after practice mistake
      st.srs[lexId] = {
        box: 1,
        nextDue: nowIso,
        reviews: prevRec.reviews || 1,
        lastReviewed: nowIso
      };
      saveState(st);
      toast("Pinned ★ '" + lx.headword + "' & reset to Review Box 1");
    } else {
      if (prevStatus === "unseen") st.status[lexId] = "waking";
      if (!prevRec) {
        st.srs[lexId] = { box: 1, nextDue: nowIso, reviews: 0, lastReviewed: nowIso };
      }
      saveState(st);
      toast("Starred ★ '" + lx.headword + "' for Review Hub");
    }
    return { starred: true, rescued: rescued };
  }

  function toast(msg) {
    if (global.IELTSCore && typeof global.IELTSCore.toast === "function") {
      global.IELTSCore.toast(msg);
    }
  }

  var audioCtx = null;
  function playChime(kind) {
    var st = loadState();
    if (!st.prefs.soundOn) return;
    try {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      var now = audioCtx.currentTime;
      var notes = kind === "victory" ? [523.25, 659.25, 783.99] : (kind === "dissolve" ? [440, 554.37] : [587.33, 880.0]);
      notes.forEach(function (freq, i) {
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + i * 0.06);
        gain.gain.setValueAtTime(0.001, now + i * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.045, now + i * 0.06 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.06 + 0.2);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.22);
      });
    } catch (e) {}
  }

  function triggerSliceEffect(el, stampText, cb) {
    playChime(stampText === "EPISODE CLEARED" ? "victory" : "slice");
    sessionCleared += 1;
    if (!el) {
      if (typeof cb === "function") cb();
      return;
    }
    var overlay = document.createElement("div");
    overlay.className = "lex-slash-overlay";
    overlay.innerHTML =
      '<svg class="lex-slash-svg" viewBox="0 0 240 120" preserveAspectRatio="none" aria-hidden="true">' +
        '<line x1="12" y1="108" x2="228" y2="12" stroke="#146C4E" stroke-width="5" stroke-linecap="round" class="lex-slash-line"/>' +
      '</svg>' +
      '<span class="lex-slash-stamp">' + esc(stampText || "CLEARED") + '</span>';
    // Preserve position: sticky (already a valid containing block — overwriting with relative shifts sticky top: 116px down!)
    var compPos = global.getComputedStyle ? global.getComputedStyle(el).position : "";
    var prevInlinePos = el.style.position;
    if (compPos === "static" || !compPos) {
      el.style.position = "relative";
    }
    el.appendChild(overlay);
    global.setTimeout(function () {
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      el.style.position = prevInlinePos;
      if (typeof cb === "function") cb();
    }, 340);
  }

  function triggerDissolveEffect(el, cb) {
    playChime("dissolve");
    if (!el) {
      if (typeof cb === "function") cb();
      return;
    }
    el.classList.add("lex-dissolve-flash");
    global.setTimeout(function () {
      el.classList.remove("lex-dissolve-flash");
      if (typeof cb === "function") cb();
    }, 280);
  }

  function speakText(text) {
    if (!global.speechSynthesis || typeof global.SpeechSynthesisUtterance !== "function") {
      toast("Offline speech synthesis is not available in this browser.");
      return;
    }
    try {
      global.speechSynthesis.cancel();
      var u = new global.SpeechSynthesisUtterance(String(text || ""));
      u.lang = "en-GB";
      u.rate = 0.94;
      global.speechSynthesis.speak(u);
    } catch (e) {
      toast("Unable to play browser pronunciation audio.");
    }
  }

  /* ========================================================================
     2. Merge Pack 1 + Pack 2 + V3 Enrichment
     ======================================================================== */
  var BASE_DATA = global.IELTS_LEXICON_DATA;
  if (!BASE_DATA || !Array.isArray(BASE_DATA.series)) return;

  var PACK2 = global.IELTS_LEXICON_PACK2 || { appendToSeries: {}, newSeries: [] };
  var V3 = global.IELTS_LEXICON_V3 || { topicSpecificIds: [], clozeAlternatives: {}, advancedGrammar: { anchors: [], switchboard: [], surgery: [], synthesis: [] } };
  var TOPIC_SET = {};
  (V3.topicSpecificIds || []).forEach(function (id) { TOPIC_SET[id] = true; });
  var ALT_MAP = V3.clozeAlternatives || {};
  var ADV = V3.advancedGrammar || { anchors: [], switchboard: [], surgery: [], synthesis: [] };

  var MERGED_SERIES = BASE_DATA.series.map(function (ser) {
    var extra = (PACK2.appendToSeries && PACK2.appendToSeries[ser.id]) || [];
    return Object.assign({}, ser, { episodes: ser.episodes.concat(extra) });
  }).concat(PACK2.newSeries || []);

  var TAG_MAP = {};
  BASE_DATA.grammarTags.forEach(function (t) { TAG_MAP[t.id] = t; });

  var ALL_EPISODES = [];
  var EP_MAP = {};
  var SERIES_MAP = {};
  var LEX_MAP = {};
  var ALL_LEXEMES = [];
  var ALL_CLOZE = [];

  MERGED_SERIES.forEach(function (ser) {
    SERIES_MAP[ser.id] = ser;
    ser.episodes.forEach(function (ep) {
      ep._series = ser;
      ALL_EPISODES.push(ep);
      EP_MAP[ep.id] = ep;
      ep.lexemes.forEach(function (lx, idx) {
        lx._epId = ep.id;
        lx._ep = ep;
        lx._series = ser;
        lx._idx = idx;
        lx.utilityTier = TOPIC_SET[lx.id] ? "topic" : "core";
        LEX_MAP[lx.id] = lx;
        ALL_LEXEMES.push(lx);
      });
      ep.cloze.forEach(function (cl) {
        if (ALT_MAP[cl.id]) cl.validAlternatives = ALT_MAP[cl.id];
        cl._lexId = (V3 && typeof V3.resolveClozeLexId === "function") ? V3.resolveClozeLexId(cl, ep) : null;
        ALL_CLOZE.push(Object.assign({}, cl, { _epId: ep.id, _ep: ep }));
      });
      if (ep.rewrites && ep.rewrites.spotSlip) {
        ep.rewrites.spotSlip._lexIds = (V3 && V3.spotSlipLexMap && V3.spotSlipLexMap[ep.id]) || [];
      }
    });
  });

  /* ========================================================================
     3. UI Runtime State
     ======================================================================== */
  var initSt = loadState();
  var activeView = "studio"; // "studio" | "grammar" | "review" | "advanced"
  var activeEpId = EP_MAP[initSt.lastEpId] ? initSt.lastEpId : ALL_EPISODES[0].id;
  var activeStage = "read"; // "read" | "cloze" | "rewrite"
  var activeLexId = EP_MAP[activeEpId].lexemes[0].id;
  var activeChainFilter = null; // null or 0..3 (clickable 4-step Theme Flow filter)
  var themeFlowOpen = false; // Tucked behind passage toggle by default for calmer reading
  var cnUnlockedForLexId = null; // Strictly null on load -> ZERO visible CJK!
  var floatStack = []; // Floating window history stack: [{ type: "peek"|"cn", lexId, cnOpen }]
  var pickerOpen = !!initSt.prefs.pickerOpen;
  var sourceFilter = "all";
  var utilityFilter = "all"; // "all" | "core" | "topic"
  var grammarFilter = "prep-frame"; // Default focused family in Mind Map
  var grammarViewMode = "map"; // "map" | "list"
  var grammarGroupBy = "logic"; // "logic" | "series"
  var grammarSeriesFilter = "s1";
  var selectedSubClusterId = null;
  var collapsedBranchIds = {}; // { [branchId]: true }
  var selectedMindMapLexId = null;
  var mindMapCnOpen = false;
  var grammarQuery = "";
  var grammarUnlockedIds = {};
  var clozeInputs = {};
  var clozeVerdicts = {}; // { [epId]: { [clozeId]: verdictObj } }
  var clozeCollapseCleared = false;
  var rewriteReveals = {};
  var rewriteVerdicts = {}; // { [epId]: { slip: verdictObj, upgrade: verdictObj } }
  var rewriteAudited = {}; // { [epId]: { slip: bool, upgrade: bool } }
  var sessionCleared = 0;

  // Review Hub state
  var reviewMode = "recall"; // "recall" | "gauntlet" | "sprint"
  var reviewDeck = "starred"; // "starred" | "due" | "learned" | "unseen"
  var reviewBoxFilter = null; // null or 1..5 (clickable Leitner Box filter!)
  var reviewCursor = 0;
  var reviewRevealed = false;
  var reviewCnUnlocked = false;
  var gauntletSet = [];
  var gauntletInputs = {};
  var gauntletVerdicts = {};
  var sprintLexIds = [];
  var sprintText = "";
  var sprintVerdict = null;
  var sprintAudited = false;
  var sprintCleared = false;
  var archiveFilter = "all"; // "all" | "starred" | "due" | "known"

  // Advanced Grammar state
  var advFormat = "anchors"; // "anchors" | "switchboard" | "surgery" | "synthesis"
  var advAnchorInputs = {};
  var advAnchorVerdicts = {};
  var advSwInputs = {}; // { [id]: { s1, s2 } }
  var advSwVerdicts = {}; // { [id]: { s1, s2 } }
  var advSurgeryDrafts = {};
  var advSurgeryVerdicts = {};
  var advSurgeryReveals = {};
  var advSurgeryAudited = {};
  var advSynthDrafts = {};
  var advSynthVerdicts = {};
  var advSynthReveals = {};
  var advSynthAudited = {};

  function canUnlockClear(verdictObj, isAudited) {
    if (!verdictObj || verdictObj.needsApiKey) return false;
    if (verdictObj.verdict === "exact" || verdictObj.verdict === "alternative") return true;
    if (verdictObj.verdict === "slip" && isAudited) return true;
    return false;
  }

  function openApiModalWithPrompt(msg) {
    openApiModal();
    var stEl = document.getElementById("apiTestStatus");
    if (stEl && msg) stEl.textContent = msg;
  }

  /* ========================================================================
     4. Shared 4-Tier Verdict Renderer & Stats
     ======================================================================== */
  function renderVerdictCard(v) {
    if (!v) return "";
    var cls = "verdict-box v-" + esc(v.verdict || "incorrect");
    var srcTag = v.source === "ai" ? "AI Judge" : "Offline Engine";
    return (
      '<div class="' + cls + '">' +
        '<div class="verdict-top">' +
          '<span class="verdict-label">' + esc(v.badge || v.verdict) + '</span>' +
          '<span class="verdict-headline">' + esc(v.headline || "") + '</span>' +
          '<span class="verdict-src">' + esc(srcTag) + '</span>' +
        '</div>' +
        (v.detail ? '<p class="verdict-detail">' + esc(v.detail) + '</p>' : "") +
        (v.nuance ? '<p class="verdict-nuance">' + esc(v.nuance) + '</p>' : "") +
        (v.fallbackNote ? '<p class="verdict-nuance">' + esc(v.fallbackNote) + '</p>' : "") +
      '</div>'
    );
  }

  function computeStats() {
    var st = loadState();
    var learned = 0;
    var known = 0;
    var waking = 0;
    var starred = 0;
    var due = 0;
    var boxes = [0, 0, 0, 0, 0];

    ALL_LEXEMES.forEach(function (lx) {
      var s = getStatus(st, lx.id);
      if (s === "learned") learned += 1;
      else if (s === "known") known += 1;
      else if (s === "waking") waking += 1;
      if (st.starred[lx.id] && s !== "known") starred += 1;
      var rec = st.srs[lx.id];
      if (rec && s !== "known") {
        var bIdx = Math.max(0, Math.min(4, (rec.box || 1) - 1));
        boxes[bIdx] += 1;
        if (isSrsDue(rec)) due += 1;
      }
    });

    var activeDenominator = Math.max(1, ALL_LEXEMES.length - known);
    return {
      totalTerms: ALL_LEXEMES.length,
      activeDenominator: activeDenominator,
      learned: learned,
      known: known,
      waking: waking,
      starred: starred,
      due: due,
      boxes: boxes
    };
  }

  function renderHeaderTelemetry() {
    var s = computeStats();
    var tele = document.getElementById("lexHeaderTelemetry");
    if (tele) {
      tele.innerHTML =
        '<span><strong>' + s.learned + '/' + s.activeDenominator + '</strong> Learned</span>' +
        '<span class="tele-sep">&middot;</span>' +
        '<span><strong>' + s.due + '</strong> Due</span>' +
        '<span class="tele-sep">&middot;</span>' +
        '<span><strong>' + s.starred + '</strong> Starred</span>' +
        (s.known > 0 ? '<span class="tele-sep">&middot;</span><span><strong>' + s.known + '</strong> Known</span>' : "");
    }
    var st = loadState();
    var soundBtn = document.getElementById("lexSoundToggle");
    if (soundBtn) {
      soundBtn.textContent = st.prefs.soundOn ? "Sound: On" : "Sound: Off";
      soundBtn.classList.toggle("active", !!st.prefs.soundOn);
    }
    var aiBtn = document.getElementById("lexApiBtn");
    if (aiBtn && global.IELTSJudge) {
      var on = global.IELTSJudge.isAiActive();
      aiBtn.classList.toggle("online", on);
      aiBtn.classList.toggle("active", on);
      var lbl = aiBtn.querySelector(".ai-top-lbl");
      var key = on ? "ai.btnOn" : "ai.btnOff";
      var txt = (global.IELTSI18n && typeof global.IELTSI18n.t === "function")
        ? global.IELTSI18n.t(key)
        : (on ? "AI Grading: Inline On" : "AI Grader: Off");
      if (lbl) {
        lbl.setAttribute("data-i18n", key);
        lbl.textContent = txt;
      } else {
        aiBtn.textContent = txt;
      }
    }
  }

  /* ========================================================================
     5. Foldable Topbar Dropdown Menus & API Settings Modal
     ======================================================================== */
  function closeAllDropdowns() {
    document.querySelectorAll(".nav-dd").forEach(function (dd) {
      dd.classList.remove("open");
      var btn = dd.querySelector(".nav-dd-btn");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  function initDropdownMenus() {
    // Render unified Hub & Lexicon dropdowns from workbench-core.js SSOT
    if (global.IELTSCore && typeof global.IELTSCore.renderGlobalNav === "function") {
      global.IELTSCore.renderGlobalNav();
    } else if (global.IELTSCore && typeof global.IELTSCore.initGlobalNav === "function") {
      global.IELTSCore.initGlobalNav();
    }

    document.querySelectorAll("[data-dd-series]").forEach(function (b) {
      if (b.dataset.lexDdBound) return;
      b.dataset.lexDdBound = "1";
      b.addEventListener("click", function () {
        var sid = b.getAttribute("data-dd-series");
        closeAllDropdowns();
        sourceFilter = "all";
        if (SERIES_MAP[sid] && SERIES_MAP[sid].episodes.length) {
          selectEpisode(SERIES_MAP[sid].episodes[0].id);
        }
      });
    });

    document.querySelectorAll("[data-dd-view]").forEach(function (btn) {
      if (btn.dataset.lexDdBound) return;
      btn.dataset.lexDdBound = "1";
      btn.addEventListener("click", function () {
        closeAllDropdowns();
        setView(btn.getAttribute("data-dd-view"));
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (floatStack.length) closeFloatOverlay();
        closeApiModal();
      }
    });
  }

  /* ---- Floating Window Overlay Controller (Semantic Links & Chinese Gloss with Go Back) ---- */
  function closeFloatOverlay() {
    floatStack = [];
    var ov = document.getElementById("lexFloatOverlay");
    var body = document.getElementById("lexFloatBody");
    if (body) body.innerHTML = "";
    if (ov) {
      ov.classList.remove("open");
      ov.setAttribute("aria-hidden", "true");
    }
  }

  function floatGoBack() {
    if (floatStack.length <= 1) {
      closeFloatOverlay();
      return;
    }
    floatStack.pop();
    renderFloatOverlay();
  }

  function openFloatPeek(lexId, opts) {
    if (!LEX_MAP[lexId]) return;
    floatStack.push({
      type: "peek",
      lexId: lexId,
      cnOpen: false,
      allowMapFocus: !!(opts && opts.allowMapFocus)
    });
    renderFloatOverlay();
  }

  function openFloatCn(lexId) {
    var lx = LEX_MAP[lexId];
    if (!lx) return;
    if (getStatus(loadState(), lx.id) === "unseen") {
      setWordLifecycle(lx.id, "waking");
      renderHeaderTelemetry();
      renderPassageTokens();
    }
    floatStack.push({ type: "cn", lexId: lexId });
    renderFloatOverlay();
  }

  function renderFloatOverlay() {
    var ov = document.getElementById("lexFloatOverlay");
    var body = document.getElementById("lexFloatBody");
    var kicker = document.getElementById("lexFloatKicker");
    var backBtn = document.getElementById("lexFloatBackBtn");
    if (!ov || !body) return;
    if (!floatStack.length) {
      closeFloatOverlay();
      return;
    }

    var top = floatStack[floatStack.length - 1];
    var lx = LEX_MAP[top.lexId];
    if (!lx) {
      closeFloatOverlay();
      return;
    }

    if (backBtn) {
      backBtn.innerHTML = floatStack.length > 1 ? "&larr; Go Back (" + (floatStack.length - 1) + ")" : "&larr; Go Back";
    }

    if (top.type === "cn") {
      if (kicker) kicker.textContent = "Chinese Meaning & Exam Trap";
      var gTagCn = TAG_MAP[lx.grammarTag] || { label: lx.grammarTag };
      body.innerHTML =
        '<div class="lex-meta-inline" style="margin-bottom:4px;">' +
          '<span class="meta-pos">' + esc(lx.pos) + '</span>' +
          '<span class="meta-dot">&middot;</span>' +
          '<span class="meta-gram">' + esc(gTagCn.label) + '</span>' +
        '</div>' +
        '<h3 class="lex-focus-word" style="margin-bottom:14px;">' + esc(lx.headword) + '</h3>' +
        '<div class="lex-cn-box" id="lexCnRevealed" style="margin-top:0;margin-bottom:14px;">' +
          '<div class="lex-cn-meaning" style="font-size:1.08rem;">' + esc(lx.cnMeaning) + '</div>' +
          '<div class="lex-cn-trap" style="font-size:0.96rem;">' + esc(lx.cnTrap) + '</div>' +
        '</div>' +
        '<div class="lex-hook-box" style="margin-bottom:0;"><div class="lex-field-label">English Grammar Frame</div><p>' + esc(lx.grammarHook) + '</p></div>';
    } else {
      if (kicker) kicker.textContent = "Quick-Peek · Linked Term";
      var gTag = TAG_MAP[lx.grammarTag] || { label: lx.grammarTag };
      var sameEp = lx._epId === activeEpId;
      var collHtml = lx.collocations.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('<span class="meta-dot">&middot;</span>');
      var famHtml = lx.wordFamily.map(function (f) { return '<span>' + esc(f) + '</span>'; }).join('<span class="meta-dot">&middot;</span>');
      var relBtns = (lx.relatedIds || []).map(function (rid) {
        var t = LEX_MAP[rid];
        if (!t) return "";
        return '<button type="button" class="lex-rel-btn" data-float-peek="' + esc(rid) + '"><strong>' + esc(t.headword) + '</strong><span>' + esc(t._series.code + " · E" + t._ep.epNum) + '</span></button>';
      }).join("");
      var cnSlot = top.cnOpen
        ? '<div class="lex-cn-box" id="lexPeekCnBox"><div class="lex-cn-meaning">' + esc(lx.cnMeaning) + '</div><div class="lex-cn-trap">' + esc(lx.cnTrap) + '</div></div>'
        : "";

      body.innerHTML =
        '<div class="lex-focus-top" style="margin-bottom:12px;">' +
          '<div>' +
            '<div class="lex-meta-inline">' +
              '<span class="meta-pos">' + esc(lx.pos) + '</span>' +
              '<span class="meta-dot">&middot;</span>' +
              '<span class="meta-gram">' + esc(gTag.label) + '</span>' +
              '<span class="meta-dot">&middot;</span>' +
              '<span class="meta-src meta-' + esc(lx._ep.sourceType) + '">' + esc(lx._series.code + " · E" + lx._ep.epNum) + '</span>' +
            '</div>' +
            '<h3 class="lex-focus-word">' + esc(lx.headword) + '</h3>' +
          '</div>' +
          '<button type="button" class="btn btn-outline btn-sm" id="floatSpeakBtn">' + SVG_VOLUME + ' Pronounce</button>' +
        '</div>' +
        '<div class="lex-block"><div class="lex-field-label">English Definition (In Context)</div><p class="lex-en-def">' + esc(lx.enDef) + '</p></div>' +
        '<div class="lex-hook-box"><div class="lex-field-label">Grammar Hook &amp; Frame</div><p>' + esc(lx.grammarHook) + '</p></div>' +
        '<div class="lex-block"><div class="lex-field-label">Model Transfer Sentence</div><p class="lex-example">' + esc(lx.nativeExample) + '</p></div>' +
        '<details class="lex-fold-meta"><summary><span>Collocations <small>(' + lx.collocations.length + ')</small></span><span class="lex-fold-chev">&#9662;</span></summary><div class="lex-fold-meta-body"><div class="lex-static-list">' + collHtml + '</div></div></details>' +
        '<details class="lex-fold-meta"><summary><span>Word Family <small>(' + lx.wordFamily.length + ')</small></span><span class="lex-fold-chev">&#9662;</span></summary><div class="lex-fold-meta-body"><div class="lex-static-list mono">' + famHtml + '</div></div></details>' +
        (relBtns ? '<div class="lex-block" style="margin-top:10px;"><div class="lex-field-label">Connected Links</div><div class="lex-rel-row">' + relBtns + '</div></div>' : "") +
        cnSlot +
        '<div class="lex-float-foot">' +
          '<button type="button" class="btn btn-outline btn-sm" id="floatCnBtn">' + (top.cnOpen ? SVG_UNLOCK : SVG_LOCK) + ' ' + (top.cnOpen ? "Hide Chinese Gloss" : "Reveal Chinese Meaning") + '</button>' +
          '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">' +
            (top.allowMapFocus ? '<button type="button" class="lex-peek-jump" id="floatMapFocusBtn">Switch Map Focus &rarr;</button>' : "") +
            (sameEp && activeView === "studio"
              ? '<button type="button" class="lex-peek-jump" id="floatJumpBtn">Inspect in this passage &rarr;</button>'
              : '<button type="button" class="lex-peek-jump" id="floatJumpBtn">Open in Source Episode (' + esc(lx._series.code + " · E" + lx._ep.epNum) + ') &rarr;</button>') +
          '</div>' +
        '</div>';

      var sp = document.getElementById("floatSpeakBtn");
      if (sp) sp.addEventListener("click", function () { speakText(lx.headword); });
      var cnB = document.getElementById("floatCnBtn");
      if (cnB) cnB.addEventListener("click", function () { top.cnOpen = !top.cnOpen; renderFloatOverlay(); });
      var mapF = document.getElementById("floatMapFocusBtn");
      if (mapF) mapF.addEventListener("click", function () {
        var targetId = lx.id;
        closeFloatOverlay();
        if (grammarGroupBy === "logic") grammarFilter = lx.grammarTag;
        else grammarSeriesFilter = lx._series.id;
        selectedSubClusterId = null;
        selectedMindMapLexId = targetId;
        renderGrammarLab();
      });
      var jmp = document.getElementById("floatJumpBtn");
      if (jmp) jmp.addEventListener("click", function () { var id = lx.id; closeFloatOverlay(); selectLexeme(id); });
      body.querySelectorAll("[data-float-peek]").forEach(function (b) {
        b.addEventListener("click", function () { openFloatPeek(b.getAttribute("data-float-peek"), { allowMapFocus: top.allowMapFocus }); });
      });
    }

    ov.classList.add("open");
    ov.setAttribute("aria-hidden", "false");
  }

  function initFloatOverlay() {
    var ov = document.getElementById("lexFloatOverlay");
    var backBtn = document.getElementById("lexFloatBackBtn");
    var closeBtn = document.getElementById("lexFloatCloseBtn");
    if (backBtn) backBtn.addEventListener("click", floatGoBack);
    if (closeBtn) closeBtn.addEventListener("click", closeFloatOverlay);
    if (ov) {
      ov.addEventListener("click", function (e) {
        if (e.target === ov) closeFloatOverlay();
      });
    }
  }

  function applyProviderPresetsToModal(prov, overwriteFields) {
    if (!global.IELTSJudge || !global.IELTSJudge.PROVIDERS) return;
    var p = global.IELTSJudge.PROVIDERS[prov] || global.IELTSJudge.PROVIDERS.deepseek;
    var baseGroup = document.getElementById("apiBaseUrlGroup");
    var baseInp = document.getElementById("apiBaseUrlInp");
    var modelInp = document.getElementById("apiModelInp");
    var hintEl = document.getElementById("apiModelHint");
    var dl = document.getElementById("apiModelPresets");

    if (baseGroup) baseGroup.style.display = prov === "gemini" ? "none" : "flex";
    if (dl) {
      dl.innerHTML = (p.models || []).map(function (m) { return '<option value="' + esc(m) + '"></option>'; }).join("");
    }
    if (hintEl) hintEl.textContent = "(latest default: " + p.defaultModel + ")";
    if (modelInp) {
      modelInp.placeholder = p.defaultModel;
      if (overwriteFields || !modelInp.value.trim()) modelInp.value = p.defaultModel;
    }
    if (baseInp && prov !== "gemini") {
      baseInp.placeholder = p.baseUrl;
      if (overwriteFields || !baseInp.value.trim()) baseInp.value = p.baseUrl;
    }
  }

  function syncLexPowerBar() {
    if (!global.IELTSJudge) return;
    var badge = document.getElementById("lexAiPowerBadge");
    var pauseBtn = document.getElementById("lexAiPauseBtn");
    if (!badge || !pauseBtn) return;
    var cfg = global.IELTSJudge.loadConfig();
    var hasKey = !!(cfg.apiKey && cfg.apiKey.trim().length > 4);
    var active = global.IELTSJudge.isAiActive();
    var tr = function (k, fb) {
      if (global.IELTSI18n && typeof global.IELTSI18n.t === "function") {
        var v = global.IELTSI18n.t(k);
        if (v && v !== k) return v;
      }
      return fb;
    };
    if (active) {
      badge.className = "ai-power-badge is-online";
      badge.setAttribute("data-i18n", "ai.statusActive");
      badge.textContent = tr("ai.statusActive", "AI Status: Active");
      pauseBtn.style.display = "inline-flex";
      pauseBtn.setAttribute("data-i18n", "ai.pauseBtn");
      pauseBtn.textContent = tr("ai.pauseBtn", "Pause AI");
    } else if (hasKey) {
      badge.className = "ai-power-badge is-paused";
      badge.setAttribute("data-i18n", "ai.statusPaused");
      badge.textContent = tr("ai.statusPaused", "AI Status: Paused");
      pauseBtn.style.display = "inline-flex";
      pauseBtn.setAttribute("data-i18n", "ai.resumeBtn");
      pauseBtn.textContent = tr("ai.resumeBtn", "Resume AI");
    } else {
      badge.className = "ai-power-badge is-off";
      badge.setAttribute("data-i18n", "ai.statusOff");
      badge.textContent = tr("ai.statusOff", "AI Status: Not Configured");
      pauseBtn.style.display = "none";
    }
  }

  function openApiModal() {
    var modal = document.getElementById("lexApiModal");
    if (!modal || !global.IELTSJudge) return;
    var cfg = global.IELTSJudge.loadConfig();
    var prov = (global.IELTSJudge.PROVIDERS && global.IELTSJudge.PROVIDERS[cfg.provider]) ? cfg.provider : "deepseek";
    document.getElementById("apiProviderSel").value = prov;
    document.getElementById("apiKeyInp").value = cfg.apiKey || "";
    document.getElementById("apiBaseUrlInp").value = cfg.baseUrl || (global.IELTSJudge.PROVIDERS[prov].baseUrl || "");
    document.getElementById("apiModelInp").value = cfg.model || global.IELTSJudge.PROVIDERS[prov].defaultModel;
    applyProviderPresetsToModal(prov, false);
    syncLexPowerBar();
    var statusEl = document.getElementById("apiTestStatus");
    if (statusEl) {
      if (global.IELTSJudge.isAiActive()) {
        statusEl.textContent = "Verified Online (" + prov.toUpperCase() + " · " + document.getElementById("apiModelInp").value + ").";
      } else if (cfg.apiKey && cfg.apiKey.trim().length > 4 && !cfg.enabled) {
        statusEl.textContent = "Paused — click Resume AI or Save & Enable to turn AI Judge On.";
      } else if (cfg.lastCheckError) {
        statusEl.textContent = "Offline — last check failed: " + cfg.lastCheckError;
      } else {
        statusEl.textContent = "Paste your key and click Save & Enable (Smart Offline Engine works anytime).";
      }
    }
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeApiModal() {
    var modal = document.getElementById("lexApiModal");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  function readApiModalForm(forceEnable) {
    var prov = document.getElementById("apiProviderSel").value || "deepseek";
    var p = (global.IELTSJudge && global.IELTSJudge.PROVIDERS && global.IELTSJudge.PROVIDERS[prov]) || { baseUrl: "", defaultModel: "deepseek-flash" };
    var cur = global.IELTSJudge ? global.IELTSJudge.loadConfig() : { enabled: false };
    return {
      enabled: typeof forceEnable === "boolean" ? forceEnable : !!cur.enabled,
      provider: prov,
      apiKey: document.getElementById("apiKeyInp").value.trim(),
      baseUrl: prov === "gemini" ? "" : (document.getElementById("apiBaseUrlInp").value.trim() || p.baseUrl),
      model: document.getElementById("apiModelInp").value.trim() || p.defaultModel
    };
  }

  function initApiModal() {
    var openBtn = document.getElementById("lexApiBtn");
    var closeBtn = document.getElementById("apiModalClose");
    var modal = document.getElementById("lexApiModal");
    var provSel = document.getElementById("apiProviderSel");
    var saveBtn = document.getElementById("apiSaveBtn");
    var testBtn = document.getElementById("apiTestBtn");
    var clearBtn = document.getElementById("apiClearBtn");
    var pauseBtn = document.getElementById("lexAiPauseBtn");

    if (openBtn) openBtn.addEventListener("click", openApiModal);
    if (closeBtn) closeBtn.addEventListener("click", closeApiModal);
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeApiModal();
      });
    }
    if (provSel) {
      provSel.addEventListener("change", function () {
        applyProviderPresetsToModal(provSel.value, true);
      });
    }
    if (pauseBtn) {
      pauseBtn.addEventListener("click", function () {
        if (!global.IELTSJudge) return;
        var stEl = document.getElementById("apiTestStatus");
        if (global.IELTSJudge.isAiActive()) {
          global.IELTSJudge.saveConfig({ enabled: false });
          if (stEl) stEl.textContent = "AI Judge paused (your key is kept locally). Click Resume AI anytime.";
          syncLexPowerBar();
          renderHeaderTelemetry();
          toast("AI Judge paused.");
        } else {
          var cfg = readApiModalForm(true);
          if (!cfg.apiKey) return;
          global.IELTSJudge.saveConfig(cfg);
          if (stEl) stEl.textContent = "Resuming & verifying connection...";
          global.IELTSJudge.testConnection(cfg).then(function (res) {
            if (!res.ok) global.IELTSJudge.saveConfig({ enabled: false });
            if (stEl) stEl.textContent = res.ok ? "AI Judge is now Active across Lexicon, Writing & Speaking." : res.message;
            syncLexPowerBar();
            renderHeaderTelemetry();
          });
        }
      });
    }
    if (saveBtn) {
      saveBtn.addEventListener("click", function () {
        if (!global.IELTSJudge) return;
        var formCfg = readApiModalForm(true);
        var stEl = document.getElementById("apiTestStatus");

        if (!formCfg.apiKey) {
          global.IELTSJudge.saveConfig(Object.assign({}, formCfg, { enabled: false }));
          if (stEl) stEl.textContent = "Paste an API key first to enable AI Judge.";
          syncLexPowerBar();
          renderHeaderTelemetry();
          return;
        }

        global.IELTSJudge.saveConfig(formCfg);
        renderHeaderTelemetry();

        // Automatically verify & switch Online!
        saveBtn.disabled = true;
        saveBtn.textContent = "Verifying...";
        if (stEl) stEl.textContent = "Verifying live connection & enabling...";
        global.IELTSJudge.testConnection(formCfg).then(function (res) {
          saveBtn.disabled = false;
          saveBtn.textContent = "Save & Enable";
          if (!res.ok) {
            global.IELTSJudge.saveConfig({ enabled: false });
            if (stEl) stEl.textContent = res.message;
          } else {
            if (stEl) stEl.textContent = "Connected & Enabled — AI Judge is now On across Lexicon, Writing & Speaking.";
          }
          syncLexPowerBar();
          renderHeaderTelemetry();
          toast(res.ok ? "Connected & Enabled — AI Judge is now On." : "Connection failed — AI Judge remains Offline.");
        });
      });
    }
    if (testBtn) {
      testBtn.addEventListener("click", function () {
        if (!global.IELTSJudge) return;
        var formCfg = readApiModalForm();
        global.IELTSJudge.saveConfig(formCfg);
        renderHeaderTelemetry();
        var stEl = document.getElementById("apiTestStatus");
        testBtn.disabled = true;
        testBtn.textContent = "Testing...";
        if (stEl) stEl.textContent = "Testing live connection...";
        global.IELTSJudge.testConnection(formCfg).then(function (res) {
          testBtn.disabled = false;
          testBtn.textContent = "Test Connection";
          if (stEl) {
            if (res.ok && !global.IELTSJudge.isAiActive()) {
              stEl.textContent = res.message + " Click 'Save & Enable' to turn AI Judge On.";
            } else {
              stEl.textContent = res.message;
            }
          }
          syncLexPowerBar();
          renderHeaderTelemetry();
        });
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        if (!global.IELTSJudge) return;
        global.IELTSJudge.clearKey();
        document.getElementById("apiKeyInp").value = "";
        syncLexPowerBar();
        document.getElementById("apiTestStatus").textContent = "API key cleared. Switched to Smart Offline Fallback.";
        renderHeaderTelemetry();
      });
    }
  }

  /* ========================================================================
     6. View & Episode Navigation
     ======================================================================== */
  function setView(viewName) {
    activeView = viewName;
    document.querySelectorAll("[data-lex-view]").forEach(function (btn) {
      var isAct = btn.getAttribute("data-lex-view") === viewName;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", isAct ? "true" : "false");
    });
    try {
      if (global.dispatchEvent && typeof CustomEvent === "function") {
        global.dispatchEvent(new CustomEvent("ielts-lex-view-change", { detail: { view: viewName } }));
      }
    } catch (e) {}
    ["studio", "grammar", "review", "advanced"].forEach(function (v) {
      var panel = document.getElementById("lex-panel-" + v);
      if (panel) panel.classList.toggle("active", v === viewName);
    });
    if (viewName === "studio") renderStudio();
    else if (viewName === "grammar") renderGrammarLab();
    else if (viewName === "review") renderReviewHub();
    else if (viewName === "advanced") renderAdvancedGrammar();
  }

  function selectEpisode(epId, targetLexId, targetStage) {
    if (!EP_MAP[epId]) return;
    activeEpId = epId;
    var ep = EP_MAP[epId];
    activeLexId = targetLexId && LEX_MAP[targetLexId] && LEX_MAP[targetLexId]._epId === epId
      ? targetLexId
      : ep.lexemes[0].id;
    activeStage = targetStage || "read";
    activeChainFilter = null;
    cnUnlockedForLexId = null;
    closeFloatOverlay();
    var st = loadState();
    st.lastEpId = epId;
    saveState(st);
    if (activeView !== "studio") setView("studio");
    else renderStudio();
  }

  function selectLexeme(lexId) {
    var lx = LEX_MAP[lexId];
    if (!lx) return;
    if (lx._epId !== activeEpId) {
      selectEpisode(lx._epId, lexId, "read");
      return;
    }
    if (activeLexId !== lexId) {
      activeLexId = lexId;
      cnUnlockedForLexId = null;
      closeFloatOverlay();
    }
    if (activeStage !== "read") {
      activeStage = "read";
      renderStudio();
    } else {
      renderPassageTokens();
      renderFocusCard();
      syncOutboundPracticeLink();
    }
  }

  function getNextEpisodeId(curId) {
    var idx = ALL_EPISODES.findIndex(function (e) { return e.id === curId; });
    return idx === -1 ? ALL_EPISODES[0].id : ALL_EPISODES[(idx + 1) % ALL_EPISODES.length].id;
  }

  /* ========================================================================
     7. View 1: Context Studio (2-Surface Rule + 3-Path Word Lifecycle)
     ======================================================================== */
  function buildMasteryRingSvg(learned, activeTargets) {
    var pct = activeTargets > 0 ? Math.round((learned / activeTargets) * 100) : 100;
    var r = 14;
    var circ = 2 * Math.PI * r;
    var offset = circ * (1 - pct / 100);
    return (
      '<div class="lex-ring-wrap" title="' + learned + ' of ' + activeTargets + ' active targets learned (excludes Already Known)">' +
        '<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">' +
          '<circle cx="18" cy="18" r="' + r + '" fill="none" stroke="#E6E3DC" stroke-width="3.2"></circle>' +
          '<circle cx="18" cy="18" r="' + r + '" fill="none" stroke="#146C4E" stroke-width="3.2" stroke-linecap="round" ' +
            'stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + offset.toFixed(1) + '" transform="rotate(-90 18 18)"></circle>' +
        '</svg>' +
        '<span class="lex-ring-txt">' + learned + '/' + activeTargets + '</span>' +
      '</div>'
    );
  }

  function isSolvedStatus(statusStr) {
    return statusStr === "learned" || statusStr === "known";
  }

  function getUnsolvedLexemes(ep, st) {
    return ep.lexemes.filter(function (lx) {
      return !isSolvedStatus(getStatus(st, lx.id));
    });
  }

  function findNextUnsolved(ep, st, afterLexId) {
    var curIdx = ep.lexemes.findIndex(function (x) { return x.id === afterLexId; });
    if (curIdx === -1) curIdx = 0;
    var n = ep.lexemes.length;
    for (var step = 1; step <= n; step++) {
      var cand = ep.lexemes[(curIdx + step) % n];
      if (!isSolvedStatus(getStatus(st, cand.id))) return cand;
    }
    return null;
  }

  function getEpisodeCounts(ep, st) {
    var learned = 0;
    var known = 0;
    ep.lexemes.forEach(function (lx) {
      var s = getStatus(st, lx.id);
      if (s === "learned") learned += 1;
      else if (s === "known") known += 1;
    });
    return {
      learned: learned,
      known: known,
      triaged: learned + known,
      totalTerms: ep.lexemes.length,
      unsolved: Math.max(0, ep.lexemes.length - learned - known),
      activeTargets: Math.max(0, ep.lexemes.length - known)
    };
  }

  function getEpisodeCompletion(ep, st) {
    var cnt = getEpisodeCounts(ep, st);
    var stage1Done = cnt.totalTerms > 0 && cnt.triaged === cnt.totalTerms;
    var clozeRec = st.clozeDone[ep.id];
    var clozeScore = clozeRec ? (Number(clozeRec.score) || 0) : 0;
    var clozeTotal = ep.cloze.length;
    var stage2Done = clozeTotal > 0 && clozeScore >= clozeTotal;
    var dc = st.drillsCleared[ep.id] || {};
    var drillsDone = (dc.slip ? 1 : 0) + (dc.upgrade ? 1 : 0);
    var stage3Done = !!(dc.slip && dc.upgrade);
    var stagesDone = (stage1Done ? 1 : 0) + (stage2Done ? 1 : 0) + (stage3Done ? 1 : 0);
    var episodeCleared = stage1Done && stage2Done && stage3Done;
    var remaining = [];
    if (!stage1Done) remaining.push({ stage: "read", label: "Stage 1 (" + cnt.triaged + "/" + cnt.totalTerms + ")" });
    if (!stage2Done) remaining.push({ stage: "cloze", label: "Stage 2 (" + clozeScore + "/" + clozeTotal + ")" });
    if (!stage3Done) remaining.push({ stage: "rewrite", label: "Stage 3 (" + drillsDone + "/2)" });
    return {
      cnt: cnt,
      stage1Done: stage1Done,
      stage2Done: stage2Done,
      stage3Done: stage3Done,
      clozeScore: clozeScore,
      clozeTotal: clozeTotal,
      drillsDone: drillsDone,
      stagesDone: stagesDone,
      episodeCleared: episodeCleared,
      remaining: remaining
    };
  }

  function formatPracticeStarBtnContent(lexId, isStar, isKnown) {
    var lx = LEX_MAP[lexId];
    var hw = lx ? lx.headword : lexId;
    if (isStar) return "★ Starred '" + hw + "' for Review";
    return "☆ Star '" + hw + "' for Review" + (isKnown ? " (Rescues from Known)" : "");
  }

  function renderPracticeStarBarHtml(lexId, isMissed, st) {
    var lx = LEX_MAP[lexId];
    if (!lx) return "";
    var isStar = !!(st && st.starred && st.starred[lexId]);
    var isKnown = getStatus(st, lexId) === "known";
    var cls = "lex-star-inline-btn" + (isStar ? " is-starred" : (isMissed ? " is-missed-cta" : ""));
    return (
      '<div class="lex-mistake-bar">' +
        '<div class="lex-mistake-bar-actions">' +
          '<button type="button" class="' + cls + '" data-practice-star="' + esc(lexId) + '" data-missed="' + (isMissed ? "1" : "0") + '">' +
            esc(formatPracticeStarBtnContent(lexId, isStar, isKnown)) +
          '</button>' +
          '<button type="button" class="lex-peek-inline-btn" data-practice-peek="' + esc(lexId) + '">Quick-Peek Frame</button>' +
        '</div>' +
      '</div>'
    );
  }

  function renderMultiTermStarBarHtml(lexIds, isMissed, st, headingText) {
    var valid = (lexIds || []).filter(function (id) { return !!LEX_MAP[id]; });
    if (!valid.length) return "";
    var units = valid.map(function (id) {
      var lx = LEX_MAP[id];
      var isStar = !!(st && st.starred && st.starred[id]);
      var isKnown = getStatus(st, id) === "known";
      var cls = "lex-star-inline-btn" + (isStar ? " is-starred" : (isMissed ? " is-missed-cta" : ""));
      return (
        '<span class="lex-practice-term-unit">' +
          '<button type="button" class="' + cls + '" data-practice-star="' + esc(id) + '" data-missed="' + (isMissed ? "1" : "0") + '" data-compact="1">' +
            esc(isStar ? ("★ " + lx.headword) : ("☆ Star '" + lx.headword + "'" + (isKnown ? " (Known)" : ""))) +
          '</button>' +
          '<button type="button" class="lex-peek-inline-btn" data-practice-peek="' + esc(id) + '" title="Quick-Peek Frame">Peek</button>' +
        '</span>'
      );
    }).join("");
    return (
      '<div class="lex-practice-terms-bar">' +
        '<div class="lex-field-label">' + esc(headingText || "Pin Any Missed Frame Directly to Review Hub") + '</div>' +
        '<div class="lex-practice-terms-row">' + units + '</div>' +
      '</div>'
    );
  }

  function syncPracticeStarButtonsInDom(lexId) {
    var st = loadState();
    var isStar = !!st.starred[lexId];
    var isKnown = getStatus(st, lexId) === "known";
    var lx = LEX_MAP[lexId];
    document.querySelectorAll('[data-practice-star="' + lexId + '"]').forEach(function (btn) {
      var isMissed = btn.getAttribute("data-missed") === "1";
      var isCompact = btn.getAttribute("data-compact") === "1";
      btn.classList.toggle("is-starred", isStar);
      btn.classList.toggle("is-missed-cta", !isStar && isMissed);
      if (isCompact && lx) {
        btn.textContent = isStar ? ("★ " + lx.headword) : ("☆ Star '" + lx.headword + "'" + (isKnown ? " (Known)" : ""));
      } else {
        btn.textContent = formatPracticeStarBtnContent(lexId, isStar, isKnown);
      }
    });
  }

  function bindPracticeStarAndPeek(container) {
    if (!container) return;
    container.querySelectorAll("[data-practice-star]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lexId = btn.getAttribute("data-practice-star");
        toggleStarFromPractice(lexId);
        syncPracticeStarButtonsInDom(lexId);
        renderHeaderTelemetry();
        // Refresh top episode bar counts cleanly without touching #lexStageBody inputs or scroll!
        if (activeView === "studio") {
          renderFoldableContextBar();
          renderEpisodeWorkStrip();
        }
      });
    });
    container.querySelectorAll("[data-practice-peek]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openFloatPeek(btn.getAttribute("data-practice-peek"));
      });
    });
  }

  function buildOutboundExamLink(ep) {
    var raw = String((ep && ep.ieltsLink) || "writing.html#practice");
    var hashIdx = raw.indexOf("#");
    var base = hashIdx === -1 ? raw : raw.slice(0, hashIdx);
    var hashPart = hashIdx === -1 ? "" : raw.slice(hashIdx);
    var sep = base.indexOf("?") === -1 ? "?" : "&";
    var epLabel = ep._series.code + " · E" + ep.epNum;
    var qs =
      "from=lexicon" +
      "&ep=" + encodeURIComponent(ep.id) +
      "&stage=" + encodeURIComponent(activeStage || "read") +
      "&lex=" + encodeURIComponent(activeLexId || "") +
      "&label=" + encodeURIComponent(epLabel);
    return base + sep + qs + hashPart;
  }

  function saveEpisodeTransferSnapshot(ep) {
    if (!ep) return;
    try {
      var payload = {
        epId: ep.id,
        epTitle: ep.title,
        epLabel: ep._series.code + " · E" + ep.epNum,
        href: "lexicon.html?ep=" + encodeURIComponent(ep.id),
        words: (ep.lexemes || []).map(function (lx) {
          return {
            id: lx.id,
            headword: lx.headword,
            forms: [lx.headword].concat(Array.isArray(lx.wordFamily) ? lx.wordFamily : [])
          };
        })
      };
      global.localStorage.setItem("ielts_lexicon_active_transfer_v1", JSON.stringify(payload));
    } catch (e) {}
  }

  function syncOutboundPracticeLink() {
    var link = document.getElementById("lexOutboundPracticeLink");
    var ep = EP_MAP[activeEpId];
    if (link && ep) {
      link.setAttribute("href", buildOutboundExamLink(ep));
      saveEpisodeTransferSnapshot(ep);
    }
  }

  function renderInlineStageDots(comp) {
    return (
      '<span class="lex-inline-dots" aria-label="' + comp.stagesDone + ' of 3 stages complete">' +
        '<span class="lex-inline-dot' + (comp.stage1Done ? " done" : "") + '" title="Stage 1: Read &amp; Curate"></span>' +
        '<span class="lex-inline-dot' + (comp.stage2Done ? " done" : "") + '" title="Stage 2: Context Cloze"></span>' +
        '<span class="lex-inline-dot' + (comp.stage3Done ? " done" : "") + '" title="Stage 3: Grammar-in-Action"></span>' +
      '</span>'
    );
  }

  function renderEpisodeStagePips(ec) {
    var stages = [
      { key: "S1", done: ec.stage1Done, title: "Stage 1: Read & Curate" },
      { key: "S2", done: ec.stage2Done, title: "Stage 2: Context Cloze" },
      { key: "S3", done: ec.stage3Done, title: "Stage 3: Grammar-in-Action" }
    ];
    return (
      '<div class="lex-ep-stages" aria-label="Stage completion: ' + ec.stagesDone + ' of 3">' +
        stages.map(function (s) {
          return (
            '<span class="lex-ep-stage-seg' + (s.done ? " done" : "") + '" title="' + esc(s.title + (s.done ? " (Done)" : "")) + '">' +
              '<i class="lex-ep-stage-bar"></i>' +
              '<span class="lex-ep-stage-lbl">' + s.key + (s.done ? " ✓" : "") + '</span>' +
            '</span>'
          );
        }).join("") +
      '</div>'
    );
  }

  function goToStage(nextStage) {
    activeStage = nextStage;
    renderEpisodeWorkStrip();
    renderEpisodeStage();
    syncOutboundPracticeLink();
    var head = document.getElementById("lexEpisodeHead");
    if (head && typeof head.scrollIntoView === "function") {
      head.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function renderFoldableContextBar() {
    var ep = EP_MAP[activeEpId];
    var activeSeries = ep._series;
    var mount = document.getElementById("lexSeriesNav");
    if (!mount) return;
    var st = loadState();
    var comp = getEpisodeCompletion(ep, st);
    var cnt = comp.cnt;

    var barHtml =
      '<div class="lex-switcher-bar">' +
        '<div class="lex-switcher-left">' +
          buildMasteryRingSvg(comp.stagesDone, 3) +
          '<div>' +
            '<div class="lex-meta-inline">' +
              '<span class="meta-src meta-' + esc(ep.sourceType) + '">' + esc(ep.sourceBadge) + '</span>' +
              '<span class="meta-dot">&middot;</span>' +
              '<span>' + esc(activeSeries.code + " · E" + ep.epNum + " of " + activeSeries.episodes.length) + '</span>' +
              '<span class="meta-dot">&middot;</span>' +
              renderInlineStageDots(comp) +
              '<span class="' + (comp.episodeCleared ? "lex-stages-done-txt" : "") + '">' + comp.stagesDone + '/3 stages</span>' +
              (cnt.known > 0 ? '<span class="meta-dot">&middot;</span><span>' + cnt.known + ' dissolved</span>' : "") +
            '</div>' +
            '<h2 class="lex-bar-title">' + esc(ep.title) + '</h2>' +
          '</div>' +
        '</div>' +
        '<div class="lex-switcher-actions">' +
          '<button type="button" class="btn btn-outline btn-sm' + (st.prefs.soundOn ? " active" : "") + '" id="lexSoundToggle" title="Toggle completion chime">' + (st.prefs.soundOn ? "Sound: On" : "Sound: Off") + '</button>' +
          '<button type="button" class="btn btn-outline btn-sm' + (pickerOpen ? " is-open" : "") + '" id="lexTogglePickerBtn" aria-expanded="' + (pickerOpen ? "true" : "false") + '">' +
            '<span>' + (pickerOpen ? "Fold Library" : "Switch Series / Episode") + '</span> ' + SVG_CHEVRON +
          '</button>' +
          '<a class="btn btn-outline btn-sm" id="lexOutboundPracticeLink" href="' + esc(buildOutboundExamLink(ep)) + '" title="Open timed exam desk (includes a Back button to return to this episode)">' + esc(ep.ieltsLinkLabel) + ' ' + SVG_ARROW + '</a>' +
        '</div>' +
      '</div>';

    var drawerHtml = "";
    if (pickerOpen) {
      var seriesHtml = MERGED_SERIES.map(function (ser) {
        var isAct = ser.id === activeSeries.id;
        var clearedEps = ser.episodes.filter(function (e) { return getEpisodeCompletion(e, st).episodeCleared; }).length;
        var allCleared = clearedEps === ser.episodes.length && ser.episodes.length > 0;
        var segsHtml = ser.episodes.map(function (e) {
          var c = getEpisodeCompletion(e, st);
          var cls = c.episodeCleared ? " done" : (c.stagesDone > 0 ? " partial" : "");
          return '<span class="lex-series-seg' + cls + '" title="' + esc("E" + e.epNum + ": " + c.stagesDone + "/3 stages") + '"></span>';
        }).join("");
        return (
          '<button type="button" class="lex-series-btn' + (isAct ? " active" : "") + (allCleared ? " all-cleared" : "") + '" data-series-id="' + esc(ser.id) + '">' +
            '<span class="lex-series-kicker">' + esc(ser.code) + ' &middot; ' + clearedEps + '/' + ser.episodes.length + ' cleared</span>' +
            '<span class="lex-series-title">' + esc(ser.title) + '</span>' +
            '<span class="lex-series-bars" aria-hidden="true">' + segsHtml + '</span>' +
          '</button>'
        );
      }).join("");

      var ieltsCnt = ALL_EPISODES.filter(function (e) { return e.sourceType === "ielts"; }).length;
      var wsCnt = ALL_EPISODES.filter(function (e) { return e.sourceType === "workspace"; }).length;
      var bkCnt = ALL_EPISODES.filter(function (e) { return e.sourceType === "books"; }).length;
      var srcFilters = [
        { id: "all", label: "Active Series (" + activeSeries.episodes.length + ")" },
        { id: "ielts", label: "IELTS Core (" + ieltsCnt + ")" },
        { id: "workspace", label: "Business & Finance (" + wsCnt + ")" },
        { id: "books", label: "Book Classics (" + bkCnt + ")" }
      ];
      var srcHtml = srcFilters.map(function (sf) {
        return '<button type="button" class="group-tab' + (sourceFilter === sf.id ? " active" : "") + '" data-src-filter="' + sf.id + '">' + esc(sf.label) + '</button>';
      }).join("");

      var epsToShow = sourceFilter === "all"
        ? activeSeries.episodes
        : ALL_EPISODES.filter(function (e) { return e.sourceType === sourceFilter; });

      var epHtml = epsToShow.map(function (item) {
        var isAct = item.id === activeEpId;
        var ec = getEpisodeCompletion(item, st);
        var isCleared = ec.episodeCleared;
        return (
          '<button type="button" class="lex-ep-pill' + (isAct ? " active" : "") + (isCleared ? " cleared" : "") + '" data-ep-id="' + esc(item.id) + '">' +
            '<div class="lex-ep-pill-top">' +
              '<span class="meta-src meta-' + esc(item.sourceType) + '">' + esc(item.sourceBadge) + '</span>' +
              '<span class="lex-ep-meta">' + (isCleared ? "CLEARED · " : "") + ec.stagesDone + '/3</span>' +
            '</div>' +
            '<div class="lex-ep-pill-title">' + esc(item._series.code + " · E" + item.epNum + ": " + item.title) + '</div>' +
            renderEpisodeStagePips(ec) +
          '</button>'
        );
      }).join("");

      drawerHtml =
        '<div class="lex-picker-drawer">' +
          '<div class="lex-series-row">' + seriesHtml + '</div>' +
          '<div class="lex-filter-strip">' +
            '<span class="lex-filter-label">Corpus Filter</span>' +
            '<div class="group-tabs" role="tablist" aria-label="Filter episodes by source">' + srcHtml + '</div>' +
          '</div>' +
          '<div class="lex-ep-grid">' + epHtml + '</div>' +
        '</div>';
    }

    mount.innerHTML = barHtml + drawerHtml;
    saveEpisodeTransferSnapshot(ep);

    var outLink = document.getElementById("lexOutboundPracticeLink");
    if (outLink) {
      outLink.addEventListener("click", function () { saveEpisodeTransferSnapshot(ep); });
    }
    var soundBtn = document.getElementById("lexSoundToggle");
    if (soundBtn) {
      soundBtn.addEventListener("click", function () {
        var cur = loadState();
        cur.prefs.soundOn = !cur.prefs.soundOn;
        saveState(cur);
        renderHeaderTelemetry();
        if (cur.prefs.soundOn) playChime("slice");
      });
    }

    var toggleBtn = document.getElementById("lexTogglePickerBtn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        pickerOpen = !pickerOpen;
        var cur = loadState();
        cur.prefs.pickerOpen = pickerOpen;
        saveState(cur);
        renderFoldableContextBar();
      });
    }
    mount.querySelectorAll("[data-series-id]").forEach(function (b) {
      b.addEventListener("click", function () {
        var sid = b.getAttribute("data-series-id");
        sourceFilter = "all";
        if (SERIES_MAP[sid] && SERIES_MAP[sid].episodes.length) {
          selectEpisode(SERIES_MAP[sid].episodes[0].id);
        }
      });
    });
    mount.querySelectorAll("[data-src-filter]").forEach(function (b) {
      b.addEventListener("click", function () { sourceFilter = b.getAttribute("data-src-filter"); renderFoldableContextBar(); });
    });
    mount.querySelectorAll("[data-ep-id]").forEach(function (b) {
      b.addEventListener("click", function () { selectEpisode(b.getAttribute("data-ep-id")); });
    });
  }

  function renderEpisodeWorkStrip() {
    var ep = EP_MAP[activeEpId];
    var st = loadState();
    var mount = document.getElementById("lexEpisodeHead");
    if (!mount) return;

    var comp = getEpisodeCompletion(ep, st);

    // Natural inline Theme Flow reading like a connected argument
    var chainHtml =
      '<span class="lex-chain-label">Theme Flow:</span>' +
      ep.logicChain.map(function (step, i) {
        var isFiltered = activeChainFilter === i;
        var lx = LEX_MAP[activeLexId];
        var isCurrent = activeChainFilter === null && activeStage === "read" && lx && lx.chainStep === i;
        return (
          '<button type="button" class="lex-chain-btn' + (isFiltered ? " filtered" : (isCurrent ? " current" : "")) + '" data-chain-step="' + i + '" aria-pressed="' + (isFiltered ? "true" : "false") + '" title="Click to highlight only this stage\'s terms in the passage">' +
            esc(step) +
          '</button>'
        );
      }).join('<span class="lex-chain-arrow" aria-hidden="true">&rarr;</span>');

    var stageBtns = [
      { id: "read", done: comp.stage1Done, label: "Stage 1: Read & Curate (" + comp.cnt.triaged + "/" + comp.cnt.totalTerms + ")" + (comp.stage1Done ? " ✓" : "") },
      { id: "cloze", done: comp.stage2Done, label: "Stage 2: Context Cloze (" + comp.clozeScore + "/" + comp.clozeTotal + ")" + (comp.stage2Done ? " ✓" : "") },
      { id: "rewrite", done: comp.stage3Done, label: "Stage 3: Grammar-in-Action (" + comp.drillsDone + "/2)" + (comp.stage3Done ? " ✓" : "") }
    ].map(function (sb) {
      return (
        '<button type="button" class="lex-stage-btn' + (activeStage === sb.id ? " active" : "") + (sb.done ? " is-done" : "") + '" data-stage="' + sb.id + '">' +
          '<span class="lex-stage-dot" aria-hidden="true"></span>' +
          '<span>' + esc(sb.label) + '</span>' +
        '</button>'
      );
    }).join("");

    // EPISODE CLEARED celebration appears ONLY after ALL 3 stages are complete!
    var victoryHtml = comp.episodeCleared
      ? (
        '<div class="lex-victory-banner">' +
          '<div><span class="lex-victory-seal">EPISODE CLEARED</span> <strong>All 3 stages complete (Stage 1 triaged · Stage 2 ' + comp.clozeScore + '/' + comp.clozeTotal + ' · Stage 3 2/2).</strong></div>' +
          '<button type="button" class="btn btn-emerald btn-sm" id="lexNextEpBtn">Next Episode ' + SVG_ARROW + '</button>' +
        '</div>'
      )
      : "";

    mount.innerHTML =
      victoryHtml +
      '<div class="lex-work-strip">' +
        '<div class="lex-stage-bar" role="tablist" aria-label="Episode learning stage">' + stageBtns + '</div>' +
        (themeFlowOpen ? ('<div class="lex-chain-bar" aria-label="Filter passage terms by logical argument stage">' + chainHtml + '</div>') : "") +
      '</div>';

    mount.querySelectorAll("[data-stage]").forEach(function (b) {
      b.addEventListener("click", function () {
        activeStage = b.getAttribute("data-stage");
        renderEpisodeWorkStrip();
        renderEpisodeStage();
        syncOutboundPracticeLink();
      });
    });

    mount.querySelectorAll("[data-chain-step]").forEach(function (b) {
      b.addEventListener("click", function () {
        var stepIdx = Number(b.getAttribute("data-chain-step"));
        activeChainFilter = activeChainFilter === stepIdx ? null : stepIdx;
        if (activeStage !== "read") activeStage = "read";
        renderEpisodeWorkStrip();
        renderPassageTokens();
      });
    });

    var nextEpBtn = document.getElementById("lexNextEpBtn");
    if (nextEpBtn) nextEpBtn.addEventListener("click", function () { selectEpisode(getNextEpisodeId(ep.id)); });
  }

  function renderPassageHtml(ep, st) {
    var showKnown = !!st.prefs.showKnown;
    return ep.passage.replace(/\{\{([a-z0-9_]+)\|([^}]+)\}\}/g, function (_, lexId, surface) {
      var lx = LEX_MAP[lexId];
      if (!lx) return esc(surface);
      var status = getStatus(st, lexId);
      var isSel = lexId === activeLexId;
      var isStar = !!st.starred[lexId];
      var chainDim = activeChainFilter !== null && lx.chainStep !== activeChainFilter;

      // Path 1: Already Known -> Dissolved to plain normal body text unless Show Known is on!
      if (status === "known" && !showKnown) {
        return '<span class="lex-known-plain" data-known-id="' + esc(lexId) + '">' + esc(surface) + '</span>';
      }
      var cls = "lex-token status-" + (status === "known" ? "known-restored" : status) +
        (isSel ? " selected" : "") +
        (isStar ? " starred" : "") +
        (chainDim ? " chain-dim" : "");
      return (
        '<button type="button" class="' + cls + '" data-lex-id="' + esc(lexId) + '" aria-pressed="' + (isSel ? "true" : "false") + '">' +
          esc(surface) +
        '</button>'
      );
    });
  }

  function renderPassageTokens() {
    var ep = EP_MAP[activeEpId];
    var st = loadState();
    var pBox = document.getElementById("lexPassageBody");
    if (!pBox) return;
    pBox.innerHTML = renderPassageHtml(ep, st);
    pBox.querySelectorAll("[data-lex-id]").forEach(function (tok) {
      tok.addEventListener("click", function () { selectLexeme(tok.getAttribute("data-lex-id")); });
    });

    var strip = document.getElementById("lexTermStrip");
    if (strip) {
      var showKnown = !!st.prefs.showKnown;
      strip.innerHTML = ep.lexemes.map(function (item) {
        var status = getStatus(st, item.id);
        if (status === "known" && !showKnown) return "";
        var isSel = item.id === activeLexId;
        var starMark = st.starred[item.id] ? " ★" : "";
        var learnedMark = status === "learned" ? " ✓" : "";
        return (
          '<button type="button" class="lex-mini-chip status-' + status + (isSel ? " selected" : "") + '" data-strip-lex="' + esc(item.id) + '">' +
            esc(item.headword) + learnedMark + starMark +
          '</button>'
        );
      }).join("");
      strip.querySelectorAll("[data-strip-lex]").forEach(function (b) {
        b.addEventListener("click", function () { selectLexeme(b.getAttribute("data-strip-lex")); });
      });
    }
  }

  function renderFocusCard() {
    var lx = LEX_MAP[activeLexId];
    var ep = EP_MAP[activeEpId];
    var mount = document.getElementById("lexFocusCard");
    if (!lx || !mount) return;

    var st = loadState();
    var curStatus = getStatus(st, lx.id);
    var isStarred = !!st.starred[lx.id];
    var srsRec = st.srs[lx.id];
    var gTag = TAG_MAP[lx.grammarTag] || { label: lx.grammarTag };
    var tierLabel = lx.utilityTier === "core" ? "Core Transfer" : "Topic Specific";
    var isCnOpen = cnUnlockedForLexId === lx.id;

    // 2-Surface Rule: Collocations & Word Family are BORDERLESS flat text (zero pill borders!)
    var collHtml = lx.collocations.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('<span class="meta-dot">&middot;</span>');
    var famHtml = lx.wordFamily.map(function (f) { return '<span>' + esc(f) + '</span>'; }).join('<span class="meta-dot">&middot;</span>');

    // Clickable Semantic Links open a Floating Window with Go Back (NEVER expand right column or teleport!)
    var relHtml = (lx.relatedIds || []).map(function (rid) {
      var target = LEX_MAP[rid];
      if (!target) return "";
      var sameEp = target._epId === ep.id;
      var badge = sameEp ? "Same context" : (target._series.code + " · E" + target._ep.epNum);
      return (
        '<button type="button" class="lex-rel-btn" data-peek-lex="' + esc(rid) + '">' +
          '<strong>' + esc(target.headword) + '</strong>' +
          '<span>' + esc(badge) + '</span>' +
        '</button>'
      );
    }).join("");

    var recycledHtml = lx.recycledNote
      ? '<div class="lex-recycled-note">' + esc(lx.recycledNote) + '</div>'
      : "";

    var prevIdx = (lx._idx - 1 + ep.lexemes.length) % ep.lexemes.length;
    var unsolvedList = getUnsolvedLexemes(ep, st);
    var stage1Complete = unsolvedList.length === 0;
    var rightFooterBtnHtml = stage1Complete
      ? '<button type="button" class="btn btn-emerald btn-sm" id="lexGoStage2Btn">Move to Stage 2 ' + SVG_ARROW + '</button>'
      : '<button type="button" class="btn btn-outline btn-sm" id="lexNextBtn">Next Term &rarr;</button>';

    mount.innerHTML =
      '<div class="lex-focus-top">' +
        '<div>' +
          '<div class="lex-meta-inline">' +
            '<span class="meta-pos">' + esc(lx.pos) + '</span>' +
            '<span class="meta-dot">&middot;</span>' +
            '<span class="meta-gram">' + esc(gTag.label) + '</span>' +
            '<span class="meta-dot">&middot;</span>' +
            '<span class="meta-tier tier-' + esc(lx.utilityTier) + '">' + esc(tierLabel) + '</span>' +
            (srsRec && curStatus !== "known" ? '<span class="meta-dot">&middot;</span><span class="meta-srs">Box ' + srsRec.box + ' (' + esc(formatDueLabel(srsRec)) + ')</span>' : "") +
          '</div>' +
          '<h3 class="lex-focus-word">' + esc(lx.headword) + '</h3>' +
        '</div>' +
        '<button type="button" class="btn btn-outline btn-sm" id="lexSpeakBtn" title="Pronounce term">' +
          SVG_VOLUME + ' <span>Pronounce</span>' +
        '</button>' +
      '</div>' +
      recycledHtml +
      '<div class="lex-action-bar" aria-label="3-path word lifecycle actions">' +
        '<button type="button" class="btn ' + (curStatus === "learned" ? "btn-outline is-learned-btn" : "btn-emerald") + ' btn-sm" id="lexLearnBtn">' +
          SVG_CHECK + ' <span>' + (curStatus === "learned" ? "In Review (SRS) ✓" : "Learn &amp; Review") + '</span>' +
        '</button>' +
        '<button type="button" class="btn btn-outline btn-sm' + (curStatus === "known" ? " is-known-btn" : "") + '" id="lexKnownBtn" title="Dissolve into plain text; recoverable anytime">' +
          SVG_DISSOLVE + ' <span>' + (curStatus === "known" ? "Restore Word" : "Already Know") + '</span>' +
        '</button>' +
        '<button type="button" class="btn btn-outline btn-sm' + (isStarred ? " is-starred" : "") + '" id="lexStarBtn">' +
          (isStarred ? SVG_STAR_FILL : SVG_STAR) + ' <span>' + (isStarred ? "Priority ★" : "Priority") + '</span>' +
        '</button>' +
      '</div>' +
      '<div class="lex-block">' +
        '<div class="lex-field-label">English Definition (In Context)</div>' +
        '<p class="lex-en-def">' + esc(lx.enDef) + '</p>' +
      '</div>' +
      '<div class="lex-hook-box">' +
        '<div class="lex-field-label">Grammar Hook &amp; Frame</div>' +
        '<p>' + esc(lx.grammarHook) + '</p>' +
      '</div>' +
      '<div class="lex-block">' +
        '<div class="lex-field-label">Model Transfer Sentence</div>' +
        '<p class="lex-example">' + esc(lx.nativeExample) + '</p>' +
      '</div>' +
      '<details class="lex-fold-meta" id="lexFoldCollocations">' +
        '<summary><span>Collocations <small>(' + lx.collocations.length + ')</small></span><span class="lex-fold-chev">&#9662;</span></summary>' +
        '<div class="lex-fold-meta-body"><div class="lex-static-list">' + collHtml + '</div></div>' +
      '</details>' +
      '<details class="lex-fold-meta" id="lexFoldFamily">' +
        '<summary><span>Word Family <small>(' + lx.wordFamily.length + ')</small></span><span class="lex-fold-chev">&#9662;</span></summary>' +
        '<div class="lex-fold-meta-body"><div class="lex-static-list mono">' + famHtml + '</div></div>' +
      '</details>' +
      '<div class="lex-block">' +
        '<div class="lex-field-label">Semantic &amp; Cross-Episode Links (Floating Quick-Peek)</div>' +
        '<div class="lex-rel-row">' + relHtml + '</div>' +
      '</div>' +
      '<div class="lex-cn-gate">' +
        '<button type="button" class="btn btn-primary btn-sm lex-cn-btn" id="lexUnlockCnBtn">' +
          SVG_LOCK +
          '<span>Reveal Chinese Meaning (C)</span>' +
        '</button>' +
      '</div>' +
      '<div class="lex-focus-footer">' +
        '<button type="button" class="btn btn-outline btn-sm" id="lexPrevBtn">&larr; Prev Term</button>' +
        '<span class="lex-counter">' + (lx._idx + 1) + ' / ' + ep.lexemes.length + '</span>' +
        rightFooterBtnHtml +
      '</div>';

    var speakBtn = document.getElementById("lexSpeakBtn");
    if (speakBtn) speakBtn.addEventListener("click", function () { speakText(lx.headword); });

    // Path 2: Learned -> Archive (Slice + SRS Box 1 + smart unsolved advance + never EPISODE CLEARED from Stage 1!)
    var learnBtn = document.getElementById("lexLearnBtn");
    if (learnBtn) {
      learnBtn.addEventListener("click", function () {
        var cur = setWordLifecycle(lx.id, "learned");
        var nextUnsolved = findNextUnsolved(ep, cur, lx.id);
        var stage1JustCleared = nextUnsolved === null;
        triggerSliceEffect(mount, stage1JustCleared ? "STAGE 1 CLEARED" : "ARCHIVED", function () {
          renderHeaderTelemetry();
          renderFoldableContextBar();
          renderEpisodeWorkStrip();
          if (nextUnsolved && nextUnsolved.id !== lx.id) {
            activeLexId = nextUnsolved.id;
            cnUnlockedForLexId = null;
          }
          renderPassageTokens();
          renderFocusCard();
          renderStage1Footer();
        });
      });
    }

    // Path 1: Already Known / Dissolve (stay anchored on final word if 0 unsolved remain!)
    var knownBtn = document.getElementById("lexKnownBtn");
    if (knownBtn) {
      knownBtn.addEventListener("click", function () {
        if (curStatus === "known") {
          setWordLifecycle(lx.id, "unseen");
          toast("Restored '" + lx.headword + "' to active targets.");
          renderHeaderTelemetry();
          renderFoldableContextBar();
          renderEpisodeWorkStrip();
          renderPassageTokens();
          renderFocusCard();
          renderStage1Footer();
        } else {
          var tokEl = document.querySelector('.lex-token[data-lex-id="' + lx.id + '"]');
          triggerDissolveEffect(tokEl || mount, function () {
            var cur = setWordLifecycle(lx.id, "known");
            var nextUnsolved = findNextUnsolved(ep, cur, lx.id);
            if (nextUnsolved === null) {
              toast("Stage 1 cleared — ready for Stage 2: Context Cloze!");
            } else {
              toast("Dissolved '" + lx.headword + "' (Already Known — recoverable anytime).");
            }
            renderHeaderTelemetry();
            renderFoldableContextBar();
            renderEpisodeWorkStrip();
            if (nextUnsolved && nextUnsolved.id !== lx.id) {
              activeLexId = nextUnsolved.id;
              cnUnlockedForLexId = null;
            }
            renderPassageTokens();
            renderFocusCard();
            renderStage1Footer();
          });
        }
      });
    }

    // Path 3: Star Priority Pin ★
    var starBtn = document.getElementById("lexStarBtn");
    if (starBtn) {
      starBtn.addEventListener("click", function () {
        var nowStar = toggleStar(lx.id);
        toast(nowStar ? "Starred for top priority in Review Hub." : "Removed priority star.");
        renderHeaderTelemetry();
        renderPassageTokens();
        renderFocusCard();
      });
    }

    mount.querySelectorAll("[data-peek-lex]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openFloatPeek(btn.getAttribute("data-peek-lex"));
      });
    });

    var unlockBtn = document.getElementById("lexUnlockCnBtn");
    if (unlockBtn) {
      unlockBtn.addEventListener("click", function () {
        openFloatCn(lx.id);
      });
    }

    var prevBtn = document.getElementById("lexPrevBtn");
    var nextBtn = document.getElementById("lexNextBtn");
    var goStage2Btn = document.getElementById("lexGoStage2Btn");
    if (prevBtn) prevBtn.addEventListener("click", function () { selectLexeme(ep.lexemes[prevIdx].id); });
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        var target = findNextUnsolved(ep, loadState(), lx.id);
        if (target) selectLexeme(target.id);
      });
    }
    if (goStage2Btn) {
      goStage2Btn.addEventListener("click", function () { goToStage("cloze"); });
    }
  }

  function renderStage1Footer() {
    var mount = document.getElementById("lexStage1Footer");
    if (!mount) return;
    var ep = EP_MAP[activeEpId];
    var comp = getEpisodeCompletion(ep, loadState());
    var leftMsg = comp.stage1Done
      ? '<span class="lex-stage-footer-status is-done">Stage 1 complete ✓ &mdash; all ' + comp.cnt.totalTerms + ' passage terms triaged.</span>'
      : '<span class="lex-stage-footer-status">' + comp.cnt.unsolved + ' unsolved word(s) remaining &mdash; or advance early anytime.</span>';
    mount.innerHTML =
      '<div class="lex-stage-footer-left">' + leftMsg + '</div>' +
      '<div class="lex-stage-footer-right">' +
        '<button type="button" class="btn ' + (comp.stage1Done ? "btn-emerald" : "btn-outline") + ' btn-sm" id="lexFooterGoStage2Btn">Move to Stage 2: Context Cloze ' + SVG_ARROW + '</button>' +
      '</div>';
    var btn = document.getElementById("lexFooterGoStage2Btn");
    if (btn) btn.addEventListener("click", function () { goToStage("cloze"); });
  }

  function renderStageRead(stageMount) {
    var st = loadState();
    var ep = EP_MAP[activeEpId];
    var knownCount = ep.lexemes.filter(function (lx) { return getStatus(st, lx.id) === "known"; }).length;

    stageMount.innerHTML =
      '<div class="lex-read-grid">' +
        '<article class="lex-passage-card">' +
          '<div class="lex-passage-bar">' +
            '<span class="lex-field-label">Authentic Context Passage</span>' +
            '<div class="lex-passage-tools">' +
              '<button type="button" class="lex-tiny-toggle' + (themeFlowOpen ? " active" : "") + '" id="lexThemeFlowBtn">' +
                (themeFlowOpen ? "Hide Theme Flow" : "Theme Flow \u25BE") +
              '</button>' +
              '<button type="button" class="lex-tiny-toggle' + (st.prefs.showKnown ? " active" : "") + '" id="lexShowKnownBtn">' +
                (st.prefs.showKnown ? "Hide Known (" + knownCount + ")" : "Show Known (" + knownCount + ")") +
              '</button>' +
              '<div class="lex-legend">' +
                '<span class="lex-leg-item"><i class="dot-dormant"></i>Target</span>' +
                '<span class="lex-leg-item"><i class="dot-active"></i>In Review</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<p class="lex-passage-text" id="lexPassageBody"></p>' +
          '<div class="lex-passage-hint">Click any underlined term to inspect its English frame, press <code>C</code> for Chinese, or choose <strong>Learn &amp; Review</strong> / <strong>Already Know</strong> / <strong>Priority</strong>.</div>' +
          '<div class="lex-term-strip" id="lexTermStrip"></div>' +
        '</article>' +
        '<aside class="lex-focus-card" id="lexFocusCard" aria-live="polite"></aside>' +
      '</div>' +
      '<div class="lex-stage-footer" id="lexStage1Footer"></div>';

    var tfBtn = document.getElementById("lexThemeFlowBtn");
    if (tfBtn) {
      tfBtn.addEventListener("click", function () {
        themeFlowOpen = !themeFlowOpen;
        if (!themeFlowOpen) activeChainFilter = null;
        renderEpisodeWorkStrip();
        renderStageRead(stageMount);
      });
    }
    var showKnownBtn = document.getElementById("lexShowKnownBtn");
    if (showKnownBtn) {
      showKnownBtn.addEventListener("click", function () {
        var cur = loadState();
        cur.prefs.showKnown = !cur.prefs.showKnown;
        saveState(cur);
        renderStageRead(stageMount);
      });
    }

    renderPassageTokens();
    renderFocusCard();
    renderStage1Footer();
  }

  /* ---- Stage 2: Hybrid 4-Tier Context Cloze + In-Place Mistake Star + Stage Footer ---- */
  function renderStageCloze(stageMount) {
    var ep = EP_MAP[activeEpId];
    var st = loadState();
    var comp = getEpisodeCompletion(ep, st);
    if (!clozeInputs[ep.id]) clozeInputs[ep.id] = {};
    var vMap = clozeVerdicts[ep.id] || {};
    var hasGraded = Object.keys(vMap).length > 0;
    var credit = 0;

    var itemsHtml = ep.cloze.map(function (item, idx) {
      var userVal = clozeInputs[ep.id][item.id] || "";
      var v = vMap[item.id] || null;
      var isCredit = v && (v.verdict === "exact" || v.verdict === "alternative");
      var isMissed = v && !isCredit;
      if (isCredit) credit += 1;

      if (hasGraded && isCredit && clozeCollapseCleared) {
        return (
          '<div class="lex-cloze-collapsed">' +
            '<span class="lex-cloze-num">Q' + (idx + 1) + '</span>' +
            '<span class="verdict-label v-' + esc(v.verdict) + '">' + esc(v.badge) + '</span>' +
            '<span>' + esc(userVal || item.accepted[0]) + '</span>' +
          '</div>'
        );
      }

      var gTag = TAG_MAP[item.grammarTag] || { short: item.grammarTag };
      var starRowHtml = (v && item._lexId) ? renderPracticeStarBarHtml(item._lexId, isMissed, st) : "";
      return (
        '<div class="lex-cloze-row' + (v ? (" v-row-" + v.verdict) : "") + '">' +
          '<div class="lex-meta-inline" style="margin-bottom:6px;">' +
            '<span class="lex-cloze-num">Q' + (idx + 1) + '</span>' +
            '<span class="meta-dot">&middot;</span>' +
            '<span class="meta-gram">' + esc(gTag.short) + '</span>' +
          '</div>' +
          '<div class="lex-cloze-line">' +
            '<span>' + esc(item.before) + '</span> ' +
            '<input type="text" class="lex-cloze-input" data-cloze-id="' + esc(item.id) + '" value="' + esc(userVal) + '" placeholder="' + esc(item.cue) + '" autocomplete="off" spellcheck="false" /> ' +
            '<span>' + esc(item.after) + '</span>' +
          '</div>' +
          renderVerdictCard(v) +
          starRowHtml +
        '</div>'
      );
    }).join("");

    var summaryHtml = hasGraded
      ? '<div class="lex-cloze-score">Credited: <strong>' + credit + ' / ' + ep.cloze.length + '</strong> (Exact Target + Valid Alternatives' + (credit === ep.cloze.length ? " &mdash; Stage 2 Cleared ✓" : "") + ')</div>'
      : "";

    var footerStatus = comp.stage2Done
      ? '<span class="lex-stage-footer-status is-done">Stage 2 complete ✓ (' + comp.clozeScore + '/' + comp.clozeTotal + ' credited).</span>'
      : '<span class="lex-stage-footer-status">Reach ' + comp.clozeTotal + '/' + comp.clozeTotal + ' credited to earn Stage 2 ✓ &mdash; or jump ahead anytime.</span>';

    stageMount.innerHTML =
      '<section class="lex-stage-card" id="lexClozeCard">' +
        '<div class="lex-stage-head">' +
          '<div>' +
            '<h3>Context Cloze Recall &mdash; 4-Tier Diagnostic Grading</h3>' +
            '<p>Exact matches, valid contextual alternatives, and spelling/form slips are diagnosed separately. Star any missed phrase directly into your Review Hub.</p>' +
          '</div>' +
          '<div class="lex-stage-actions">' +
            '<button type="button" class="btn btn-emerald btn-sm" id="lexCheckClozeOfflineBtn">Check Offline</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="lexCheckClozeAiBtn">Check with AI</button>' +
            (hasGraded ? '<button type="button" class="btn btn-outline btn-sm" id="lexCollapseClozeBtn">' + (clozeCollapseCleared ? "Expand All" : "Collapse Cleared") + '</button>' : "") +
            '<button type="button" class="btn btn-outline btn-sm" id="lexResetClozeBtn">Reset</button>' +
          '</div>' +
        '</div>' +
        summaryHtml +
        '<div class="lex-cloze-list">' + itemsHtml + '</div>' +
      '</section>' +
      '<div class="lex-stage-footer" id="lexStage2Footer">' +
        '<div class="lex-stage-footer-left">' +
          '<button type="button" class="btn btn-outline btn-sm" id="lexBackToStage1Btn">&larr; Back to Stage 1</button>' +
          footerStatus +
        '</div>' +
        '<div class="lex-stage-footer-right">' +
          '<button type="button" class="btn ' + (comp.stage2Done ? "btn-emerald" : "btn-outline") + ' btn-sm" id="lexGoStage3Btn">Move to Stage 3: Grammar-in-Action ' + SVG_ARROW + '</button>' +
        '</div>' +
      '</div>';

    stageMount.querySelectorAll("[data-cloze-id]").forEach(function (inp) {
      inp.addEventListener("input", function () {
        clozeInputs[ep.id][inp.getAttribute("data-cloze-id")] = inp.value;
      });
    });

    bindPracticeStarAndPeek(stageMount);

    var back1 = document.getElementById("lexBackToStage1Btn");
    if (back1) back1.addEventListener("click", function () { goToStage("read"); });
    var go3 = document.getElementById("lexGoStage3Btn");
    if (go3) go3.addEventListener("click", function () { goToStage("rewrite"); });

    function runClozeCheck(mode, btn) {
      if (mode === "ai" && !global.IELTSJudge.isAiActive()) {
        openApiModalWithPrompt("Verify a live DeepSeek, Gemini, or OpenAI connection below to run AI Checking, or click Check Offline anytime.");
        return;
      }
      if (btn) {
        btn.disabled = true;
        btn.textContent = mode === "ai" ? "AI Checking..." : "Checking...";
      }
      var tasks = ep.cloze.map(function (item) {
        var domIn = stageMount.querySelector('input[data-cloze-id="' + item.id + '"]');
        var uVal = (domIn ? domIn.value : clozeInputs[ep.id][item.id]) || "";
        clozeInputs[ep.id][item.id] = uVal;
        return global.IELTSJudge.evaluateHybrid({
          mode: mode,
          kind: "cloze",
          sentence: item.before + " [___] " + item.after,
          accepted: item.accepted,
          cue: item.cue,
          userInput: uVal,
          item: item
        }).then(function (res) { return { id: item.id, res: res }; });
      });
      Promise.all(tasks).then(function (results) {
        clozeVerdicts[ep.id] = {};
        var credited = 0;
        results.forEach(function (r) {
          clozeVerdicts[ep.id][r.id] = r.res;
          if (r.res.verdict === "exact" || r.res.verdict === "alternative") credited += 1;
        });
        var curSt = loadState();
        curSt.clozeDone[ep.id] = { score: credited, total: ep.cloze.length, updatedAt: new Date().toISOString() };
        saveState(curSt);
        var nextComp = getEpisodeCompletion(ep, curSt);
        var stampLabel = nextComp.episodeCleared
          ? "EPISODE CLEARED"
          : (nextComp.stage2Done ? "STAGE 2 CLEARED" : (credited + "/" + ep.cloze.length + " CREDITED"));
        if (credited > 0) {
          triggerSliceEffect(document.getElementById("lexClozeCard"), stampLabel, function () {
            renderFoldableContextBar();
            renderEpisodeWorkStrip();
            renderStageCloze(stageMount);
          });
        } else {
          renderFoldableContextBar();
          renderEpisodeWorkStrip();
          renderStageCloze(stageMount);
        }
      });
    }

    var checkOffBtn = document.getElementById("lexCheckClozeOfflineBtn");
    if (checkOffBtn) checkOffBtn.addEventListener("click", function () { runClozeCheck("offline", checkOffBtn); });
    var checkAiBtn = document.getElementById("lexCheckClozeAiBtn");
    if (checkAiBtn) checkAiBtn.addEventListener("click", function () { runClozeCheck("ai", checkAiBtn); });

    var colBtn = document.getElementById("lexCollapseClozeBtn");
    if (colBtn) colBtn.addEventListener("click", function () { clozeCollapseCleared = !clozeCollapseCleared; renderStageCloze(stageMount); });

    var resetBtn = document.getElementById("lexResetClozeBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        clozeInputs[ep.id] = {};
        clozeVerdicts[ep.id] = {};
        clozeCollapseCleared = false;
        renderStageCloze(stageMount);
      });
    }
  }

  function lexemeMatchedInText(text, lx) {
    var lower = String(text || "").toLowerCase();
    if (!lower.trim()) return false;
    var candidates = [lx.headword, lx.surface];
    var hw = lx.headword.toLowerCase();
    if (hw.indexOf(" ") === -1 && hw.length >= 6) candidates.push(hw.slice(0, hw.length - 1));
    return candidates.some(function (c) {
      var clean = String(c || "").toLowerCase().trim();
      return clean.length >= 3 && lower.indexOf(clean) !== -1;
    });
  }

  /* ---- Stage 3: Honest Dual-Mode Micro-Rewrites & Gated Mark Cleared ---- */
  function renderStageRewrite(stageMount) {
    var ep = EP_MAP[activeEpId];
    var st = loadState();
    var savedRw = st.rewrites[ep.id] || { slip: "", upgrade: "" };
    var dc = st.drillsCleared[ep.id] || {};
    if (!rewriteReveals[ep.id]) rewriteReveals[ep.id] = { slip: false, upgrade: false };
    if (!rewriteVerdicts[ep.id]) rewriteVerdicts[ep.id] = { slip: null, upgrade: null };
    if (!rewriteAudited[ep.id]) rewriteAudited[ep.id] = { slip: false, upgrade: false };
    var rev = rewriteReveals[ep.id];
    var rwV = rewriteVerdicts[ep.id];
    var aud = rewriteAudited[ep.id];
    var reqLexemes = ep.rewrites.upgrade.requiredLexIds.map(function (id) { return LEX_MAP[id]; }).filter(Boolean);

    function buildTargetListHtml(txt) {
      return reqLexemes.map(function (lx) {
        var hit = lexemeMatchedInText(txt, lx);
        return '<span class="lex-target-meta' + (hit ? " hit" : "") + '">' + esc(lx.headword) + (hit ? " ✓" : "") + '</span>';
      }).join('<span class="meta-dot">&middot;</span>');
    }

    var slipCanClear = dc.slip || canUnlockClear(rwV.slip, aud.slip);
    var upgCanClear = dc.upgrade || canUnlockClear(rwV.upgrade, aud.upgrade);

    var slipAuditHtml = (!dc.slip && rwV.slip && rwV.slip.verdict === "slip" && rev.slip)
      ? '<label class="lex-audit-gate"><input type="checkbox" id="lexAuditSlipChk"' + (aud.slip ? " checked" : "") + ' /><span>I compared my draft with the Band 8 correction and verified every fix.</span></label>'
      : "";
    var upgAuditHtml = (!dc.upgrade && rwV.upgrade && rwV.upgrade.verdict === "slip" && rev.upgrade)
      ? '<label class="lex-audit-gate"><input type="checkbox" id="lexAuditUpgChk"' + (aud.upgrade ? " checked" : "") + ' /><span>I compared my upgrade with the Band 8 model and verified all grammar frames.</span></label>'
      : "";

    var slipRevealHtml = rev.slip
      ? '<div class="lex-model-box"><div class="lex-field-label">Verified Band 8 Correction</div><p class="lex-model-sent">' + esc(ep.rewrites.spotSlip.modelFix) + '</p><ul class="lex-rule-list">' + ep.rewrites.spotSlip.keyRules.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join("") + '</ul></div>'
      : "";

    var upgRevealHtml = rev.upgrade
      ? '<div class="lex-model-box"><div class="lex-field-label">Band 8.0+ Reference Upgrade</div><p class="lex-model-sent">' + esc(ep.rewrites.upgrade.band8Model) + '</p><p class="lex-model-why">' + esc(ep.rewrites.upgrade.whyBetter) + '</p></div>'
      : "";

    var slipMissed = !!(rwV.slip && (rwV.slip.verdict === "incorrect" || rwV.slip.verdict === "slip"));
    var upgMissed = !!(rwV.upgrade && (rwV.upgrade.verdict === "incorrect" || rwV.upgrade.verdict === "slip"));
    var slipStarBarHtml = (rwV.slip || rev.slip)
      ? renderMultiTermStarBarHtml(ep.rewrites.spotSlip._lexIds || [], slipMissed, st, "Tested Frames in Drill A — 1-Click Star for Review")
      : "";
    var upgStarBarHtml = (rwV.upgrade || rev.upgrade)
      ? renderMultiTermStarBarHtml(ep.rewrites.upgrade.requiredLexIds || [], upgMissed, st, "Target Lexemes in Drill B — 1-Click Star for Review")
      : "";

    var comp = getEpisodeCompletion(ep, st);
    var stage3FooterStatus = comp.episodeCleared
      ? '<span class="lex-stage-footer-status is-done">Episode Cleared ✓ &mdash; all 3 stages complete!</span>'
      : (
        '<span class="lex-stage-footer-status">Remaining for Episode Cleared: ' +
          comp.remaining.map(function (rem) {
            return '<button type="button" class="lex-stage-jump-link" data-jump-stage="' + esc(rem.stage) + '">' + esc(rem.label) + '</button>';
          }).join(" ") +
        '</span>'
      );

    stageMount.innerHTML =
      '<div class="lex-rewrite-grid">' +
        '<section class="lex-stage-card' + (dc.slip ? " is-cleared-card" : "") + '" id="lexSlipCard">' +
          '<div class="lex-meta-inline"><span class="meta-gram">Drill A &middot; Spot the Frame Slip</span><span class="meta-dot">&middot;</span><span>' + (dc.slip ? "CLEARED" : (ep.rewrites.spotSlip.slipsCount + " targeted errors")) + '</span></div>' +
          '<h3 style="margin-top:6px;">' + esc(ep.rewrites.spotSlip.prompt) + '</h3>' +
          '<blockquote class="lex-flawed-quote">' + esc(ep.rewrites.spotSlip.flawedSentence) + '</blockquote>' +
          '<textarea id="lexSlipInput" class="lex-textarea" rows="3" placeholder="Type your corrected sentence here...">' + esc(savedRw.slip) + '</textarea>' +
          '<div class="lex-stage-actions" style="margin-top:11px;">' +
            '<button type="button" class="btn btn-emerald btn-sm" id="lexEvalSlipOfflineBtn">Diagnose Offline</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="lexEvalSlipAiBtn">Diagnose with AI</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="lexToggleSlipBtn">' + (rev.slip ? "Hide Model" : "Reveal Model") + '</button>' +
            '<button type="button" class="btn ' + (dc.slip ? "btn-outline is-learned-btn" : "btn-outline") + ' btn-sm" id="lexSliceSlipBtn"' + (slipCanClear ? "" : " disabled") + ' title="' + (slipCanClear ? "Mark this drill as cleared" : "Pass Offline or AI diagnosis first (or review Band 8 model on a slip)") + '">' + SVG_CHECK + ' ' + (dc.slip ? "Cleared" : "Slice / Mark Cleared") + '</button>' +
          '</div>' +
          renderVerdictCard(rwV.slip) +
          slipAuditHtml +
          slipStarBarHtml +
          slipRevealHtml +
        '</section>' +
        '<section class="lex-stage-card' + (dc.upgrade ? " is-cleared-card" : "") + '" id="lexUpgCard">' +
          '<div class="lex-meta-inline"><span class="meta-gram">Drill B &middot; Band 6 &rarr; Band 8 Upgrade</span><span class="meta-dot">&middot;</span><span>' + (dc.upgrade ? "CLEARED" : "Live target tracker") + '</span></div>' +
          '<h3 style="margin-top:6px;">' + esc(ep.rewrites.upgrade.prompt) + '</h3>' +
          '<blockquote class="lex-flawed-quote">' + esc(ep.rewrites.upgrade.baseSentence) + '</blockquote>' +
          '<div class="lex-static-list" id="lexTargetChipRow" style="margin-bottom:9px;">' + buildTargetListHtml(savedRw.upgrade) + '</div>' +
          '<textarea id="lexUpgradeInput" class="lex-textarea" rows="3" placeholder="Rewrite using at least 2 target words above...">' + esc(savedRw.upgrade) + '</textarea>' +
          '<div class="lex-stage-actions" style="margin-top:11px;">' +
            '<button type="button" class="btn btn-emerald btn-sm" id="lexEvalUpgOfflineBtn">Diagnose Offline</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="lexEvalUpgAiBtn">Diagnose with AI</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="lexToggleUpgBtn">' + (rev.upgrade ? "Hide Model" : "Reveal Model") + '</button>' +
            '<button type="button" class="btn ' + (dc.upgrade ? "btn-outline is-learned-btn" : "btn-outline") + ' btn-sm" id="lexSliceUpgBtn"' + (upgCanClear ? "" : " disabled") + ' title="' + (upgCanClear ? "Mark this drill as cleared" : "Pass Offline or AI diagnosis first (or review Band 8 model on a slip)") + '">' + SVG_CHECK + ' ' + (dc.upgrade ? "Cleared" : "Slice / Mark Cleared") + '</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="lexCopyEpCoachBtn">Copy for Coach</button>' +
          '</div>' +
          renderVerdictCard(rwV.upgrade) +
          upgAuditHtml +
          upgStarBarHtml +
          upgRevealHtml +
        '</section>' +
      '</div>' +
      '<div class="lex-stage-footer" id="lexStage3Footer">' +
        '<div class="lex-stage-footer-left">' +
          '<button type="button" class="btn btn-outline btn-sm" id="lexBackToStage2Btn">&larr; Back to Stage 2</button>' +
          stage3FooterStatus +
        '</div>' +
        '<div class="lex-stage-footer-right">' +
          '<button type="button" class="btn ' + (comp.episodeCleared ? "btn-emerald" : "btn-outline") + ' btn-sm" id="lexFooterNextEpBtn">Next Episode ' + SVG_ARROW + '</button>' +
        '</div>' +
      '</div>';

    bindPracticeStarAndPeek(stageMount);

    var back2 = document.getElementById("lexBackToStage2Btn");
    if (back2) back2.addEventListener("click", function () { goToStage("cloze"); });
    var footerNextEp = document.getElementById("lexFooterNextEpBtn");
    if (footerNextEp) footerNextEp.addEventListener("click", function () { selectEpisode(getNextEpisodeId(ep.id)); });
    stageMount.querySelectorAll("[data-jump-stage]").forEach(function (b) {
      b.addEventListener("click", function () { goToStage(b.getAttribute("data-jump-stage")); });
    });

    var slipEl = document.getElementById("lexSlipInput");
    var upgEl = document.getElementById("lexUpgradeInput");
    var chipRow = document.getElementById("lexTargetChipRow");

    if (slipEl) slipEl.addEventListener("input", function () {
      var cur = loadState();
      if (!cur.rewrites[ep.id]) cur.rewrites[ep.id] = { slip: "", upgrade: "" };
      cur.rewrites[ep.id].slip = slipEl.value;
      saveState(cur);
      if (rewriteVerdicts[ep.id].slip) {
        rewriteVerdicts[ep.id].slip = null;
        rewriteAudited[ep.id].slip = false;
        var b = document.getElementById("lexSliceSlipBtn");
        if (b && !dc.slip) b.disabled = true;
      }
    });
    if (upgEl) upgEl.addEventListener("input", function () {
      var cur = loadState();
      if (!cur.rewrites[ep.id]) cur.rewrites[ep.id] = { slip: "", upgrade: "" };
      cur.rewrites[ep.id].upgrade = upgEl.value;
      saveState(cur);
      if (chipRow) chipRow.innerHTML = buildTargetListHtml(upgEl.value);
      if (rewriteVerdicts[ep.id].upgrade) {
        rewriteVerdicts[ep.id].upgrade = null;
        rewriteAudited[ep.id].upgrade = false;
        var b = document.getElementById("lexSliceUpgBtn");
        if (b && !dc.upgrade) b.disabled = true;
      }
    });

    function runSlipEval(mode, btn) {
      if (mode === "ai" && !global.IELTSJudge.isAiActive()) {
        openApiModalWithPrompt("Configure and enable a BYOK API key below to run AI Diagnosis, or click Diagnose Offline anytime.");
        return;
      }
      if (btn) { btn.disabled = true; btn.textContent = mode === "ai" ? "AI Diagnosing..." : "Diagnosing..."; }
      global.IELTSJudge.evaluateHybrid({
        mode: mode,
        kind: "spotSlip",
        prompt: ep.rewrites.spotSlip.prompt + " Original flawed: " + ep.rewrites.spotSlip.flawedSentence,
        modelAnswer: ep.rewrites.spotSlip.modelFix,
        userInput: slipEl ? slipEl.value : "",
        item: ep.rewrites.spotSlip
      }).then(function (res) {
        rewriteVerdicts[ep.id].slip = res;
        rewriteAudited[ep.id].slip = false;
        renderStageRewrite(stageMount);
      });
    }

    function runUpgEval(mode, btn) {
      if (mode === "ai" && !global.IELTSJudge.isAiActive()) {
        openApiModalWithPrompt("Configure and enable a BYOK API key below to run AI Diagnosis, or click Diagnose Offline anytime.");
        return;
      }
      if (btn) { btn.disabled = true; btn.textContent = mode === "ai" ? "AI Diagnosing..." : "Diagnosing..."; }
      var upgItem = Object.assign({}, ep.rewrites.upgrade, {
        requiredTerms: reqLexemes.map(function (lx) { return { headword: lx.headword, surface: lx.surface }; })
      });
      global.IELTSJudge.evaluateHybrid({
        mode: mode,
        kind: "upgrade",
        prompt: ep.rewrites.upgrade.prompt + " Base: " + ep.rewrites.upgrade.baseSentence,
        modelAnswer: ep.rewrites.upgrade.band8Model,
        userInput: upgEl ? upgEl.value : "",
        item: upgItem
      }).then(function (res) {
        rewriteVerdicts[ep.id].upgrade = res;
        rewriteAudited[ep.id].upgrade = false;
        renderStageRewrite(stageMount);
      });
    }

    var evalSlipOff = document.getElementById("lexEvalSlipOfflineBtn");
    if (evalSlipOff) evalSlipOff.addEventListener("click", function () { runSlipEval("offline", evalSlipOff); });
    var evalSlipAi = document.getElementById("lexEvalSlipAiBtn");
    if (evalSlipAi) evalSlipAi.addEventListener("click", function () { runSlipEval("ai", evalSlipAi); });

    var evalUpgOff = document.getElementById("lexEvalUpgOfflineBtn");
    if (evalUpgOff) evalUpgOff.addEventListener("click", function () { runUpgEval("offline", evalUpgOff); });
    var evalUpgAi = document.getElementById("lexEvalUpgAiBtn");
    if (evalUpgAi) evalUpgAi.addEventListener("click", function () { runUpgEval("ai", evalUpgAi); });

    var audSlipChk = document.getElementById("lexAuditSlipChk");
    if (audSlipChk) audSlipChk.addEventListener("change", function () { rewriteAudited[ep.id].slip = audSlipChk.checked; renderStageRewrite(stageMount); });
    var audUpgChk = document.getElementById("lexAuditUpgChk");
    if (audUpgChk) audUpgChk.addEventListener("change", function () { rewriteAudited[ep.id].upgrade = audUpgChk.checked; renderStageRewrite(stageMount); });

    var toggleSlip = document.getElementById("lexToggleSlipBtn");
    if (toggleSlip) toggleSlip.addEventListener("click", function () { rewriteReveals[ep.id].slip = !rewriteReveals[ep.id].slip; renderStageRewrite(stageMount); });
    var toggleUpg = document.getElementById("lexToggleUpgBtn");
    if (toggleUpg) toggleUpg.addEventListener("click", function () { rewriteReveals[ep.id].upgrade = !rewriteReveals[ep.id].upgrade; renderStageRewrite(stageMount); });

    var sliceSlip = document.getElementById("lexSliceSlipBtn");
    if (sliceSlip) sliceSlip.addEventListener("click", function () {
      if (!canUnlockClear(rewriteVerdicts[ep.id].slip, rewriteAudited[ep.id].slip)) return;
      var cur = loadState();
      if (!cur.drillsCleared[ep.id]) cur.drillsCleared[ep.id] = {};
      cur.drillsCleared[ep.id].slip = true;
      saveState(cur);
      var nc = getEpisodeCompletion(ep, cur);
      var stamp = nc.episodeCleared ? "EPISODE CLEARED" : (nc.stage3Done ? "STAGE 3 CLEARED" : "DRILL CLEARED");
      triggerSliceEffect(document.getElementById("lexSlipCard"), stamp, function () { renderFoldableContextBar(); renderEpisodeWorkStrip(); renderStageRewrite(stageMount); });
    });
    var sliceUpg = document.getElementById("lexSliceUpgBtn");
    if (sliceUpg) sliceUpg.addEventListener("click", function () {
      if (!canUnlockClear(rewriteVerdicts[ep.id].upgrade, rewriteAudited[ep.id].upgrade)) return;
      var cur = loadState();
      if (!cur.drillsCleared[ep.id]) cur.drillsCleared[ep.id] = {};
      cur.drillsCleared[ep.id].upgrade = true;
      saveState(cur);
      var nc = getEpisodeCompletion(ep, cur);
      var stamp = nc.episodeCleared ? "EPISODE CLEARED" : (nc.stage3Done ? "STAGE 3 CLEARED" : "DRILL CLEARED");
      triggerSliceEffect(document.getElementById("lexUpgCard"), stamp, function () { renderFoldableContextBar(); renderEpisodeWorkStrip(); renderStageRewrite(stageMount); });
    });
    var copyCoach = document.getElementById("lexCopyEpCoachBtn");
    if (copyCoach) copyCoach.addEventListener("click", function () {
      var cur = loadState();
      if (global.IELTSCore && global.IELTSCore.copyToClipboard) {
        global.IELTSCore.copyToClipboard(buildEpisodeExport(ep, cur.rewrites[ep.id] || {}), copyCoach);
      }
    });
  }

  function renderEpisodeStage() {
    var stageMount = document.getElementById("lexStageBody");
    if (!stageMount) return;
    if (activeStage === "read") renderStageRead(stageMount);
    else if (activeStage === "cloze") renderStageCloze(stageMount);
    else renderStageRewrite(stageMount);
  }

  function renderStudio() {
    renderFoldableContextBar();
    renderEpisodeWorkStrip();
    renderEpisodeStage();
  }

  /* ========================================================================
     8. View 2: Grammar Spine Lab — Interactive Logic Mind Map + Structured List
     ======================================================================== */
  function getSubClusterMeta(lx) {
    var cid = (V3 && typeof V3.classifySubCluster === "function") ? V3.classifySubCluster(lx) : "reg_nouns";
    var famList = (V3 && V3.grammarSubClusters && V3.grammarSubClusters[lx.grammarTag]) || [];
    var found = famList.find(function (c) { return c.id === cid; });
    return found || { id: cid, parentTag: lx.grammarTag, title: (TAG_MAP[lx.grammarTag] ? TAG_MAP[lx.grammarTag].label : "Core Frames"), shortRule: "" };
  }

  function drawMindMapWires() {
    var stage = document.getElementById("mmGraphStage");
    var svg = document.getElementById("mmGraphSvg");
    var nbrSvg = document.getElementById("mmNeighborSvg");
    var rootEl = document.getElementById("mmRootHub");
    if (!stage || !svg || !rootEl) return;
    if (global.innerWidth <= 960) {
      svg.innerHTML = "";
      if (nbrSvg) nbrSvg.innerHTML = "";
      return;
    }

    var sRect = stage.getBoundingClientRect();
    if (!sRect.width || !sRect.height) return;
    svg.setAttribute("viewBox", "0 0 " + sRect.width + " " + sRect.height);
    if (nbrSvg) nbrSvg.setAttribute("viewBox", "0 0 " + sRect.width + " " + sRect.height);

    var rRect = rootEl.getBoundingClientRect();
    var x1 = rRect.right - sRect.left;
    var y1 = rRect.top + rRect.height / 2 - sRect.top;

    var paths = [];
    stage.querySelectorAll(".mm-branch-node").forEach(function (brEl) {
      var bRect = brEl.getBoundingClientRect();
      var x2 = bRect.left - sRect.left;
      var y2 = bRect.top + 28 - sRect.top;
      var dx = Math.max(24, x2 - x1);
      var isActive = brEl.classList.contains("has-selected");
      var d = "M " + x1.toFixed(1) + " " + y1.toFixed(1) +
        " C " + (x1 + dx * 0.54).toFixed(1) + " " + y1.toFixed(1) + ", " +
        (x2 - dx * 0.54).toFixed(1) + " " + y2.toFixed(1) + ", " +
        x2.toFixed(1) + " " + y2.toFixed(1);
      paths.push('<path d="' + d + '" fill="none" stroke="' + (isActive ? "#146C4E" : "#C2DFD1") + '" stroke-width="' + (isActive ? "2.4" : "1.7") + '" stroke-linecap="round" />');
    });
    svg.innerHTML = paths.join("");

    // Draw subtle arched amber curves to visible connected neighbor lexeme nodes
    if (nbrSvg) {
      var selEl = stage.querySelector(".mm-node.selected");
      var nbrEls = stage.querySelectorAll(".mm-node.is-neighbor");
      if (!selEl || !nbrEls.length) {
        nbrSvg.innerHTML = "";
        return;
      }
      var selR = selEl.getBoundingClientRect();
      var sx = selR.left + selR.width / 2 - sRect.left;
      var sy = selR.top + selR.height / 2 - sRect.top;
      var arcs = [];
      nbrEls.forEach(function (nEl) {
        var nr = nEl.getBoundingClientRect();
        if (!nr.width || !nr.height) return;
        var nx = nr.left + nr.width / 2 - sRect.left;
        var ny = nr.top + nr.height / 2 - sRect.top;
        var mx = (sx + nx) / 2;
        var my = Math.min(sy, ny) - 22;
        var dArc = "M " + sx.toFixed(1) + " " + sy.toFixed(1) + " Q " + mx.toFixed(1) + " " + my.toFixed(1) + " " + nx.toFixed(1) + " " + ny.toFixed(1);
        arcs.push('<path d="' + dArc + '" fill="none" stroke="#D97706" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.72" />');
      });
      nbrSvg.innerHTML = arcs.join("");
    }
  }

  var mmResizeTimer = null;
  global.addEventListener("resize", function () {
    if (activeView !== "grammar" || grammarViewMode !== "map") return;
    if (mmResizeTimer) global.clearTimeout(mmResizeTimer);
    mmResizeTimer = global.setTimeout(drawMindMapWires, 80);
  });

  function renderGrammarLab() {
    var mount = document.getElementById("lexGrammarMount");
    if (!mount) return;
    var st = loadState();
    var q = norm(grammarQuery);

    var coreCnt = ALL_LEXEMES.filter(function (lx) { return lx.utilityTier === "core"; }).length;
    var topicCnt = ALL_LEXEMES.length - coreCnt;

    // Top family/series tabs depending on grammarGroupBy
    var primaryTabsHtml = "";
    if (grammarGroupBy === "logic") {
      primaryTabsHtml =
        (grammarViewMode === "list" ? '<button type="button" class="group-tab' + (grammarFilter === "all" ? " active" : "") + '" data-gfilter="all">All (' + ALL_LEXEMES.length + ')</button>' : "") +
        BASE_DATA.grammarTags.map(function (t) {
          var cnt = ALL_LEXEMES.filter(function (lx) { return lx.grammarTag === t.id; }).length;
          var act = grammarFilter === t.id || (grammarViewMode === "map" && grammarFilter === "all" && t.id === "prep-frame");
          return '<button type="button" class="group-tab' + (act ? " active" : "") + '" data-gfilter="' + esc(t.id) + '">' + esc(t.label) + ' (' + cnt + ')</button>';
        }).join("");
    } else {
      primaryTabsHtml = MERGED_SERIES.map(function (ser) {
        var cnt = ALL_LEXEMES.filter(function (lx) { return lx._series.id === ser.id; }).length;
        return '<button type="button" class="group-tab' + (grammarSeriesFilter === ser.id ? " active" : "") + '" data-gseries="' + esc(ser.id) + '">' + esc(ser.code + " · " + ser.title) + ' (' + cnt + ')</button>';
      }).join("");
    }

    if (grammarViewMode === "map" && grammarGroupBy === "logic" && grammarFilter === "all") {
      grammarFilter = "prep-frame";
    }

    var tierHtml =
      '<button type="button" class="group-tab' + (utilityFilter === "all" ? " active" : "") + '" data-ufilter="all">All Tiers</button>' +
      '<button type="button" class="group-tab' + (utilityFilter === "core" ? " active" : "") + '" data-ufilter="core">Core Transfer (' + coreCnt + ')</button>' +
      '<button type="button" class="group-tab' + (utilityFilter === "topic" ? " active" : "") + '" data-ufilter="topic">Topic Specific (' + topicCnt + ')</button>';

    var filtered = ALL_LEXEMES.filter(function (lx) {
      if (grammarGroupBy === "logic") {
        if (grammarFilter !== "all" && lx.grammarTag !== grammarFilter) return false;
      } else {
        if (lx._series.id !== grammarSeriesFilter) return false;
      }
      if (utilityFilter !== "all" && lx.utilityTier !== utilityFilter) return false;
      if (q) {
        var hay = (lx.headword + " " + lx.enDef + " " + lx.grammarHook + " " + lx._ep.sourceBadge).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    // Build branches (sub-clusters or episodes)
    var branches = [];
    if (grammarGroupBy === "logic") {
      var branchMap = {};
      filtered.forEach(function (lx) {
        var sc = getSubClusterMeta(lx);
        if (!branchMap[sc.id]) {
          branchMap[sc.id] = { id: sc.id, title: sc.title, rule: sc.shortRule, items: [] };
          branches.push(branchMap[sc.id]);
        }
        branchMap[sc.id].items.push(lx);
      });
    } else {
      var ser = SERIES_MAP[grammarSeriesFilter] || MERGED_SERIES[0];
      ser.episodes.forEach(function (ep) {
        var epItems = filtered.filter(function (lx) { return lx._epId === ep.id; });
        if (epItems.length) {
          branches.push({
            id: ep.id,
            title: "E" + ep.epNum + " · " + ep.title,
            rule: ep.logicChain.join(" → "),
            items: epItems
          });
        }
      });
    }

    if (selectedSubClusterId && !branches.some(function (b) { return b.id === selectedSubClusterId; })) {
      selectedSubClusterId = null;
    }

    // Ensure selectedMindMapLexId is valid in current filtered set
    var visibleItems = selectedSubClusterId
      ? (branches.find(function (b) { return b.id === selectedSubClusterId; }) || { items: [] }).items
      : filtered;
    if (!selectedMindMapLexId || !visibleItems.some(function (lx) { return lx.id === selectedMindMapLexId; })) {
      selectedMindMapLexId = visibleItems.length ? visibleItems[0].id : null;
      mindMapCnOpen = false;
    }

    var bodyHtml = "";
    if (!filtered.length) {
      bodyHtml = '<div class="lex-empty">No lexemes match that filter. Try clearing the search box or switching to All Tiers.</div>';
    } else if (grammarViewMode === "map") {
      var rootTitle = grammarGroupBy === "logic"
        ? (TAG_MAP[grammarFilter] ? TAG_MAP[grammarFilter].label : "Grammar Family")
        : (SERIES_MAP[grammarSeriesFilter] ? (SERIES_MAP[grammarSeriesFilter].code + " · " + SERIES_MAP[grammarSeriesFilter].title) : "Series");
      var rootDesc = grammarGroupBy === "logic"
        ? (TAG_MAP[grammarFilter] ? TAG_MAP[grammarFilter].desc : "")
        : (SERIES_MAP[grammarSeriesFilter] ? SERIES_MAP[grammarSeriesFilter].subtitle : "");

      var activeLx = selectedMindMapLexId ? LEX_MAP[selectedMindMapLexId] : null;
      var neighborSet = {};
      if (activeLx && Array.isArray(activeLx.relatedIds)) {
        activeLx.relatedIds.forEach(function (rid) { neighborSet[rid] = true; });
      }

      var branchesHtml = branches.map(function (br) {
        var isCollapsed = !!collapsedBranchIds[br.id];
        var hasSel = br.items.some(function (lx) { return lx.id === selectedMindMapLexId; });
        var nodesHtml = br.items.map(function (lx) {
          var curSt = getStatus(st, lx.id);
          var isSel = lx.id === selectedMindMapLexId;
          var isNbr = !isSel && !!neighborSet[lx.id];
          var isStar = !!st.starred[lx.id];
          var cls = "mm-node status-" + curSt + (isSel ? " selected" : "") + (isNbr ? " is-neighbor" : "");
          return (
            '<button type="button" class="' + cls + '" data-mm-lex="' + esc(lx.id) + '" aria-pressed="' + (isSel ? "true" : "false") + '">' +
              '<span>' + esc(lx.headword) + '</span>' +
              (curSt === "learned" ? '<span aria-hidden="true">✓</span>' : "") +
              (isStar ? '<span class="star-mark" aria-hidden="true">★</span>' : "") +
            '</button>'
          );
        }).join("");
        return (
          '<section class="mm-branch-node' + (hasSel ? " has-selected" : "") + (isCollapsed ? " is-collapsed" : "") + '" data-mm-branch="' + esc(br.id) + '">' +
            '<button type="button" class="mm-branch-head" data-mm-collapse="' + esc(br.id) + '" aria-expanded="' + (!isCollapsed ? "true" : "false") + '" title="Click to fold or unfold this branch">' +
              '<div>' +
                '<div class="mm-branch-title">' + esc(br.title) + '</div>' +
                (br.rule ? '<div class="mm-branch-rule">' + esc(br.rule) + '</div>' : "") +
              '</div>' +
              '<span class="lex-counter"><span>' + br.items.length + ' terms</span><span class="mm-branch-chev" aria-hidden="true">&#9662;</span></span>' +
            '</button>' +
            '<div class="mm-node-grid">' + nodesHtml + '</div>' +
          '</section>'
        );
      }).join("");

      var detailHtml = "";
      if (activeLx) {
        var curSt = getStatus(st, activeLx.id);
        var isStar = !!st.starred[activeLx.id];
        var gTag = TAG_MAP[activeLx.grammarTag] || { label: activeLx.grammarTag };
        var scMeta = getSubClusterMeta(activeLx);
        var collHtml = activeLx.collocations.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('<span class="meta-dot">&middot;</span>');
        var famHtml = activeLx.wordFamily.map(function (f) { return '<span>' + esc(f) + '</span>'; }).join('<span class="meta-dot">&middot;</span>');
        var relBtns = (activeLx.relatedIds || []).map(function (rid) {
          var target = LEX_MAP[rid];
          if (!target) return "";
          return '<button type="button" class="lex-rel-btn" data-mm-rel="' + esc(rid) + '"><strong>' + esc(target.headword) + '</strong><span>' + esc(TAG_MAP[target.grammarTag] ? TAG_MAP[target.grammarTag].short : target.grammarTag) + '</span></button>';
        }).join("");

        detailHtml =
          '<aside class="mm-detail-panel" id="mmDetailPanel" aria-live="polite">' +
            '<div class="lex-focus-top">' +
              '<div>' +
                '<div class="lex-meta-inline">' +
                  '<span class="meta-pos">' + esc(activeLx.pos) + '</span>' +
                  '<span class="meta-dot">&middot;</span>' +
                  '<span class="meta-gram">' + esc(gTag.label) + '</span>' +
                  '<span class="meta-dot">&middot;</span>' +
                  '<span class="meta-tier tier-' + esc(activeLx.utilityTier) + '">' + (activeLx.utilityTier === "core" ? "Core Transfer" : "Topic Specific") + '</span>' +
                '</div>' +
                '<h3 class="lex-focus-word">' + esc(activeLx.headword) + '</h3>' +
                '<div class="lex-meta-inline" style="margin-top:4px;"><span>' + esc(scMeta.title) + '</span><span class="meta-dot">&middot;</span><span class="meta-src meta-' + esc(activeLx._ep.sourceType) + '">' + esc(activeLx._ep.sourceBadge) + '</span></div>' +
              '</div>' +
              '<button type="button" class="btn btn-outline btn-sm" id="mmSpeakBtn">' + SVG_VOLUME + ' Pronounce</button>' +
            '</div>' +
            '<div class="lex-action-bar">' +
              '<button type="button" class="btn ' + (curSt === "learned" ? "btn-outline is-learned-btn" : "btn-emerald") + ' btn-sm" id="mmLearnBtn">' + SVG_CHECK + ' ' + (curSt === "learned" ? "In Review (SRS) ✓" : "Learn &amp; Review") + '</button>' +
              '<button type="button" class="btn btn-outline btn-sm' + (curSt === "known" ? " is-known-btn" : "") + '" id="mmKnownBtn">' + SVG_DISSOLVE + ' ' + (curSt === "known" ? "Restore Word" : "Already Know") + '</button>' +
              '<button type="button" class="btn btn-outline btn-sm' + (isStar ? " is-starred" : "") + '" id="mmStarBtn">' + (isStar ? SVG_STAR_FILL : SVG_STAR) + ' ' + (isStar ? "Priority ★" : "Priority") + '</button>' +
            '</div>' +
            '<div class="lex-block"><div class="lex-field-label">English Definition (In Context)</div><p class="lex-en-def">' + esc(activeLx.enDef) + '</p></div>' +
            '<div class="lex-hook-box"><div class="lex-field-label">Grammar Hook &amp; Frame</div><p>' + esc(activeLx.grammarHook) + '</p></div>' +
            '<div class="lex-block"><div class="lex-field-label">Model Transfer Sentence</div><p class="lex-example">' + esc(activeLx.nativeExample) + '</p></div>' +
            '<details class="lex-fold-meta" id="mmFoldCollocations"><summary><span>Collocations <small>(' + activeLx.collocations.length + ')</small></span><span class="lex-fold-chev">&#9662;</span></summary><div class="lex-fold-meta-body"><div class="lex-static-list">' + collHtml + '</div></div></details>' +
            '<details class="lex-fold-meta" id="mmFoldFamily"><summary><span>Word Family <small>(' + activeLx.wordFamily.length + ')</small></span><span class="lex-fold-chev">&#9662;</span></summary><div class="lex-fold-meta-body"><div class="lex-static-list mono">' + famHtml + '</div></div></details>' +
            (relBtns ? '<div class="lex-block"><div class="lex-field-label">Connected Logic Nodes (Floating Quick-Peek)</div><div class="lex-rel-row">' + relBtns + '</div></div>' : "") +
            '<div class="lex-cn-gate">' +
              '<button type="button" class="btn btn-primary btn-sm lex-cn-btn" id="mmCnBtn">' + SVG_LOCK + '<span>Reveal Chinese Meaning</span></button>' +
            '</div>' +
            '<div class="lex-focus-footer">' +
              '<span class="lex-counter">' + esc(activeLx._series.code + " · E" + activeLx._ep.epNum) + '</span>' +
              '<button type="button" class="lex-peek-jump" id="mmOpenEpBtn">Open in Source Episode &rarr;</button>' +
            '</div>' +
          '</aside>';
      }

      bodyHtml =
        '<div class="mm-layout">' +
          '<div class="mm-canvas-card">' +
            '<div class="mm-graph-stage" id="mmGraphStage">' +
              '<svg class="mm-graph-svg" id="mmGraphSvg" aria-hidden="true"></svg>' +
              '<svg class="mm-neighbor-svg" id="mmNeighborSvg" aria-hidden="true"></svg>' +
              '<div class="mm-tree-grid">' +
                '<div class="mm-root-hub" id="mmRootHub">' +
                  '<div class="mm-root-title">' + esc(rootTitle) + '</div>' +
                  (rootDesc ? '<div class="mm-root-desc">' + esc(rootDesc) + '</div>' : "") +
                  '<div class="mm-root-meta">' + filtered.length + ' terms &middot; ' + branches.length + ' branches</div>' +
                '</div>' +
                '<div class="mm-branch-col">' + branchesHtml + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          detailHtml +
        '</div>';
    } else {
      // Structured List View grouped by the exact same human-logic sub-clusters
      bodyHtml = branches.map(function (br) {
        var cards = br.items.map(function (lx) {
          var curSt = getStatus(st, lx.id);
          var isStar = !!st.starred[lx.id];
          var gTag = TAG_MAP[lx.grammarTag] || { short: lx.grammarTag };
          var isUnlocked = !!grammarUnlockedIds[lx.id];
          var cnLine = isUnlocked ? '<div class="lex-cn-inline"><strong>' + esc(lx.cnMeaning) + '</strong> &mdash; ' + esc(lx.cnTrap) + '</div>' : "";
          return (
            '<article class="lex-gram-card' + (curSt === "learned" ? " is-cleared-card" : "") + '">' +
              '<div class="lex-gram-top">' +
                '<div>' +
                  '<strong class="lex-gram-word">' + esc(lx.headword) + '</strong>' +
                  '<div class="lex-meta-inline">' +
                    '<span class="meta-pos">' + esc(lx.pos) + '</span><span class="meta-dot">&middot;</span>' +
                    '<span class="meta-gram">' + esc(gTag.short) + '</span><span class="meta-dot">&middot;</span>' +
                    '<span class="meta-tier tier-' + esc(lx.utilityTier) + '">' + (lx.utilityTier === "core" ? "Core Transfer" : "Topic Specific") + '</span>' +
                  '</div>' +
                '</div>' +
                '<span class="meta-src meta-' + esc(lx._ep.sourceType) + '">' + esc(lx._ep.sourceBadge) + '</span>' +
              '</div>' +
              '<p class="lex-gram-hook">' + esc(lx.grammarHook) + '</p>' +
              '<p class="lex-gram-ex">' + esc(lx.nativeExample) + '</p>' +
              cnLine +
              '<div class="lex-gram-actions">' +
                '<button type="button" class="btn btn-outline btn-sm" data-gram-learn="' + esc(lx.id) + '">' + (curSt === "learned" ? "Learned ✓" : "Learn") + '</button>' +
                '<button type="button" class="btn btn-outline btn-sm" data-gram-known="' + esc(lx.id) + '">' + (curSt === "known" ? "Restore" : "Known") + '</button>' +
                '<button type="button" class="btn btn-outline btn-sm' + (isStar ? " is-starred" : "") + '" data-gram-star="' + esc(lx.id) + '">' + (isStar ? "★ Starred" : "☆ Star") + '</button>' +
                '<button type="button" class="btn btn-outline btn-sm" data-gram-cn="' + esc(lx.id) + '">' + (isUnlocked ? "Hide CN" : "Reveal CN") + '</button>' +
                '<button type="button" class="btn btn-emerald btn-sm" data-gram-jump="' + esc(lx.id) + '">Source Episode &rarr;</button>' +
              '</div>' +
            '</article>'
          );
        }).join("");
        return (
          '<section class="mm-list-group">' +
            '<div class="mm-list-head"><div><h4>' + esc(br.title) + '</h4>' + (br.rule ? '<p>' + esc(br.rule) + '</p>' : "") + '</div><span class="lex-counter">' + br.items.length + ' terms</span></div>' +
            '<div class="lex-gram-grid">' + cards + '</div>' +
          '</section>'
        );
      }).join("");
    }

    mount.innerHTML =
      '<div class="mm-controls-bar">' +
        '<div class="mm-controls-row">' +
          '<div class="group-tabs" role="tablist" aria-label="Primary grammar or series filter">' + primaryTabsHtml + '</div>' +
          '<input type="search" id="lexGrammarSearch" class="lex-search-input" value="' + esc(grammarQuery) + '" placeholder="Search term, rule, or source..." aria-label="Search grammar lab" />' +
        '</div>' +
        '<details class="lex-gram-adv">' +
          '<summary>View &amp; Tier Filters (' + filtered.length + ' terms shown)</summary>' +
          '<div class="lex-gram-adv-body">' +
            '<div class="mm-seg" role="group" aria-label="Grammar Spine view mode">' +
              '<button type="button" class="mm-seg-btn' + (grammarViewMode === "map" ? " active" : "") + '" data-mm-view="map">Interactive Mind Map</button>' +
              '<button type="button" class="mm-seg-btn' + (grammarViewMode === "list" ? " active" : "") + '" data-mm-view="list">Structured List</button>' +
            '</div>' +
            '<div class="mm-seg" role="group" aria-label="Mind Map grouping mode">' +
              '<button type="button" class="mm-seg-btn' + (grammarGroupBy === "logic" ? " active" : "") + '" data-mm-group="logic">By Error Logic</button>' +
              '<button type="button" class="mm-seg-btn' + (grammarGroupBy === "series" ? " active" : "") + '" data-mm-group="series">By Topic Series</button>' +
            '</div>' +
            '<div class="group-tabs" role="tablist" aria-label="Utility tier filter">' + tierHtml + '</div>' +
          '</div>' +
        '</details>' +
      '</div>' +
      bodyHtml;

    mount.querySelectorAll("[data-mm-view]").forEach(function (b) {
      b.addEventListener("click", function () { grammarViewMode = b.getAttribute("data-mm-view"); renderGrammarLab(); });
    });
    mount.querySelectorAll("[data-mm-group]").forEach(function (b) {
      b.addEventListener("click", function () { grammarGroupBy = b.getAttribute("data-mm-group"); selectedSubClusterId = null; renderGrammarLab(); });
    });
    mount.querySelectorAll("[data-gfilter]").forEach(function (b) {
      b.addEventListener("click", function () { grammarFilter = b.getAttribute("data-gfilter"); selectedSubClusterId = null; renderGrammarLab(); });
    });
    mount.querySelectorAll("[data-gseries]").forEach(function (b) {
      b.addEventListener("click", function () { grammarSeriesFilter = b.getAttribute("data-gseries"); selectedSubClusterId = null; renderGrammarLab(); });
    });
    mount.querySelectorAll("[data-ufilter]").forEach(function (b) {
      b.addEventListener("click", function () { utilityFilter = b.getAttribute("data-ufilter"); renderGrammarLab(); });
    });

    var searchInp = document.getElementById("lexGrammarSearch");
    if (searchInp) {
      searchInp.addEventListener("input", function () {
        grammarQuery = searchInp.value;
        var pos = searchInp.selectionStart;
        renderGrammarLab();
        var nextInp = document.getElementById("lexGrammarSearch");
        if (nextInp) { nextInp.focus(); try { nextInp.setSelectionRange(pos, pos); } catch (e) {} }
      });
    }

    // Mind Map interactions (collapsible branches, in-place floating windows, SVG Bezier redraw)
    mount.querySelectorAll("[data-mm-collapse]").forEach(function (el) {
      el.addEventListener("click", function () {
        var bid = el.getAttribute("data-mm-collapse");
        collapsedBranchIds[bid] = !collapsedBranchIds[bid];
        renderGrammarLab();
      });
    });
    mount.querySelectorAll("[data-mm-lex]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedMindMapLexId = btn.getAttribute("data-mm-lex");
        renderGrammarLab();
      });
    });
    mount.querySelectorAll("[data-mm-rel]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openFloatPeek(btn.getAttribute("data-mm-rel"), { allowMapFocus: true });
      });
    });

    var mmSp = document.getElementById("mmSpeakBtn");
    if (mmSp && selectedMindMapLexId) mmSp.addEventListener("click", function () { speakText(LEX_MAP[selectedMindMapLexId].headword); });
    var mmLearn = document.getElementById("mmLearnBtn");
    if (mmLearn && selectedMindMapLexId) mmLearn.addEventListener("click", function () { setWordLifecycle(selectedMindMapLexId, "learned"); playChime("slice"); renderHeaderTelemetry(); renderGrammarLab(); });
    var mmKnown = document.getElementById("mmKnownBtn");
    if (mmKnown && selectedMindMapLexId) mmKnown.addEventListener("click", function () {
      var cur = getStatus(loadState(), selectedMindMapLexId);
      setWordLifecycle(selectedMindMapLexId, cur === "known" ? "unseen" : "known");
      renderHeaderTelemetry();
      renderGrammarLab();
    });
    var mmStar = document.getElementById("mmStarBtn");
    if (mmStar && selectedMindMapLexId) mmStar.addEventListener("click", function () { toggleStar(selectedMindMapLexId); renderHeaderTelemetry(); renderGrammarLab(); });
    var mmCn = document.getElementById("mmCnBtn");
    if (mmCn && selectedMindMapLexId) mmCn.addEventListener("click", function () { openFloatCn(selectedMindMapLexId); });
    var mmOpenEp = document.getElementById("mmOpenEpBtn");
    if (mmOpenEp && selectedMindMapLexId) mmOpenEp.addEventListener("click", function () { selectLexeme(selectedMindMapLexId); });

    if (grammarViewMode === "map" && typeof global.requestAnimationFrame === "function") {
      global.requestAnimationFrame(drawMindMapWires);
    } else if (grammarViewMode === "map") {
      drawMindMapWires();
    }

    // Structured List interactions
    mount.querySelectorAll("[data-gram-learn]").forEach(function (b) {
      b.addEventListener("click", function () { setWordLifecycle(b.getAttribute("data-gram-learn"), "learned"); renderHeaderTelemetry(); renderGrammarLab(); });
    });
    mount.querySelectorAll("[data-gram-known]").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-gram-known");
        setWordLifecycle(id, getStatus(loadState(), id) === "known" ? "unseen" : "known");
        renderHeaderTelemetry();
        renderGrammarLab();
      });
    });
    mount.querySelectorAll("[data-gram-star]").forEach(function (b) {
      b.addEventListener("click", function () { toggleStar(b.getAttribute("data-gram-star")); renderHeaderTelemetry(); renderGrammarLab(); });
    });
    mount.querySelectorAll("[data-gram-cn]").forEach(function (b) {
      b.addEventListener("click", function () { var id = b.getAttribute("data-gram-cn"); grammarUnlockedIds[id] = !grammarUnlockedIds[id]; renderGrammarLab(); });
    });
    mount.querySelectorAll("[data-gram-jump]").forEach(function (b) {
      b.addEventListener("click", function () { selectLexeme(b.getAttribute("data-gram-jump")); });
    });
  }

  /* ========================================================================
     9. View 3: Review Hub (Starred Priority + Clickable Leitner Box 1–5 Filters)
     ======================================================================== */
  function extractMaskedSentence(lx) {
    var stripped = lx._ep.passage.replace(/\{\{([a-z0-9_]+)\|([^}]+)\}\}/g, function (_, id, surf) {
      return id === lx.id ? "________" : surf;
    });
    var sentences = stripped.split(/(?<=[.!?])\s+/);
    return sentences.find(function (s) { return s.indexOf("________") !== -1; }) || lx.nativeExample;
  }

  function sortStarredFirst(list, st) {
    return list.slice().sort(function (a, b) {
      var sa = st.starred[a.id] ? 1 : 0;
      var sb = st.starred[b.id] ? 1 : 0;
      if (sb !== sa) return sb - sa;
      // Within starred items, prioritize Box 1 due / most recently reviewed/rescued first
      var ra = st.srs[a.id];
      var rb = st.srs[b.id];
      var ta = ra && ra.lastReviewed ? new Date(ra.lastReviewed).getTime() : 0;
      var tb = rb && rb.lastReviewed ? new Date(rb.lastReviewed).getTime() : 0;
      if (tb !== ta) return tb - ta;
      return a._idx - b._idx;
    });
  }

  function getDeckItems(deck) {
    var st = loadState();
    var base = ALL_LEXEMES.filter(function (lx) {
      if (getStatus(st, lx.id) === "known") return false; // Known words NEVER enter Review Hub!
      if (utilityFilter !== "all" && lx.utilityTier !== utilityFilter) return false;
      if (reviewBoxFilter !== null) {
        var r = st.srs[lx.id];
        if (!r || r.box !== reviewBoxFilter) return false;
      }
      return true;
    });

    if (reviewBoxFilter !== null) {
      return sortStarredFirst(base, st);
    }
    if (deck === "starred") {
      return base.filter(function (lx) { return !!st.starred[lx.id]; });
    }
    if (deck === "due") {
      return sortStarredFirst(base.filter(function (lx) { return isSrsDue(st.srs[lx.id]); }), st);
    }
    if (deck === "learned") {
      return sortStarredFirst(base.filter(function (lx) { return getStatus(st, lx.id) === "learned"; }), st);
    }
    return sortStarredFirst(base.filter(function (lx) {
      var s = getStatus(st, lx.id);
      return s === "waking" || s === "unseen";
    }), st);
  }

  function shuffleCopy(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function buildGauntletSet() {
    var st = loadState();
    var priority = ALL_CLOZE.filter(function (c) {
      return c._ep.lexemes.some(function (lx) {
        var s = getStatus(st, lx.id);
        return s === "learned" || s === "waking" || st.starred[lx.id];
      });
    });
    var pool = priority.length >= 6 ? priority : ALL_CLOZE;
    gauntletSet = shuffleCopy(pool).slice(0, 6);
    gauntletInputs = {};
    gauntletVerdicts = {};
  }

  function buildSprintSet() {
    var st = loadState();
    var marked = sortStarredFirst(ALL_LEXEMES.filter(function (lx) {
      var s = getStatus(st, lx.id);
      return s !== "known" && (st.starred[lx.id] || s === "learned" || s === "waking");
    }), st);
    var pool = marked.length >= 3 ? marked : ALL_LEXEMES.filter(function (lx) { return getStatus(st, lx.id) !== "known"; });
    sprintLexIds = pool.slice(0, 3).map(function (lx) { return lx.id; });
    sprintText = "";
    sprintVerdict = null;
    sprintAudited = false;
    sprintCleared = false;
  }

  function renderReviewHub() {
    var mount = document.getElementById("lexReviewMount");
    if (!mount) return;
    var st = loadState();
    var stats = computeStats();

    if (reviewBoxFilter === null) {
      if (reviewDeck === "starred" && stats.starred === 0) {
        reviewDeck = stats.due > 0 ? "due" : (stats.learned > 0 ? "learned" : "unseen");
      } else if (reviewDeck === "due" && stats.due === 0 && stats.starred > 0) {
        reviewDeck = "starred";
      }
    }

    // Genuinely clickable Leitner Box 1–5 filter buttons!
    var boxLabels = ["Box 1 (1d)", "Box 2 (3d)", "Box 3 (7d)", "Box 4 (14d)", "Box 5 (30d)"];
    var leitnerHtml =
      '<button type="button" class="lex-box-btn' + (reviewBoxFilter === null ? " active" : "") + '" data-rbox="all">All Boxes</button>' +
      boxLabels.map(function (lbl, i) {
        var bNum = i + 1;
        return (
          '<button type="button" class="lex-box-btn' + (reviewBoxFilter === bNum ? " active" : "") + '" data-rbox="' + bNum + '">' +
            '<span>' + lbl + '</span> <strong>' + stats.boxes[i] + '</strong>' +
          '</button>'
        );
      }).join("");

    var modeTabsHtml = [
      { id: "recall", label: "Mode A: Context Recall Slice" },
      { id: "gauntlet", label: "Mode B: Interleaved Trap Gauntlet" },
      { id: "sprint", label: "Mode C: 3-Word Transfer Sprint" }
    ].map(function (m) {
      return '<button type="button" class="lex-stage-btn' + (reviewMode === m.id ? " active" : "") + '" data-rmode="' + m.id + '">' + esc(m.label) + '</button>';
    }).join("");

    var bodyHtml = reviewMode === "recall"
      ? renderReviewRecallHtml(st, stats)
      : (reviewMode === "gauntlet" ? renderReviewGauntletHtml() : renderReviewSprintHtml());

    // Archive Bank (Learned + Starred + Recoverable Known tab!)
    var archiveItems = ALL_LEXEMES.filter(function (lx) {
      var s = getStatus(st, lx.id);
      var isStar = !!st.starred[lx.id];
      if (archiveFilter === "known") return s === "known";
      if (s === "known") return false;
      if (archiveFilter === "starred") return isStar;
      if (archiveFilter === "due") return isSrsDue(st.srs[lx.id]);
      return s === "learned" || isStar;
    });
    archiveItems = sortStarredFirst(archiveItems, st);

    var archiveRows = archiveItems.length
      ? archiveItems.map(function (lx) {
        var rec = st.srs[lx.id];
        var s = getStatus(st, lx.id);
        var isStar = !!st.starred[lx.id];
        return (
          '<div class="lex-arch-row">' +
            '<div>' +
              (isStar ? '<span class="star-mark">★</span> ' : "") +
              '<strong>' + esc(lx.headword) + '</strong> ' +
              '<span class="meta-pos">' + esc(lx.pos) + '</span> ' +
              '<span class="meta-dot">&middot;</span> ' +
              '<span class="meta-src meta-' + esc(lx._ep.sourceType) + '">' + esc(lx._ep.sourceBadge) + '</span>' +
            '</div>' +
            '<div class="lex-arch-meta">' +
              (s === "known"
                ? '<span class="meta-pos">Dissolved (Known)</span><button type="button" class="btn btn-outline btn-sm" data-arch-restore="' + esc(lx.id) + '">Restore Word</button>'
                : (rec ? '<span class="meta-srs">Box ' + rec.box + ' · ' + esc(formatDueLabel(rec)) + '</span>' : "") +
                  '<button type="button" class="btn btn-outline btn-sm' + (isStar ? " is-starred" : "") + '" data-arch-star="' + esc(lx.id) + '">' + (isStar ? "Unstar" : "Star") + '</button>' +
                  '<button type="button" class="btn btn-outline btn-sm" data-arch-peek="' + esc(lx.id) + '">Quick-Peek</button>' +
                  '<button type="button" class="btn btn-emerald btn-sm" data-arch-jump="' + esc(lx.id) + '">Source &rarr;</button>') +
            '</div>' +
          '</div>'
        );
      }).join("")
      : '<div class="lex-empty" style="padding:14px;">No items in this archive filter yet.</div>';

    mount.innerHTML =
      '<div class="lex-retention-strip">' +
        '<div class="lex-leitner-row" role="group" aria-label="Filter Review Hub by Leitner Box">' + leitnerHtml + '</div>' +
        '<div class="lex-meta-inline"><span>Session Cleared: <strong>' + sessionCleared + '</strong></span></div>' +
      '</div>' +
      '<div class="lex-stage-bar" style="margin-bottom:14px;">' + modeTabsHtml + '</div>' +
      bodyHtml +
      '<details class="ref-drawer" style="margin-top:18px;">' +
        '<summary>' +
          '<span class="ref-drawer-left">' +
            '<span class="ref-drawer-pill">Archive Bank</span>' +
            '<span>Learned, Starred &amp; Known Words (' + archiveItems.length + ' shown)</span>' +
          '</span>' +
          SVG_CHEVRON +
        '</summary>' +
        '<div class="ref-drawer-body">' +
          '<div class="group-tabs" style="margin-bottom:10px;">' +
            '<button type="button" class="group-tab' + (archiveFilter === "all" ? " active" : "") + '" data-afilt="all">Learned &amp; Starred</button>' +
            '<button type="button" class="group-tab' + (archiveFilter === "starred" ? " active" : "") + '" data-afilt="starred">Starred ★ (' + stats.starred + ')</button>' +
            '<button type="button" class="group-tab' + (archiveFilter === "due" ? " active" : "") + '" data-afilt="due">Due Now (' + stats.due + ')</button>' +
            '<button type="button" class="group-tab' + (archiveFilter === "known" ? " active" : "") + '" data-afilt="known">Known / Dissolved (' + stats.known + ')</button>' +
          '</div>' +
          '<div class="lex-arch-list">' + archiveRows + '</div>' +
        '</div>' +
      '</details>';

    bindReviewEvents(mount);
  }

  function renderReviewRecallHtml(st, stats) {
    var deckTabs = [
      { id: "starred", label: "Starred ★ (" + stats.starred + ")" },
      { id: "due", label: "Due Now (" + stats.due + ")" },
      { id: "learned", label: "Learned Archive (" + stats.learned + ")" },
      { id: "unseen", label: "Unseen & Waking (" + (stats.activeDenominator - stats.learned) + ")" }
    ].map(function (d) {
      return '<button type="button" class="group-tab' + (reviewBoxFilter === null && reviewDeck === d.id ? " active" : "") + '" data-rdeck="' + d.id + '">' + esc(d.label) + '</button>';
    }).join("");

    var items = getDeckItems(reviewDeck);
    if (!items.length) {
      return (
        '<div class="lex-lab-toolbar"><div class="group-tabs">' + deckTabs + '</div></div>' +
        '<div class="lex-empty">No cards in this filter right now. Click <strong>All Boxes</strong> or choose another deck above.</div>'
      );
    }
    if (reviewCursor >= items.length) reviewCursor = 0;
    var lx = items[reviewCursor];
    var gTag = TAG_MAP[lx.grammarTag] || { label: lx.grammarTag };
    var rec = st.srs[lx.id];
    var isStar = !!st.starred[lx.id];
    var masked = extractMaskedSentence(lx);

    var revealHtml = reviewRevealed
      ? (
        '<div class="lex-queue-reveal">' +
          '<div class="lex-queue-ans">' +
            '<strong>' + esc(lx.headword) + '</strong> ' +
            '<span class="meta-pos">' + esc(lx.pos) + '</span> ' +
            '<button type="button" class="btn btn-outline btn-sm" id="revSpeakBtn">' + SVG_VOLUME + ' Pronounce</button>' +
          '</div>' +
          '<div class="lex-hook-box" style="margin-top:10px;"><div class="lex-field-label">Grammar Hook</div><p>' + esc(lx.grammarHook) + '</p></div>' +
          '<details class="lex-fold-meta" id="revFoldCollocations"><summary><span>Collocations <small>(' + lx.collocations.length + ')</small></span><span class="lex-fold-chev">&#9662;</span></summary><div class="lex-fold-meta-body"><div class="lex-static-list">' + lx.collocations.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('<span class="meta-dot">&middot;</span>') + '</div></div></details>' +
          '<div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
            '<button type="button" class="btn btn-primary btn-sm lex-cn-btn" id="revCnBtn">' + SVG_LOCK + ' <span>Reveal Chinese Meaning</span></button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="revPeekBtn">Quick-Peek Full Card</button>' +
          '</div>' +
          '<div class="lex-queue-grade">' +
            '<button type="button" class="btn btn-outline btn-sm" data-srs-grade="again">Again (Reset Box 1 · 1d)</button>' +
            '<button type="button" class="btn btn-emerald btn-sm" data-srs-grade="good">' + SVG_CHECK + ' Good (+1 Box &amp; Slice)</button>' +
            '<button type="button" class="btn btn-primary btn-sm" data-srs-grade="easy">' + SVG_CHECK + ' Easy (+2 Boxes &amp; Slice)</button>' +
            '<button type="button" class="btn btn-outline btn-sm' + (isStar ? " is-starred" : "") + '" id="revStarBtn">' + (isStar ? "★ Unstar" : "☆ Star") + '</button>' +
            '<button type="button" class="lex-peek-jump" id="revJumpBtn">Open in Source Episode &rarr;</button>' +
          '</div>' +
        '</div>'
      )
      : '<div style="margin-top:14px;"><button type="button" class="btn btn-emerald" id="revRevealBtn">Reveal Term &amp; Grammar Frame</button></div>';

    return (
      '<div class="lex-lab-toolbar">' +
        '<div class="group-tabs">' + deckTabs + '</div>' +
        '<span class="lex-counter">' + (reviewBoxFilter ? "Box " + reviewBoxFilter + " · " : "") + 'Card ' + (reviewCursor + 1) + ' of ' + items.length + '</span>' +
      '</div>' +
      '<section class="lex-queue-card" id="lexReviewCard">' +
        '<div class="lex-meta-inline">' +
          (isStar ? '<span class="star-mark">★ Priority Starred</span><span class="meta-dot">&middot;</span>' : "") +
          '<span class="meta-src meta-' + esc(lx._ep.sourceType) + '">' + esc(lx._ep.sourceBadge) + '</span>' +
          '<span class="meta-dot">&middot;</span>' +
          '<span class="meta-gram">' + esc(gTag.label) + '</span>' +
          (rec ? '<span class="meta-dot">&middot;</span><span class="meta-srs">Box ' + rec.box + ' (' + esc(formatDueLabel(rec)) + ')</span>' : "") +
        '</div>' +
        '<blockquote class="lex-queue-prompt">' + esc(masked) + '</blockquote>' +
        '<div class="lex-block"><div class="lex-field-label">English Definition Clue</div><p class="lex-en-def">' + esc(lx.enDef) + '</p></div>' +
        revealHtml +
      '</section>'
    );
  }

  function renderReviewGauntletHtml() {
    if (!gauntletSet.length) buildGauntletSet();
    var st = loadState();
    var hasGraded = Object.keys(gauntletVerdicts).length > 0;
    var credited = 0;
    var rows = gauntletSet.map(function (item, idx) {
      var uVal = gauntletInputs[item.id] || "";
      var v = gauntletVerdicts[item.id] || null;
      var ok = v && (v.verdict === "exact" || v.verdict === "alternative");
      var isMissed = v && !ok;
      if (ok) credited += 1;
      if (ok) {
        return (
          '<div class="lex-cloze-collapsed">' +
            '<span class="lex-cloze-num">T' + (idx + 1) + '</span>' +
            '<span class="verdict-label v-' + esc(v.verdict) + '">' + esc(v.badge) + '</span>' +
            '<span>' + esc(uVal || item.accepted[0]) + '</span>' +
            '<span class="meta-dot">&middot;</span>' +
            '<span class="meta-src meta-' + esc(item._ep.sourceType) + '">' + esc(item._ep.sourceBadge) + '</span>' +
          '</div>'
        );
      }
      var gTag = TAG_MAP[item.grammarTag] || { short: item.grammarTag };
      var starRowHtml = (v && item._lexId) ? renderPracticeStarBarHtml(item._lexId, isMissed, st) : "";
      return (
        '<div class="lex-cloze-row' + (v ? (" v-row-" + v.verdict) : "") + '">' +
          '<div class="lex-meta-inline" style="margin-bottom:6px;">' +
            '<span class="lex-cloze-num">T' + (idx + 1) + '</span><span class="meta-dot">&middot;</span>' +
            '<span class="meta-gram">' + esc(gTag.short) + '</span><span class="meta-dot">&middot;</span>' +
            '<span class="meta-src meta-' + esc(item._ep.sourceType) + '">' + esc(item._ep.sourceBadge) + '</span>' +
          '</div>' +
          '<div class="lex-cloze-line">' +
            '<span>' + esc(item.before) + '</span> ' +
            '<input type="text" class="lex-cloze-input" data-g-id="' + esc(item.id) + '" value="' + esc(uVal) + '" placeholder="' + esc(item.cue) + '" autocomplete="off" spellcheck="false" /> ' +
            '<span>' + esc(item.after) + '</span>' +
          '</div>' +
          renderVerdictCard(v) +
          starRowHtml +
        '</div>'
      );
    }).join("");

    return (
      '<section class="lex-stage-card" id="lexGauntletCard">' +
        '<div class="lex-stage-head">' +
          '<div><h3>Interleaved Grammar Trap Gauntlet (6 Mixed Frames)</h3><p>Cross-series mixed drill powered by 4-Tier Hybrid Judging.</p></div>' +
          '<div class="lex-stage-actions">' +
            '<button type="button" class="btn btn-emerald btn-sm" id="gCheckOfflineBtn">Check Offline</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="gCheckAiBtn">Check with AI</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="gNewBtn">New 6-Trap Set</button>' +
          '</div>' +
        '</div>' +
        (hasGraded ? '<div class="lex-cloze-score">Gauntlet Score: <strong>' + credited + ' / ' + gauntletSet.length + '</strong></div>' : "") +
        '<div class="lex-cloze-list">' + rows + '</div>' +
      '</section>'
    );
  }

  function renderReviewSprintHtml() {
    if (!sprintLexIds.length) buildSprintSet();
    var terms = sprintLexIds.map(function (id) { return LEX_MAP[id]; }).filter(Boolean);
    var targetsHtml = terms.map(function (lx) {
      var hit = lexemeMatchedInText(sprintText, lx);
      return '<span class="lex-target-meta' + (hit ? " hit" : "") + '">' + esc(lx.headword) + (hit ? " ✓" : "") + '</span>';
    }).join('<span class="meta-dot">&middot;</span>');
    var clues = terms.map(function (lx) {
      return '<li><strong>' + esc(lx.headword) + '</strong> (' + esc(lx.pos) + '): ' + esc(lx.grammarHook) + '</li>';
    }).join("");
    var sprintCanClear = sprintCleared || canUnlockClear(sprintVerdict, sprintAudited);
    var sprintAuditHtml = (!sprintCleared && sprintVerdict && sprintVerdict.verdict === "slip")
      ? '<label class="lex-audit-gate"><input type="checkbox" id="sAuditChk"' + (sprintAudited ? " checked" : "") + ' /><span>I reviewed the grammar frames above and verified my transfer sprint.</span></label>'
      : "";

    return (
      '<section class="lex-stage-card' + (sprintCleared ? " is-cleared-card" : "") + '" id="lexSprintCard">' +
        '<div class="lex-stage-head">' +
          '<div><h3>3-Word Active Transfer Sprint</h3><p>Weave all 3 priority terms into 1&ndash;2 coherent Band 8 sentences.</p></div>' +
          '<div class="lex-stage-actions"><button type="button" class="btn btn-outline btn-sm" id="sNewBtn">Draw 3 New Terms</button></div>' +
        '</div>' +
        '<div class="lex-static-list" id="lexSprintChips" style="margin-bottom:10px;">' + targetsHtml + '</div>' +
        '<ul class="lex-rule-list" style="margin-bottom:12px;">' + clues + '</ul>' +
        '<textarea id="lexSprintInput" class="lex-textarea" rows="4" placeholder="Write 1-2 cohesive sentences incorporating all 3 terms above...">' + esc(sprintText) + '</textarea>' +
        '<div class="lex-stage-actions" style="margin-top:11px;">' +
          '<button type="button" class="btn btn-emerald btn-sm" id="sEvalOfflineBtn">Diagnose Offline</button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="sEvalAiBtn">Diagnose with AI</button>' +
          '<button type="button" class="btn ' + (sprintCleared ? "btn-outline is-learned-btn" : "btn-outline") + ' btn-sm" id="sSliceBtn"' + (sprintCanClear ? "" : " disabled") + ' title="' + (sprintCanClear ? "Mark this sprint cleared" : "Pass Offline or AI diagnosis first") + '">' + SVG_CHECK + ' ' + (sprintCleared ? "Cleared" : "Slice / Mark Cleared") + '</button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="sCopyBtn">Copy for Coach</button>' +
        '</div>' +
        renderVerdictCard(sprintVerdict) +
        sprintAuditHtml +
      '</section>'
    );
  }

  function bindReviewEvents(mount) {
    mount.querySelectorAll("[data-rbox]").forEach(function (b) {
      b.addEventListener("click", function () {
        var val = b.getAttribute("data-rbox");
        reviewBoxFilter = val === "all" ? null : Number(val);
        reviewCursor = 0;
        reviewRevealed = false;
        reviewCnUnlocked = false;
        renderReviewHub();
      });
    });
    mount.querySelectorAll("[data-rmode]").forEach(function (b) {
      b.addEventListener("click", function () { reviewMode = b.getAttribute("data-rmode"); renderReviewHub(); });
    });
    mount.querySelectorAll("[data-rdeck]").forEach(function (b) {
      b.addEventListener("click", function () {
        reviewBoxFilter = null;
        reviewDeck = b.getAttribute("data-rdeck");
        reviewCursor = 0;
        reviewRevealed = false;
        reviewCnUnlocked = false;
        renderReviewHub();
      });
    });

    var revBtn = document.getElementById("revRevealBtn");
    if (revBtn) revBtn.addEventListener("click", function () { reviewRevealed = true; renderReviewHub(); });

    var items = getDeckItems(reviewDeck);
    var activeItem = items[reviewCursor];
    var spBtn = document.getElementById("revSpeakBtn");
    if (spBtn && activeItem) spBtn.addEventListener("click", function () { speakText(activeItem.headword); });
    var cnBtn = document.getElementById("revCnBtn");
    if (cnBtn && activeItem) cnBtn.addEventListener("click", function () { openFloatCn(activeItem.id); });
    var pkBtn = document.getElementById("revPeekBtn");
    if (pkBtn && activeItem) pkBtn.addEventListener("click", function () { openFloatPeek(activeItem.id); });
    var jmpBtn = document.getElementById("revJumpBtn");
    if (jmpBtn && activeItem) jmpBtn.addEventListener("click", function () { selectLexeme(activeItem.id); });
    var starBtn = document.getElementById("revStarBtn");
    if (starBtn && activeItem) starBtn.addEventListener("click", function () { toggleStar(activeItem.id); renderHeaderTelemetry(); renderReviewHub(); });

    mount.querySelectorAll("[data-srs-grade]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (!activeItem) return;
        var grade = b.getAttribute("data-srs-grade");
        var cur = loadState();
        var oldBox = (cur.srs[activeItem.id] && cur.srs[activeItem.id].box) || 1;
        var nextBox = grade === "again" ? 1 : (grade === "easy" ? Math.min(5, oldBox + 2) : Math.min(5, oldBox + 1));
        cur.status[activeItem.id] = grade === "again" ? "waking" : "learned";
        enrollSrs(cur, activeItem.id, nextBox);
        saveState(cur);

        var cardEl = document.getElementById("lexReviewCard");
        if (grade === "again") {
          reviewCursor += 1;
          reviewRevealed = false;
          reviewCnUnlocked = false;
          renderHeaderTelemetry();
          renderReviewHub();
        } else {
          if (cardEl) cardEl.classList.add("lex-card-slice-out");
          triggerSliceEffect(cardEl, "BOX " + nextBox + " · SLICED", function () {
            if (reviewDeck === "learned" || reviewDeck === "starred") reviewCursor += 1;
            reviewRevealed = false;
            reviewCnUnlocked = false;
            renderHeaderTelemetry();
            renderReviewHub();
          });
        }
      });
    });

    mount.querySelectorAll("[data-g-id]").forEach(function (inp) {
      inp.addEventListener("input", function () { gauntletInputs[inp.getAttribute("data-g-id")] = inp.value; });
    });
    bindPracticeStarAndPeek(mount);
    function runGauntletCheck(mode, btn) {
      if (mode === "ai" && !global.IELTSJudge.isAiActive()) {
        openApiModalWithPrompt("Verify a live DeepSeek, Gemini, or OpenAI connection below to run AI Checking, or click Check Offline anytime.");
        return;
      }
      if (btn) {
        btn.disabled = true;
        btn.textContent = mode === "ai" ? "AI Checking..." : "Checking...";
      }
      Promise.all(gauntletSet.map(function (it) {
        var domIn = mount.querySelector('input[data-g-id="' + it.id + '"]');
        var uVal = (domIn ? domIn.value : gauntletInputs[it.id]) || "";
        gauntletInputs[it.id] = uVal;
        return global.IELTSJudge.evaluateHybrid({
          mode: mode,
          kind: "cloze",
          sentence: it.before + " [___] " + it.after,
          accepted: it.accepted,
          cue: it.cue,
          userInput: uVal,
          item: it
        }).then(function (res) { return { id: it.id, res: res }; });
      })).then(function (results) {
        gauntletVerdicts = {};
        var hits = 0;
        results.forEach(function (r) {
          gauntletVerdicts[r.id] = r.res;
          if (r.res.verdict === "exact" || r.res.verdict === "alternative") hits += 1;
        });
        if (hits > 0) {
          triggerSliceEffect(document.getElementById("lexGauntletCard"), hits + "/" + gauntletSet.length + " CREDITED", function () { renderReviewHub(); });
        } else {
          renderReviewHub();
        }
      });
    }

    var gCheckOff = document.getElementById("gCheckOfflineBtn");
    if (gCheckOff) gCheckOff.addEventListener("click", function () { runGauntletCheck("offline", gCheckOff); });
    var gCheckAi = document.getElementById("gCheckAiBtn");
    if (gCheckAi) gCheckAi.addEventListener("click", function () { runGauntletCheck("ai", gCheckAi); });
    var gNew = document.getElementById("gNewBtn");
    if (gNew) gNew.addEventListener("click", function () { buildGauntletSet(); renderReviewHub(); });

    var sInp = document.getElementById("lexSprintInput");
    if (sInp) sInp.addEventListener("input", function () {
      sprintText = sInp.value;
      if (sprintVerdict) {
        sprintVerdict = null;
        sprintAudited = false;
        var sb = document.getElementById("sSliceBtn");
        if (sb && !sprintCleared) sb.disabled = true;
      }
      var wrap = document.getElementById("lexSprintChips");
      if (wrap) {
        var terms = sprintLexIds.map(function (id) { return LEX_MAP[id]; }).filter(Boolean);
        wrap.innerHTML = terms.map(function (lx) {
          var hit = lexemeMatchedInText(sprintText, lx);
          return '<span class="lex-target-meta' + (hit ? " hit" : "") + '">' + esc(lx.headword) + (hit ? " ✓" : "") + '</span>';
        }).join('<span class="meta-dot">&middot;</span>');
      }
    });
    var sNew = document.getElementById("sNewBtn");
    if (sNew) sNew.addEventListener("click", function () { buildSprintSet(); renderReviewHub(); });

    function runSprintEval(mode, btn) {
      if (mode === "ai" && !global.IELTSJudge.isAiActive()) {
        openApiModalWithPrompt("Configure and enable a BYOK API key below to run AI Diagnosis, or click Diagnose Offline anytime.");
        return;
      }
      if (btn) { btn.disabled = true; btn.textContent = mode === "ai" ? "AI Diagnosing..." : "Diagnosing..."; }
      var termObjs = sprintLexIds.map(function (id) { return LEX_MAP[id]; }).filter(Boolean);
      var termNames = termObjs.map(function (lx) { return lx.headword; }).join(", ");
      global.IELTSJudge.evaluateHybrid({
        mode: mode,
        kind: "sprint",
        prompt: "Weave these 3 target terms accurately into 1-2 Band 8 sentences: " + termNames,
        modelAnswer: "",
        userInput: sprintText,
        item: { targetTerms: termObjs.map(function (lx) { return { headword: lx.headword, surface: lx.surface }; }) }
      }).then(function (res) {
        sprintVerdict = res;
        sprintAudited = false;
        renderReviewHub();
      });
    }

    var sEvalOff = document.getElementById("sEvalOfflineBtn");
    if (sEvalOff) sEvalOff.addEventListener("click", function () { runSprintEval("offline", sEvalOff); });
    var sEvalAi = document.getElementById("sEvalAiBtn");
    if (sEvalAi) sEvalAi.addEventListener("click", function () { runSprintEval("ai", sEvalAi); });
    var sAud = document.getElementById("sAuditChk");
    if (sAud) sAud.addEventListener("change", function () { sprintAudited = sAud.checked; renderReviewHub(); });
    var sSlice = document.getElementById("sSliceBtn");
    if (sSlice) sSlice.addEventListener("click", function () {
      if (!canUnlockClear(sprintVerdict, sprintAudited)) return;
      sprintCleared = true;
      triggerSliceEffect(document.getElementById("lexSprintCard"), "SPRINT CLEARED", function () { renderReviewHub(); });
    });
    var sCopy = document.getElementById("sCopyBtn");
    if (sCopy) sCopy.addEventListener("click", function () {
      var terms = sprintLexIds.map(function (id) { return LEX_MAP[id] ? LEX_MAP[id].headword : id; }).join(", ");
      var md = global.IELTSCore && global.IELTSCore.buildExportMarkdown
        ? global.IELTSCore.buildExportMarkdown({
            module: "Context Lexicon — Review Sprint",
            scopeLabel: "3-Word Active Transfer Sprint",
            items: [{ title: "Target Terms: " + terms, taskType: "Active Transfer", userAnswer: sprintText || "(Empty)" }]
          })
        : ("Target terms: " + terms + "\n\n" + sprintText);
      if (global.IELTSCore && global.IELTSCore.copyToClipboard) global.IELTSCore.copyToClipboard(md, sCopy);
    });

    mount.querySelectorAll("[data-afilt]").forEach(function (b) { b.addEventListener("click", function () { archiveFilter = b.getAttribute("data-afilt"); renderReviewHub(); }); });
    mount.querySelectorAll("[data-arch-star]").forEach(function (b) { b.addEventListener("click", function () { toggleStar(b.getAttribute("data-arch-star")); renderHeaderTelemetry(); renderReviewHub(); }); });
    mount.querySelectorAll("[data-arch-restore]").forEach(function (b) {
      b.addEventListener("click", function () { setWordLifecycle(b.getAttribute("data-arch-restore"), "unseen"); toast("Word restored to active targets."); renderHeaderTelemetry(); renderReviewHub(); });
    });
    mount.querySelectorAll("[data-arch-peek]").forEach(function (b) { b.addEventListener("click", function () { openFloatPeek(b.getAttribute("data-arch-peek")); }); });
    mount.querySelectorAll("[data-arch-jump]").forEach(function (b) { b.addEventListener("click", function () { selectLexeme(b.getAttribute("data-arch-jump")); }); });
  }

  /* ========================================================================
     10. View 4: Advanced Grammar — Complex-Clause Interference Lab (28 Drills)
     ======================================================================== */
  function countAdvCleared(list, st) {
    var prog = (st && st.advProgress) || {};
    return list.filter(function (it) { return prog[it.id] && prog[it.id].cleared; }).length;
  }

  function markAdvCleared(itemId, verdict) {
    var cur = loadState();
    if (!cur.advProgress) cur.advProgress = {};
    cur.advProgress[itemId] = { cleared: true, verdict: verdict || "exact", updatedAt: new Date().toISOString() };
    saveState(cur);
  }

  function renderAdvancedGrammar() {
    var mount = document.getElementById("lexAdvancedMount");
    if (!mount) return;
    var st = loadState();

    var tabsHtml = [
      { id: "anchors", label: "1. Long-Distance Anchors (" + countAdvCleared(ADV.anchors, st) + "/" + ADV.anchors.length + ")" },
      { id: "switchboard", label: "2. Frame Switchboard (" + countAdvCleared(ADV.switchboard, st) + "/" + ADV.switchboard.length + ")" },
      { id: "surgery", label: "3. Clause Surgery (" + countAdvCleared(ADV.surgery, st) + "/" + ADV.surgery.length + ")" },
      { id: "synthesis", label: "4. Dual-Constraint Synthesis (" + countAdvCleared(ADV.synthesis, st) + "/" + ADV.synthesis.length + ")" }
    ].map(function (t) {
      return '<button type="button" class="lex-stage-btn' + (advFormat === t.id ? " active" : "") + '" data-adv-fmt="' + t.id + '">' + esc(t.label) + '</button>';
    }).join("");

    var contentHtml = "";
    if (advFormat === "anchors") contentHtml = renderAdvAnchorsHtml(st);
    else if (advFormat === "switchboard") contentHtml = renderAdvSwitchboardHtml(st);
    else if (advFormat === "surgery") contentHtml = renderAdvSurgeryHtml(st);
    else contentHtml = renderAdvSynthesisHtml(st);

    mount.innerHTML =
      '<div class="lex-work-strip">' +
        '<div class="lex-stage-bar cols-4" role="tablist" aria-label="Advanced Grammar Lab format">' + tabsHtml + '</div>' +
        '<p style="font-size:0.94rem;color:var(--ink-soft);line-height:1.56;">Targeted complex-clause interference drills grounded directly in your Writing &amp; Reading error profile (nested S&ndash;V agreement, colliding verb frames, 50-word run-ons, and dual constraints).</p>' +
      '</div>' +
      contentHtml;

    mount.querySelectorAll("[data-adv-fmt]").forEach(function (b) {
      b.addEventListener("click", function () { advFormat = b.getAttribute("data-adv-fmt"); renderAdvancedGrammar(); });
    });

    bindAdvEvents(mount);
  }

  function renderAdvAnchorsHtml(st) {
    var prog = (st && st.advProgress) || {};
    return (
      '<div class="lex-adv-list">' +
      ADV.anchors.map(function (it, idx) {
        var val = advAnchorInputs[it.id] || "";
        var v = advAnchorVerdicts[it.id] || null;
        var cleared = !!(prog[it.id] && prog[it.id].cleared);
        var sentHtml = v
          ? (
            '<span>' + esc(it.beforeAnchor) + '</span>' +
            '<span class="syn-anchor" title="True syntactic anchor">' + esc(it.anchor) + ' <em>[ANCHOR]</em></span>' +
            '<span>' + esc(it.midBeforeDistractor) + '</span>' +
            '<span class="syn-trap" title="Interference distractor">' + esc(it.distractor) + ' <em>[TRAP]</em></span>' +
            '<span>' + esc(it.midAfterDistractor) + '</span>' +
            '<input type="text" class="lex-cloze-input" data-anc-id="' + esc(it.id) + '" value="' + esc(val) + '" placeholder="' + esc(it.cue) + '" autocomplete="off" spellcheck="false" />' +
            '<span>' + esc(it.afterSlot) + '</span>'
          )
          : (
            '<span>' + esc(it.beforeAnchor + it.anchor + it.midBeforeDistractor + it.distractor + it.midAfterDistractor) + '</span>' +
            '<input type="text" class="lex-cloze-input" data-anc-id="' + esc(it.id) + '" value="' + esc(val) + '" placeholder="' + esc(it.cue) + '" autocomplete="off" spellcheck="false" />' +
            '<span>' + esc(it.afterSlot) + '</span>'
          );

        var wiringNote = v
          ? '<div class="syn-wire-note"><strong>Anchor:</strong> ' + esc(it.anchorNote) + ' &middot; <strong>Distractor:</strong> ' + esc(it.distractorNote) + '</div>'
          : "";

        return (
          '<article class="lex-stage-card' + (cleared ? " is-cleared-card" : "") + '" id="card_' + esc(it.id) + '">' +
            '<div class="lex-meta-inline" style="margin-bottom:8px;"><span class="lex-cloze-num">A' + (idx + 1) + '</span><span class="meta-dot">&middot;</span><span class="meta-gram">' + esc(it.trapTag) + '</span><span class="meta-dot">&middot;</span><span>' + esc(it.title) + '</span>' + (cleared ? '<span class="meta-dot">&middot;</span><span class="meta-gram">CLEARED ✓</span>' : "") + '</div>' +
            '<div class="lex-cloze-line">' + sentHtml + '</div>' +
            '<div class="lex-stage-actions" style="margin-top:11px;">' +
              '<button type="button" class="btn btn-emerald btn-sm" data-anc-check="' + esc(it.id) + '" data-mode="offline">Check Offline &amp; Reveal Wire</button>' +
              '<button type="button" class="btn btn-outline btn-sm" data-anc-check="' + esc(it.id) + '" data-mode="ai">Diagnose with AI</button>' +
            '</div>' +
            wiringNote +
            renderVerdictCard(v) +
          '</article>'
        );
      }).join("") +
      '</div>'
    );
  }

  function renderAdvSwitchboardHtml(st) {
    var prog = (st && st.advProgress) || {};
    return (
      '<div class="lex-adv-list">' +
      ADV.switchboard.map(function (it, idx) {
        var inp = advSwInputs[it.id] || { s1: "", s2: "" };
        var vv = advSwVerdicts[it.id] || { s1: null, s2: null };
        var cleared = !!(prog[it.id] && prog[it.id].cleared);
        return (
          '<article class="lex-stage-card' + (cleared ? " is-cleared-card" : "") + '" id="card_' + esc(it.id) + '">' +
            '<div class="lex-meta-inline" style="margin-bottom:8px;"><span class="lex-cloze-num">SW' + (idx + 1) + '</span><span class="meta-dot">&middot;</span><span class="meta-gram">' + esc(it.framePair) + '</span>' + (cleared ? '<span class="meta-dot">&middot;</span><span class="meta-gram">CLEARED ✓</span>' : "") + '</div>' +
            '<div class="lex-cloze-line">' +
              '<span>' + esc(it.part1) + '</span>' +
              '<input type="text" class="lex-cloze-input" style="width:170px;" data-sw-id="' + esc(it.id) + '" data-sw-slot="s1" value="' + esc(inp.s1) + '" placeholder="' + esc(it.slot1.cue) + '" autocomplete="off" spellcheck="false" />' +
              '<span>' + esc(it.part2) + '</span>' +
              '<input type="text" class="lex-cloze-input" style="width:170px;" data-sw-id="' + esc(it.id) + '" data-sw-slot="s2" value="' + esc(inp.s2) + '" placeholder="' + esc(it.slot2.cue) + '" autocomplete="off" spellcheck="false" />' +
              '<span>' + esc(it.part3) + '</span>' +
            '</div>' +
            '<div class="lex-stage-actions" style="margin-top:11px;">' +
              '<button type="button" class="btn btn-emerald btn-sm" data-sw-check="' + esc(it.id) + '" data-mode="offline">Check Offline</button>' +
              '<button type="button" class="btn btn-outline btn-sm" data-sw-check="' + esc(it.id) + '" data-mode="ai">Diagnose with AI</button>' +
            '</div>' +
            (vv.s1 ? '<div class="lex-sw-verdicts">' + renderVerdictCard(vv.s1) + renderVerdictCard(vv.s2) + '<div class="syn-wire-note">' + esc(it.explanation) + '</div></div>' : "") +
          '</article>'
        );
      }).join("") +
      '</div>'
    );
  }

  function renderAdvSurgeryHtml(st) {
    var prog = (st && st.advProgress) || {};
    return (
      '<div class="lex-adv-list">' +
      ADV.surgery.map(function (it, idx) {
        var draft = advSurgeryDrafts[it.id] || "";
        var v = advSurgeryVerdicts[it.id] || null;
        var rev = !!advSurgeryReveals[it.id];
        var aud = !!advSurgeryAudited[it.id];
        var cleared = !!(prog[it.id] && prog[it.id].cleared);
        var canClear = cleared || canUnlockClear(v, aud);
        var sents = global.IELTSJudge ? global.IELTSJudge.splitSentences(draft) : [];
        var maxW = sents.reduce(function (mx, s) { return Math.max(mx, global.IELTSJudge.countWords(s)); }, 0);
        var origW = global.IELTSJudge ? global.IELTSJudge.countWords(it.runOnSentence) : 50;
        var auditHtml = (!cleared && v && v.verdict === "slip" && rev)
          ? '<label class="lex-audit-gate"><input type="checkbox" data-surg-aud="' + esc(it.id) + '"' + (aud ? " checked" : "") + ' /><span>I compared with the Band 8 refactor and verified all planted traps are fixed.</span></label>'
          : "";

        return (
          '<article class="lex-stage-card' + (cleared ? " is-cleared-card" : "") + '" id="card_' + esc(it.id) + '">' +
            '<div class="lex-meta-inline" style="margin-bottom:8px;"><span class="lex-cloze-num">S' + (idx + 1) + '</span><span class="meta-dot">&middot;</span><span class="meta-gram">' + esc(it.title) + '</span><span class="meta-dot">&middot;</span><span>' + esc(it.sourceNote) + '</span>' + (cleared ? '<span class="meta-dot">&middot;</span><span class="meta-gram">CLEARED ✓</span>' : "") + '</div>' +
            '<blockquote class="lex-flawed-quote">' + esc(it.runOnSentence) + ' <span class="meta-pos">(' + origW + ' words, 1 overloaded sentence)</span></blockquote>' +
            '<div class="lex-meta-inline" style="margin-bottom:7px;" id="tele_' + esc(it.id) + '"><span>Your refactor: <strong>' + sents.length + '</strong> sentence(s) &middot; Longest: <strong>' + maxW + 'w</strong> (target: 2&ndash;3 sentences, &le;28w each)</span></div>' +
            '<textarea class="lex-textarea" rows="4" data-surg-id="' + esc(it.id) + '" placeholder="Split into 2 clean 18-26 word Band 8 sentences and fix all planted grammar slips...">' + esc(draft) + '</textarea>' +
            '<div class="lex-stage-actions" style="margin-top:11px;">' +
              '<button type="button" class="btn btn-emerald btn-sm" data-surg-eval="' + esc(it.id) + '" data-mode="offline">Diagnose Offline</button>' +
              '<button type="button" class="btn btn-outline btn-sm" data-surg-eval="' + esc(it.id) + '" data-mode="ai">Diagnose with AI</button>' +
              '<button type="button" class="btn btn-outline btn-sm" data-surg-rev="' + esc(it.id) + '">' + (rev ? "Hide Band 8 Refactor" : "Reveal Band 8 Refactor &amp; Checklist") + '</button>' +
              '<button type="button" class="btn ' + (cleared ? "btn-outline is-learned-btn" : "btn-outline") + ' btn-sm" data-surg-clear="' + esc(it.id) + '"' + (canClear ? "" : " disabled") + ' title="' + (canClear ? "Mark this drill cleared" : "Pass Offline or AI diagnosis first") + '">' + SVG_CHECK + ' ' + (cleared ? "Cleared" : "Slice / Mark Cleared") + '</button>' +
            '</div>' +
            renderVerdictCard(v) +
            auditHtml +
            (rev
              ? '<div class="lex-model-box"><div class="lex-field-label">Band 8.0+ Decompressed Model</div><p class="lex-model-sent">' + esc(it.band8Model) + '</p><ul class="lex-rule-list">' + it.checklist.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join("") + '</ul></div>'
              : "") +
          '</article>'
        );
      }).join("") +
      '</div>'
    );
  }

  function renderAdvSynthesisHtml(st) {
    var prog = (st && st.advProgress) || {};
    return (
      '<div class="lex-adv-list">' +
      ADV.synthesis.map(function (it, idx) {
        var draft = advSynthDrafts[it.id] || "";
        var v = advSynthVerdicts[it.id] || null;
        var rev = !!advSynthReveals[it.id];
        var aud = !!advSynthAudited[it.id];
        var cleared = !!(prog[it.id] && prog[it.id].cleared);
        var canClear = cleared || canUnlockClear(v, aud);
        var targetLx = LEX_MAP[it.targetLexId];
        var checksHtml = (it.offlineChecks || []).map(function (ch) {
          var hit = draft && new RegExp(ch.regex, "i").test(draft);
          return '<span class="lex-target-meta' + (hit ? " hit" : "") + '">' + esc(ch.label) + (hit ? " ✓" : "") + '</span>';
        }).join('<span class="meta-dot">&middot;</span>');
        var auditHtml = (!cleared && v && v.verdict === "slip" && rev)
          ? '<label class="lex-audit-gate"><input type="checkbox" data-syn-aud="' + esc(it.id) + '"' + (aud ? " checked" : "") + ' /><span>I compared with the Band 8.5 synthesis model and verified zero interference.</span></label>'
          : "";

        return (
          '<article class="lex-stage-card' + (cleared ? " is-cleared-card" : "") + '" id="card_' + esc(it.id) + '">' +
            '<div class="lex-meta-inline" style="margin-bottom:8px;"><span class="lex-cloze-num">SYN' + (idx + 1) + '</span><span class="meta-dot">&middot;</span><span class="meta-gram">' + esc(it.title) + '</span>' + (cleared ? '<span class="meta-dot">&middot;</span><span class="meta-gram">CLEARED ✓</span>' : "") + '</div>' +
            '<div class="syn-constraints">' +
              '<div><strong>Constraint 1:</strong> ' + esc(it.constraint1) + '</div>' +
              '<div><strong>Constraint 2:</strong> ' + esc(it.constraint2) + '</div>' +
              '<div><strong>Target Lexeme:</strong> ' + esc(targetLx ? targetLx.headword : it.targetLexId) + '</div>' +
            '</div>' +
            '<div class="lex-static-list" id="synchk_' + esc(it.id) + '" style="margin:9px 0;">' + checksHtml + '</div>' +
            '<textarea class="lex-textarea" rows="3" data-syn-id="' + esc(it.id) + '" placeholder="Compose 1 original sentence satisfying both constraints + target lexeme without cross-rule interference...">' + esc(draft) + '</textarea>' +
            '<div class="lex-stage-actions" style="margin-top:11px;">' +
              '<button type="button" class="btn btn-emerald btn-sm" data-syn-eval="' + esc(it.id) + '" data-mode="offline">Diagnose Offline</button>' +
              '<button type="button" class="btn btn-outline btn-sm" data-syn-eval="' + esc(it.id) + '" data-mode="ai">Diagnose with AI</button>' +
              '<button type="button" class="btn btn-outline btn-sm" data-syn-rev="' + esc(it.id) + '">' + (rev ? "Hide Worked Model" : "Reveal Band 8.5 Model &amp; Self-Audit") + '</button>' +
              '<button type="button" class="btn ' + (cleared ? "btn-outline is-learned-btn" : "btn-outline") + ' btn-sm" data-syn-clear="' + esc(it.id) + '"' + (canClear ? "" : " disabled") + ' title="' + (canClear ? "Mark this drill cleared" : "Pass Offline or AI diagnosis first") + '">' + SVG_CHECK + ' ' + (cleared ? "Cleared" : "Slice / Mark Cleared") + '</button>' +
            '</div>' +
            renderVerdictCard(v) +
            auditHtml +
            (rev
              ? '<div class="lex-model-box"><div class="lex-field-label">Band 8.5 Worked Synthesis</div><p class="lex-model-sent">' + esc(it.band8Model) + '</p><ul class="lex-rule-list">' + it.checklist.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join("") + '</ul></div>'
              : "") +
          '</article>'
        );
      }).join("") +
      '</div>'
    );
  }

  function bindAdvEvents(mount) {
    // Format 1: Anchors
    mount.querySelectorAll("[data-anc-id]").forEach(function (inp) {
      inp.addEventListener("input", function () { advAnchorInputs[inp.getAttribute("data-anc-id")] = inp.value; });
    });
    mount.querySelectorAll("[data-anc-check]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-anc-check");
        var mode = btn.getAttribute("data-mode") || "offline";
        if (mode === "ai" && !global.IELTSJudge.isAiActive()) {
          openApiModalWithPrompt("Configure and enable a BYOK API key below to run AI Diagnosis, or click Check Offline anytime.");
          return;
        }
        var it = ADV.anchors.find(function (x) { return x.id === id; });
        if (!it) return;
        var domIn = mount.querySelector('input[data-anc-id="' + id + '"]');
        var uVal = (domIn ? domIn.value : advAnchorInputs[id]) || "";
        advAnchorInputs[id] = uVal;
        btn.disabled = true;
        btn.textContent = mode === "ai" ? "AI Diagnosing..." : "Checking...";
        global.IELTSJudge.evaluateHybrid({
          mode: mode,
          kind: "cloze",
          sentence: it.beforeAnchor + it.anchor + it.midBeforeDistractor + it.distractor + it.midAfterDistractor + "[___]" + it.afterSlot,
          accepted: it.accepted,
          cue: it.cue,
          userInput: uVal,
          item: it
        }).then(function (res) {
          advAnchorVerdicts[id] = res;
          if (res.verdict === "exact" || res.verdict === "alternative") {
            markAdvCleared(id, res.verdict);
            playChime("slice");
          }
          renderAdvancedGrammar();
        });
      });
    });

    // Format 2: Switchboard
    mount.querySelectorAll("[data-sw-id]").forEach(function (inp) {
      inp.addEventListener("input", function () {
        var id = inp.getAttribute("data-sw-id");
        var sl = inp.getAttribute("data-sw-slot");
        if (!advSwInputs[id]) advSwInputs[id] = { s1: "", s2: "" };
        advSwInputs[id][sl] = inp.value;
      });
    });
    mount.querySelectorAll("[data-sw-check]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-sw-check");
        var mode = btn.getAttribute("data-mode") || "offline";
        if (mode === "ai" && !global.IELTSJudge.isAiActive()) {
          openApiModalWithPrompt("Configure and enable a BYOK API key below to run AI Diagnosis, or click Check Offline anytime.");
          return;
        }
        var it = ADV.switchboard.find(function (x) { return x.id === id; });
        if (!it) return;
        var in1 = mount.querySelector('input[data-sw-id="' + id + '"][data-sw-slot="s1"]');
        var in2 = mount.querySelector('input[data-sw-id="' + id + '"][data-sw-slot="s2"]');
        var inp = { s1: (in1 ? in1.value : (advSwInputs[id] && advSwInputs[id].s1)) || "", s2: (in2 ? in2.value : (advSwInputs[id] && advSwInputs[id].s2)) || "" };
        advSwInputs[id] = inp;
        btn.disabled = true;
        btn.textContent = mode === "ai" ? "AI Diagnosing..." : "Checking...";
        Promise.all([
          global.IELTSJudge.evaluateHybrid({ mode: mode, kind: "cloze", sentence: it.part1 + "[___]" + it.part2, accepted: it.slot1.accepted, cue: it.slot1.cue, userInput: inp.s1, item: Object.assign({ explanation: it.explanation }, it.slot1) }),
          global.IELTSJudge.evaluateHybrid({ mode: mode, kind: "cloze", sentence: it.part2 + "[___]" + it.part3, accepted: it.slot2.accepted, cue: it.slot2.cue, userInput: inp.s2, item: Object.assign({ explanation: it.explanation }, it.slot2) })
        ]).then(function (pair) {
          advSwVerdicts[id] = { s1: pair[0], s2: pair[1] };
          if ((pair[0].verdict === "exact" || pair[0].verdict === "alternative") && (pair[1].verdict === "exact" || pair[1].verdict === "alternative")) {
            markAdvCleared(id, "exact");
            playChime("slice");
          }
          renderAdvancedGrammar();
        });
      });
    });

    // Format 3: Surgery
    mount.querySelectorAll("[data-surg-id]").forEach(function (ta) {
      ta.addEventListener("input", function () {
        var id = ta.getAttribute("data-surg-id");
        advSurgeryDrafts[id] = ta.value;
        if (advSurgeryVerdicts[id]) {
          advSurgeryVerdicts[id] = null;
          advSurgeryAudited[id] = false;
        }
        var tele = document.getElementById("tele_" + id);
        if (tele && global.IELTSJudge) {
          var sents = global.IELTSJudge.splitSentences(ta.value);
          var maxW = sents.reduce(function (mx, s) { return Math.max(mx, global.IELTSJudge.countWords(s)); }, 0);
          tele.innerHTML = '<span>Your refactor: <strong>' + sents.length + '</strong> sentence(s) &middot; Longest: <strong>' + maxW + 'w</strong> (target: 2&ndash;3 sentences, &le;28w each)</span>';
        }
      });
    });
    mount.querySelectorAll("[data-surg-eval]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-surg-eval");
        var mode = btn.getAttribute("data-mode") || "offline";
        if (mode === "ai" && !global.IELTSJudge.isAiActive()) {
          openApiModalWithPrompt("Configure and enable a BYOK API key below to run AI Diagnosis, or click Diagnose Offline anytime.");
          return;
        }
        var it = ADV.surgery.find(function (x) { return x.id === id; });
        if (!it) return;
        var ta = mount.querySelector('textarea[data-surg-id="' + id + '"]');
        var draftVal = (ta ? ta.value : advSurgeryDrafts[id]) || "";
        advSurgeryDrafts[id] = draftVal;
        btn.disabled = true;
        btn.textContent = mode === "ai" ? "AI Diagnosing..." : "Diagnosing...";
        global.IELTSJudge.evaluateHybrid({
          mode: mode,
          kind: "surgery",
          prompt: "Split this overloaded run-on into 2 clean Band 8 sentences and eliminate all S-V, article, and verb-frame slips: " + it.runOnSentence,
          modelAnswer: it.band8Model,
          userInput: draftVal,
          item: it
        }).then(function (res) {
          advSurgeryVerdicts[id] = res;
          advSurgeryAudited[id] = false;
          renderAdvancedGrammar();
        });
      });
    });
    mount.querySelectorAll("[data-surg-rev]").forEach(function (btn) {
      btn.addEventListener("click", function () { var id = btn.getAttribute("data-surg-rev"); advSurgeryReveals[id] = !advSurgeryReveals[id]; renderAdvancedGrammar(); });
    });
    mount.querySelectorAll("[data-surg-aud]").forEach(function (chk) {
      chk.addEventListener("change", function () { var id = chk.getAttribute("data-surg-aud"); advSurgeryAudited[id] = chk.checked; renderAdvancedGrammar(); });
    });
    mount.querySelectorAll("[data-surg-clear]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-surg-clear");
        if (!canUnlockClear(advSurgeryVerdicts[id], advSurgeryAudited[id])) return;
        markAdvCleared(id, advSurgeryVerdicts[id].verdict);
        triggerSliceEffect(document.getElementById("card_" + id), "DRILL CLEARED", function () { renderAdvancedGrammar(); });
      });
    });

    // Format 4: Synthesis
    mount.querySelectorAll("[data-syn-id]").forEach(function (ta) {
      ta.addEventListener("input", function () {
        var id = ta.getAttribute("data-syn-id");
        advSynthDrafts[id] = ta.value;
        if (advSynthVerdicts[id]) {
          advSynthVerdicts[id] = null;
          advSynthAudited[id] = false;
        }
        var it = ADV.synthesis.find(function (x) { return x.id === id; });
        var wrap = document.getElementById("synchk_" + id);
        if (it && wrap) {
          wrap.innerHTML = (it.offlineChecks || []).map(function (ch) {
            var hit = ta.value && new RegExp(ch.regex, "i").test(ta.value);
            return '<span class="lex-target-meta' + (hit ? " hit" : "") + '">' + esc(ch.label) + (hit ? " ✓" : "") + '</span>';
          }).join('<span class="meta-dot">&middot;</span>');
        }
      });
    });
    mount.querySelectorAll("[data-syn-eval]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-syn-eval");
        var mode = btn.getAttribute("data-mode") || "offline";
        if (mode === "ai" && !global.IELTSJudge.isAiActive()) {
          openApiModalWithPrompt("Configure and enable a BYOK API key below to run AI Diagnosis, or click Diagnose Offline anytime.");
          return;
        }
        var it = ADV.synthesis.find(function (x) { return x.id === id; });
        if (!it) return;
        var ta = mount.querySelector('textarea[data-syn-id="' + id + '"]');
        var draftVal = (ta ? ta.value : advSynthDrafts[id]) || "";
        advSynthDrafts[id] = draftVal;
        btn.disabled = true;
        btn.textContent = mode === "ai" ? "AI Diagnosing..." : "Diagnosing...";
        global.IELTSJudge.evaluateHybrid({
          mode: mode,
          kind: "synthesis",
          prompt: it.constraint1 + " + " + it.constraint2 + " + target word " + it.targetLexId,
          modelAnswer: it.band8Model,
          userInput: draftVal,
          item: it
        }).then(function (res) {
          advSynthVerdicts[id] = res;
          advSynthAudited[id] = false;
          renderAdvancedGrammar();
        });
      });
    });
    mount.querySelectorAll("[data-syn-rev]").forEach(function (btn) {
      btn.addEventListener("click", function () { var id = btn.getAttribute("data-syn-rev"); advSynthReveals[id] = !advSynthReveals[id]; renderAdvancedGrammar(); });
    });
    mount.querySelectorAll("[data-syn-aud]").forEach(function (chk) {
      chk.addEventListener("change", function () { var id = chk.getAttribute("data-syn-aud"); advSynthAudited[id] = chk.checked; renderAdvancedGrammar(); });
    });
    mount.querySelectorAll("[data-syn-clear]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-syn-clear");
        if (!canUnlockClear(advSynthVerdicts[id], advSynthAudited[id])) return;
        markAdvCleared(id, advSynthVerdicts[id].verdict);
        triggerSliceEffect(document.getElementById("card_" + id), "DRILL CLEARED", function () { renderAdvancedGrammar(); });
      });
    });
  }

  /* ========================================================================
     11. Export, Shortcuts & Bootstrap
     ======================================================================== */
  function buildEpisodeExport(ep, rw) {
    var items = [
      { title: ep.title + " — Drill A (Spot & Fix Frame Slips)", taskType: "Grammar-in-Action", promptSummary: ep.rewrites.spotSlip.flawedSentence, userAnswer: (rw && rw.slip && rw.slip.trim()) || "(Not attempted)" },
      { title: ep.title + " — Drill B (Band 6 to Band 8 Upgrade)", taskType: "Lexical Upgrade", promptSummary: ep.rewrites.upgrade.baseSentence, userAnswer: (rw && rw.upgrade && rw.upgrade.trim()) || "(Not attempted)" }
    ];
    return global.IELTSCore && global.IELTSCore.buildExportMarkdown
      ? global.IELTSCore.buildExportMarkdown({ module: "Context Lexicon Studio", scopeLabel: ep._series.code + " · E" + ep.epNum, items: items })
      : JSON.stringify(items, null, 2);
  }

  function buildFullLexiconExport() {
    var st = loadState();
    var stats = computeStats();
    var learnedWords = ALL_LEXEMES.filter(function (lx) { return getStatus(st, lx.id) === "learned"; }).map(function (lx) { return lx.headword; });
    var starredWords = ALL_LEXEMES.filter(function (lx) { return !!st.starred[lx.id]; }).map(function (lx) { return lx.headword; });
    var items = [{
      title: "Context Lexicon Mastery & SRS Snapshot",
      taskType: "Summary",
      objectiveSummary: "Learned: " + stats.learned + "/" + stats.activeDenominator + " | Known (Dissolved): " + stats.known + " | Starred: " + stats.starred + " | Due: " + stats.due,
      userAnswer: "Learned Archive: " + (learnedWords.join(", ") || "None") + "\nPriority Starred: " + (starredWords.join(", ") || "None")
    }];
    return global.IELTSCore && global.IELTSCore.buildExportMarkdown
      ? global.IELTSCore.buildExportMarkdown({ module: "Context Lexicon & Advanced Grammar Studio", scopeLabel: "Full 216-Term Packet", items: items })
      : JSON.stringify(stats, null, 2);
  }

  function bindGlobalEvents() {
    document.querySelectorAll("[data-lex-view]").forEach(function (btn) {
      btn.addEventListener("click", function () { setView(btn.getAttribute("data-lex-view")); });
    });

    var soundBtn = document.getElementById("lexSoundToggle");
    if (soundBtn) soundBtn.addEventListener("click", function () {
      var cur = loadState();
      cur.prefs.soundOn = !cur.prefs.soundOn;
      saveState(cur);
      renderHeaderTelemetry();
      if (cur.prefs.soundOn) playChime("slice");
    });

    document.addEventListener("keydown", function (e) {
      var tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "c" || e.key === "C") {
        if (activeView === "studio" && activeStage === "read") {
          e.preventDefault();
          if (floatStack.length && floatStack[floatStack.length - 1].type === "cn") {
            floatGoBack();
          } else {
            openFloatCn(activeLexId);
          }
        }
      }
    });

    var copyAllBtn = document.getElementById("lexCopyAllBtn");
    if (copyAllBtn) copyAllBtn.addEventListener("click", function () {
      if (global.IELTSCore && global.IELTSCore.copyToClipboard) global.IELTSCore.copyToClipboard(buildFullLexiconExport(), copyAllBtn);
    });
    var dlAllBtn = document.getElementById("lexDlAllBtn");
    if (dlAllBtn) dlAllBtn.addEventListener("click", function () {
      if (global.IELTSCore && global.IELTSCore.downloadMarkdown) global.IELTSCore.downloadMarkdown("ielts_context_lexicon_export.md", buildFullLexiconExport());
    });
    var resetBtn = document.getElementById("lexResetAllBtn");
    if (resetBtn) resetBtn.addEventListener("click", function () {
      if (global.confirm("Reset all saved mastery states, Known/Starred marks, SRS boxes, and drafts in Context Lexicon Studio?")) {
        saveState(defaultState());
        clozeInputs = {};
        clozeVerdicts = {};
        cnUnlockedForLexId = null;
        grammarUnlockedIds = {};
        sessionCleared = 0;
        renderHeaderTelemetry();
        setView(activeView);
        toast("Context Lexicon local progress has been reset.");
      }
    });
  }

  function boot() {
    initDropdownMenus();
    initFloatOverlay();
    initApiModal();
    bindGlobalEvents();
    global.addEventListener("ielts-ai-status-change", renderHeaderTelemetry);
    global.addEventListener("ielts-lang-change", renderHeaderTelemetry);
    renderHeaderTelemetry();

    var params = null;
    try {
      params = new URLSearchParams(global.location.search || "");
    } catch (e) { params = null; }
    var epParam = params ? String(params.get("ep") || "").trim() : "";
    var stageParam = params ? String(params.get("stage") || "").trim().toLowerCase() : "";
    var lexParam = params ? String(params.get("lex") || "").trim() : "";
    var viewParam = params ? String(params.get("view") || "").trim().toLowerCase() : "";
    var familyParam = params ? String(params.get("family") || "").trim().toLowerCase() : "";
    var fmtParam = params ? String(params.get("fmt") || "").trim().toLowerCase() : "";

    var hash = String(global.location.hash || "").toLowerCase().replace(/^#/, "");
    if (viewParam === "grammar" || (hash === "grammar" && familyParam)) {
      if (familyParam && TAG_MAP[familyParam]) {
        grammarGroupBy = "logic";
        grammarFilter = familyParam;
      }
      setView("grammar");
    } else if (viewParam === "advanced" || (hash === "advanced" && fmtParam)) {
      if (fmtParam === "anchors" || fmtParam === "switchboard" || fmtParam === "surgery" || fmtParam === "synthesis") {
        advFormat = fmtParam;
      }
      setView("advanced");
    } else if (epParam && EP_MAP[epParam]) {
      var validStage = (stageParam === "read" || stageParam === "cloze" || stageParam === "rewrite") ? stageParam : "read";
      var validLex = (lexParam && LEX_MAP[lexParam] && LEX_MAP[lexParam]._epId === epParam) ? lexParam : null;
      selectEpisode(epParam, validLex, validStage);
    } else if (hash === "grammar") setView("grammar");
    else if (hash === "review" || hash === "queue") setView("review");
    else if (hash === "advanced") setView("advanced");
    else if (SERIES_MAP[hash] && SERIES_MAP[hash].episodes.length) selectEpisode(SERIES_MAP[hash].episodes[0].id);
    else setView("studio");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  global.IELTSLexicon = {
    STORAGE_KEY: STORAGE_KEY,
    computeStats: computeStats,
    selectEpisode: selectEpisode,
    selectLexeme: selectLexeme,
    setView: setView,
    openApiModal: openApiModal
  };
})(window);
