# 5-Minute \$0/Month Deployment Guide (Cloudflare Workers Static Assets / Pages + GitHub)

**Band 7.5+ IELTS Studio** is a 100% static web application with zero backend servers, zero databases, and zero build tools. The entire `web/` bundle (including all 20 multi-accent `.m4a` audio tracks) is **~16 MB** (largest single file: **1.1 MB**), well within GitHub's standard 100 MB file limit and Cloudflare's 25 MB per-file limit — **no Git LFS required**.

- **Production Live URL**: `https://ielts-band75-studio-byok.terry162450.workers.dev`

> **中文提示**：整套站点为纯静态架构（含全部 20 条听力音频仅约 16 MB，单文件最大 1.1 MB），无需云服务器、无需数据库、无需 Git LFS，仓库根目录已内置 `wrangler.jsonc`，5 分钟即可免费部署到 Cloudflare Workers Static Assets 或 Pages（\$0/月）。

---

## Step 1: Push to a Public GitHub Repository

1. Create a **Public** repository on GitHub: `Terry-Melwei/ielts-band75-studio`.
2. From the repository root, commit and push `main`:
   ```bash
   git add .
   git commit -m "feat: initial Band 7.5+ IELTS Studio release"
   git remote add origin https://github.com/Terry-Melwei/ielts-band75-studio.git
   git push -u origin main
   ```
3. GitHub Actions (`.github/workflows/ci-audit.yml`) will automatically run `python3 scripts/audit_cleanroom.py && node scripts/test_phase2.mjs` on every push and pull request.

---

## Step 2: Connect Cloudflare Workers Static Assets (\$0/mo — Recommended)

1. Open [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **+ Create application** → **From Git repository** → **Continue with GitHub**.
2. Select `Terry-Melwei/ielts-band75-studio`.
3. Configure build settings (`wrangler.jsonc` at the repo root already points `assets.directory` to `./web`):
   - **Project name**: `ielts-band75-studio-byok` *(or your own unique Worker name; update `"name"` in `wrangler.jsonc` to match)*
   - **Production branch**: `main`
   - **Build command**: *(leave blank)*
   - **Deploy command**: `npx wrangler deploy`
4. Click **Deploy**. Within ~30–60 seconds your site will be live at `https://ielts-band75-studio-byok.terry162450.workers.dev` (and you can optionally attach a custom domain under **Domains**).

*(Legacy Pages alternative: click **Continue to Pages** → **Import an existing Git repository** → **Build command**: blank, **Build output directory**: `web`.)*

### Production Headers & Edge Audio Caching (`web/_headers`)
Cloudflare Workers Static Assets & Pages automatically read `web/_headers` to apply:
- Security headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`).
- `Permissions-Policy: camera=(), geolocation=(), microphone=(self)` — explicitly allowing `microphone=(self)` so the Speaking Studio's local browser audio recorder works cleanly over HTTPS.
- `Cache-Control: public, max-age=2592000, immutable` for `/audio/*` so all 20 `.m4a` tracks are cached at Cloudflare's edge for 30 days.

---

## Step 3 (Optional): Enable GitHub Pages Mirror

If you also want a backup mirror on GitHub Pages:
1. Go to repository **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
2. Open the **Actions** tab → **Deploy Static Web App to GitHub Pages (Optional Mirror)** → click **Run workflow** (manual `workflow_dispatch` trigger so normal pushes never trigger redundant mirror failures).

---

## Step 4: Privacy-Friendly Cookie-Free Analytics (Cloudflare Web Analytics)

All 6 pages (`web/index.html`, `web/writing.html`, `web/reading.html`, `web/listening.html`, `web/speaking.html`, `web/lexicon.html`) include the cookie-free **Cloudflare Web Analytics** beacon (`static.cloudflareinsights.com/beacon.min.js`) configured for `ielts-band75-studio-byok.terry162450.workers.dev` — zero cookies, zero PII, \$0/month, and unlimited sites.
- If you fork this repo to your own domain, replace the `data-cf-beacon` token in the 6 HTML files with your own token from **Cloudflare Dashboard → Analytics & Logs → Web Analytics**, or remove the beacon line to run with zero external scripts.

---

## Step 5: Post-Deploy Smoke Test Checklist

- [ ] Desktop (`1280px`) and mobile (`390px`) load cleanly on all 6 pages with 0 console errors and 0 horizontal overflow.
- [ ] First visit to `/` opens the 5-card Whole-Site Overview modal; subsequent visits remember completion.
- [ ] `EN | 中文` topbar switch translates UI chrome cleanly while keeping all Reading/Listening/Writing/Speaking/Lexicon exam content 100% English.
- [ ] Listening audio tracks (`web/audio/practice_t1_part1_campus_clinic.m4a`, etc.) stream with `200`/`206` status and speed controls work.
- [ ] Speaking local browser recorder prompts for microphone permission cleanly over HTTPS.
- [ ] **More ▾ → Export JSON Backup** downloads a `.json` file with zero API keys (`ielts_lexicon_ai_cfg_v1` excluded).
- [ ] If you attach a custom domain, update the `<loc>` URLs in `web/sitemap.xml`.
