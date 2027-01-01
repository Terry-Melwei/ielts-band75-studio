# Contributing to Band 7.5+ IELTS Studio

Thank you for helping keep **Band 7.5+ IELTS Studio** 100% free, accurate, and open-source!

## 1. Zero-Code Contributions (GitHub Issues)
- **Report a Bug or Typo**: Use the **Bug Report** issue template to flag broken timers, answer-key discrepancies, audio glitches, or mobile layout bugs.
- **Suggest Original Practice Content**: Use the **Content Suggestion** template to propose new original Reading passages, Task 1/2 Writing prompts, Speaking sets, or Context Lexicon packs.
- **Attribution / Takedown Notice**: Use the **24-Hour Attribution / Takedown** template for any copyright or attribution concern.

## 2. Pull Request Workflow
1. Fork the repository and create a feature branch from `main`.
2. Preview locally:
   ```bash
   python3 -m http.server 8080 --directory web
   ```
3. Run all deterministic audits before opening a PR:
   ```bash
   python3 scripts/audit_cleanroom.py
   node scripts/test_phase2.mjs
   python3 scripts/qa_live_browser.py
   ```

## 3. Content & Cleanroom Iron Rules
- **100% Original Content Only**: Never submit copied passages, prompts, charts, or audio from official IELTS booklets, Cambridge IELTS books, or commercial prep courses.
- **English-First Exam Integrity**: All exam passages, questions, prompts, and transcripts must be in clean academic English. UI chrome strings added to `web/ielts-i18n.js` must maintain 100% `en`/`zh` key parity with zero CJK characters in `DICT.en`.
- **Zero PII & Zero Secrets**: Never include local filesystem paths, personal study logs, or API keys in commits.
