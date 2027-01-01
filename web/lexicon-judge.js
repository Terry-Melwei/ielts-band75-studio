/* ==========================================================================
   Band 7.5+ IELTS Studio — Hybrid Answer Judge Engine (V3)
   1. Smart Offline Fallback (Levenshtein + Suffix/Form Slip + Valid Alternatives)
   2. Optional BYOK AI Judge (Gemini REST API & OpenAI-Compatible /chat/completions)
   Strictly opt-in: zero network calls unless AI Judge is enabled by the user.
   100% Pure English · Zero CJK · Local-only API key in localStorage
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
      provider: "deepseek", // "deepseek" | "gemini" | "openai"
      apiKey: "",
      baseUrl: "https://api.deepseek.com/v1",
      model: "deepseek-flash",
      verified: false,
      verifiedSig: "",
      lastCheckError: ""
    };
  }

  function loadConfig() {
    try {
      var raw = global.localStorage.getItem(CFG_KEY);
      if (!raw) return defaultConfig();
      var parsed = JSON.parse(raw);
      return Object.assign({}, defaultConfig(), parsed || {});
    } catch (e) {
      return defaultConfig();
    }
  }

  function saveConfig(patch) {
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
    return next;
  }

  function markUnverified(errMsg) {
    var cur = loadConfig();
    cur.verified = false;
    cur.verifiedSig = "";
    cur.lastCheckError = String(errMsg || "");
    try {
      global.localStorage.setItem(CFG_KEY, JSON.stringify(cur));
    } catch (e) {}
    try {
      if (global.dispatchEvent && typeof CustomEvent === "function") {
        global.dispatchEvent(new CustomEvent("ielts-ai-status-change"));
      }
    } catch (e) {}
    return cur;
  }

  function clearKey() {
    var cur = loadConfig();
    cur.apiKey = "";
    cur.enabled = false;
    cur.verified = false;
    cur.verifiedSig = "";
    cur.lastCheckError = "";
    try {
      global.localStorage.setItem(CFG_KEY, JSON.stringify(cur));
    } catch (e) {}
    return cur;
  }

  function isAiActive() {
    var cfg = loadConfig();
    if (!cfg.enabled || !cfg.apiKey || cfg.apiKey.trim().length <= 4) return false;
    return !!(cfg.verified === true && cfg.verifiedSig === computeConfigSig(cfg));
  }

  /* ========================================================================
     1. Deterministic String & Linguistic Helpers (Offline Engine)
     ======================================================================== */
  function norm(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/\s+/g, " ");
  }

  function ukUsNorm(s) {
    return norm(s)
      .replace(/isation\b/g, "ization")
      .replace(/ise\b/g, "ize")
      .replace(/ised\b/g, "ized")
      .replace(/ises\b/g, "izes")
      .replace(/ising\b/g, "izing")
      .replace(/aluminium/g, "aluminum")
      .replace(/sizeable/g, "sizable");
  }

  function levenshtein(a, b) {
    var s = norm(a);
    var t = norm(b);
    var m = s.length;
    var n = t.length;
    if (m === 0) return n;
    if (n === 0) return m;
    var dp = [];
    for (var i = 0; i <= m; i++) {
      dp[i] = [i];
    }
    for (var j = 1; j <= n; j++) {
      dp[0][j] = j;
    }
    for (var r = 1; r <= m; r++) {
      for (var c = 1; c <= n; c++) {
        var cost = s[r - 1] === t[c - 1] ? 0 : 1;
        dp[r][c] = Math.min(
          dp[r - 1][c] + 1,
          dp[r][c - 1] + 1,
          dp[r - 1][c - 1] + cost
        );
      }
    }
    return dp[m][n];
  }

  function diagnoseSpellingOrFormSlip(userRaw, targetRaw) {
    var u = norm(userRaw);
    var t = norm(targetRaw);

    // Specific high-frequency IELTS suffix confusions
    if ((u.endsWith("able") && t.endsWith("ible")) || (u.endsWith("ible") && t.endsWith("able"))) {
      if (levenshtein(u.slice(0, -4), t.slice(0, -4)) <= 1) {
        return "You knew the word! Suffix slip: '" + targetRaw + "' ends in '-" + t.slice(-4) + "', not '-" + u.slice(-4) + "'.";
      }
    }
    if ((u.endsWith("ance") && t.endsWith("ence")) || (u.endsWith("ence") && t.endsWith("ance"))) {
      if (levenshtein(u.slice(0, -4), t.slice(0, -4)) <= 1) {
        return "You knew the word! Suffix slip: '" + targetRaw + "' ends in '-" + t.slice(-4) + "', not '-" + u.slice(-4) + "'.";
      }
    }

    // Missing / extra -s or -es (subject-verb or plural agreement)
    if (u + "s" === t || u + "es" === t) {
      return "Right root word, missing '-s/-es' inflection: the grammatical frame requires '" + targetRaw + "'.";
    }
    if (t + "s" === u || t + "es" === u) {
      return "Right root word, extra '-s/-es': this slot requires singular/base form '" + targetRaw + "'.";
    }
    if (u.endsWith("y") && u.slice(0, -1) + "ies" === t) {
      return "Right root word, inflection slip: plural/3rd-person singular requires '" + targetRaw + "'.";
    }

    // Missing / extra -ed or -ing
    if (u + "ed" === t || u + "d" === t || u + "ing" === t) {
      return "Right root word, tense/participle slip: this context requires '" + targetRaw + "'.";
    }
    if (t + "ed" === u || t + "d" === u || t + "ing" === u) {
      return "Right root word, form slip: this syntactic slot requires '" + targetRaw + "'.";
    }

    // Common academic verb/noun boundary slips
    var formPairs = [
      ["loss", "lose", "Word-form boundary: 'lose' is the verb; 'loss' is strictly a noun."],
      ["distract", "distractions", "Word-form boundary: 'distract' is a verb; this noun slot requires 'distractions'."],
      ["distraction", "distractions", "Right noun, missing plural '-s' to match 'frequent ... that break'."],
      ["monitor", "monitoring", "Word-form boundary: use gerund/noun 'monitoring' (or 'supervision'), not bare verb 'monitor'."],
      ["equipments", "equipment", "Uncountable trap: 'equipment' never takes plural '-s'."],
      ["evidences", "evidence", "Uncountable trap: 'evidence' never takes plural '-s'."],
      ["infrastructures", "infrastructure", "Uncountable trap: 'infrastructure' never takes plural '-s'."],
      ["phenomena", "phenomenon", "Irregular singular/plural trap: use singular 'phenomenon' here."],
      ["phenomenon", "phenomena", "Irregular singular/plural trap: use plural 'phenomena' here."],
      ["defered", "deferred", "Double-consonant spelling slip: 'defer' doubles the 'r' -> 'deferred'."],
      ["intermitent", "intermittent", "Double-consonant spelling slip: 'intermittent' has double 't'."],
      ["concensus", "consensus", "Spelling slip: 'consensus' is spelled '-sen-', not '-cen-'."],
      ["straightjacket", "straitjacket", "Spelling slip: 'straitjacket' starts with 'strait-' (narrow), not 'straight-'."],
      ["complimentary", "complementary", "Homophone slip: 'complementary' (with 'e') means pairing; 'complimentary' means free."],
      ["illicit", "elicit", "Homophone slip: 'elicit' (verb, 'e') means draw out; 'illicit' means illegal."]
    ];
    for (var i = 0; i < formPairs.length; i++) {
      if (u === formPairs[i][0] && t === formPairs[i][1]) {
        return formPairs[i][2];
      }
    }

    // Generic Levenshtein <= 2 for words >= 5 chars (or <= 1 for 4-char words)
    var dist = levenshtein(u, t);
    if ((t.length >= 5 && dist <= 2) || (t.length === 4 && dist === 1)) {
      return "You knew the word! Minor spelling/letter slip ('" + userRaw + "' -> '" + targetRaw + "').";
    }
    // Root prefix match (e.g., distract -> distractions, adapt -> adaptability)
    if (u.length >= 5 && t.length >= 5 && (t.indexOf(u) === 0 || u.indexOf(t) === 0)) {
      return "Right lexical root, word-form slip: this slot requires '" + targetRaw + "'.";
    }
    return null;
  }

  /* ========================================================================
     2. 4-Tier Offline Cloze & Short-Slot Evaluator
     ======================================================================== */
  function evaluateClozeOffline(userInput, item) {
    var raw = String(userInput || "").trim();
    var accepted = (item && item.accepted) || [];
    var primary = accepted[0] || "";
    var alts = (item && item.validAlternatives) || [];

    if (!raw) {
      return {
        verdict: "incorrect",
        badge: "Incorrect",
        headline: "Blank left empty — target is '" + primary + "'",
        detail: (item && item.explanation) || "Type the word or grammatical form that completes this frame.",
        nuance: "",
        source: "offline"
      };
    }

    // 1. Exact Target (including UK/US -ise/-ize parity)
    var uNorm = ukUsNorm(raw);
    for (var i = 0; i < accepted.length; i++) {
      if (ukUsNorm(accepted[i]) === uNorm) {
        return {
          verdict: "exact",
          badge: "Exact Target",
          headline: "Exact match: '" + raw + "'",
          detail: (item && item.explanation) || "Spot-on lexical choice and grammatical frame.",
          nuance: "",
          source: "offline"
        };
      }
    }

    // 2. Valid Alternative (exact or UK/US match in curated list)
    for (var j = 0; j < alts.length; j++) {
      var altWord = typeof alts[j] === "string" ? alts[j] : alts[j].word;
      var altNuance = typeof alts[j] === "string"
        ? "Contextually and grammatically valid substitute for '" + primary + "'."
        : alts[j].nuance;
      if (ukUsNorm(altWord) === uNorm) {
        return {
          verdict: "alternative",
          badge: "Valid Alternative",
          headline: "Accepted alternative: '" + raw + "' (target: '" + primary + "')",
          detail: altNuance,
          nuance: "Target frame: " + ((item && item.explanation) || primary),
          source: "offline"
        };
      }
    }

    // 3. Spelling / Form Slip against accepted targets
    for (var k = 0; k < accepted.length; k++) {
      var slipMsg = diagnoseSpellingOrFormSlip(raw, accepted[k]);
      if (slipMsg) {
        return {
          verdict: "slip",
          badge: "Spelling / Form Slip",
          headline: "Almost there: '" + raw + "' -> '" + accepted[k] + "'",
          detail: slipMsg,
          nuance: (item && item.explanation) || "",
          source: "offline"
        };
      }
    }

    // 3b. Spelling / Form Slip against curated valid alternatives
    for (var a = 0; a < alts.length; a++) {
      var aw = typeof alts[a] === "string" ? alts[a] : alts[a].word;
      var altSlip = diagnoseSpellingOrFormSlip(raw, aw);
      if (altSlip) {
        return {
          verdict: "slip",
          badge: "Spelling / Form Slip",
          headline: "Valid idea ('" + aw + "'), minor slip: '" + raw + "'",
          detail: altSlip,
          nuance: "Target answer: '" + primary + "'. " + ((item && item.explanation) || ""),
          source: "offline"
        };
      }
    }

    // 4. Incorrect
    return {
      verdict: "incorrect",
      badge: "Incorrect",
      headline: "Expected '" + primary + "' (you wrote '" + raw + "')",
      detail: (item && item.explanation) || "This choice breaks either the sentence meaning or required grammatical frame.",
      nuance: alts.length
        ? ("Valid alternatives include: " + alts.map(function (x) { return typeof x === "string" ? x : x.word; }).join(", ") + ".")
        : "",
      source: "offline"
    };
  }

  /* ========================================================================
     3. Offline Freeform Structural Evaluator (Surgery, Synthesis, Rewrites)
     ======================================================================== */
  function splitSentences(text) {
    return String(text || "")
      .trim()
      .split(/(?<=[.!?])\s+/)
      .map(function (s) { return s.trim(); })
      .filter(Boolean);
  }

  function countWords(text) {
    var t = String(text || "").trim();
    return t ? t.split(/\s+/).length : 0;
  }

  function tokenizeWords(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[^a-z0-9'\-\s]/g, " ")
      .split(/\s+/)
      .filter(Boolean);
  }

  function tokenOverlapRatio(a, b) {
    var wa = tokenizeWords(a);
    var wb = tokenizeWords(b);
    if (!wa.length || !wb.length) return 0;
    var setB = {};
    wb.forEach(function (w) { setB[w] = true; });
    var hits = 0;
    wa.forEach(function (w) { if (setB[w]) hits += 1; });
    return hits / Math.max(wa.length, wb.length);
  }

  function detectCommonCollisions(txt) {
    var t = String(txt || "");
    var checks = [
      [/\bcapable\s+to\b/i, "Collision: 'capable to' -> must be 'capable of + V-ing / noun'."],
      [/\blet\s+[a-z]+\s+to\s+[a-z]+/i, "Collision: 'let sb to V' -> bare infinitive 'let sb V'."],
      [/\bequipments\b/i, "Uncountable trap: 'equipment' never takes plural '-s'."],
      [/\bevidences\b/i, "Uncountable trap: 'evidence' never takes plural '-s'."],
      [/\binfrastructures\b/i, "Uncountable trap: 'infrastructure' is uncountable in general academic use."],
      [/\ba\s+phenomena\b/i, "Irregular plural slip: use singular 'a phenomenon' or plural 'phenomena'."],
      [/\bspend\s+(?:too\s+much\s+|much\s+|more\s+|less\s+|a\s+lot\s+of\s+)?time\s+to\s+[a-z]+/i, "Verb-frame slip: 'spend time (on) + V-ing', not 'spend time to V'."],
      [/\bmitigate\s+against\b/i, "Preposition slip: 'mitigate' is transitive — write 'mitigate + risk' (no 'against')."],
      [/\boffsetted\b/i, "Irregular verb slip: past tense of 'offset' is 'offset' (never 'offsetted')."],
      [/\bdefered\b/i, "Spelling slip: 'defer' doubles the 'r' -> 'deferred'."],
      [/\bconcensus\b/i, "Spelling slip: 'consensus' is spelled '-sen-', not '-cen-'."],
      [/\bintermitent\b/i, "Spelling slip: 'intermittent' has double 't'."],
      [/\birreversable\b/i, "Suffix slip: 'irreversible' ends in '-ible', not '-able'."],
      [/\bindispensible\b/i, "Suffix slip: 'indispensable' ends in '-able', not '-ible'."],
      [/\bplausable\b/i, "Suffix slip: 'plausible' ends in '-ible', not '-able'."],
      [/\bdefensable\b/i, "Suffix slip: 'defensible' ends in '-ible', not '-able'."]
    ];
    var found = [];
    checks.forEach(function (pair) {
      if (pair[0].test(t)) found.push(pair[1]);
    });
    return found;
  }

  function escapeRegex(s) {
    return String(s || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function buildBadPatternRegex(badPhrase) {
    var clean = String(badPhrase || "").trim();
    if (!clean) return null;
    if (clean.indexOf("...") !== -1) {
      var parts = clean.split(/\.\.\./).map(function (p) { return p.trim(); }).filter(Boolean);
      if (parts.length >= 2) {
        return new RegExp("\\b" + parts.map(escapeRegex).join("\\b[^.!?]{0,48}\\b") + "\\b", "i");
      }
    }
    return new RegExp("\\b" + escapeRegex(clean).replace(/\s+/g, "\\s+") + "\\b", "i");
  }

  function termMatchedInText(text, termObj) {
    var lower = String(text || "").toLowerCase();
    if (!lower.trim() || !termObj) return false;
    var candidates = [];
    if (typeof termObj === "string") {
      candidates.push(termObj);
    } else {
      if (termObj.headword) candidates.push(termObj.headword);
      if (termObj.surface) candidates.push(termObj.surface);
      var hw = String(termObj.headword || "").toLowerCase();
      if (hw.indexOf(" ") === -1 && hw.length >= 6) candidates.push(hw.slice(0, hw.length - 1));
    }
    return candidates.some(function (c) {
      var clean = String(c || "").toLowerCase().trim();
      return clean.length >= 3 && lower.indexOf(clean) !== -1;
    });
  }

  function evaluateFreeformOffline(userText, taskKind, item) {
    var txt = String(userText || "").trim();
    var wc = countWords(txt);
    if (!txt || wc < 5) {
      return {
        verdict: "incorrect",
        badge: "Incorrect",
        headline: "Write a complete sentence before diagnosing",
        detail: "Draft at least one full sentence (5+ words) so the diagnostic engine can check traps, grammar frames, and target lexemes.",
        nuance: "",
        source: "offline"
      };
    }

    if (taskKind === "spotSlip") {
      var flawed = (item && item.flawedSentence) || "";
      var model = (item && item.modelFix) || "";
      var rules = (item && item.keyRules) || [];
      if (norm(txt) === norm(flawed)) {
        return {
          verdict: "incorrect",
          badge: "Incorrect",
          headline: "No errors fixed yet — text matches the flawed sentence",
          detail: "Edit the flawed sentence directly to fix all " + ((item && item.slipsCount) || rules.length || 3) + " targeted slips before diagnosing again.",
          nuance: "",
          source: "offline"
        };
      }

      var remaining = [];
      rules.forEach(function (ruleStr) {
        var arrowParts = ruleStr.split(/\s*(?:→|->)\s*/);
        if (arrowParts.length < 2) return;
        var leftSide = arrowParts[0].replace(/^[^:]+:\s*/, "").trim();
        var badSubItems = leftSide.split(/\s*\/\s*/).map(function (s) { return s.trim(); }).filter(Boolean);
        badSubItems.forEach(function (badPhrase) {
          if (badPhrase.length < 3) return;
          var rx = buildBadPatternRegex(badPhrase);
          if (rx && rx.test(txt)) {
            remaining.push({ bad: badPhrase, rule: ruleStr });
          }
        });
      });

      var collisions = detectCommonCollisions(txt);
      if (remaining.length > 0 || collisions.length > 0) {
        var msgs = remaining.map(function (r) { return "'" + r.bad + "' (" + r.rule + ")"; });
        collisions.forEach(function (c) {
          if (msgs.every(function (m) { return m.toLowerCase().indexOf(c.slice(0, 18).toLowerCase()) === -1; })) {
            msgs.push(c);
          }
        });
        return {
          verdict: "slip",
          badge: "Spelling / Form Slip",
          headline: msgs.length + " targeted error(s) still detected",
          detail: "Still present: " + msgs.join(" · "),
          nuance: "Fix the remaining slip(s) and re-run Diagnose Offline, or reveal the Band 8 model and tick the self-audit check.",
          source: "offline"
        };
      }

      var minWords = Math.max(6, Math.floor(countWords(flawed) * 0.55));
      if (wc < minWords) {
        return {
          verdict: "incorrect",
          badge: "Incorrect",
          headline: "Rewrite is too short to preserve the full sentence meaning",
          detail: "Keep the full argument intact while fixing the frame slips (expected at least " + minWords + " words; you wrote " + wc + ").",
          nuance: "",
          source: "offline"
        };
      }

      var sim = tokenOverlapRatio(txt, model);
      if (sim >= 0.55) {
        return {
          verdict: "exact",
          badge: "Exact Target",
          headline: "All planted frame slips cleared!",
          detail: "Every targeted error from the flawed sentence has been resolved with strong alignment to the Band 8 correction.",
          nuance: "You can now click Slice / Mark Cleared, or run Diagnose with AI for finer lexical critique.",
          source: "offline"
        };
      }
      return {
        verdict: "alternative",
        badge: "Valid Alternative",
        headline: "Planted traps removed with your own phrasing",
        detail: "None of the planted grammar/register slips remain. Compare with the Band 8 correction below to verify natural academic flow.",
        nuance: "",
        source: "offline"
      };
    }

    if (taskKind === "upgrade") {
      var baseSent = (item && item.baseSentence) || "";
      var reqTerms = (item && item.requiredTerms) || [];
      var overlapBase = tokenOverlapRatio(txt, baseSent);
      if (wc < 8 || overlapBase >= 0.82) {
        return {
          verdict: "incorrect",
          badge: "Incorrect",
          headline: "Rewrite the Band 6 base rather than copying it",
          detail: "Transform the plain sentence into concise Band 8 academic prose using at least 2 target words above.",
          nuance: "",
          source: "offline"
        };
      }
      var hits = reqTerms.filter(function (t) { return termMatchedInText(txt, t); });
      var missedTerms = reqTerms.filter(function (t) { return !termMatchedInText(txt, t); });
      if (reqTerms.length >= 2 && hits.length < 2) {
        return {
          verdict: "incorrect",
          badge: "Incorrect",
          headline: "Only " + hits.length + " of 2 required target words detected",
          detail: "Weave at least 2 target terms into your rewrite. Still unused: " + missedTerms.map(function (t) { return "'" + t.headword + "'"; }).join(", ") + ".",
          nuance: "",
          source: "offline"
        };
      }
      var upgCollisions = detectCommonCollisions(txt);
      if (/\bkids\b/i.test(txt)) upgCollisions.push("Informal register: replace 'kids' with 'children' or 'adolescents'.");
      if (upgCollisions.length > 0) {
        return {
          verdict: "slip",
          badge: "Spelling / Form Slip",
          headline: "Target words included, but a frame/register slip appeared",
          detail: upgCollisions.join(" "),
          nuance: "Matched " + hits.length + "/" + reqTerms.length + " target terms. Clean up the slip and re-check.",
          source: "offline"
        };
      }
      return {
        verdict: hits.length >= 3 || wc >= 14 ? "exact" : "alternative",
        badge: hits.length >= 3 || wc >= 14 ? "Exact Target" : "Valid Alternative",
        headline: "Band 8 upgrade criteria met (" + hits.length + "/" + reqTerms.length + " targets)",
        detail: "Genuine rewrite with " + hits.map(function (t) { return "'" + t.headword + "'"; }).join(", ") + " and zero detected frame collisions.",
        nuance: "Compare with the Band 8 model below or run Diagnose with AI for examiner-level nuance.",
        source: "offline"
      };
    }

    if (taskKind === "sprint") {
      var targetTerms = (item && item.targetTerms) || [];
      var sHits = targetTerms.filter(function (t) { return termMatchedInText(txt, t); });
      var sMissed = targetTerms.filter(function (t) { return !termMatchedInText(txt, t); });
      if (wc < 8 || sHits.length < 2) {
        return {
          verdict: "incorrect",
          badge: "Incorrect",
          headline: "Only " + sHits.length + " / " + targetTerms.length + " priority terms used",
          detail: "Weave all 3 terms into 1–2 coherent Band 8 sentences. Missing: " + sMissed.map(function (t) { return "'" + t.headword + "'"; }).join(", ") + ".",
          nuance: "",
          source: "offline"
        };
      }
      var sCollisions = detectCommonCollisions(txt);
      if (sMissed.length > 0 || sCollisions.length > 0) {
        var sDetails = [];
        if (sMissed.length > 0) sDetails.push("Still missing: " + sMissed.map(function (t) { return "'" + t.headword + "'"; }).join(", ") + ".");
        if (sCollisions.length > 0) sDetails.push(sCollisions.join(" "));
        return {
          verdict: "slip",
          badge: "Spelling / Form Slip",
          headline: sMissed.length > 0 ? ("Almost complete (" + sHits.length + "/" + targetTerms.length + " terms)") : "All 3 terms used, minor grammar slip detected",
          detail: sDetails.join(" "),
          nuance: "",
          source: "offline"
        };
      }
      return {
        verdict: "exact",
        badge: "Exact Target",
        headline: "All " + targetTerms.length + " priority terms woven cleanly (" + wc + "w)",
        detail: "Zero frame collisions detected. You can slice this sprint as cleared or run Diagnose with AI for Band 8 style polish.",
        nuance: "",
        source: "offline"
      };
    }

    if (taskKind === "surgery") {
      var sents = splitSentences(txt);
      var maxW = sents.reduce(function (mx, s) { return Math.max(mx, countWords(s)); }, 0);
      var low = txt.toLowerCase();
      var remainingTraps = (item.plantedTraps || []).filter(function (tr) {
        return low.indexOf(tr.badPattern.toLowerCase()) !== -1;
      });
      if (sents.length >= 2 && maxW <= 34 && remainingTraps.length === 0) {
        return {
          verdict: "exact",
          badge: "Exact Target",
          headline: "Clean clause surgery (" + sents.length + " sentences, max " + maxW + "w)",
          detail: "You decompressed the run-on cleanly and cleared all planted S–V, article, and frame traps. Compare against the Band 8 model below for lexical polish.",
          nuance: "Enable BYOK AI Judge in topbar Settings for full sentence-by-sentence Band 8 examiner critique.",
          source: "offline"
        };
      }
      if (remainingTraps.length > 0) {
        return {
          verdict: "slip",
          badge: "Spelling / Form Slip",
          headline: remainingTraps.length + " planted trap(s) still detected",
          detail: remainingTraps.map(function (t) { return "• '" + t.badPattern + "': " + t.rule; }).join(" "),
          nuance: "Sentences: " + sents.length + " (target: 2–3) · Longest sentence: " + maxW + "w (target: <=30w).",
          source: "offline"
        };
      }
      return {
        verdict: "alternative",
        badge: "Valid Alternative",
        headline: "Traps cleared, but clause still long (" + sents.length + " sent, max " + maxW + "w)",
        detail: "All planted grammar slips were removed! Try splitting into 2 crisp 18–26 word sentences so your IELTS CC score stays at Band 8.",
        nuance: "",
        source: "offline"
      };
    }

    if (taskKind === "synthesis") {
      var checks = item.offlineChecks || [];
      var passed = [];
      var missed = [];
      checks.forEach(function (ch) {
        var rx = new RegExp(ch.regex, "i");
        if (rx.test(txt)) passed.push(ch.label);
        else missed.push(ch.label);
      });
      // Quick interference check for common collisions
      var interference = detectCommonCollisions(txt);

      if (interference.length > 0) {
        return {
          verdict: "slip",
          badge: "Spelling / Form Slip",
          headline: "Cross-rule interference detected",
          detail: interference.join(" "),
          nuance: "Constraints matched: " + passed.length + "/" + checks.length + ".",
          source: "offline"
        };
      }
      if (missed.length === 0) {
        return {
          verdict: "exact",
          badge: "Exact Target",
          headline: "All " + checks.length + " constraints & target lexeme detected",
          detail: "No obvious cross-rule collisions found. Use the self-audit checklist or optional AI Judge for nuanced Band 8 phrasing feedback.",
          nuance: "",
          source: "offline"
        };
      }
      return {
        verdict: "incorrect",
        badge: "Incorrect",
        headline: "Missing " + missed.length + " required constraint(s)",
        detail: "Still missing: " + missed.join("; ") + ".",
        nuance: "Passed: " + (passed.join(", ") || "None yet") + ".",
        source: "offline"
      };
    }

    // Generic rewrite / sprint offline check
    return {
      verdict: "alternative",
      badge: "Valid Alternative",
      headline: "Draft recorded (" + countWords(txt) + " words)",
      detail: "Compare against the Band 8 reference model below, or toggle BYOK AI Judge On for live diagnostic grading.",
      nuance: "",
      source: "offline"
    };
  }

  /* ========================================================================
     4. Optional BYOK Remote AI Judge (Gemini REST & OpenAI-Compatible)
     ======================================================================== */
  function buildPrompt(payload) {
    var baseRules =
      "You are a strict IELTS Band 8.5 Lexical & Grammar Judge. Return ONLY valid JSON with exact keys: " +
      '{"verdict":"exact"|"alternative"|"slip"|"incorrect","headline":"<=12 words","detail":"1-2 crisp diagnostic sentences","nuance":"optional 1 sentence comparing nuance or pinpointing exact rule"}. ' +
      "Rules: 'exact' = intended word/grammar or equivalent perfection; 'alternative' = contextually & grammatically valid substitute (explain nuance vs target); " +
      "'slip' = right word/root but spelling/suffix/agreement/form slip (confirm they knew the word and pinpoint exact slip); " +
      "'incorrect' = wrong meaning or broken grammatical frame. Keep output 100% pure English.";

    if (payload.kind === "cloze") {
      return (
        baseRules + "\nTask: Cloze Fill-in.\nSentence: " +
        payload.sentence + "\nTarget answer(s): " + JSON.stringify(payload.accepted) +
        "\nCue: " + (payload.cue || "") +
        "\nLearner answer: " + JSON.stringify(payload.userInput)
      );
    }
    return (
      baseRules + "\nTask: " + payload.kind + ".\nPrompt/Constraints: " + (payload.prompt || "") +
      "\nReference Band 8 Model: " + (payload.modelAnswer || "") +
      "\nLearner response: " + JSON.stringify(payload.userInput) +
      "\nCheck specifically for nested-clause S-V agreement, uncountable nouns, verb-frame collisions (let sb V vs enable sb to V, capable of V-ing, spend time on V-ing), articles, and word-form slips."
    );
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

  function callRemoteAi(promptText, cfg) {
    if (typeof global.fetch !== "function") {
      return Promise.reject(new Error("fetch API unavailable"));
    }
    var controller = typeof AbortController === "function" ? new AbortController() : null;
    var timer = controller ? global.setTimeout(function () { controller.abort(); }, 18000) : null;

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
          contents: [{ parts: [{ text: promptText }] }],
          generationConfig: { temperature: 0.1, responseMimeType: "application/json" }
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

    // DeepSeek & OpenAI-compatible /chat/completions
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
        temperature: 0.1,
        messages: [
          { role: "system", content: "You are an IELTS Band 8.5 lexical and grammar judge. Respond in strict JSON only." },
          { role: "user", content: promptText }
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

  function badgeForVerdict(v) {
    if (v === "exact") return "Exact Target";
    if (v === "alternative") return "Valid Alternative";
    if (v === "slip") return "Spelling / Form Slip";
    return "Incorrect";
  }

  function evaluateHybrid(payload) {
    var mode = (payload && payload.mode) || "auto"; // "offline" | "ai" | "auto"
    var offlineResult = payload.kind === "cloze"
      ? evaluateClozeOffline(payload.userInput, payload.item)
      : evaluateFreeformOffline(payload.userInput, payload.kind, payload.item);

    if (mode === "offline") {
      return Promise.resolve(offlineResult);
    }

    var cfg = loadConfig();
    var active = isAiActive();

    if (mode === "ai") {
      if (!active) {
        return Promise.resolve({
          needsApiKey: true,
          verdict: "incorrect",
          badge: "AI Offline",
          headline: "Verify a live API connection before running AI Diagnosis",
          detail: "AI Judge only goes Online after a passing Test Connection. Open AI Settings to connect DeepSeek, Gemini, or OpenAI, or use Diagnose Offline anytime.",
          nuance: "",
          source: "offline"
        });
      }
    } else {
      // Auto mode: fast-path exact offline cloze matches or when AI is unverified/disabled
      if (payload.kind === "cloze" && offlineResult.verdict === "exact") {
        return Promise.resolve(offlineResult);
      }
      if (!active) {
        return Promise.resolve(offlineResult);
      }
    }

    var promptText = buildPrompt(payload);
    return callRemoteAi(promptText, cfg).then(function (rawTxt) {
      var parsed = extractJson(rawTxt);
      var v = ["exact", "alternative", "slip", "incorrect"].indexOf(parsed.verdict) !== -1
        ? parsed.verdict
        : offlineResult.verdict;
      return {
        verdict: v,
        badge: badgeForVerdict(v),
        headline: String(parsed.headline || offlineResult.headline),
        detail: String(parsed.detail || offlineResult.detail),
        nuance: String(parsed.nuance || ""),
        source: "ai"
      };
    }).catch(function (err) {
      var msg = err && err.message ? err.message.slice(0, 80) : "network/CORS";
      markUnverified(msg);
      return Object.assign({}, offlineResult, {
        connectionDropped: true,
        fallbackNote: "AI Judge connection failed (" + msg + ") — switched to Offline and graded via Smart Offline Engine."
      });
    });
  }

  function testConnection(cfgOverride) {
    var cfg = Object.assign({}, loadConfig(), cfgOverride || {});
    if (!cfg.apiKey || !cfg.apiKey.trim()) {
      markUnverified("Missing API key");
      return Promise.resolve({ ok: false, verified: false, message: "Enter an API key first — AI Judge remains Offline." });
    }
    var t0 = Date.now();
    return callRemoteAi('Return JSON: {"verdict":"exact","headline":"Connection OK","detail":"Ready.","nuance":""}', cfg)
      .then(function () {
        var ms = Date.now() - t0;
        var sig = computeConfigSig(cfg);
        saveConfig(Object.assign({}, cfg, { verified: true, verifiedSig: sig, lastCheckError: "" }));
        return {
          ok: true,
          verified: true,
          message: "Connected to " + cfg.provider.toUpperCase() + " (" + cfg.model + ") in " + ms + " ms."
        };
      })
      .catch(function (err) {
        var errMsg = err && err.message ? err.message : "Network/CORS error";
        markUnverified(errMsg);
        return {
          ok: false,
          verified: false,
          message: "Connection failed (" + errMsg + ") — AI Judge remains Offline."
        };
      });
  }

  global.IELTSJudge = {
    CFG_KEY: CFG_KEY,
    PROVIDERS: PROVIDERS,
    computeConfigSig: computeConfigSig,
    loadConfig: loadConfig,
    saveConfig: saveConfig,
    markUnverified: markUnverified,
    clearKey: clearKey,
    isAiActive: isAiActive,
    levenshtein: levenshtein,
    detectCommonCollisions: detectCommonCollisions,
    evaluateClozeOffline: evaluateClozeOffline,
    evaluateFreeformOffline: evaluateFreeformOffline,
    evaluateHybrid: evaluateHybrid,
    testConnection: testConnection,
    splitSentences: splitSentences,
    countWords: countWords
  };
})(window);
