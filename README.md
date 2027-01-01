# Band 7.5+ IELTS Studio · https://ielts-band75-studio-byok.terry162450.workers.dev

> **100% Free · MIT Open-Source · \$0/mo Static Hosting · Offline-Capable · Local-Only Privacy**  
> A self-paced **IELTS Academic Band 7.5+ Workbench & Context Lexicon Studio** — zero accounts, zero paywalls, zero ads, and 100% original exam-calibrated practice materials.
>
> **中文简介**：100% 免费、MIT 开源、零服务器成本的学术类雅思 7.5+ 自主备考工作台。涵盖写作、阅读、听力（内置 20 条多口音音频）、口语与语境词汇五大模块，支持「纯英文沉浸 + 可选中文界面切换」、双轨 AI 考官批改与 JSON 跨设备进度备份。

---

## Five-Module Architecture

| Module | Page | Original Practice Inventory | Key Interactive Features |
|---|---|---|---|
| **Hub Dashboard** | `web/index.html` | Study Path selector, Weak-Spots ledger, consolidated export | Auto-populated Reading/Listening error ledger, JSON backup/restore (API keys excluded), 5-card site overview tour |
| **Writing Studio** | `web/writing.html` | 6 lessons, 4-Criteria Band 7 vs 8 studio, **16 original tasks**, **6 linked 60-min exams** | Live word counters, independent timers, autosaved scratchpads, 1-click Copy Grading Prompt + optional BYOK AI Examiner |
| **Academic Reading** | `web/reading.html` | 5 strategy lessons, **5 full 40-question exams (200 original Qs)** | Split-screen passage + questions, interactive computer-delivered Highlighter pen, instant Band scaling, auto Weak-Spot logging, external `ielts.org` links |
| **Academic Listening** | `web/listening.html` | 5 strategy lessons, **5 full 40-question exams (200 original Qs)** + **20 multi-accent `.m4a` tracks** | Built-in audio player with playback speed controls, collapsible post-test transcripts, Harbourview map drill, auto Weak-Spot logging |
| **Speaking Studio** | `web/speaking.html` | 5 lessons (Band 4–8 ladder), **10 linked Parts 1–3 mock sets** | Authentic Part 2 dual timers (1:00 prep + 2:00 talk), local browser `.webm` audio recorder, strict transcript grading (`Pronunciation: N/A`) |
| **Context Lexicon & Grammar** | `web/lexicon.html` | **24 original passages**, **216 academic lexemes**, Grammar Spine mind map, **28 complex-clause interference drills** | 3-stage Read → Cloze → Rewrite loop, click/`C`-key Chinese glosses, 5-Box Leitner SRS, Hybrid Smart Offline + BYOK AI Judge |

---

## Two-Tier AI Grading Loop (Zero Subscription Required)

1. **Universal Free Tier (Default — Zero Key Needed)**  
   Every Writing task, Speaking part, and Reading/Listening diagnostic includes a one-click **Copy Grading Prompt** button (and `.md` download) pre-loaded with strict IELTS Band 7→8 rubric instructions ready to paste into **ChatGPT, Claude, DeepSeek, or Gemini**.
2. **Optional Local-Only BYOK AI Examiner**  
   Power users can open **More ▾ → AI Examiner Settings (BYOK)** and paste their own DeepSeek, Google Gemini, or OpenAI-compatible key for 1-click inline Band 7→8 diagnostic cards across Context Lexicon, Writing, and Speaking.
   - **Local-Only Privacy**: Keys stay strictly inside your browser's `localStorage` (`ielts_lexicon_ai_cfg_v1`), requests go directly from your browser to your chosen provider, and **JSON progress backups strictly exclude and strip API keys**.

---

## Quick Start

### 1. Open the Live Web App (Recommended)
Open **https://ielts-band75-studio-byok.terry162450.workers.dev** — zero sign-up, instant load, all progress saved locally in your browser.

### 2. Preview Locally (Zero Dependencies)
```bash
python3 -m http.server 8080 --directory web
# Open http://127.0.0.1:8080/ in your browser
```

### 3. Deploy Your Own Free Fork on Cloudflare (\$0/month)
Total static bundle (`web/` including all 20 `.m4a` audio tracks) is ~16 MB (largest single file: 1.1 MB), well within Cloudflare Workers/Pages free tier and GitHub's standard repository limits — no build step, no database, and no Git LFS required (`wrangler.jsonc` is preconfigured for `./web`).

See the step-by-step guide in [docs/DEPLOY_CLOUDFLARE.md](docs/DEPLOY_CLOUDFLARE.md).

### 4. Run Local Quality & Cleanroom Audits
```bash
python3 scripts/audit_cleanroom.py
node scripts/test_phase2.mjs
```

---

## Contributing

Bug reports, typo fixes, original exam-calibrated passages/prompts, and accessibility improvements are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) or open an issue via [GitHub Issues](https://github.com/Terry-Melwei/ielts-band75-studio/issues/new/choose).

---

<!-- REFERENCES_START -->
## Attribution, Non-Commercial Compliance & 24-Hour Takedown

- **Pedagogical References & Acknowledgments**: Selected study frameworks, diagnostic rubrics, and exam-pacing strategies in this studio were inspired by academic IELTS preparation workshops (including Chung Chi College IELTS Workshops) and publicly available IELTS Band Descriptors.
- **Independent & Non-Commercial Notice**: **Band 7.5+ IELTS Studio** is an independent, 100% free, MIT open-source, non-commercial community project. It is **not** affiliated with, endorsed by, or officially connected to IELTS, Cambridge University Press & Assessment, British Council, IDP Education, or CUHK / Chung Chi College.
- **100% Original Hosted Materials**: All hosted Reading passages, Listening scripts/audio tracks, Writing charts/prompts, Speaking mock sets, and Context Lexicon passages are original exam-calibrated works. Official sample questions are linked externally to [ielts.org](https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test) and never hosted verbatim.
- **24-Hour Takedown Policy**: If you believe any content or attribution notice raises a copyright or trademark concern, please open a [24-Hour Attribution / Takedown Issue](https://github.com/Terry-Melwei/ielts-band75-studio/issues/new?labels=takedown&title=%5BAttribution%2FTakedown%5D+) for prompt removal within 24 hours.
<!-- REFERENCES_END -->
