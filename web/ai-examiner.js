/* ==========================================================================
   Band 7.5+ IELTS Studio — Shared Site-Wide BYOK AI Examiner
   Shares localStorage key `ielts_lexicon_ai_cfg_v1` with Context Lexicon Judge.
   Strictly opt-in, local-only API key, zero backend proxy.
   ========================================================================== */
(function (global) {
  "use strict";

  var CFG_KEY = "ielts_lexicon_ai_cfg_v1";

  var PROVIDERS = {
    deepseek: {
      label: "DeepSeek API",
      baseUrl: "https://api.deepseek.com/v1",
      defaultModel: "deepseek-flash",
      models: ["deepseek-flash", "deepseek-v4-pro"]
    },
    gemini: {
      label: "Google Gemini REST API",
      baseUrl: "",
      defaultModel: "gemini-3.8-flash",
      models: ["gemini-3.8-flash", "gemini-flash-latest", "gemini-3.6-flash"]
    },
    openai: {
      label: "OpenAI-Compatible (/chat/completions)",
      baseUrl: "https://api.openai.com/v1",
      defaultModel: "gpt-6-luna",
      models: ["gpt-6-luna", "gpt-6.1-terra", "gpt-5-mini"]
    }
  };

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function computeConfigSig(cfg) {
    if (!cfg) return "";
    return [
      String(cfg.provider || "deepseek").trim(),
      String(cfg.baseUrl || "").trim().replace(/\/+$/, ""),
      String(cfg.model || "").trim(),
      String(cfg.apiKey || "").trim()
    ].join("|");
  }

  function defaultConfig() {
    return {
      enabled: false,
      provider: "deepseek",
      apiKey: "",
      baseUrl: "https://api.deepseek.com/v1",
      model: "deepseek-flash",
      verified: false,
      verifiedSig: "",
      lastCheckError: ""
    };
  }

  function loadConfig() {
    if (global.IELTSJudge && typeof global.IELTSJudge.loadConfig === "function") {
      return global.IELTSJudge.loadConfig();
    }
    try {
      var raw = global.localStorage.getItem(CFG_KEY);
      if (!raw) return defaultConfig();
      return Object.assign({}, defaultConfig(), JSON.parse(raw) || {});
    } catch (e) {
      return defaultConfig();
    }
  }

  function saveConfig(patch) {
    if (global.IELTSJudge && typeof global.IELTSJudge.saveConfig === "function") {
      return global.IELTSJudge.saveConfig(patch);
    }
    var cur = loadConfig();
    var next = Object.assign({}, cur, patch || {});
    var sig = computeConfigSig(next);
    if (!(patch && patch.verified === true && patch.verifiedSig === sig)) {
      if (next.verifiedSig !== sig) {
        next.verified = false;
        next.verifiedSig = "";
      }
    }
    try {
      global.localStorage.setItem(CFG_KEY, JSON.stringify(next));
    } catch (e) {}
    notifyStatusChange();
    return next;
  }

  function clearKey() {
    if (global.IELTSJudge && typeof global.IELTSJudge.clearKey === "function") {
      var cleared = global.IELTSJudge.clearKey();
      notifyStatusChange();
      return cleared;
    }
    var cur = loadConfig();
    cur.apiKey = "";
    cur.enabled = false;
    cur.verified = false;
    cur.verifiedSig = "";
    cur.lastCheckError = "";
    try {
      global.localStorage.setItem(CFG_KEY, JSON.stringify(cur));
    } catch (e) {}
    notifyStatusChange();
    return cur;
  }

  function markUnverified(errMsg) {
    if (global.IELTSJudge && typeof global.IELTSJudge.markUnverified === "function") {
      return global.IELTSJudge.markUnverified(errMsg);
    }
    var cur = loadConfig();
    cur.verified = false;
    cur.verifiedSig = "";
    cur.lastCheckError = String(errMsg || "");
    try {
      global.localStorage.setItem(CFG_KEY, JSON.stringify(cur));
    } catch (e) {}
    notifyStatusChange();
    return cur;
  }

  function setPaused(paused) {
    var cur = loadConfig();
    var hasKey = !!(cur.apiKey && cur.apiKey.trim().length > 4);
    if (paused) {
      cur.enabled = false;
      try { global.localStorage.setItem(CFG_KEY, JSON.stringify(cur)); } catch (e) {}
      notifyStatusChange();
      return Promise.resolve({ ok: true, paused: true, cfg: cur });
    }
    if (!hasKey) {
      return Promise.resolve({ ok: false, paused: false, message: "Paste an API key first to enable AI Examiner." });
    }
    cur.enabled = true;
    try { global.localStorage.setItem(CFG_KEY, JSON.stringify(cur)); } catch (e) {}
    if (cur.verified === true && cur.verifiedSig === computeConfigSig(cur)) {
      notifyStatusChange();
      return Promise.resolve({ ok: true, paused: false, verified: true, cfg: cur });
    }
    return testConnection(cur);
  }

  function isAiActive() {
    if (global.IELTSJudge && typeof global.IELTSJudge.isAiActive === "function") {
      return global.IELTSJudge.isAiActive();
    }
    var cfg = loadConfig();
    if (!cfg.enabled || !cfg.apiKey || cfg.apiKey.trim().length <= 4) return false;
    return !!(cfg.verified === true && cfg.verifiedSig === computeConfigSig(cfg));
  }

  function notifyStatusChange() {
    try {
      if (global.dispatchEvent && typeof CustomEvent === "function") {
        global.dispatchEvent(new CustomEvent("ielts-ai-status-change"));
      }
    } catch (e) {}
    updateTopbarBtn();
  }

  function extractJson(text) {
    var clean = String(text || "").trim().replace(/^```(?:json)?/i, "").replace(/```$/i, "").trim();
    var start = clean.indexOf("{");
    var end = clean.lastIndexOf("}");
    if (start !== -1 && end > start) {
      return JSON.parse(clean.slice(start, end + 1));
    }
    return JSON.parse(clean);
  }

  function callRemote(systemPrompt, userPrompt, cfgOverride) {
    var cfg = Object.assign({}, loadConfig(), cfgOverride || {});
    if (typeof global.fetch !== "function") {
      return Promise.reject(new Error("fetch API unavailable"));
    }
    var controller = typeof AbortController === "function" ? new AbortController() : null;
    var timer = controller ? global.setTimeout(function () { controller.abort(); }, 45000) : null;

    function finish(p) {
      return p.finally(function () {
        if (timer) global.clearTimeout(timer);
      });
    }

    if (cfg.provider === "gemini") {
      var model = (cfg.model || PROVIDERS.gemini.defaultModel).trim();
      var url = "https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent?key=" + encodeURIComponent(cfg.apiKey.trim());
      return finish(global.fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller ? controller.signal : undefined,
        body: JSON.stringify({
          contents: [{ parts: [{ text: systemPrompt + "\n\n" + userPrompt }] }],
          generationConfig: { temperature: 0.2, responseMimeType: "application/json" }
        })
      }).then(function (res) {
        if (!res.ok) return res.text().then(function (t) { throw new Error("Gemini HTTP " + res.status + ": " + t.slice(0, 140)); });
        return res.json();
      }).then(function (json) {
        var txt = json && json.candidates && json.candidates[0] && json.candidates[0].content && json.candidates[0].content.parts && json.candidates[0].content.parts[0] && json.candidates[0].content.parts[0].text;
        if (!txt) throw new Error("Empty Gemini response");
        return txt;
      }));
    }

    var provDef = PROVIDERS[cfg.provider] || PROVIDERS.openai;
    var base = (cfg.baseUrl || provDef.baseUrl || "https://api.openai.com/v1").replace(/\/+$/, "");
    var oUrl = base + "/chat/completions";
    return finish(global.fetch(oUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + cfg.apiKey.trim()
      },
      signal: controller ? controller.signal : undefined,
      body: JSON.stringify({
        model: (cfg.model || provDef.defaultModel).trim(),
        temperature: 0.2,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ]
      })
    }).then(function (res) {
      if (!res.ok) return res.text().then(function (t) { throw new Error((cfg.provider === "deepseek" ? "DeepSeek" : "API") + " HTTP " + res.status + ": " + t.slice(0, 140)); });
      return res.json();
    }).then(function (json) {
      var txt = json && json.choices && json.choices[0] && json.choices[0].message && json.choices[0].message.content;
      if (!txt) throw new Error("Empty chat completion response");
      return txt;
    }));
  }

  function testConnection(cfgOverride) {
    if (global.IELTSJudge && typeof global.IELTSJudge.testConnection === "function") {
      return global.IELTSJudge.testConnection(cfgOverride).then(function (res) {
        notifyStatusChange();
        return res;
      });
    }
    var cfg = Object.assign({}, loadConfig(), cfgOverride || {});
    if (!cfg.apiKey || !cfg.apiKey.trim()) {
      markUnverified("Missing API key");
      return Promise.resolve({ ok: false, verified: false, message: "Enter an API key first — AI Examiner remains Offline." });
    }
    var t0 = Date.now();
    return callRemote(
      "You are an IELTS diagnostic service. Return valid JSON only.",
      'Return JSON: {"ok":true,"status":"ready"}',
      cfg
    ).then(function () {
      var ms = Date.now() - t0;
      var sig = computeConfigSig(cfg);
      saveConfig(Object.assign({}, cfg, { verified: true, verifiedSig: sig, lastCheckError: "" }));
      return {
        ok: true,
        verified: true,
        message: "Connected to " + cfg.provider.toUpperCase() + " (" + cfg.model + ") in " + ms + " ms."
      };
    }).catch(function (err) {
      var errMsg = err && err.message ? err.message : "Network/CORS error";
      markUnverified(errMsg);
      return {
        ok: false,
        verified: false,
        message: "Connection failed (" + errMsg + ") — AI Examiner remains Offline."
      };
    });
  }

  var GRAMMAR_TRAP_ROUTES = {
    "uncountable-sv": { label: "Uncountable & S–V Agreement", href: "lexicon.html?view=grammar&family=uncountable-sv#grammar" },
    "word-form": { label: "Word-Form Pairs", href: "lexicon.html?view=grammar&family=word-form#grammar" },
    "prep-frame": { label: "Preposition & Infinitive Frames", href: "lexicon.html?view=grammar&family=prep-frame#grammar" },
    "article-chunk": { label: "Articles & Fixed Chunks", href: "lexicon.html?view=grammar&family=article-chunk#grammar" },
    "register": { label: "Academic Register", href: "lexicon.html?view=grammar&family=register#grammar" },
    "precision": { label: "Analytical Precision", href: "lexicon.html?view=grammar&family=precision#grammar" },
    "adv-anchors": { label: "Complex-Clause S–V Anchors", href: "lexicon.html?view=advanced&fmt=anchors#advanced" },
    "adv-switchboard": { label: "Verb-Frame Switchboard", href: "lexicon.html?view=advanced&fmt=switchboard#advanced" },
    "adv-surgery": { label: "Run-On Clause Surgery", href: "lexicon.html?view=advanced&fmt=surgery#advanced" },
    "adv-synthesis": { label: "Dual-Constraint Synthesis", href: "lexicon.html?view=advanced&fmt=synthesis#advanced" }
  };

  function inferGrammarTrapFallback(res) {
    var blob = (
      String((res && res.rubricGap) || "") + " " +
      (Array.isArray(res && res.bottlenecks) ? res.bottlenecks.join(" ") : "")
    ).toLowerCase();
    if (/uncountable|subject[- ]verb|agreement|plural/.test(blob)) return "uncountable-sv";
    if (/run[- ]on|comma splice|overlong|sentence boundar/.test(blob)) return "adv-surgery";
    if (/preposition|infinitive|gerund|verb frame|capable of|enable/.test(blob)) return "prep-frame";
    if (/word[- ]form|part of speech|noun\/verb|lose.*loss/.test(blob)) return "word-form";
    if (/article|determiner|fixed chunk/.test(blob)) return "article-chunk";
    if (/informal|colloquial|register|spoken|slang/.test(blob)) return "register";
    if (/complex clause|nested|long[- ]distance/.test(blob)) return "adv-anchors";
    return "precision";
  }

  function resolveTrapRoute(trapKey, res) {
    var k = String(trapKey || "").trim().toLowerCase();
    if (GRAMMAR_TRAP_ROUTES[k]) return Object.assign({ key: k }, GRAMMAR_TRAP_ROUTES[k]);
    var fb = inferGrammarTrapFallback(res);
    return Object.assign({ key: fb }, GRAMMAR_TRAP_ROUTES[fb]);
  }

  /* ========================================================================
     Writing & Speaking Strict Rubric Graders
     ======================================================================== */
  function gradeWriting(opts) {
    var draft = String((opts && opts.draft) || "").trim();
    if (draft.length < 25) {
      return Promise.reject(new Error("Please write at least a few sentences before requesting AI grading."));
    }
    if (!isAiActive()) {
      openSettings();
      if (global.IELTSCore && global.IELTSCore.toast) {
        global.IELTSCore.toast("Connect & verify your BYOK API key first, or copy your work for ChatGPT / DeepSeek.");
      }
      return Promise.reject(new Error("AI Grader is Off."));
    }

    var isTask1 = String((opts && opts.taskType) || "").toLowerCase().indexOf("task 1") !== -1 ||
      String((opts && opts.taskId) || "").toUpperCase().indexOf("WT1") === 0;
    var firstCrit = isTask1 ? "TA" : "TR";

    var sys =
      "You are a strict official IELTS Academic Writing Examiner. Never inflate bands; round down on borderline criteria. " +
      "Return ONLY valid JSON with exact keys: " +
      '{"overallBand":"e.g. 7.0","criteria":{"' + firstCrit + '":"e.g. 7.0","CC":"e.g. 7.0","LR":"e.g. 7.0","GRA":"e.g. 6.5"},' +
      '"rubricGap":"2 concise sentences comparing this draft directly against Band 7 vs Band 8 descriptors",' +
      '"bottlenecks":["3 to 5 crisp Band 7→8 bottlenecks referencing exact phrases from the draft"],' +
      '"band8Upgrade":"A clean Band 8.0+ upgraded rewrite of the learner\'s own highest-leverage paragraph(s) preserving their original ideas",' +
      '"quickFixDrill":"One 3-5 minute targeted micro-rewrite drill",' +
      '"weakSpotCodes":["1 to 2 codes chosen strictly from: GRA-ERR, LR-COLL, WT2-EXT, CC-MECH, WT1-OVW"],' +
      '"recommendedGrammarTrap":"1 key chosen strictly from: uncountable-sv, word-form, prep-frame, article-chunk, register, precision, adv-anchors, adv-switchboard, adv-surgery, adv-synthesis"}. Keep all text in natural academic English.';

    var usr =
      "Task ID: " + (opts.taskId || "Writing Task") + "\n" +
      "Task Type: " + (opts.taskType || (isTask1 ? "Academic Writing Task 1" : "Academic Writing Task 2")) + "\n" +
      "Word Count: " + (opts.wordCount || 0) + "\n" +
      "Prompt:\n" + (opts.prompt || "(See draft)") + "\n\n" +
      "Learner Draft:\n" + draft;

    return callRemote(sys, usr).then(function (raw) {
      var parsed = extractJson(raw);
      var out = {
        kind: "writing",
        overallBand: String(parsed.overallBand || "—"),
        criteria: parsed.criteria || {},
        rubricGap: String(parsed.rubricGap || ""),
        bottlenecks: Array.isArray(parsed.bottlenecks) ? parsed.bottlenecks : [],
        band8Upgrade: String(parsed.band8Upgrade || ""),
        quickFixDrill: String(parsed.quickFixDrill || ""),
        weakSpotCodes: Array.isArray(parsed.weakSpotCodes) ? parsed.weakSpotCodes : [],
        recommendedGrammarTrap: String(parsed.recommendedGrammarTrap || ""),
        gradedAt: new Date().toISOString()
      };
      if (!GRAMMAR_TRAP_ROUTES[out.recommendedGrammarTrap]) {
        out.recommendedGrammarTrap = inferGrammarTrapFallback(out);
      }
      return out;
    });
  }

  function gradeSpeaking(opts) {
    var transcript = String((opts && opts.transcript) || "").trim();
    if (transcript.length < 20) {
      return Promise.reject(new Error("Please enter or speak your transcript before requesting AI grading."));
    }
    if (!isAiActive()) {
      openSettings();
      if (global.IELTSCore && global.IELTSCore.toast) {
        global.IELTSCore.toast("Connect & verify your BYOK API key first, or copy your work for ChatGPT / DeepSeek.");
      }
      return Promise.reject(new Error("AI Grader is Off."));
    }

    var sys =
      "You are a strict official IELTS Speaking Examiner. Never inflate bands; round down on borderline criteria. " +
      "CRITICAL RULE 1: Because this submission is a text transcript without audio, you MUST set Pronunciation strictly to \"N/A (text transcript)\". " +
      "CRITICAL RULE 2: This may be a live voice-to-text transcript—do NOT penalize missing punctuation or capitalization; judge spoken Fluency & Coherence (FC), Lexical Resource (LR), and Grammatical Range & Accuracy (GRA) fairly. " +
      "Return ONLY valid JSON with exact keys: " +
      '{"overallBand":"e.g. 7.0 (excl. Pronunciation)","criteria":{"FC":"e.g. 7.0","LR":"e.g. 7.0","GRA":"e.g. 6.5","Pronunciation":"N/A (text transcript)"},' +
      '"rubricGap":"2 concise sentences comparing this transcript directly against Band 7 vs Band 8 descriptors",' +
      '"bottlenecks":["3 to 5 crisp Band 7→8 bottlenecks referencing exact phrases from the transcript"],' +
      '"band8Upgrade":"A natural spoken Band 8.0+ upgrade of the learner\'s own answer preserving their original ideas",' +
      '"quickFixDrill":"One 3-5 minute follow-up speaking retry drill",' +
      '"weakSpotCodes":["1 to 2 codes chosen strictly from: SPK-GRA, SPK-LR, SPK-FC"],' +
      '"recommendedGrammarTrap":"1 key chosen strictly from: uncountable-sv, word-form, prep-frame, article-chunk, register, precision, adv-anchors, adv-switchboard, adv-surgery, adv-synthesis"}. Keep all text in natural spoken academic English.';

    var usr =
      "Section: " + (opts.partLabel || "IELTS Speaking") + "\n" +
      "Prompt / Questions:\n" + (opts.prompt || "(See transcript)") + "\n\n" +
      "Learner Transcript:\n" + transcript;

    return callRemote(sys, usr).then(function (raw) {
      var parsed = extractJson(raw);
      var crit = Object.assign({}, parsed.criteria || {});
      crit.Pronunciation = "N/A (text transcript)";
      var out = {
        kind: "speaking",
        overallBand: String(parsed.overallBand || "—"),
        criteria: crit,
        rubricGap: String(parsed.rubricGap || ""),
        bottlenecks: Array.isArray(parsed.bottlenecks) ? parsed.bottlenecks : [],
        band8Upgrade: String(parsed.band8Upgrade || ""),
        quickFixDrill: String(parsed.quickFixDrill || ""),
        weakSpotCodes: Array.isArray(parsed.weakSpotCodes) ? parsed.weakSpotCodes : [],
        recommendedGrammarTrap: String(parsed.recommendedGrammarTrap || ""),
        gradedAt: new Date().toISOString()
      };
      if (!GRAMMAR_TRAP_ROUTES[out.recommendedGrammarTrap]) {
        out.recommendedGrammarTrap = inferGrammarTrapFallback(out);
      }
      return out;
    });
  }

  function polishSpokenTranscript(rawText) {
    var clean = String(rawText || "").trim();
    if (clean.length < 10) {
      return Promise.reject(new Error("Speak or enter a few sentences first."));
    }
    if (!isAiActive()) {
      openSettings();
      return Promise.reject(new Error("AI Grader is Off."));
    }
    var sys =
      "You are a faithful speech-to-text punctuation cleaner for IELTS Speaking practice. " +
      "STRICT RULES: Restore sentence capitalization, commas, periods, and question marks, and fix only obvious speech-recognition homophone glitches. " +
      "NEVER upgrade vocabulary, NEVER fix the speaker's real grammatical errors, and NEVER add or remove ideas. " +
      'Return ONLY valid JSON: {"cleaned":"..."}';
    return callRemote(sys, "Raw spoken transcript:\n" + clean).then(function (raw) {
      var parsed = extractJson(raw);
      return String((parsed && parsed.cleaned) || clean).trim();
    });
  }

  function renderDiagnosticCard(containerEl, res) {
    if (!containerEl || !res) return;
    var critKeys = Object.keys(res.criteria || {});
    var critHtml = critKeys.map(function (k) {
      return (
        '<div class="ai-diag-crit">' +
          '<div class="ai-diag-crit-k">' + esc(k) + '</div>' +
          '<div class="ai-diag-crit-v">' + esc(res.criteria[k]) + '</div>' +
        '</div>'
      );
    }).join("");

    var bnHtml = (res.bottlenecks || []).map(function (b) {
      return "<li>" + esc(b) + "</li>";
    }).join("");

    var trapRoute = resolveTrapRoute(res.recommendedGrammarTrap, res);
    var savedDateStr = res.gradedAt ? ("Saved locally · " + String(res.gradedAt).slice(0, 10)) : "Saved locally";

    containerEl.innerHTML =
      '<div class="ai-diag-card">' +
        '<div class="ai-diag-head">' +
          '<div>' +
            '<strong style="font-size:0.88rem;color:var(--ink);">AI Grader Diagnostic (BYOK)</strong>' +
            '<span style="font-size:0.74rem;color:var(--ink-muted);margin-left:8px;">' + esc(savedDateStr) + '</span>' +
          '</div>' +
          '<span class="ai-diag-band">Est. Band: ' + esc(res.overallBand) + '</span>' +
        '</div>' +
        (critHtml ? '<div class="ai-diag-grid">' + critHtml + '</div>' : "") +
        (res.rubricGap ? '<div class="ai-diag-sec"><h5>Rubric Gap Audit (Band 7 vs 8)</h5><p style="margin:0;">' + esc(res.rubricGap) + '</p></div>' : "") +
        (bnHtml ? '<div class="ai-diag-sec"><h5>Top Band 7 &rarr; 8 Bottlenecks</h5><ul>' + bnHtml + '</ul></div>' : "") +
        (res.band8Upgrade ? '<div class="ai-diag-sec"><h5>Band 8.0+ Upgrade of Your Answer</h5><div class="ai-diag-upgrade">' + esc(res.band8Upgrade) + '</div></div>' : "") +
        (res.quickFixDrill ? '<div class="ai-diag-sec"><h5>Targeted 3–5 Min Quick-Fix Drill</h5><p style="margin:0;">' + esc(res.quickFixDrill) + '</p></div>' : "") +
        (trapRoute ? (
          '<div class="ai-diag-repair">' +
            '<span style="font-size:0.8rem;color:var(--ink-soft);"><strong>Next Step:</strong> Repair this recurring pattern in context so it sticks on exam day.</span>' +
            '<a class="btn btn-emerald btn-sm" href="' + esc(trapRoute.href) + '">Repair &ldquo;' + esc(trapRoute.label) + '&rdquo; in Context Lexicon &rarr;</a>' +
          '</div>'
        ) : "") +
      '</div>';
    containerEl.style.display = "block";
  }

  /* ========================================================================
     Shared Settings Modal & Topbar Status Pill (Non-Lexicon Pages Only)
     ======================================================================== */
  function isLexiconPage() {
    return !!(document.getElementById("lexApiModal") || document.getElementById("lexApiBtn"));
  }

  function updateTopbarBtn() {
    var btn = document.getElementById("sharedAiTopBtn");
    if (!btn) return;
    var active = isAiActive();
    btn.classList.toggle("online", active);
    var lbl = btn.querySelector(".ai-top-lbl");
    if (lbl) {
      lbl.textContent = active ? "AI Grading: Inline On" : "AI Grader: Off";
      lbl.setAttribute("data-i18n", active ? "ai.btnOn" : "ai.btnOff");
      if (global.IELTSI18n && typeof global.IELTSI18n.apply === "function") {
        global.IELTSI18n.apply(btn);
      }
    }
  }

  function mountTopbarBtn() {
    if (isLexiconPage()) return;
    if (document.getElementById("sharedAiTopBtn")) return;
    var nav = document.querySelector(".topbar .nav-links");
    if (!nav) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "sharedAiTopBtn";
    btn.className = "ai-top-btn";
    btn.innerHTML = '<span class="ai-dot" aria-hidden="true"></span><span class="ai-top-lbl" data-i18n="ai.btnOff">AI Grader: Off</span>';
    btn.addEventListener("click", openSettings);
    var langSw = document.getElementById("ieltsLangSwitch");
    if (langSw && langSw.parentNode === nav) {
      nav.insertBefore(btn, langSw);
    } else {
      nav.appendChild(btn);
    }
    updateTopbarBtn();
  }

  function syncModalPresets(provKey, modelInp, baseUrlGroup, baseUrlInp, modelHint, datalist) {
    var def = PROVIDERS[provKey] || PROVIDERS.deepseek;
    if (baseUrlGroup) baseUrlGroup.style.display = provKey === "gemini" ? "none" : "flex";
    if (baseUrlInp && (!baseUrlInp.value || Object.keys(PROVIDERS).some(function (k) { return PROVIDERS[k].baseUrl === baseUrlInp.value; }))) {
      baseUrlInp.value = def.baseUrl;
    }
    if (datalist) {
      datalist.innerHTML = def.models.map(function (m) {
        return '<option value="' + esc(m) + '"></option>';
      }).join("");
    }
    if (modelHint) {
      modelHint.textContent = "(e.g., " + def.models.join(", ") + ")";
    }
    if (modelInp) {
      modelInp.placeholder = def.defaultModel;
    }
  }

  function ensureSharedModal() {
    if (document.getElementById("sharedAiModal")) return document.getElementById("sharedAiModal");
    var bg = document.createElement("div");
    bg.id = "sharedAiModal";
    bg.className = "ai-modal-backdrop";
    bg.innerHTML =
      '<div class="ai-modal-card" role="dialog" aria-modal="true" aria-labelledby="sharedAiTitle">' +
        '<div class="ai-modal-head">' +
          '<h3 id="sharedAiTitle" data-i18n="ai.modalTitle">BYOK AI Examiner Settings (Optional)</h3>' +
          '<button type="button" class="btn btn-outline btn-sm" id="sharedAiClose" data-i18n="common.close">Close</button>' +
        '</div>' +
        '<div class="ai-modal-body">' +
          '<div class="ai-power-bar" id="sharedAiPowerBar">' +
            '<span class="ai-power-badge is-off" id="sharedAiPowerBadge" data-i18n="ai.statusOff">AI Status: Not Configured</span>' +
            '<button type="button" class="btn btn-outline btn-sm" id="sharedAiPauseBtn" style="display:none;" data-i18n="ai.pauseBtn">Pause AI</button>' +
          '</div>' +
          '<div class="ai-field">' +
            '<label for="sharedAiProvider" data-i18n="ai.providerLabel">Provider</label>' +
            '<select id="sharedAiProvider">' +
              '<option value="deepseek">DeepSeek API (deepseek-flash)</option>' +
              '<option value="gemini">Google Gemini REST API (gemini-3.8-flash)</option>' +
              '<option value="openai">OpenAI-Compatible (/chat/completions)</option>' +
            '</select>' +
          '</div>' +
          '<div class="ai-field">' +
            '<label for="sharedAiKey" data-i18n="ai.keyLabel">API Key (Stored Locally Only)</label>' +
            '<input type="password" id="sharedAiKey" placeholder="Paste your DeepSeek, Gemini, or OpenAI key..." autocomplete="off" />' +
          '</div>' +
          '<details class="ai-adv-fold">' +
            '<summary data-i18n="ai.advSummary">Advanced provider settings (Base URL &amp; Model)</summary>' +
            '<div class="ai-adv-body">' +
              '<div class="ai-field" id="sharedAiBaseGroup">' +
                '<label for="sharedAiBaseUrl" data-i18n="ai.baseUrlLabel">Base URL</label>' +
                '<input type="url" id="sharedAiBaseUrl" placeholder="https://api.deepseek.com/v1" />' +
              '</div>' +
              '<div class="ai-field">' +
                '<label for="sharedAiModel"><span data-i18n="ai.modelLabel">Model ID</span> <span id="sharedAiModelHint" style="font-weight:500;text-transform:none;color:var(--ink-muted);"></span></label>' +
                '<input type="text" id="sharedAiModel" list="sharedAiModelList" placeholder="deepseek-flash" />' +
                '<datalist id="sharedAiModelList"></datalist>' +
              '</div>' +
            '</div>' +
          '</details>' +
          '<div class="ai-privacy-box" data-i18n-html="ai.privacyNote">' +
            '<strong>Local-Only Privacy:</strong> Your key is stored strictly in your browser\'s <code>localStorage</code> and is automatically excluded from JSON progress backups. Requests go directly from your browser to your chosen provider.' +
          '</div>' +
          '<div class="ai-nokey-note" data-i18n="ai.noKeyNote">No API key? You can still click Copy for ChatGPT / DeepSeek on any Writing or Speaking task.</div>' +
          '<div class="ai-status-msg" id="sharedAiStatus" aria-live="polite"></div>' +
        '</div>' +
        '<div class="ai-modal-foot">' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-emerald btn-sm" id="sharedAiSaveBtn" data-i18n="ai.saveEnable">Save &amp; Enable</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="sharedAiTestBtn" data-i18n="ai.testBtn">Test Connection</button>' +
          '</div>' +
          '<button type="button" class="btn btn-outline btn-sm" id="sharedAiClearBtn" data-i18n="ai.clearBtn">Clear Key</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(bg);

    var provSel = document.getElementById("sharedAiProvider");
    var baseGroup = document.getElementById("sharedAiBaseGroup");
    var baseInp = document.getElementById("sharedAiBaseUrl");
    var modelInp = document.getElementById("sharedAiModel");
    var modelHint = document.getElementById("sharedAiModelHint");
    var modelList = document.getElementById("sharedAiModelList");
    var keyInp = document.getElementById("sharedAiKey");
    var powerBadge = document.getElementById("sharedAiPowerBadge");
    var pauseBtn = document.getElementById("sharedAiPauseBtn");
    var statusEl = document.getElementById("sharedAiStatus");

    function tr(key, fallback) {
      if (global.IELTSI18n && typeof global.IELTSI18n.t === "function") {
        var out = global.IELTSI18n.t(key);
        if (out && out !== key) return out;
      }
      return fallback;
    }

    function syncPowerBar() {
      var cur = loadConfig();
      var hasKey = !!(cur.apiKey && cur.apiKey.trim().length > 4);
      var active = isAiActive();
      if (active) {
        powerBadge.className = "ai-power-badge is-online";
        powerBadge.setAttribute("data-i18n", "ai.statusActive");
        powerBadge.textContent = tr("ai.statusActive", "AI Status: Active");
        pauseBtn.style.display = "inline-flex";
        pauseBtn.setAttribute("data-i18n", "ai.pauseBtn");
        pauseBtn.textContent = tr("ai.pauseBtn", "Pause AI");
      } else if (hasKey) {
        powerBadge.className = "ai-power-badge is-paused";
        powerBadge.setAttribute("data-i18n", "ai.statusPaused");
        powerBadge.textContent = tr("ai.statusPaused", "AI Status: Paused");
        pauseBtn.style.display = "inline-flex";
        pauseBtn.setAttribute("data-i18n", "ai.resumeBtn");
        pauseBtn.textContent = tr("ai.resumeBtn", "Resume AI");
      } else {
        powerBadge.className = "ai-power-badge is-off";
        powerBadge.setAttribute("data-i18n", "ai.statusOff");
        powerBadge.textContent = tr("ai.statusOff", "AI Status: Not Configured");
        pauseBtn.style.display = "none";
      }
    }

    function readDraftCfg(forceEnable) {
      var cur = loadConfig();
      return {
        enabled: typeof forceEnable === "boolean" ? forceEnable : !!cur.enabled,
        provider: provSel.value,
        baseUrl: baseInp.value.trim(),
        model: modelInp.value.trim() || (PROVIDERS[provSel.value] && PROVIDERS[provSel.value].defaultModel) || "",
        apiKey: keyInp.value.trim()
      };
    }

    provSel.addEventListener("change", function () {
      var def = PROVIDERS[provSel.value] || PROVIDERS.deepseek;
      baseInp.value = def.baseUrl;
      modelInp.value = def.defaultModel;
      syncModalPresets(provSel.value, modelInp, baseGroup, baseInp, modelHint, modelList);
    });

    document.getElementById("sharedAiClose").addEventListener("click", function () {
      bg.classList.remove("open");
    });
    bg.addEventListener("click", function (e) {
      if (e.target === bg) bg.classList.remove("open");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && bg.classList.contains("open")) bg.classList.remove("open");
    });

    pauseBtn.addEventListener("click", function () {
      if (isAiActive()) {
        setPaused(true).then(function () {
          statusEl.className = "ai-status-msg";
          statusEl.textContent = "AI Examiner paused (your key is kept locally). Click Resume AI anytime.";
          syncPowerBar();
        });
      } else {
        statusEl.className = "ai-status-msg";
        statusEl.textContent = "Resuming & verifying connection...";
        setPaused(false).then(function (r) {
          statusEl.className = "ai-status-msg " + (r.ok ? "ok" : "err");
          statusEl.textContent = r.ok ? "AI Examiner is now Active across Writing, Speaking & Lexicon." : (r.message || "Connection failed.");
          syncPowerBar();
        });
      }
    });

    document.getElementById("sharedAiSaveBtn").addEventListener("click", function () {
      var draft = readDraftCfg(true);
      if (!draft.apiKey) {
        saveConfig(Object.assign({}, draft, { enabled: false }));
        statusEl.className = "ai-status-msg err";
        statusEl.textContent = "Paste an API key first to enable AI Examiner.";
        syncPowerBar();
        updateTopbarBtn();
        return;
      }
      saveConfig(draft);
      statusEl.className = "ai-status-msg";
      statusEl.textContent = "Verifying live connection & enabling...";
      testConnection(draft).then(function (r) {
        if (!r.ok) {
          saveConfig({ enabled: false });
          statusEl.className = "ai-status-msg err";
          statusEl.textContent = r.message;
        } else {
          statusEl.className = "ai-status-msg ok";
          statusEl.textContent = "Connected & Enabled — AI Examiner is now On across Writing, Speaking & Lexicon.";
          if (global.IELTSCore && global.IELTSCore.toast) {
            global.IELTSCore.toast("Connected & Enabled — AI Examiner is now On.");
          }
        }
        syncPowerBar();
        updateTopbarBtn();
      });
    });

    document.getElementById("sharedAiTestBtn").addEventListener("click", function () {
      var draft = readDraftCfg();
      statusEl.className = "ai-status-msg";
      statusEl.textContent = "Testing connection...";
      testConnection(draft).then(function (r) {
        statusEl.className = "ai-status-msg " + (r.ok ? "ok" : "err");
        if (r.ok && !isAiActive()) {
          statusEl.textContent = r.message + " Click 'Save & Enable' to turn AI Examiner On.";
        } else {
          statusEl.textContent = r.message;
        }
        syncPowerBar();
        updateTopbarBtn();
      });
    });

    document.getElementById("sharedAiClearBtn").addEventListener("click", function () {
      clearKey();
      keyInp.value = "";
      statusEl.className = "ai-status-msg";
      statusEl.textContent = "API key cleared from localStorage.";
      syncPowerBar();
      updateTopbarBtn();
    });

    bg._syncPowerBar = syncPowerBar;
    if (global.IELTSI18n && typeof global.IELTSI18n.apply === "function") {
      global.IELTSI18n.apply(bg);
    }
    return bg;
  }

  function openSettings() {
    if (isLexiconPage()) {
      var lexBtn = document.getElementById("lexApiBtn");
      if (lexBtn) lexBtn.click();
      return;
    }
    var bg = ensureSharedModal();
    var cfg = loadConfig();
    var provSel = document.getElementById("sharedAiProvider");
    var baseGroup = document.getElementById("sharedAiBaseGroup");
    var baseInp = document.getElementById("sharedAiBaseUrl");
    var modelInp = document.getElementById("sharedAiModel");
    var modelHint = document.getElementById("sharedAiModelHint");
    var modelList = document.getElementById("sharedAiModelList");
    var keyInp = document.getElementById("sharedAiKey");
    var statusEl = document.getElementById("sharedAiStatus");

    provSel.value = PROVIDERS[cfg.provider] ? cfg.provider : "deepseek";
    baseInp.value = cfg.baseUrl || (PROVIDERS[provSel.value] && PROVIDERS[provSel.value].baseUrl) || "";
    modelInp.value = cfg.model || (PROVIDERS[provSel.value] && PROVIDERS[provSel.value].defaultModel) || "";
    keyInp.value = cfg.apiKey || "";
    syncModalPresets(provSel.value, modelInp, baseGroup, baseInp, modelHint, modelList);
    if (typeof bg._syncPowerBar === "function") bg._syncPowerBar();

    if (isAiActive()) {
      statusEl.className = "ai-status-msg ok";
      statusEl.textContent = "Online — verified with " + cfg.provider.toUpperCase() + " (" + cfg.model + ").";
    } else if (cfg.apiKey && cfg.apiKey.trim().length > 4 && !cfg.enabled) {
      statusEl.className = "ai-status-msg";
      statusEl.textContent = "Paused — click Resume AI or Save & Enable to turn AI Examiner On.";
    } else if (cfg.lastCheckError) {
      statusEl.className = "ai-status-msg err";
      statusEl.textContent = "Offline — last check: " + cfg.lastCheckError;
    } else {
      statusEl.className = "ai-status-msg";
      statusEl.textContent = "Paste your key and click Save & Enable (or use free Copy Grading Prompt anytime).";
    }
    bg.classList.add("open");
  }

  function init() {
    mountTopbarBtn();
    global.addEventListener("ielts-ai-status-change", updateTopbarBtn);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  global.IELTSAiExaminer = {
    CFG_KEY: CFG_KEY,
    PROVIDERS: PROVIDERS,
    GRAMMAR_TRAP_ROUTES: GRAMMAR_TRAP_ROUTES,
    resolveTrapRoute: resolveTrapRoute,
    loadConfig: loadConfig,
    saveConfig: saveConfig,
    clearKey: clearKey,
    setPaused: setPaused,
    isAiActive: isAiActive,
    testConnection: testConnection,
    openSettings: openSettings,
    gradeWriting: gradeWriting,
    gradeSpeaking: gradeSpeaking,
    polishSpokenTranscript: polishSpokenTranscript,
    renderDiagnosticCard: renderDiagnosticCard
  };
})(window);
