# 5-Minute \$0/Month Deployment Guide (Cloudflare Pages + GitHub)

**Band 7.5+ IELTS Studio** is a 100% static web application with zero backend servers, zero databases, and zero build tools. The entire `web/` bundle (including all 20 multi-accent `.m4a` audio tracks) is **~16 MB** (largest single file: **1.1 MB**), well within GitHub's standard 100 MB file limit and Cloudflare Pages' 25 MB per-file limit — **no Git LFS required**.

> **中文提示**：整套站点为纯静态架构（含全部 20 条听力音频仅约 16 MB，单文件最大 1.1 MB），无需云服务器、无需数据库、无需 Git LFS，5 分钟即可免费部署到 Cloudflare Pages（\$0/月，无限静态流量）。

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

## Step 2: Connect Cloudflare Pages (\$0/mo, Unlimited Static Bandwidth)

1. Open [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select `Terry-Melwei/ielts-band75-studio`.
3. Configure build settings (zero-build static deploy):
   - **Production branch**: `main`
   - **Build command**: *(leave blank)*
   - **Build output directory**: `web`
4. Click **Save and Deploy**. Within ~30 seconds your site will be live at `https://ielts-band75-studio.pages.dev` (and you can optionally attach a custom domain under **Custom domains**).

### Production Headers & Edge Audio Caching (`web/_headers`)
Cloudflare Pages automatically reads `web/_headers` to apply:
- Security headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`).
- `Permissions-Policy: camera=(), geolocation=(), microphone=(self)` — explicitly allowing `microphone=(self)` so the Speaking Studio's local browser audio recorder works cleanly over HTTPS.
- `Cache-Control: public, max-age=2592000, immutable` for `/audio/*` so all 20 `.m4a` tracks are cached at Cloudflare's edge for 30 days.

---

## Step 3 (Optional): Enable GitHub Pages Mirror

If you also want a backup mirror on GitHub Pages:
1. Go to repository **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
2. Open the **Actions** tab → **Deploy Static Web App to GitHub Pages (Optional Mirror)** → click **Run workflow** (manual `workflow_dispatch` trigger so normal pushes never trigger redundant mirror failures).

---

## Step 4 (Optional): Enable Cookie-Free Umami Cloud Analytics

The site ships with **zero active analytics scripts** so offline/local previews never make external network calls. To enable privacy-friendly, cookie-free pageview analytics after deployment:
1. Create a free website entry on [Umami Cloud](https://cloud.umami.is/) and copy your `data-website-id`.
2. In the `<head>` of all 6 pages (`web/index.html`, `web/writing.html`, `web/reading.html`, `web/listening.html`, `web/speaking.html`, `web/lexicon.html`), uncomment the Umami `<script>` line and replace `YOUR_UMAMI_WEBSITE_ID`:
   ```html
   <script defer src="https://cloud.umami.is/script.js" data-website-id="YOUR_UMAMI_WEBSITE_ID"></script>
   ```
3. Optional custom events can be sent anywhere via `IELTSCore.trackEvent("event_name", { ... })`, which safely no-ops whenever Umami is not loaded.

---

## Step 5: Post-Deploy Smoke Test Checklist

- [ ] Desktop (`1280px`) and mobile (`390px`) load cleanly on all 6 pages with 0 console errors and 0 horizontal overflow.
- [ ] First visit to `/` opens the 5-card Whole-Site Overview modal; subsequent visits remember completion.
- [ ] `EN | 中文` topbar switch translates UI chrome cleanly while keeping all Reading/Listening/Writing/Speaking/Lexicon exam content 100% English.
- [ ] Listening audio tracks (`web/audio/practice_t1_part1_campus_clinic.m4a`, etc.) stream with `200`/`206` status and speed controls work.
- [ ] Speaking local browser recorder prompts for microphone permission cleanly over HTTPS.
- [ ] **More ▾ → Export JSON Backup** downloads a `.json` file with zero API keys (`ielts_lexicon_ai_cfg_v1` excluded).
- [ ] If you attach a custom domain, update the `<loc>` URLs in `web/sitemap.xml`.
