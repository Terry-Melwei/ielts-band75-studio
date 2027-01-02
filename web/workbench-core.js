/* ==========================================================================
   Band 7.5+ IELTS Studio — Core Offline Engine
   Zero external dependencies | 100% static & offline compatible
   ========================================================================== */

(function (global) {
  "use strict";

  const STORAGE_KEY = "ielts_academic_wb_v1";

  function defaultState() {
    return {
      version: 1,
      modules: {
        writing: { lessons: {}, tasks: {} },
        reading: { lessons: {}, tasks: {} },
        listening: { lessons: {}, tasks: {} },
        speaking: { lessons: {}, tasks: {} }
      }
    };
  }

  function loadState() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      if (parsed && parsed.modules) {
        ["writing", "reading", "listening", "speaking"].forEach(function (m) {
          if (parsed.modules[m]) {
            base.modules[m] = {
              lessons: parsed.modules[m].lessons || {},
              tasks: parsed.modules[m].tasks || {}
            };
          }
        });
      }
      return base;
    } catch (e) {
      return defaultState();
    }
  }

  function saveState(state) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors gracefully
    }
  }

  function getModuleState(modId) {
    const s = loadState();
    return s.modules[modId] || { lessons: {}, tasks: {} };
  }

  function setLessonDone(modId, lessonId, done) {
    const s = loadState();
    if (!s.modules[modId]) s.modules[modId] = { lessons: {}, tasks: {} };
    s.modules[modId].lessons[lessonId] = !!done;
    saveState(s);
    return s.modules[modId];
  }

  function getTaskState(modId, taskId) {
    const m = getModuleState(modId);
    return m.tasks[taskId] || {};
  }

  function saveTaskState(modId, taskId, patch) {
    const s = loadState();
    if (!s.modules[modId]) s.modules[modId] = { lessons: {}, tasks: {} };
    const prev = s.modules[modId].tasks[taskId] || {};
    s.modules[modId].tasks[taskId] = Object.assign({}, prev, patch, {
      updatedAt: new Date().toISOString()
    });
    saveState(s);
    return s.modules[modId].tasks[taskId];
  }

  const WEAKSPOT_KEY = "ielts_academic_weakspots_v1";
  const AI_CFG_EXCLUDED_KEY = "ielts_lexicon_ai_cfg_v1";
  const BACKUP_KEYS = [
    "ielts_academic_wb_v1",
    "ielts_academic_hl_v1",
    "ielts_academic_nav_v1",
    "ielts_academic_micro_v1",
    "ielts_academic_weakspots_v1",
    "ielts_academic_lexicon_v1",
    "ielts_studio_lang_v1",
    "ielts_studio_tour_v1",
    "ielts_studio_path_v1"
  ];

  const TRAP_CATALOG = {
    "RDG-FNG": {
      module: "reading",
      rule: "Separate FALSE/NO (direct contradiction or quantifier flip) from NOT GIVEN (unstated assumption) before locking an answer.",
      lessonHref: "reading.html#lesson-4"
    },
    "RDG-HDG": {
      module: "reading",
      rule: "Extract each paragraph's topic-plus-pivot idea before checking headings; avoid matching isolated decoy nouns.",
      lessonHref: "reading.html#lesson-3"
    },
    "RDG-FORM": {
      module: "reading",
      rule: "Verify exact word-limit constraints (e.g., ONE WORD ONLY), grammatical slot, and spelling directly from the passage.",
      lessonHref: "reading.html#lesson-2"
    },
    "RDG-KW": {
      module: "reading",
      rule: "Map question keywords to academic paraphrases and synonyms in the passage rather than scanning for identical words.",
      lessonHref: "reading.html#lesson-1"
    },
    "LIS-MAP": {
      module: "listening",
      rule: "Anchor yourself at the starting entrance/landmark and track directional turns (opposite, beyond, adjacent) continuously.",
      lessonHref: "listening.html#lesson-3"
    },
    "LIS-SPEC": {
      module: "listening",
      rule: "Double-check singular/plural '-s', numbers, postcodes, dates, and exact spelling during the transfer check.",
      lessonHref: "listening.html#lesson-2"
    },
    "LIS-DIST": {
      module: "listening",
      rule: "Wait for speaker confirmation or self-correction before finalizing answers; expect first-mentioned options to be revised.",
      lessonHref: "listening.html#lesson-4"
    },
    "GRA-ERR": {
      module: "writing",
      rule: "Audit uncountable subject-verb agreement (equipment/evidence is), articles, and verb frames during a dedicated 4-minute proofread.",
      lessonHref: "writing.html#lesson-6"
    },
    "LR-COLL": {
      module: "writing",
      rule: "Check word-form boundaries (lose vs. loss, distract vs. distraction) and maintain formal academic register throughout.",
      lessonHref: "writing.html#lesson-1"
    },
    "WT2-EXT": {
      module: "writing",
      rule: "Extend every Task 2 main idea with a clear Why/How causal mechanism plus one concrete real-world example.",
      lessonHref: "writing.html#lesson-4"
    },
    "CC-MECH": {
      module: "writing",
      rule: "Keep sentences concise (~20-30 words) and link ideas via clean referencing and lexical substitution instead of mechanical signposts.",
      lessonHref: "writing.html#lesson-5"
    },
    "WT1-OVW": {
      module: "writing",
      rule: "Write a clear high-level Task 1 overview highlighting 2-3 headline trends or contrasts without cramming granular data.",
      lessonHref: "writing.html#lesson-2"
    },
    "SPK-GRA": {
      module: "speaking",
      rule: "Hold consistent past/present/conditional tense control across Part 2 stories and Part 3 hypotheticals without stalling.",
      lessonHref: "speaking.html#lesson-4"
    },
    "SPK-LR": {
      module: "speaking",
      rule: "Paraphrase the examiner's wording naturally with precise collocations instead of memorized idioms or repetitive fillers.",
      lessonHref: "speaking.html#lesson-3"
    },
    "SPK-FC": {
      module: "speaking",
      rule: "Extend Part 1 answers to 20-30 natural words and structure Part 3 with claim -> reason -> concrete example -> nuance.",
      lessonHref: "speaking.html#lesson-2"
    }
  };

  function inferTrapCode(modId, missedItem) {
    var m = String(modId || "").toLowerCase();
    var note = String((missedItem && (missedItem.trapCode || missedItem.trapNote)) || "").toUpperCase();
    if (m === "reading") {
      if (note.indexOf("RDG-FNG") !== -1 || /FALSE|NOT GIVEN|TFNG|YNNG|CONTRADICT|QUANTIFIER/.test(note)) return "RDG-FNG";
      if (note.indexOf("RDG-HDG") !== -1 || /HEADING|PARAGRAPH|MATCHING/.test(note)) return "RDG-HDG";
      if (note.indexOf("RDG-FORM") !== -1 || /WORD LIMIT|ONE WORD|SPELLING|SUMMARY|COMPLETION|GRAMMAR/.test(note)) return "RDG-FORM";
      return "RDG-KW";
    }
    if (m === "listening") {
      if (note.indexOf("LIS-MAP") !== -1 || /MAP|PLAN|DIAGRAM|NORTH|SOUTH|EAST|WEST|OPPOSITE|CORNER|ENTRANCE/.test(note)) return "LIS-MAP";
      if (note.indexOf("LIS-SPEC") !== -1 || /SPELLING|PLURAL|NUMBER|DATE|POSTCODE|TIME|WORD LIMIT/.test(note)) return "LIS-SPEC";
      return "LIS-DIST";
    }
    return null;
  }

  function recordWeakSpotsFromMissed(modId, missedItems) {
    if (!Array.isArray(missedItems) || missedItems.length === 0) return [];
    var counts = {};
    missedItems.forEach(function (item) {
      var code = inferTrapCode(modId, item);
      if (code) counts[code] = (counts[code] || 0) + 1;
    });
    var codes = Object.keys(counts);
    if (!codes.length) return [];

    var list = [];
    try {
      var raw = global.localStorage.getItem(WEAKSPOT_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) list = parsed;
      }
    } catch (e) {
      list = [];
    }

    codes.forEach(function (code) {
      var inc = counts[code];
      var existing = null;
      for (var i = 0; i < list.length; i++) {
        if (list[i] && list[i].code === code) {
          existing = list[i];
          break;
        }
      }
      if (existing) {
        existing.count = (Number(existing.count) || 0) + inc;
        existing.status = "Open";
        existing.updatedAt = new Date().toISOString();
      } else {
        var meta = TRAP_CATALOG[code] || {
          module: String(modId || "reading"),
          rule: "Review missed questions and distractor patterns for " + code + ".",
          lessonHref: String(modId || "reading") + ".html"
        };
        list.unshift({
          id: "ws_" + code.toLowerCase().replace(/[^a-z0-9]+/g, "_"),
          code: code,
          module: meta.module,
          status: "Open",
          count: inc,
          rule: meta.rule,
          lessonHref: meta.lessonHref,
          updatedAt: new Date().toISOString()
        });
      }
    });

    try {
      global.localStorage.setItem(WEAKSPOT_KEY, JSON.stringify(list));
    } catch (e) {}
    try {
      if (global.dispatchEvent && typeof CustomEvent === "function") {
        global.dispatchEvent(new CustomEvent("ielts-weakspots-updated", { detail: { codes: codes } }));
      }
    } catch (e) {}
    return list;
  }

  function setObjectiveResult(modId, taskId, resultObj) {
    var saved = saveTaskState(modId, taskId, { objectiveResult: resultObj });
    if (resultObj && Array.isArray(resultObj.missedItems) && resultObj.missedItems.length > 0) {
      recordWeakSpotsFromMissed(modId, resultObj.missedItems);
    }
    return saved;
  }

  function recordAiWeakSpots(modId, codes) {
    if (!Array.isArray(codes) || !codes.length) return [];
    var m = String(modId || "writing").toLowerCase();
    var valid = [];
    codes.forEach(function (raw) {
      var c = String(raw || "").trim().toUpperCase();
      if (c && TRAP_CATALOG[c] && valid.indexOf(c) === -1) valid.push(c);
    });
    if (!valid.length) return [];

    var list = [];
    try {
      var raw = global.localStorage.getItem(WEAKSPOT_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) list = parsed;
      }
    } catch (e) {
      list = [];
    }

    valid.forEach(function (code) {
      var existing = null;
      for (var i = 0; i < list.length; i++) {
        if (list[i] && list[i].code === code) {
          existing = list[i];
          break;
        }
      }
      if (existing) {
        existing.count = (Number(existing.count) || 0) + 1;
        existing.status = "Open";
        existing.updatedAt = new Date().toISOString();
      } else {
        var meta = TRAP_CATALOG[code];
        list.unshift({
          id: "ws_" + code.toLowerCase().replace(/[^a-z0-9]+/g, "_"),
          code: code,
          module: meta.module || m,
          status: "Open",
          count: 1,
          rule: meta.rule,
          lessonHref: meta.lessonHref || (m + ".html"),
          updatedAt: new Date().toISOString()
        });
      }
    });

    try {
      global.localStorage.setItem(WEAKSPOT_KEY, JSON.stringify(list));
    } catch (e) {}
    try {
      if (global.dispatchEvent && typeof CustomEvent === "function") {
        global.dispatchEvent(new CustomEvent("ielts-weakspots-updated", { detail: { codes: valid } }));
      }
    } catch (e) {}
    return list;
  }

  function buildBackupObject() {
    var data = {};
    BACKUP_KEYS.forEach(function (k) {
      if (k === AI_CFG_EXCLUDED_KEY) return;
      try {
        var raw = global.localStorage.getItem(k);
        if (raw !== null && raw !== undefined) {
          try {
            data[k] = JSON.parse(raw);
          } catch (e) {
            data[k] = raw;
          }
        }
      } catch (e) {}
    });
    return {
      app: "ielts-band75-studio",
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      note: "Local study progress backup. Personal AI API keys are strictly excluded for security.",
      data: data
    };
  }

  function exportBackupJson() {
    var payload = buildBackupObject();
    var json = JSON.stringify(payload, null, 2);
    var dateStr = new Date().toISOString().slice(0, 10);
    var filename = "ielts-band75-studio-backup-" + dateStr + ".json";
    var blob = new Blob([json], { type: "application/json;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    global.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    toast("Exported JSON backup (" + Object.keys(payload.data).length + " stores; API keys excluded).");
    return payload;
  }

  function applyBackupObject(parsed) {
    if (!parsed || typeof parsed !== "object" || !parsed.data || typeof parsed.data !== "object") {
      throw new Error("Invalid backup file: missing 'data' object.");
    }
    var restored = 0;
    BACKUP_KEYS.forEach(function (k) {
      if (k === AI_CFG_EXCLUDED_KEY) return;
      if (Object.prototype.hasOwnProperty.call(parsed.data, k)) {
        var val = parsed.data[k];
        var str = typeof val === "string" ? val : JSON.stringify(val);
        try {
          global.localStorage.setItem(k, str);
          restored += 1;
        } catch (e) {}
      }
    });
    return restored;
  }

  function importBackupJson(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(String(reader.result || ""));
        var count = applyBackupObject(parsed);
        if (count === 0) {
          toast("No recognized Band 7.5+ IELTS Studio progress found in that file.");
          return;
        }
        toast("Restored " + count + " progress stores. Reloading...");
        global.setTimeout(function () {
          if (global.location && global.location.reload) global.location.reload();
        }, 700);
      } catch (err) {
        toast("Could not import backup: " + (err && err.message ? err.message : "Invalid JSON"));
      }
    };
    reader.readAsText(file);
  }

  function openFeedbackModal() {
    var bg = document.getElementById("ieltsFeedbackModal");
    if (!bg) {
      var repoBase = "https://github.com/Terry-Melwei/ielts-band75-studio/issues/new";
      bg = document.createElement("div");
      bg.id = "ieltsFeedbackModal";
      bg.className = "fb-modal-backdrop";
      bg.innerHTML =
        '<div class="fb-modal-card" role="dialog" aria-modal="true" aria-labelledby="fbModalTitle">' +
          '<div class="fb-modal-head">' +
            '<h3 id="fbModalTitle" data-i18n="fb.title">Feedback &amp; Issue Reporting</h3>' +
            '<button type="button" class="btn btn-outline btn-sm" id="fbModalClose" data-i18n="common.close">Close</button>' +
          '</div>' +
          '<div class="fb-modal-body">' +
            '<p style="margin:0;color:var(--ink-soft);line-height:1.58;" data-i18n="fb.intro">Band 7.5+ IELTS Studio is 100% free and MIT open-source. Help improve questions, audio clarity, or accessibility via GitHub Issues.</p>' +
            '<div class="fb-opt-list">' +
              '<a class="fb-opt-link" target="_blank" rel="noopener noreferrer" href="' + repoBase + '?labels=bug&amp;title=%5BBug%5D+">' +
                '<div><strong data-i18n="fb.bug.title">Report a Bug or Typo</strong><span data-i18n="fb.bug.desc">Broken timer, scoring discrepancy, audio playback, or layout glitch.</span></div>' +
                '<span aria-hidden="true">&#8599;</span>' +
              '</a>' +
              '<a class="fb-opt-link" target="_blank" rel="noopener noreferrer" href="' + repoBase + '?labels=enhancement&amp;title=%5BSuggestion%5D+">' +
                '<div><strong data-i18n="fb.idea.title">Suggest New Practice Content</strong><span data-i18n="fb.idea.desc">Propose new original Reading passages, Task 2 prompts, or Lexicon packs.</span></div>' +
                '<span aria-hidden="true">&#8599;</span>' +
              '</a>' +
              '<a class="fb-opt-link" target="_blank" rel="noopener noreferrer" href="' + repoBase + '?labels=takedown&amp;title=%5BAttribution%2FTakedown%5D+">' +
                '<div><strong data-i18n="fb.takedown.title">24-Hour Attribution / Takedown Request</strong><span data-i18n="fb.takedown.desc">Flag any copyright or attribution concern for immediate removal within 24 hours.</span></div>' +
                '<span aria-hidden="true">&#8599;</span>' +
              '</a>' +
            '</div>' +
          '</div>' +
          '<div class="fb-modal-foot">' +
            '<span style="font-size:0.76rem;color:var(--ink-muted);" data-i18n="fb.footer">No account required to study; GitHub is used only for public issue tracking.</span>' +
          '</div>' +
        '</div>';
      document.body.appendChild(bg);
      bg.addEventListener("click", function (e) {
        if (e.target === bg) bg.classList.remove("open");
      });
      document.getElementById("fbModalClose").addEventListener("click", function () {
        bg.classList.remove("open");
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && bg.classList.contains("open")) bg.classList.remove("open");
      });
      if (global.IELTSI18n && typeof global.IELTSI18n.apply === "function") {
        global.IELTSI18n.apply(bg);
      }
    }
    bg.classList.add("open");
  }

  function openHealthModal() {
    var bg = document.getElementById("ieltsHealthModal");
    if (!bg) {
      bg = document.createElement("div");
      bg.id = "ieltsHealthModal";
      bg.className = "fb-modal-backdrop";
      bg.innerHTML =
        '<div class="fb-modal-card" role="dialog" aria-modal="true" aria-labelledby="healthModalTitle">' +
          '<div class="fb-modal-head">' +
            '<h3 id="healthModalTitle" data-i18n="nav.health">Data &amp; Local Health</h3>' +
            '<button type="button" class="btn btn-outline btn-sm" id="healthModalClose" data-i18n="common.close">Close</button>' +
          '</div>' +
          '<div class="fb-modal-body" style="font-size:0.84rem;color:var(--ink-soft);line-height:1.6;">' +
            '<p style="margin:0 0 10px;"><strong>100% Local-First Storage:</strong> All drafts, scores, highlights, weak-spots, AI diagnostics, and 216-term Lexicon SRS states are saved privately in your browser\'s <code>localStorage</code> with zero cloud accounts or tracking servers.</p>' +
            '<p style="margin:0 0 10px;"><strong>Safe Backups:</strong> Use <strong>More &rarr; Export JSON Backup</strong> weekly or before switching browsers. Personal API keys are strictly excluded from exported files and stripped on import.</p>' +
            '<p style="margin:0;"><strong>Quick Recovery:</strong> If a page ever stalls after a browser update, export a JSON backup first, hard-refresh, or verify one offline audio track on <code>listening.html#practice</code>.</p>' +
          '</div>' +
          '<div class="fb-modal-foot" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-emerald btn-sm" id="healthExportNowBtn" data-i18n="nav.exportJson">Export JSON Backup</button>' +
            '<span style="font-size:0.75rem;color:var(--ink-muted);" id="healthStoreCount"></span>' +
          '</div>' +
        '</div>';
      document.body.appendChild(bg);
      bg.addEventListener("click", function (e) {
        if (e.target === bg) bg.classList.remove("open");
      });
      document.getElementById("healthModalClose").addEventListener("click", function () {
        bg.classList.remove("open");
      });
      document.getElementById("healthExportNowBtn").addEventListener("click", function () {
        exportBackupJson();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && bg.classList.contains("open")) bg.classList.remove("open");
      });
      if (global.IELTSI18n && typeof global.IELTSI18n.apply === "function") {
        global.IELTSI18n.apply(bg);
      }
    }
    var activeStores = BACKUP_KEYS.filter(function (k) {
      try { return global.localStorage.getItem(k) !== null; } catch (e) { return false; }
    }).length;
    var cntEl = document.getElementById("healthStoreCount");
    if (cntEl) cntEl.textContent = activeStores + " / " + BACKUP_KEYS.length + " local stores active";
    bg.classList.add("open");
  }

  function resetModule(modId) {
    const s = loadState();
    s.modules[modId] = { lessons: {}, tasks: {} };
    saveState(s);
  }

  function resetAll() {
    saveState(defaultState());
  }

  function countWords(text) {
    if (!text || typeof text !== "string") return 0;
    const trimmed = text.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }

  function formatTime(totalSeconds) {
    const sec = Math.max(0, Math.floor(Number(totalSeconds) || 0));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function rawToBand(correct, total) {
    const c = Number(correct) || 0;
    const t = Number(total) || 0;
    if (t <= 0) return 0;
    const scaled = t === 40 ? c : Math.round((c / t) * 40);
    if (scaled >= 39) return 9.0;
    if (scaled >= 37) return 8.5;
    if (scaled >= 35) return 8.0;
    if (scaled >= 32) return 7.5;
    if (scaled >= 30) return 7.0;
    if (scaled >= 27) return 6.5;
    if (scaled >= 23) return 6.0;
    if (scaled >= 19) return 5.5;
    if (scaled >= 16) return 5.0;
    if (scaled >= 13) return 4.5;
    return 4.0;
  }

  function getModuleStats(modId, meta) {
    const m = getModuleState(modId);
    const totalLessons = (meta && meta.totalLessons) || 0;
    const totalTasks = (meta && meta.totalTasks) || 0;
    const lessonsDone = Object.keys(m.lessons).filter(function (k) { return !!m.lessons[k]; }).length;
    const taskKeys = Object.keys(m.tasks);
    let tasksTouched = 0;
    let tasksCompleted = 0;
    let totalSeconds = 0;
    let latestBand = null;
    let latestTs = "";
    let latestAiBand = null;
    let latestAiTs = "";

    taskKeys.forEach(function (k) {
      const t = m.tasks[k] || {};
      const hasAnswer = !!(
        (t.answer && String(t.answer).trim().length > 0) ||
        (t.answers && Object.keys(t.answers).length > 0) ||
        t.objectiveResult ||
        t.aiFeedback
      );
      if (hasAnswer) tasksTouched += 1;
      if (t.completed || t.objectiveResult || (t.wordCount && t.wordCount >= 120)) {
        tasksCompleted += 1;
      }
      if (typeof t.elapsedSeconds === "number" && !isNaN(t.elapsedSeconds)) {
        totalSeconds += t.elapsedSeconds;
      }
      if (t.objectiveResult && typeof t.objectiveResult.band === "number") {
        if (!latestTs || (t.updatedAt && t.updatedAt >= latestTs)) {
          latestTs = t.updatedAt || "";
          latestBand = t.objectiveResult.band;
        }
      }
      const aiObj = t.aiFeedback || (t.aiFeedbacks && (t.aiFeedbacks.full || t.aiFeedbacks.p2 || t.aiFeedbacks.p3 || t.aiFeedbacks.p1));
      if (aiObj && aiObj.overallBand && String(aiObj.overallBand) !== "—") {
        const ts = aiObj.gradedAt || t.updatedAt || "";
        if (!latestAiTs || ts >= latestAiTs) {
          latestAiTs = ts;
          latestAiBand = String(aiObj.overallBand);
        }
      }
    });

    const denom = totalLessons + totalTasks;
    const pct = denom > 0 ? Math.min(100, Math.round(((lessonsDone + tasksCompleted) / denom) * 100)) : 0;

    return {
      lessonsDone: lessonsDone,
      totalLessons: totalLessons,
      tasksTouched: tasksTouched,
      tasksCompleted: tasksCompleted,
      totalTasks: totalTasks,
      totalSeconds: totalSeconds,
      latestBand: latestBand,
      latestAiBand: latestAiBand,
      percent: isNaN(pct) ? 0 : pct
    };
  }

  function createTimer(opts) {
    const targetSec = Math.max(0, Number(opts.targetSeconds) || 0);
    const saved = (opts.moduleId && opts.taskId) ? getTaskState(opts.moduleId, opts.taskId) : {};
    let elapsed = typeof saved.elapsedSeconds === "number" ? saved.elapsedSeconds : 0;
    let intervalId = null;

    function render() {
      if (!opts.displayEl) return;
      if (targetSec > 0) {
        const diff = targetSec - elapsed;
        if (diff >= 0) {
          opts.displayEl.textContent = formatTime(diff);
          opts.displayEl.classList.remove("over");
          if (diff <= 300 && diff > 0) opts.displayEl.classList.add("warn");
          else opts.displayEl.classList.remove("warn");
        } else {
          opts.displayEl.textContent = "+" + formatTime(Math.abs(diff)) + " OT";
          opts.displayEl.classList.remove("warn");
          opts.displayEl.classList.add("over");
        }
      } else {
        opts.displayEl.textContent = formatTime(elapsed);
      }
      if (typeof opts.onTick === "function") opts.onTick(elapsed);
    }

    function persist() {
      if (opts.moduleId && opts.taskId) {
        saveTaskState(opts.moduleId, opts.taskId, { elapsedSeconds: elapsed });
      }
    }

    function start() {
      if (intervalId) return;
      intervalId = global.setInterval(function () {
        elapsed += 1;
        render();
        if (elapsed % 5 === 0) persist();
      }, 1000);
      if (opts.startBtn) opts.startBtn.disabled = true;
      if (opts.pauseBtn) opts.pauseBtn.disabled = false;
    }

    function pause() {
      if (intervalId) {
        global.clearInterval(intervalId);
        intervalId = null;
      }
      persist();
      if (opts.startBtn) opts.startBtn.disabled = false;
      if (opts.pauseBtn) opts.pauseBtn.disabled = true;
    }

    function reset() {
      pause();
      elapsed = 0;
      persist();
      render();
    }

    if (opts.startBtn) opts.startBtn.addEventListener("click", start);
    if (opts.pauseBtn) {
      opts.pauseBtn.disabled = true;
      opts.pauseBtn.addEventListener("click", pause);
    }
    if (opts.resetBtn) opts.resetBtn.addEventListener("click", reset);

    render();
    return {
      start: start,
      pause: pause,
      reset: reset,
      getElapsed: function () { return elapsed; }
    };
  }

  function trackEvent(eventName, props) {
    try {
      if (global.umami && typeof global.umami.track === "function") {
        global.umami.track(String(eventName || "event"), props || undefined);
      }
    } catch (e) {
      // Analytics is strictly optional; never throw
    }
  }

  function toast(msg) {
    let el = document.getElementById("ieltsToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "ieltsToast";
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    global.clearTimeout(el._timer);
    el._timer = global.setTimeout(function () {
      el.classList.remove("show");
    }, 2600);
  }

  function copyToClipboard(text, buttonEl) {
    function onSuccess() {
      if (buttonEl) {
        const orig = buttonEl.dataset.origLabel || buttonEl.textContent;
        buttonEl.dataset.origLabel = orig;
        buttonEl.textContent = "Copied!";
        global.setTimeout(function () { buttonEl.textContent = orig; }, 1800);
      }
      toast("Grading packet copied to clipboard — paste into chat for feedback.");
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onSuccess).catch(function () {
        fallbackCopy(text, onSuccess);
      });
    } else {
      fallbackCopy(text, onSuccess);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      if (cb) cb();
    } catch (e) {
      toast("Copy blocked by browser — please use Download .md Packet.");
    }
    document.body.removeChild(ta);
  }

  function downloadMarkdown(filename, text) {
    const safeName = filename.endsWith(".md") ? filename : filename + ".md";
    const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = safeName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    global.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    toast("Downloaded " + safeName);
  }

  function buildCoachHeader(moduleName) {
    const m = String(moduleName || "").toLowerCase();
    if (m === "writing") {
      return [
        "## Instructions for AI IELTS Examiner (Paste into ChatGPT / Claude / DeepSeek / Gemini)",
        "- Grade strictly against the official public **IELTS Academic Writing Band Descriptors** (Band 1–9, Task 1 / Task 2). Never inflate scores.",
        "- **Conservative Rounding:** Score `TA/TR`, `CC`, `LR`, and `GRA` individually; round down on borderline criteria and enforce official band ceilings.",
        "- **Required 5-Part Feedback Format:**",
        "  1. **Scorecard** (per-criterion + conservative overall task band).",
        "  2. **Rubric Gap Audit** (compare my draft directly against Band 7 vs. Band 8 criteria).",
        "  3. **Top 3–5 Band 7→8 Bottlenecks** (logic/extension, cohesion subtlety, lexical collocation, grammar accuracy, or proofreading misses).",
        "  4. **Band 8.0+ Upgrade of My Own Answer** (rewrite my draft preserving my original ideas/stance, highlighting key upgrades).",
        "  5. **Targeted Quick-Fix Drill** (one 3–5 minute micro-rewrite task).",
        "- **Summary:** Return a concise criterion-by-criterion Band breakdown, top 3 recurring error tags, and 2 targeted revision drills."
      ].join("\n");
    }
    if (m === "speaking") {
      return [
        "## Instructions for AI IELTS Examiner (Paste into ChatGPT / Claude / DeepSeek / Gemini)",
        "- Grade strictly against the official public **IELTS Speaking Band Descriptors** (Band 1–9). Never inflate scores.",
        "- **Speaking Transcript Rule:** Score `FC`, `LR`, and `GRA` strictly; mark **`Pronunciation: N/A (text transcript)`** unless an audio recording is provided.",
        "- **Required 5-Part Feedback Format:**",
        "  1. **Scorecard** (`FC`, `LR`, `GRA`, `Pronunciation` + conservative overall).",
        "  2. **Rubric Gap Audit** (compare my response directly against Band 7 vs. Band 8 criteria).",
        "  3. **Top 3–5 Band 7→8 Bottlenecks** (hesitation/coherence, naturalness vs. rehearsed phrasing, tense control, Part 3 abstract depth).",
        "  4. **Band 8.0+ Upgrade of My Own Response** (upgrade my response preserving my original ideas).",
        "  5. **Targeted Quick-Fix Drill** (one 3–5 minute follow-up retry).",
        "- **Summary:** Return a concise criterion-by-criterion Band breakdown, top 3 recurring error tags, and 2 targeted revision drills."
      ].join("\n");
    }
    return [
      "## Instructions for AI IELTS Examiner (Paste into ChatGPT / Claude / DeepSeek / Gemini)",
      "- Review my objective " + moduleName + " practice results and missed-question diagnostics below.",
      "- Dissect the exact **distractors, paraphrase traps, and exam pacing strategies** behind each error.",
      "- Classify recurring error tags (e.g., `RDG-KW`, `RDG-FNG`, `RDG-FORM`, `LIS-DIST`, `LIS-SPEC`, `LIS-MAP`).",
      "- Prescribe **one 3–5 minute targeted micro-drill** to fix my highest-impact recurring trap.",
      "- **Summary:** Return a concise raw-score and Band summary, top 3 recurring error tags, and 2 targeted revision drills."
    ].join("\n");
  }

  function buildExportMarkdown(opts) {
    const mod = opts.module || "IELTS";
    const scope = opts.scopeLabel || "Practice Submission";
    const minsUsed = opts.elapsedSeconds ? (opts.elapsedSeconds / 60).toFixed(1) : "0.0";
    const lines = [];

    lines.push("# Band 7.5+ IELTS Studio Submission — " + mod + " (" + scope + ")");
    lines.push("");
    lines.push("- **Module:** " + mod);
    lines.push("- **Scope:** " + scope);
    lines.push("- **Exported At:** " + new Date().toISOString());
    if (opts.targetMinutes) lines.push("- **Target Time:** " + opts.targetMinutes + " min");
    lines.push("- **Recorded Time Spent:** " + minsUsed + " min (" + formatTime(opts.elapsedSeconds || 0) + ")");
    lines.push("");
    lines.push(buildCoachHeader(mod));
    lines.push("");
    lines.push("---");

    (opts.items || []).forEach(function (item, idx) {
      lines.push("");
      lines.push("## " + (idx + 1) + ". " + (item.title || item.id || "Task"));
      if (item.taskType) lines.push("- **Task Type:** " + item.taskType);
      if (typeof item.timeSpentSec === "number") {
        lines.push("- **Time Spent:** " + formatTime(item.timeSpentSec) + " (" + (item.timeSpentSec / 60).toFixed(1) + " min)");
      }
      if (typeof item.wordCount === "number") {
        lines.push("- **Word Count:** " + item.wordCount + (item.wordTarget ? " (Target: " + item.wordTarget + ")" : ""));
      }
      if (item.audioNote) {
        lines.push("- **Attached Audio Note:** " + item.audioNote);
      }
      if (item.prompt) {
        lines.push("");
        lines.push("### Prompt");
        lines.push("> " + String(item.prompt).replace(/\n/g, "\n> "));
      }
      if (item.planNotes && String(item.planNotes).trim()) {
        lines.push("");
        lines.push("### Planning Notes");
        lines.push(String(item.planNotes).trim());
      }
      if (item.userAnswer !== undefined && item.userAnswer !== null) {
        lines.push("");
        lines.push("### My Submitted Response");
        lines.push(String(item.userAnswer).trim() || "*(No response entered)*");
      }
      if (item.objectiveSummary) {
        lines.push("");
        lines.push("### Objective Auto-Check Summary");
        lines.push(item.objectiveSummary);
      }
      if (item.missedItems && item.missedItems.length > 0) {
        lines.push("");
        lines.push("### Missed Questions & Distractor Autopsy");
        lines.push("| Q# | My Answer | Official Key | Trap / Evidence Note |");
        lines.push("|---|---|---|---|");
        item.missedItems.forEach(function (m) {
          const u = String(m.userAns || "(blank)").replace(/\|/g, "/");
          const c = String(m.correctAns || "").replace(/\|/g, "/");
          const n = String(m.trapNote || "").replace(/\|/g, "/");
          lines.push("| Q" + m.qNum + " | " + u + " | " + c + " | " + n + " |");
        });
      }
      if (item.checklist && item.checklist.length > 0) {
        lines.push("");
        lines.push("### Self-Checklist Audit");
        item.checklist.forEach(function (ck) {
          lines.push("- [" + (ck.checked ? "x" : " ") + "] " + ck.label);
        });
      }
      if (item.notes && String(item.notes).trim()) {
        lines.push("");
        lines.push("### Additional Notes");
        lines.push(String(item.notes).trim());
      }
      lines.push("");
      lines.push("---");
    });

    return lines.join("\n");
  }

  function openModal(title, htmlContent) {
    let bg = document.getElementById("ieltsZoomModal");
    if (!bg) {
      bg = document.createElement("div");
      bg.id = "ieltsZoomModal";
      bg.className = "modal-bg";
      bg.innerHTML =
        '<div class="modal-card" role="dialog" aria-modal="true">' +
          '<div class="modal-head">' +
            '<h3 id="ieltsZoomTitle"></h3>' +
            '<button type="button" class="btn btn-outline btn-sm" id="ieltsZoomClose">Close</button>' +
          '</div>' +
          '<div id="ieltsZoomBody"></div>' +
        '</div>';
      document.body.appendChild(bg);
      bg.addEventListener("click", function (e) {
        if (e.target === bg) closeModal();
      });
      document.getElementById("ieltsZoomClose").addEventListener("click", closeModal);
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeModal();
      });
    }
    document.getElementById("ieltsZoomTitle").textContent = title || "Exhibit";
    document.getElementById("ieltsZoomBody").innerHTML = htmlContent || "";
    bg.classList.add("open");
  }

  function openHealthModal() {
    var bg = document.getElementById("ieltsHealthModal");
    if (!bg) {
      bg = document.createElement("div");
      bg.id = "ieltsHealthModal";
      bg.className = "fb-modal-backdrop";
      bg.innerHTML =
        '<div class="fb-modal-card" role="dialog" aria-modal="true" aria-labelledby="healthModalTitle">' +
          '<div class="fb-modal-head">' +
            '<h3 id="healthModalTitle" data-i18n="nav.health">Data &amp; Local Health</h3>' +
            '<button type="button" class="btn btn-outline btn-sm" id="healthModalClose" data-i18n="common.close">Close</button>' +
          '</div>' +
          '<div class="fb-modal-body" style="font-size:0.84rem;color:var(--ink-soft);line-height:1.6;">' +
            '<p style="margin:0 0 10px;"><strong>100% Local-First Storage:</strong> All drafts, scores, highlights, weak-spots, AI diagnostics, and 216-term Lexicon SRS states are saved privately in your browser\'s <code>localStorage</code> with zero cloud accounts or tracking servers.</p>' +
            '<p style="margin:0 0 10px;"><strong>Safe Backups:</strong> Use <strong>More &rarr; Export JSON Backup</strong> weekly or before switching browsers. Personal API keys are strictly excluded from exported files and stripped on import.</p>' +
            '<p style="margin:0;"><strong>Quick Recovery:</strong> If a page ever stalls after a browser update, export a JSON backup first, hard-refresh, or verify one offline audio track on <code>listening.html#practice</code>.</p>' +
          '</div>' +
          '<div class="fb-modal-foot" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-emerald btn-sm" id="healthExportNowBtn" data-i18n="nav.exportJson">Export JSON Backup</button>' +
            '<span style="font-size:0.75rem;color:var(--ink-muted);" id="healthStoreCount"></span>' +
          '</div>' +
        '</div>';
      document.body.appendChild(bg);
      bg.addEventListener("click", function (e) {
        if (e.target === bg) bg.classList.remove("open");
      });
      document.getElementById("healthModalClose").addEventListener("click", function () {
        bg.classList.remove("open");
      });
      document.getElementById("healthExportNowBtn").addEventListener("click", function () {
        exportBackupJson();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && bg.classList.contains("open")) bg.classList.remove("open");
      });
      if (global.IELTSI18n && typeof global.IELTSI18n.apply === "function") {
        global.IELTSI18n.apply(bg);
      }
    }
    var activeStores = BACKUP_KEYS.filter(function (k) {
      try { return global.localStorage.getItem(k) !== null; } catch (e) { return false; }
    }).length;
    var cntEl = document.getElementById("healthStoreCount");
    if (cntEl) cntEl.textContent = activeStores + " / " + BACKUP_KEYS.length + " local stores active";
    bg.classList.add("open");
  }

  function closeModal() {
    const bg = document.getElementById("ieltsZoomModal");
    if (bg) bg.classList.remove("open");
  }

  function initQuizToggle(btnEl) {
    if (!btnEl) return;
    let hidden = false;
    btnEl.addEventListener("click", function () {
      hidden = !hidden;
      document.querySelectorAll(".solution-reveal").forEach(function (el) {
        if (hidden) el.classList.add("hidden");
        else el.classList.remove("hidden");
      });
      btnEl.classList.toggle("active", hidden);
      btnEl.textContent = hidden ? "Quiz Mode: Solutions Hidden" : "Quiz Mode: Hide Solutions";
    });
  }

  function createAudioRecorder(containerEl, filePrefix) {
    if (!containerEl) return null;
    const prefix = filePrefix || "ielts_speaking";
    containerEl.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">' +
        '<div style="font-size:0.83rem;font-weight:700;color:var(--navy);">Optional Local Audio Recorder (for Pronunciation Grading)</div>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
          '<button type="button" class="btn btn-emerald btn-sm rec-start">Start Recording</button>' +
          '<button type="button" class="btn btn-outline btn-sm rec-stop" disabled>Stop</button>' +
          '<a class="btn btn-primary btn-sm rec-dl" style="display:none;" download="' + prefix + '.webm">Download .webm</a>' +
        '</div>' +
      '</div>' +
      '<div class="rec-status" style="font-size:0.78rem;color:var(--ink-soft);margin-top:6px;">Record locally in your browser and download the file to use with <code>Grade Speaking audio: [path]</code>.</div>' +
      '<audio class="rec-player" controls style="display:none;width:100%;margin-top:8px;"></audio>';

    const startBtn = containerEl.querySelector(".rec-start");
    const stopBtn = containerEl.querySelector(".rec-stop");
    const dlLink = containerEl.querySelector(".rec-dl");
    const statusEl = containerEl.querySelector(".rec-status");
    const playerEl = containerEl.querySelector(".rec-player");

    let mediaRecorder = null;
    let chunks = [];
    let activeStream = null;
    let lastUrl = null;

    startBtn.addEventListener("click", function () {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof global.MediaRecorder === "undefined") {
        statusEl.textContent = "Browser audio recording is unavailable in this environment. Type or paste your voice-to-text transcript below instead.";
        return;
      }
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        activeStream = stream;
        chunks = [];
        mediaRecorder = new global.MediaRecorder(stream);
        mediaRecorder.ondataavailable = function (e) {
          if (e.data && e.data.size > 0) chunks.push(e.data);
        };
        mediaRecorder.onstop = function () {
          if (lastUrl) URL.revokeObjectURL(lastUrl);
          const blob = new Blob(chunks, { type: "audio/webm" });
          lastUrl = URL.createObjectURL(blob);
          playerEl.src = lastUrl;
          playerEl.style.display = "block";
          dlLink.href = lastUrl;
          dlLink.style.display = "inline-flex";
          statusEl.textContent = "Recording ready. Play back or download .webm to submit for Pronunciation evaluation.";
          if (activeStream) {
            activeStream.getTracks().forEach(function (t) { t.stop(); });
            activeStream = null;
          }
        };
        mediaRecorder.start();
        startBtn.disabled = true;
        stopBtn.disabled = false;
        statusEl.textContent = "Recording in progress...";
      }).catch(function () {
        statusEl.textContent = "Microphone access was denied or blocked on local file://. You can still type/paste your transcript or record with QuickTime/Voice Memos.";
      });
    });

    stopBtn.addEventListener("click", function () {
      if (mediaRecorder && mediaRecorder.state !== "inactive") {
        mediaRecorder.stop();
      }
      startBtn.disabled = false;
      stopBtn.disabled = true;
    });

    return { container: containerEl };
  }

  /* ========================================================================
     Global Interactive Highlight Pen (Highlight + 1-Click De-Highlight)
     ======================================================================== */
  const HL_STORAGE_KEY = "ielts_academic_hl_v1";
  let hlInitialized = false;
  let hlModeOn = false;

  function getPageKey() {
    const parts = String(global.location.pathname || "index.html").split("/");
    return parts[parts.length - 1] || "index.html";
  }

  function loadAllHighlights() {
    try {
      const raw = global.localStorage.getItem(HL_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveAllHighlights(map) {
    try {
      global.localStorage.setItem(HL_STORAGE_KEY, JSON.stringify(map));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function getMainBlocks() {
    const mainEl = document.querySelector("main") || document.body;
    return Array.prototype.slice.call(
      mainEl.querySelectorAll("p, li, td, th, blockquote, .anchor-card, .trap-banner, .chain-desc, .chain-title, .passage-para, .q-head, .crit-sample-quote")
    );
  }

  function updateClearBtn() {
    const clearBtn = document.getElementById("ieltsHlClear");
    if (!clearBtn) return;
    const count = document.querySelectorAll("mark.user-hl").length;
    clearBtn.classList.toggle("visible", count > 0);
  }

  function unwrapMarkGroup(groupId) {
    if (!groupId) return;
    const marks = document.querySelectorAll('mark.user-hl[data-hl-group="' + groupId + '"]');
    const parents = [];
    marks.forEach(function (m) {
      const parent = m.parentNode;
      if (!parent) return;
      while (m.firstChild) parent.insertBefore(m.firstChild, m);
      parent.removeChild(m);
      if (parents.indexOf(parent) === -1) parents.push(parent);
    });
    parents.forEach(function (p) { if (p.normalize) p.normalize(); });

    const all = loadAllHighlights();
    const pk = getPageKey();
    if (Array.isArray(all[pk])) {
      all[pk] = all[pk].filter(function (item) { return item.id !== groupId; });
      saveAllHighlights(all);
    }
    updateClearBtn();
  }

  function clearPageHighlights() {
    const marks = Array.prototype.slice.call(document.querySelectorAll("mark.user-hl"));
    const parents = [];
    marks.forEach(function (m) {
      const parent = m.parentNode;
      if (!parent) return;
      while (m.firstChild) parent.insertBefore(m.firstChild, m);
      parent.removeChild(m);
      if (parents.indexOf(parent) === -1) parents.push(parent);
    });
    parents.forEach(function (p) { if (p.normalize) p.normalize(); });

    const all = loadAllHighlights();
    all[getPageKey()] = [];
    saveAllHighlights(all);
    updateClearBtn();
    toast("Cleared all highlights on this page.");
  }

  function wrapRangeTextNodes(range, groupId) {
    const root = range.commonAncestorContainer.nodeType === 3
      ? range.commonAncestorContainer.parentNode
      : range.commonAncestorContainer;
    if (!root) return 0;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    const segments = [];
    let node;
    while ((node = walker.nextNode())) {
      if (!node.nodeValue || !node.nodeValue.trim()) continue;
      if (!range.intersectsNode(node)) continue;
      const el = node.parentElement;
      if (!el || el.closest("textarea, input, select, button, nav, svg, script, style, mark.user-hl, .no-hl")) continue;
      const start = node === range.startContainer ? range.startOffset : 0;
      const end = node === range.endContainer ? range.endOffset : node.nodeValue.length;
      if (end > start) {
        segments.push({ node: node, start: start, end: end });
      }
    }

    segments.forEach(function (seg) {
      let target = seg.node;
      if (seg.end < target.nodeValue.length) {
        target.splitText(seg.end);
      }
      if (seg.start > 0) {
        target = target.splitText(seg.start);
      }
      const mark = document.createElement("mark");
      mark.className = "user-hl";
      mark.setAttribute("data-hl-group", groupId);
      mark.setAttribute("title", "Click to remove highlight");
      target.parentNode.insertBefore(mark, target);
      mark.appendChild(target);
    });
    return segments.length;
  }

  function findBlockOffset(range) {
    const blocks = getMainBlocks();
    const startEl = range.startContainer.nodeType === 3 ? range.startContainer.parentElement : range.startContainer;
    if (!startEl) return null;
    for (let i = 0; i < blocks.length; i++) {
      if (blocks[i].contains(startEl)) {
        try {
          const pre = document.createRange();
          pre.selectNodeContents(blocks[i]);
          pre.setEnd(range.startContainer, range.startOffset);
          return { blockIndex: i, offset: pre.toString().length };
        } catch (e) {
          return null;
        }
      }
    }
    return null;
  }

  function applySavedHighlight(blockEl, startOff, len, groupId) {
    if (!blockEl || len <= 0) return false;
    const walker = document.createTreeWalker(blockEl, NodeFilter.SHOW_TEXT, null);
    let pos = 0;
    let startNode = null, startOffset = 0, endNode = null, endOffset = 0;
    let node;
    while ((node = walker.nextNode())) {
      const nLen = node.nodeValue.length;
      if (!startNode && pos + nLen >= startOff) {
        startNode = node;
        startOffset = Math.max(0, startOff - pos);
      }
      if (startNode && pos + nLen >= startOff + len) {
        endNode = node;
        endOffset = Math.max(0, startOff + len - pos);
        break;
      }
      pos += nLen;
    }
    if (!startNode || !endNode) return false;
    try {
      const r = document.createRange();
      r.setStart(startNode, startOffset);
      r.setEnd(endNode, endOffset);
      return wrapRangeTextNodes(r, groupId) > 0;
    } catch (e) {
      return false;
    }
  }

  function reapplyHighlights() {
    const all = loadAllHighlights();
    const list = all[getPageKey()];
    if (!Array.isArray(list) || !list.length) {
      updateClearBtn();
      return;
    }
    const blocks = getMainBlocks();
    list.forEach(function (item) {
      if (!item || !item.id || !item.text) return;
      if (document.querySelector('mark.user-hl[data-hl-group="' + item.id + '"]')) return;
      const blk = blocks[item.blockIndex];
      if (!blk) return;
      const full = blk.textContent || "";
      if (full.substr(item.offset, item.text.length) === item.text) {
        applySavedHighlight(blk, item.offset, item.text.length, item.id);
      }
    });
    updateClearBtn();
  }

  function initHighlighter() {
    if (hlInitialized) return;
    var pk = getPageKey().toLowerCase();
    var allowed = pk === "reading.html" || pk === "listening.html" || pk === "writing.html";
    if (!allowed) return;
    hlInitialized = true;

    const mount = document.querySelector(".mode-bar-inner .mode-meta") || document.querySelector(".topbar .nav-links");
    if (mount && !document.getElementById("ieltsHlToggle")) {
      const toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.id = "ieltsHlToggle";
      toggleBtn.className = "hl-toggle-btn";
      toggleBtn.innerHTML = '<span class="hl-dot"></span><span>Highlighter: Off</span>';
      toggleBtn.setAttribute("aria-pressed", "false");

      const clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.id = "ieltsHlClear";
      clearBtn.className = "hl-clear-btn";
      clearBtn.textContent = "Clear Marks";

      const focusBtn = document.getElementById("focusModeToggle");
      if (focusBtn && focusBtn.parentNode === mount) {
        mount.insertBefore(toggleBtn, focusBtn);
        mount.insertBefore(clearBtn, focusBtn);
      } else {
        mount.appendChild(toggleBtn);
        mount.appendChild(clearBtn);
      }

      toggleBtn.addEventListener("click", function () {
        hlModeOn = !hlModeOn;
        document.body.classList.toggle("hl-mode-on", hlModeOn);
        toggleBtn.classList.toggle("active", hlModeOn);
        toggleBtn.setAttribute("aria-pressed", hlModeOn ? "true" : "false");
        toggleBtn.innerHTML = '<span class="hl-dot"></span><span>Highlighter: ' + (hlModeOn ? "On" : "Off") + "</span>";
        if (hlModeOn) {
          toast("Highlighter On — drag over text to highlight; click any highlight to remove.");
        }
      });

      clearBtn.addEventListener("click", function () {
        clearPageHighlights();
      });
    }

    document.addEventListener("mouseup", function () {
      if (!hlModeOn) return;
      const sel = global.getSelection ? global.getSelection() : null;
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) return;
      const range = sel.getRangeAt(0);
      const selectedText = range.toString();
      if (!selectedText || !selectedText.trim()) return;

      const commonEl = range.commonAncestorContainer.nodeType === 3
        ? range.commonAncestorContainer.parentElement
        : range.commonAncestorContainer;
      if (!commonEl || !commonEl.closest("main")) return;
      if (commonEl.closest("textarea, input, select, button, nav, svg, .no-hl")) return;

      const existingMark = commonEl.closest("mark.user-hl");
      if (existingMark) {
        unwrapMarkGroup(existingMark.getAttribute("data-hl-group"));
        sel.removeAllRanges();
        return;
      }

      const loc = findBlockOffset(range);
      const groupId = "hl_" + Date.now() + "_" + Math.floor(Math.random() * 10000);
      const wrapped = wrapRangeTextNodes(range, groupId);
      sel.removeAllRanges();

      if (wrapped > 0) {
        if (loc) {
          const all = loadAllHighlights();
          const pk = getPageKey();
          if (!Array.isArray(all[pk])) all[pk] = [];
          all[pk].push({
            id: groupId,
            text: selectedText,
            blockIndex: loc.blockIndex,
            offset: loc.offset
          });
          saveAllHighlights(all);
        }
        updateClearBtn();
      }
    });

    document.addEventListener("click", function (e) {
      const mark = e.target && e.target.closest ? e.target.closest("mark.user-hl") : null;
      if (!mark) return;
      const sel = global.getSelection ? global.getSelection() : null;
      if (sel && !sel.isCollapsed) return;
      unwrapMarkGroup(mark.getAttribute("data-hl-group"));
    });

    reapplyHighlights();
  }

  function renderGlobalNav() {
    var mounts = document.querySelectorAll("[data-global-nav-mount]");
    if (!mounts.length) return;

    var CHEV = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>';
    var HUB_ITEMS = [
      { key: "index", href: "index.html", title: "Hub Overview", sub: "Dashboard", dividerAfter: true },
      { key: "writing", href: "writing.html", title: "Writing", sub: "Task 1 &amp; 2" },
      { key: "reading", href: "reading.html", title: "Reading", sub: "5 Full Exams" },
      { key: "listening", href: "listening.html", title: "Listening", sub: "5 Full Exams" },
      { key: "speaking", href: "speaking.html", title: "Speaking", sub: "10 Linked Sets" }
    ];
    var LEX_SECTIONS = [
      { view: "studio", href: "lexicon.html", title: "1. Context Studio", sub: "24 Passages" },
      { view: "grammar", href: "lexicon.html#grammar", title: "2. Grammar Spine Lab", sub: "Mind Map &amp; Frames" },
      { view: "review", href: "lexicon.html#review", title: "3. Review Hub", sub: "Archive &amp; SRS" },
      { view: "advanced", href: "lexicon.html#advanced", title: "4. Advanced Grammar", sub: "28 Interference Drills" }
    ];
    var LEX_SERIES = [
      { id: "s1", title: "Series 1", sub: "Cognition &amp; Tech" },
      { id: "s2", title: "Series 2", sub: "Markets &amp; Risk" },
      { id: "s3", title: "Series 3", sub: "Industry &amp; Urban" },
      { id: "s4", title: "Series 4", sub: "Policy &amp; Science" },
      { id: "s5", title: "Series 5", sub: "Strategy &amp; Systems" },
      { id: "s6", title: "Series 6", sub: "Mobility &amp; Nuance" }
    ];
    var HUB_LABELS = {
      index: "Hub",
      writing: "Hub &middot; Writing",
      reading: "Hub &middot; Reading",
      listening: "Hub &middot; Listening",
      speaking: "Hub &middot; Speaking",
      lexicon: "Hub"
    };

    mounts.forEach(function (mount) {
      if (mount.dataset.navRendered) return;
      mount.dataset.navRendered = "1";
      var page = String(mount.getAttribute("data-nav-page") || "").toLowerCase();
      if (!page) {
        var fn = (global.location && global.location.pathname || "").split("/").pop().replace(/\.html$/i, "").toLowerCase();
        page = HUB_LABELS[fn] ? fn : "index";
      }
      var isLex = page === "lexicon";
      var hubBtnLabel = HUB_LABELS[page] || "Hub";

      var hubMenuHtml = HUB_ITEMS.map(function (it) {
        var cur = it.key === page ? " is-current" : "";
        return (
          '<a class="nav-dd-item' + cur + '" href="' + it.href + '"><strong>' + it.title + '</strong><span>' + it.sub + '</span></a>' +
          (it.dividerAfter ? '<div class="nav-dd-divider"></div>' : "")
        );
      }).join("");

      var lexSecHtml = LEX_SECTIONS.map(function (sec) {
        if (isLex) {
          return '<button type="button" class="nav-dd-item" data-dd-view="' + sec.view + '"><strong>' + sec.title + '</strong><span>' + sec.sub + '</span></button>';
        }
        return '<a class="nav-dd-item" href="' + sec.href + '"><strong>' + sec.title + '</strong><span>' + sec.sub + '</span></a>';
      }).join("");

      var lexSerHtml = LEX_SERIES.map(function (ser) {
        if (isLex) {
          return '<button type="button" class="nav-dd-item" data-dd-series="' + ser.id + '"><strong>' + ser.title + '</strong><span>' + ser.sub + '</span></button>';
        }
        return '<a class="nav-dd-item" href="lexicon.html#' + ser.id + '"><strong>' + ser.title + '</strong><span>' + ser.sub + '</span></a>';
      }).join("");

      mount.innerHTML =
        '<div class="nav-primary-group" id="navPrimarySwitch" aria-label="Primary Workspaces">' +
          '<div class="nav-dd" id="navHubDd">' +
            '<button type="button" class="nav-dd-btn' + (isLex ? "" : " active") + '" id="navHubMenuBtn" aria-expanded="false" aria-haspopup="true">' +
              '<span data-i18n="nav.hub.' + page + '">' + hubBtnLabel + '</span>' + CHEV +
            '</button>' +
            '<div class="nav-dd-menu" role="menu">' +
              '<div class="nav-dd-label" data-i18n="nav.hubLabel">IELTS Exam Hub</div>' +
              hubMenuHtml +
            '</div>' +
          '</div>' +
          '<div class="nav-dd" id="navLexDd">' +
            '<button type="button" class="nav-dd-btn' + (isLex ? " active" : "") + '" id="navLexMenuBtn" aria-expanded="false" aria-haspopup="true">' +
              '<span data-i18n="nav.lexicon">Lexicon</span>' + CHEV +
            '</button>' +
            '<div class="nav-dd-menu" id="navLexDropdown" role="menu">' +
              '<div class="nav-dd-label" data-i18n="nav.lexLabel">Context Lexicon Studio</div>' +
              lexSecHtml +
              '<div class="nav-dd-divider"></div>' +
              '<div class="nav-dd-label" data-i18n="nav.seriesLabel">Jump to Series</div>' +
              lexSerHtml +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="lang-switch" id="ieltsLangSwitch" role="group" aria-label="Interface language">' +
          '<button type="button" class="lang-switch-btn active" data-lang-set="en" aria-pressed="true">EN</button>' +
          '<button type="button" class="lang-switch-btn" data-lang-set="zh" data-i18n-exempt="1" aria-pressed="false">&#20013;&#25991;</button>' +
        '</div>' +
        '<div class="nav-dd" id="navMoreDd">' +
          '<button type="button" class="nav-dd-btn" id="navMoreMenuBtn" aria-expanded="false" aria-haspopup="true">' +
            '<span data-i18n="nav.more">More</span>' + CHEV +
          '</button>' +
          '<div class="nav-dd-menu" role="menu">' +
            '<div class="nav-dd-label" data-i18n="nav.guideLabel">Interactive Guides</div>' +
            '<button type="button" class="nav-dd-item" data-guide-action="overview"><strong data-i18n="nav.guideOverview">Replay Site Overview</strong><span data-i18n="nav.guideOverviewSub">5-card tour</span></button>' +
            '<button type="button" class="nav-dd-item" data-guide-action="module"><strong data-i18n="nav.guideModule">Replay This Page\'s Tour</strong><span data-i18n="nav.guideModuleSub">Spotlight walkthrough</span></button>' +
            '<button type="button" class="nav-dd-item" data-guide-action="reset"><strong data-i18n="nav.guideReset">Reset All Guides</strong><span data-i18n="nav.guideResetSub">Show tips again</span></button>' +
            '<div class="nav-dd-divider"></div>' +
            '<div class="nav-dd-label" data-i18n="nav.dataLabel">Backup &amp; Tools</div>' +
            '<button type="button" class="nav-dd-item" data-more-action="export"><strong data-i18n="nav.exportJson">Export JSON Backup</strong><span data-i18n="nav.exportJsonSub">Keys excluded</span></button>' +
            '<button type="button" class="nav-dd-item" data-more-action="import"><strong data-i18n="nav.importJson">Import JSON Backup</strong><span data-i18n="nav.importJsonSub">Restore progress</span></button>' +
            '<button type="button" class="nav-dd-item" data-more-action="health"><strong data-i18n="nav.health">Data &amp; Local Health</strong><span data-i18n="nav.healthSub">Storage &amp; recovery</span></button>' +
            '<div class="nav-dd-divider"></div>' +
            '<button type="button" class="nav-dd-item" data-more-action="ai"><strong data-i18n="nav.aiSettings">AI Examiner Settings (BYOK)</strong><span data-i18n="nav.aiSettingsSub">Local-only key</span></button>' +
            '<button type="button" class="nav-dd-item" data-more-action="feedback"><strong data-i18n="nav.feedback">Feedback / Report Issue</strong><span data-i18n="nav.feedbackSub">GitHub Issues</span></button>' +
          '</div>' +
        '</div>' +
        '<input type="file" id="ieltsBackupFileInput" accept=".json,application/json" style="display:none;" />';
    });

    bindGlobalNavActions();
    initGlobalNav();
  }

  function closeAllNavDropdowns() {
    document.querySelectorAll(".nav-dd.open").forEach(function (el) {
      el.classList.remove("open");
      var b = el.querySelector(".nav-dd-btn");
      if (b) b.setAttribute("aria-expanded", "false");
    });
  }

  function bindGlobalNavActions() {
    var fileInput = document.getElementById("ieltsBackupFileInput");
    if (fileInput && !fileInput.dataset.bound) {
      fileInput.dataset.bound = "1";
      fileInput.addEventListener("change", function () {
        if (fileInput.files && fileInput.files[0]) {
          importBackupJson(fileInput.files[0]);
          fileInput.value = "";
        }
      });
    }

    document.querySelectorAll("[data-guide-action]").forEach(function (btn) {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", function () {
        closeAllNavDropdowns();
        var act = btn.getAttribute("data-guide-action");
        if (!global.IELTSTour) {
          toast("Interactive guide is still loading.");
          return;
        }
        if (act === "overview") global.IELTSTour.openOverview();
        else if (act === "module") global.IELTSTour.startCurrentModule(true);
        else if (act === "reset") {
          global.IELTSTour.resetAll();
          toast("All interactive guides have been reset.");
        }
      });
    });

    document.querySelectorAll("[data-more-action]").forEach(function (btn) {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", function () {
        closeAllNavDropdowns();
        var act = btn.getAttribute("data-more-action");
        if (act === "export") exportBackupJson();
        else if (act === "import") {
          var inp = document.getElementById("ieltsBackupFileInput");
          if (inp) inp.click();
        } else if (act === "ai") {
          if (global.IELTSAiExaminer && typeof global.IELTSAiExaminer.openSettings === "function") {
            global.IELTSAiExaminer.openSettings();
          } else {
            var lexBtn = document.getElementById("lexApiBtn");
            if (lexBtn) lexBtn.click();
            else toast("AI Examiner settings unavailable on this page.");
          }
        } else if (act === "health") {
          openHealthModal();
        } else if (act === "feedback") {
          openFeedbackModal();
        }
      });
    });

    document.querySelectorAll("#ieltsLangSwitch [data-lang-set]").forEach(function (btn) {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-lang-set");
        if (global.IELTSI18n && typeof global.IELTSI18n.setLang === "function") {
          global.IELTSI18n.setLang(lang);
        }
      });
    });
  }

  function initGlobalNav() {
    document.querySelectorAll(".nav-dd-btn").forEach(function (btn) {
      if (btn.dataset.navDdBound) return;
      btn.dataset.navDdBound = "1";
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        const dd = btn.closest(".nav-dd");
        if (!dd) return;
        const wasOpen = dd.classList.contains("open");
        document.querySelectorAll(".nav-dd").forEach(function (el) {
          el.classList.remove("open");
          const b = el.querySelector(".nav-dd-btn");
          if (b) b.setAttribute("aria-expanded", "false");
        });
        if (!wasOpen) {
          dd.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });

    if (!global.__ieltsGlobalNavDocBound) {
      global.__ieltsGlobalNavDocBound = true;
      document.addEventListener("click", function (e) {
        if (!e.target || !e.target.closest || !e.target.closest(".nav-dd")) {
          document.querySelectorAll(".nav-dd.open").forEach(function (el) {
            el.classList.remove("open");
            const b = el.querySelector(".nav-dd-btn");
            if (b) b.setAttribute("aria-expanded", "false");
          });
        }
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          document.querySelectorAll(".nav-dd.open").forEach(function (el) {
            el.classList.remove("open");
            const b = el.querySelector(".nav-dd-btn");
            if (b) b.setAttribute("aria-expanded", "false");
          });
        }
      });
    }
  }

  function getReturnContext() {
    try {
      var search = (global.location && global.location.search) || "";
      if (!search) return null;
      var params = new URLSearchParams(search);
      if (params.get("from") !== "lexicon") return null;
      var ep = String(params.get("ep") || "").trim();
      if (!/^[a-z0-9_-]+$/i.test(ep)) return null;
      var rawStage = String(params.get("stage") || "read").trim().toLowerCase();
      var stage = (rawStage === "read" || rawStage === "cloze" || rawStage === "rewrite") ? rawStage : "read";
      var rawLex = String(params.get("lex") || "").trim();
      var lex = /^[a-z0-9_-]+$/i.test(rawLex) ? rawLex : "";
      var rawLabel = String(params.get("label") || ep.toUpperCase()).trim().slice(0, 40);
      var label = rawLabel || ep.toUpperCase();
      var href = "lexicon.html?ep=" + encodeURIComponent(ep) + "&stage=" + encodeURIComponent(stage) +
        (lex ? "&lex=" + encodeURIComponent(lex) : "");
      return { ep: ep, stage: stage, lex: lex, label: label, href: href };
    } catch (e) {
      return null;
    }
  }

  function initReturnBackControl() {
    var ctx = getReturnContext();
    if (!ctx) return;
    if (document.getElementById("ieltsReturnBackBtn")) return;
    var mount = document.querySelector(".mode-bar-inner .mode-meta") || document.querySelector(".topbar .nav-links");
    if (!mount) return;

    var link = document.createElement("a");
    link.id = "ieltsReturnBackBtn";
    link.className = "return-origin-btn";
    link.href = ctx.href;
    link.title = "Return to Context Lexicon Studio (" + ctx.label + ")";
    link.innerHTML =
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<line x1="19" y1="12" x2="5" y2="12"></line>' +
        '<polyline points="12 19 5 12 12 5"></polyline>' +
      '</svg>';
    var txt = document.createElement("span");
    txt.textContent = "Back to " + ctx.label;
    link.appendChild(txt);
    mount.appendChild(link);
  }

  var TRANSFER_KEY = "ielts_lexicon_active_transfer_v1";

  function loadLexiconTransfer() {
    try {
      var raw = global.localStorage.getItem(TRANSFER_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.words) || !parsed.words.length) return null;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function matchTransferWord(textLower, wordObj) {
    if (!textLower || !wordObj) return false;
    var forms = Array.isArray(wordObj.forms) && wordObj.forms.length ? wordObj.forms : [wordObj.headword];
    for (var i = 0; i < forms.length; i++) {
      var f = String(forms[i] || "").toLowerCase().replace(/\([^)]*\)/g, "").trim();
      if (!f || f.length < 3) continue;
      var escaped = f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      var re = new RegExp("\\b" + escaped + "(?:s|es|ed|ing|d)?\\b", "i");
      if (re.test(textLower)) return true;
    }
    return false;
  }

  function mountLexiconTransferBar(mountEl, getTextFn, bindInputTargets) {
    if (!mountEl) return null;
    var payload = loadLexiconTransfer();
    if (!payload) {
      mountEl.innerHTML = "";
      mountEl.style.display = "none";
      return null;
    }
    var fromLex = !!getReturnContext();
    var escHtml = function (s) {
      return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    };

    var det = document.createElement("details");
    det.className = "lex-transfer-bar";
    det.open = fromLex;
    det.innerHTML =
      '<summary class="lex-transfer-head">' +
        '<span class="lex-transfer-title">' +
          '<span class="ref-drawer-pill">Lexicon Transfer</span> ' +
          '<strong>' + escHtml(payload.epLabel || "Context Lexicon") + '</strong>' +
          (payload.epTitle ? ' <span class="lex-transfer-sub">&middot; ' + escHtml(payload.epTitle) + '</span>' : "") +
        '</span>' +
        '<span class="lex-transfer-right">' +
          '<span class="lex-transfer-count" data-transfer-count>0/' + payload.words.length + ' deployed</span>' +
          '<button type="button" class="lex-transfer-dismiss" title="Hide transfer bar">&times;</button>' +
        '</span>' +
      '</summary>' +
      '<div class="lex-transfer-chips">' +
        payload.words.map(function (w, idx) {
          return '<span class="lex-transfer-chip" data-transfer-idx="' + idx + '">' + escHtml(w.headword) + '</span>';
        }).join("") +
      '</div>';

    mountEl.innerHTML = "";
    mountEl.appendChild(det);
    mountEl.style.display = "block";

    var dismissBtn = det.querySelector(".lex-transfer-dismiss");
    if (dismissBtn) {
      dismissBtn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        try { global.localStorage.removeItem(TRANSFER_KEY); } catch (err) {}
        mountEl.innerHTML = "";
        mountEl.style.display = "none";
      });
    }

    var countEl = det.querySelector("[data-transfer-count]");
    var chipEls = Array.prototype.slice.call(det.querySelectorAll("[data-transfer-idx]"));

    function refresh() {
      var txt = String((typeof getTextFn === "function" ? getTextFn() : "") || "").toLowerCase();
      var hitCount = 0;
      payload.words.forEach(function (w, idx) {
        var hit = matchTransferWord(txt, w);
        if (hit) hitCount += 1;
        if (chipEls[idx]) chipEls[idx].classList.toggle("is-used", hit);
      });
      if (countEl) {
        countEl.textContent = hitCount + "/" + payload.words.length + " deployed";
        countEl.classList.toggle("is-active", hitCount > 0);
      }
    }

    var targets = Array.isArray(bindInputTargets) ? bindInputTargets : (bindInputTargets ? [bindInputTargets] : []);
    targets.forEach(function (el) {
      if (el && el.addEventListener) el.addEventListener("input", refresh);
    });

    refresh();
    return { refresh: refresh };
  }

  function renderSharedFooter() {
    if (document.getElementById("ieltsSharedRefFooter")) return;
    var host = document.querySelector("footer[data-shared-footer]") || document.querySelector("main.container");
    if (!host) return;
    var wrap = document.createElement("div");
    wrap.id = "ieltsSharedRefFooter";
    wrap.innerHTML =
      '<!-- REFERENCES_START -->' +
      '<details class="ref-drawer" style="margin-top:16px;">' +
        '<summary>' +
          '<span class="ref-drawer-left">' +
            '<span class="ref-drawer-pill" data-i18n="ref.pill">References</span>' +
            '<span data-i18n="ref.title">References, Attribution &amp; Compliance Notice</span>' +
          '</span>' +
          '<svg class="ref-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>' +
        '</summary>' +
        '<div class="ref-drawer-body" style="font-size:0.84rem;color:var(--ink-soft);line-height:1.65;">' +
          '<p style="margin-bottom:8px;" data-i18n-html="ref.p1"><strong>Pedagogical References &amp; Acknowledgments:</strong> Selected study frameworks, diagnostic rubrics, and exam-pacing strategies in this studio were inspired by academic IELTS preparation workshops (including Chung Chi College IELTS Workshops) and publicly available IELTS Band Descriptors.</p>' +
          '<p style="margin-bottom:8px;" data-i18n-html="ref.p2"><strong>Independent &amp; Non-Commercial Notice:</strong> Band 7.5+ IELTS Studio is an independent, 100% free, MIT open-source, non-commercial community project. It is not affiliated with, endorsed by, or officially connected to IELTS, Cambridge University Press &amp; Assessment, British Council, IDP Education, or CUHK / Chung Chi College.</p>' +
          '<p data-i18n-html="ref.p3"><strong>Original Content &amp; 24-Hour Takedown:</strong> All practice passages, audio tracks, charts, and prompts hosted on this site are original exam-calibrated materials; official sample tests are linked externally to <a href="https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test" target="_blank" rel="noopener noreferrer">ielts.org</a>. To report any content or attribution concern for removal within 24 hours, please open a <a href="https://github.com/Terry-Melwei/ielts-band75-studio/issues/new?labels=takedown&amp;title=%5BAttribution%2FTakedown%5D+" target="_blank" rel="noopener noreferrer">GitHub Issue</a> on the project repository.</p>' +
        '</div>' +
      '</details>' +
      '<!-- REFERENCES_END -->';
    host.appendChild(wrap);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      renderGlobalNav();
      initGlobalNav();
      initHighlighter();
      initReturnBackControl();
      renderSharedFooter();
    });
  } else {
    renderGlobalNav();
    initGlobalNav();
    initHighlighter();
    initReturnBackControl();
    renderSharedFooter();
  }

  global.IELTSCore = {
    STORAGE_KEY: STORAGE_KEY,
    loadState: loadState,
    saveState: saveState,
    getModuleState: getModuleState,
    setLessonDone: setLessonDone,
    getTaskState: getTaskState,
    saveTaskState: saveTaskState,
    setObjectiveResult: setObjectiveResult,
    resetModule: resetModule,
    resetAll: resetAll,
    countWords: countWords,
    formatTime: formatTime,
    rawToBand: rawToBand,
    getModuleStats: getModuleStats,
    createTimer: createTimer,
    toast: toast,
    copyToClipboard: copyToClipboard,
    downloadMarkdown: downloadMarkdown,
    buildExportMarkdown: buildExportMarkdown,
    openModal: openModal,
    closeModal: closeModal,
    initQuizToggle: initQuizToggle,
    createAudioRecorder: createAudioRecorder,
    renderGlobalNav: renderGlobalNav,
    initGlobalNav: initGlobalNav,
    initHighlighter: initHighlighter,
    reapplyHighlights: reapplyHighlights,
    clearPageHighlights: clearPageHighlights,
    getReturnContext: getReturnContext,
    initReturnBackControl: initReturnBackControl,
    renderSharedFooter: renderSharedFooter,
    BACKUP_KEYS: BACKUP_KEYS,
    AI_CFG_EXCLUDED_KEY: AI_CFG_EXCLUDED_KEY,
    TRANSFER_KEY: TRANSFER_KEY,
    TRAP_CATALOG: TRAP_CATALOG,
    recordWeakSpotsFromMissed: recordWeakSpotsFromMissed,
    recordAiWeakSpots: recordAiWeakSpots,
    mountLexiconTransferBar: mountLexiconTransferBar,
    buildBackupObject: buildBackupObject,
    applyBackupObject: applyBackupObject,
    exportBackupJson: exportBackupJson,
    importBackupJson: importBackupJson,
    openFeedbackModal: openFeedbackModal,
    openHealthModal: openHealthModal,
    trackEvent: trackEvent
  };
})(window);
