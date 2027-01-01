# Band 7.5+ IELTS Studio — Repository Collaboration & Compliance Constitution

This file defines the mandatory engineering, copyright cleanroom, and release gates for **Band 7.5+ IELTS Studio**. It applies to all human contributors and AI coding agents working inside this repository.

---

## 1. Git Sync Before Editing
Before modifying any file, verify a clean working tree on `main`:
```bash
git status
git pull --rebase origin main
```
Resolve any conflict before layering new edits; never commit conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`).

---

## 2. Hard Cleanroom, Copyright & Zero-PII Red Lines
1. **Zero Third-Party Copyrighted Hosting**:
   - Never commit verbatim official IELTS sample packs, Cambridge IELTS passages/essays/charts, commercial prep-book excerpts, or third-party MP3 recordings.
   - All hosted Reading passages, Listening scripts/audio, Writing prompts/SVGs, Speaking sets, and Context Lexicon passages must be original exam-calibrated creations. Official samples are linked externally to `ielts.org` only.
2. **Neutral Attribution Boundary**:
   - Do **not** place institutional or personal course names in page titles, heroes, or inline lessons.
   - Pedagogical acknowledgments (including Chung Chi College IELTS Workshops) and non-affiliation disclaimers belong strictly inside designated `<!-- REFERENCES_START -->...<!-- REFERENCES_END -->` blocks.
3. **Zero PII & Zero Local Machine Paths**:
   - Never commit personal names, private study logs, private sibling-workspace references, or local absolute filesystem paths anywhere in `web/`, `scripts/`, `docs/`, `.github/`, or root docs.
   - Use relative path resolution (`Path(__file__).resolve().parent.parent` in Python, `fileURLToPath(import.meta.url)` in Node ESM).
4. **100% Free & Non-Commercial**:
   - Zero paywalls, zero ads, zero tracking cookies, zero user-data collection servers.

---

## 3. BYOK AI Examiner & Privacy Guarantees
- **Preserve Up-to-Date Live Model Presets**: Do **not** downgrade the active BYOK presets in `web/lexicon-judge.js` and `web/ai-examiner.js` (`deepseek-flash`, `deepseek-v4-pro`, `gemini-3.8-flash`, `gemini-flash-latest`, `gemini-3.6-flash`, `gpt-6-luna`, `gpt-6.1-terra`, `gpt-5-mini`).
- **Strict API Key Isolation**: `ielts_lexicon_ai_cfg_v1` must remain strictly local in browser `localStorage` and **must always be excluded from `exportBackupJson()` and stripped on `importBackupJson()`**.
- **Honest Speaking Grading**: Text-only Speaking transcripts must always enforce `Pronunciation: N/A (text transcript)`.
- **English-First Immersion**: Default UI language is `"en"` with zero leaked visible CJK characters outside `[data-i18n-exempt]`. Switching to `"zh"` translates UI chrome, modals, footer, and tours only — exam passages, questions, prompts, transcripts, and Lexicon texts remain 100% English.

---

## 4. Pre-Delivery Quality Gates
Before committing or handing off any change, run and verify all checks pass with exit code `0`:
```bash
python3 scripts/audit_cleanroom.py && node scripts/test_phase2.mjs
```
For any frontend (`web/`) layout, styling, tour, or i18n change, also run the live-server Headless Chrome QA across all 6 pages at `1280px` and `390px`:
```bash
python3 scripts/qa_live_browser.py
```

---

## 5. Push Discipline
- **Never run `git push` automatically.**
- Only after all gates pass on a clean `main` branch, provide the exact copy-paste command for the maintainer to execute manually:
  ```bash
  git add . && git commit -m "<type>: <summary>" && git pull --rebase origin main && git push
  ```
