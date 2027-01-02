#!/usr/bin/env node
/**
 * Phase 2 Deterministic Unit Tests — Band 7.5+ IELTS Studio
 * Verifies:
 *   1. JSON backup export/import preserves learner data & strictly excludes/strips ielts_lexicon_ai_cfg_v1
 *   2. setObjectiveResult -> recordWeakSpotsFromMissed auto-upserts & increments Reading/Listening trap codes
 *   3. ielts-i18n.js en/zh 100% key parity & zero CJK characters in en dictionary
 *   4. ielts-tour.js defines 5 Layer 1 overview cards & all 9 Layer 2 module keys with valid i18n keys
 *   5. ai-examiner.js preserves live BYOK presets & loads cleanly
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const WEB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "web");

function makeSandbox() {
  const store = new Map();
  const localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => { store.set(String(k), String(v)); },
    removeItem: (k) => { store.delete(k); },
    clear: () => { store.clear(); }
  };
  const noop = () => {};
  const document = {
    readyState: "complete",
    documentElement: { lang: "en", clientWidth: 1280, clientHeight: 800 },
    body: { classList: { toggle: noop }, appendChild: noop },
    querySelector: () => null,
    querySelectorAll: () => [],
    getElementById: () => null,
    addEventListener: noop
  };
  const sandbox = {
    console,
    setTimeout: () => 0,
    clearTimeout: noop,
    setInterval: () => 0,
    clearInterval: noop,
    localStorage,
    document,
    location: { pathname: "/index.html", search: "", hash: "" },
    addEventListener: noop,
    dispatchEvent: noop,
    CustomEvent: class CustomEvent { constructor(t, o) { this.type = t; this.detail = o && o.detail; } },
    innerWidth: 1280,
    innerHeight: 800
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  return { sandbox, store };
}

function loadScript(sandbox, filename) {
  const code = fs.readFileSync(path.join(WEB, filename), "utf8");
  vm.runInContext(code, sandbox, { filename });
}

const { sandbox, store } = makeSandbox();
loadScript(sandbox, "workbench-core.js");
loadScript(sandbox, "ai-examiner.js");
loadScript(sandbox, "ielts-i18n.js");
loadScript(sandbox, "ielts-tour.js");

const { IELTSCore, IELTSAiExaminer, IELTSI18n, IELTSTour } = sandbox;

// Test 1: JSON backup strictly excludes API key on export AND strips it on import
store.set("ielts_academic_wb_v1", JSON.stringify({ version: 1, modules: { writing: { lessons: { L1: true }, tasks: {} } } }));
store.set("ielts_studio_path_v1", "productive");
store.set("ielts_lexicon_ai_cfg_v1", JSON.stringify({ enabled: true, provider: "deepseek", apiKey: "sk-SECRET-DO-NOT-EXPORT", model: "deepseek-flash" }));

const backup = IELTSCore.buildBackupObject();
assert.equal(backup.app, "ielts-band75-studio");
assert.ok(backup.data.ielts_academic_wb_v1, "Expected workbench progress in backup");
assert.equal(backup.data.ielts_studio_path_v1, "productive");
assert.equal(Object.prototype.hasOwnProperty.call(backup.data, "ielts_lexicon_ai_cfg_v1"), false, "API key store MUST NOT be exported");
assert.equal(JSON.stringify(backup).includes("sk-SECRET-DO-NOT-EXPORT"), false, "Secret key leaked into backup JSON");

// Attempt to inject API key via crafted backup import
const crafted = {
  app: "ielts-band75-studio",
  schemaVersion: 1,
  data: {
    ielts_studio_path_v1: "lexicon",
    ielts_lexicon_ai_cfg_v1: { apiKey: "sk-MALICIOUS" }
  }
};
const restoredCount = IELTSCore.applyBackupObject(crafted);
assert.equal(restoredCount, 1, "Only whitelisted non-key stores should be restored");
assert.equal(store.get("ielts_studio_path_v1"), "lexicon");
assert.equal(JSON.parse(store.get("ielts_lexicon_ai_cfg_v1")).apiKey, "sk-SECRET-DO-NOT-EXPORT", "Existing API key must not be overwritten by import");
console.log("[PASS] Test 1 — JSON backup preserves progress & strictly excludes/strips API keys");

// Test 2: setObjectiveResult -> recordWeakSpotsFromMissed auto-upserts & increments
store.delete("ielts_academic_weakspots_v1");
IELTSCore.setObjectiveResult("reading", "rt1p1", {
  correct: 10,
  total: 13,
  band: 7.0,
  missedItems: [
    { qNum: 2, userAns: "TRUE", correctAns: "FALSE", trapNote: "Direct contradiction / TFNG quantifier flip" },
    { qNum: 5, userAns: "TRUE", correctAns: "NOT GIVEN", trapNote: "NOT GIVEN unstated assumption" },
    { qNum: 9, userAns: "heat", correctAns: "geothermal", trapNote: "Paraphrase synonym trap" }
  ]
});
IELTSCore.setObjectiveResult("listening", "t1_part2", {
  correct: 8,
  total: 10,
  band: 7.5,
  missedItems: [
    { qNum: 14, userAns: "A", correctAns: "C", trapNote: "Map direction opposite north entrance" },
    { qNum: 18, userAns: "Tuesday", correctAns: "Thursday", trapNote: "Speaker self-correction distractor" }
  ]
});
// Repeat miss on RDG-FNG to verify increment
IELTSCore.setObjectiveResult("reading", "rt1p2", {
  correct: 12,
  total: 13,
  band: 8.5,
  missedItems: [
    { qNum: 17, userAns: "NO", correctAns: "NOT GIVEN", trapNote: "YNNG trap" }
  ]
});
const wsList = JSON.parse(store.get("ielts_academic_weakspots_v1"));
const byCode = Object.fromEntries(wsList.map((w) => [w.code, w]));
assert.equal(byCode["RDG-FNG"].count, 3, "RDG-FNG should accumulate 2 + 1 = 3");
assert.equal(byCode["RDG-KW"].count, 1, "RDG-KW should be 1");
assert.equal(byCode["LIS-MAP"].count, 1, "LIS-MAP should be 1");
assert.equal(byCode["LIS-DIST"].count, 1, "LIS-DIST should be 1");
console.log("[PASS] Test 2 — Auto-populating Weak-Spots upserts & increments Reading/Listening traps");

// Test 3: ielts-i18n.js key parity & zero CJK in en
const enKeys = Object.keys(IELTSI18n.DICT.en).sort();
const zhKeys = Object.keys(IELTSI18n.DICT.zh).sort();
assert.deepEqual(enKeys, zhKeys, "en and zh dictionaries must have identical key sets");
const cjkRe = /[\u4e00-\u9fff\u3400-\u4dbf]/;
for (const k of enKeys) {
  assert.equal(cjkRe.test(IELTSI18n.DICT.en[k]), false, `CJK character leaked into EN dictionary key '${k}': ${IELTSI18n.DICT.en[k]}`);
  assert.equal(IELTSI18n.DICT.en[k].includes("->"), false, `Raw ASCII arrow '->' leaked into EN key '${k}'`);
  assert.equal(IELTSI18n.DICT.zh[k].includes("->"), false, `Raw ASCII arrow '->' leaked into ZH key '${k}'`);
}
assert.equal(IELTSI18n.DICT.en["ai.btnOff"], "AI Grader: Off");
assert.equal(IELTSI18n.DICT.en["ai.btnOn"], "AI Grading: Inline On");
console.log(`[PASS] Test 3 — ielts-i18n.js 100% EN/ZH parity (${enKeys.length} keys), zero CJK in EN, zero raw '->'`);

// Test 4: ielts-tour.js 5 overview cards & all 9 Layer 2 module keys + valid i18n keys
assert.equal(IELTSTour.OVERVIEW_CARDS.length, 5, "Layer 1 must have 5 overview cards");
const expectedModules = [
  "index", "writing", "reading", "listening", "speaking",
  "lex_studio", "lex_grammar", "lex_review", "lex_advanced"
];
assert.deepEqual(Object.keys(IELTSTour.MODULE_TOURS).sort(), expectedModules.slice().sort(), "Layer 2 must cover all 9 views");
for (const c of IELTSTour.OVERVIEW_CARDS) {
  assert.ok(IELTSI18n.DICT.en[c.titleKey], `Missing EN key ${c.titleKey}`);
  assert.ok(IELTSI18n.DICT.en[c.bodyKey], `Missing EN key ${c.bodyKey}`);
  for (const b of c.bullets) assert.ok(IELTSI18n.DICT.en[b], `Missing EN key ${b}`);
}
for (const mk of expectedModules) {
  const steps = IELTSTour.MODULE_TOURS[mk];
  assert.ok(Array.isArray(steps) && steps.length >= 2, `Module tour '${mk}' must have >=2 steps`);
  for (const st of steps) {
    assert.ok(IELTSI18n.DICT.en[st.titleKey], `Missing EN key ${st.titleKey}`);
    assert.ok(IELTSI18n.DICT.en[st.bodyKey], `Missing EN key ${st.bodyKey}`);
  }
}
console.log("[PASS] Test 4 — ielts-tour.js 5 Layer 1 cards & all 9 Layer 2 views verified");

// Test 5: ai-examiner.js live BYOK presets preserved
assert.equal(IELTSAiExaminer.PROVIDERS.deepseek.defaultModel, "deepseek-flash");
assert.ok(IELTSAiExaminer.PROVIDERS.deepseek.models.includes("deepseek-v4-pro"));
assert.equal(IELTSAiExaminer.PROVIDERS.gemini.defaultModel, "gemini-3.8-flash");
assert.equal(IELTSAiExaminer.PROVIDERS.openai.defaultModel, "gpt-6-luna");
console.log("[PASS] Test 5 — ai-examiner.js preserves live BYOK model presets");

// Test 6: UX Clarity Upgrade — 5-step Hub Spotlight + BYOK pause/resume keeps API key
assert.equal(IELTSTour.MODULE_TOURS.index.length, 5, "Hub Spotlight must have 5 steps");
assert.equal(IELTSTour.MODULE_TOURS.index[0].selector, "#navPrimarySwitch");
assert.equal(IELTSTour.MODULE_TOURS.index[1].selector, "#foldExamHub");
assert.equal(IELTSTour.MODULE_TOURS.index[2].selector, "#foldLexiconHub");
const sig = ["deepseek", "https://api.deepseek.com/v1", "deepseek-flash", "sk-test-123456"].join("|");
IELTSAiExaminer.saveConfig({
  enabled: true,
  provider: "deepseek",
  baseUrl: "https://api.deepseek.com/v1",
  model: "deepseek-flash",
  apiKey: "sk-test-123456",
  verified: true,
  verifiedSig: sig
});
assert.equal(IELTSAiExaminer.isAiActive(), true, "Verified enabled config should be active");
await IELTSAiExaminer.setPaused(true);
assert.equal(IELTSAiExaminer.isAiActive(), false, "Paused config must be inactive");
assert.equal(IELTSAiExaminer.loadConfig().apiKey, "sk-test-123456", "Pausing must preserve API key");
await IELTSAiExaminer.setPaused(false);
assert.equal(IELTSAiExaminer.isAiActive(), true, "Resuming verified config must reactivate immediately");
assert.equal(IELTSTour.isWelcomeDismissed(), false, "Welcome strip should start visible");
IELTSTour.dismissWelcome();
assert.equal(IELTSTour.isWelcomeDismissed(), true, "Welcome strip dismissal must persist");
console.log("[PASS] Test 6 — Opt-in Tour Welcome Strip & BYOK Pause/Resume without key loss verified");

// Test 7: Closed-loop AI Weak-Spots + Lexicon Trap Routing + latestAiBand + Speaking polish
IELTSCore.recordAiWeakSpots("writing", ["GRA-ERR", "LR-COLL"]);
IELTSCore.recordAiWeakSpots("speaking", ["SPK-GRA"]);
const wsAfterAi = JSON.parse(store.get("ielts_academic_weakspots_v1"));
const aiByCode = Object.fromEntries(wsAfterAi.map((w) => [w.code, w]));
assert.ok(aiByCode["GRA-ERR"] && aiByCode["GRA-ERR"].module === "writing", "GRA-ERR should log under writing");
assert.ok(aiByCode["SPK-GRA"] && aiByCode["SPK-GRA"].module === "speaking", "SPK-GRA should log under speaking");
const trapKeys = Object.keys(IELTSAiExaminer.GRAMMAR_TRAP_ROUTES);
assert.ok(trapKeys.length >= 10, "Expected 10 grammar trap routes");
for (const tk of trapKeys) {
  const r = IELTSAiExaminer.resolveTrapRoute(tk, {});
  assert.ok(r.href.startsWith("lexicon.html?view="), `Trap route ${tk} must deep-link to lexicon.html`);
}
assert.equal(typeof IELTSAiExaminer.polishSpokenTranscript, "function", "polishSpokenTranscript must be exported");
IELTSCore.saveTaskState("writing", "WT2-2", { answer: "Sample draft.", aiFeedback: { overallBand: "7.5", gradedAt: "2027-01-02T05:00:00Z" } });
const wStats = IELTSCore.getModuleStats("writing", { totalLessons: 6, totalTasks: 16 });
assert.equal(wStats.latestAiBand, "7.5", "Hub stats should surface latestAiBand");
console.log("[PASS] Test 7 — Closed-loop AI Weak-Spots, Lexicon Trap Routing, latestAiBand & Speaking polish verified");

console.log("\nALL 7 PHASE 2 + V2 CLOSED-LOOP UNIT TESTS PASSED!");
