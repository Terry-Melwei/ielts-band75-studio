/* ==========================================================================
   Band 7.5+ IELTS Studio — English-First + Optional EN / 中文 UI Localization
   Default: "en" (100% pure English immersion; zero CJK in EN mode).
   Translates UI chrome, topbar, Hub, modals, footer, and Tour layers ONLY.
   All exam passages, prompts, questions, transcripts, and Lexicon texts stay
   100% English at all times.
   ========================================================================== */
(function (global) {
  "use strict";

  var LANG_KEY = "ielts_studio_lang_v1";

  var DICT = {
    en: {
      "common.close": "Close",
      "common.back": "Back",
      "common.next": "Next",
      "common.skip": "Skip",
      "common.done": "Got it",
      "common.start": "Start",

      "nav.hub.index": "Hub",
      "nav.hub.writing": "Hub · Writing",
      "nav.hub.reading": "Hub · Reading",
      "nav.hub.listening": "Hub · Listening",
      "nav.hub.speaking": "Hub · Speaking",
      "nav.hub.lexicon": "Hub",
      "nav.hubLabel": "IELTS Exam Hub",
      "nav.lexicon": "Lexicon",
      "nav.lexLabel": "Context Lexicon Studio",
      "nav.seriesLabel": "Jump to Series",
      "nav.guide": "Guide",
      "nav.guideLabel": "Interactive Guides",
      "nav.guideOverview": "Replay Site Overview",
      "nav.guideOverviewSub": "5-card tour",
      "nav.guideModule": "Replay This Page's Tour",
      "nav.guideModuleSub": "Spotlight walkthrough",
      "nav.guideReset": "Reset All Guides",
      "nav.guideResetSub": "Show tips again",
      "nav.more": "More",
      "nav.dataLabel": "Backup & Tools",
      "nav.exportJson": "Export JSON Backup",
      "nav.exportJsonSub": "Keys excluded",
      "nav.importJson": "Import JSON Backup",
      "nav.importJsonSub": "Restore progress",
      "nav.health": "Data & Local Health",
      "nav.healthSub": "Storage & recovery",
      "nav.aiSettings": "AI Grader Settings (BYOK)",
      "nav.aiSettingsSub": "Local-only key",
      "nav.feedback": "Feedback / Report Issue",
      "nav.feedbackSub": "GitHub Issues",

      "mode.study": "Study Curriculum",
      "mode.practice": "Interactive Practice",

      "ai.btnOn": "AI Grading: Inline On",
      "ai.btnOff": "AI Grader: Off",
      "ai.modalTitle": "BYOK AI Grader Settings (Optional)",
      "ai.enableLabel": "Enable Site-Wide AI Grader (Writing, Speaking & Context Lexicon)",
      "ai.statusActive": "AI Status: Inline On",
      "ai.statusPaused": "AI Status: Paused",
      "ai.statusOff": "AI Status: Off",
      "ai.pauseBtn": "Pause AI",
      "ai.resumeBtn": "Resume AI",
      "ai.providerLabel": "Provider",
      "ai.baseUrlLabel": "Base URL",
      "ai.modelLabel": "Model ID",
      "ai.keyLabel": "API Key (Stored Locally Only)",
      "ai.advSummary": "Advanced provider settings (Base URL & Model)",
      "ai.noKeyNote": "No API key? You can still click Copy for ChatGPT / DeepSeek on any Writing or Speaking task.",
      "ai.privacyNote": "<strong>Local-Only Privacy:</strong> Your key is stored strictly in your browser's <code>localStorage</code> and is automatically excluded from JSON progress backups. Requests go directly from your browser to your chosen provider.",
      "ai.saveVerify": "Save & Verify Connection",
      "ai.saveEnable": "Save & Enable",
      "ai.testBtn": "Test Connection",
      "ai.clearBtn": "Clear Key",

      "fb.title": "Feedback & Issue Reporting",
      "fb.intro": "Band 7.5+ IELTS Studio is 100% free and MIT open-source. Help improve questions, audio clarity, or accessibility via GitHub Issues.",
      "fb.bug.title": "Report a Bug or Typo",
      "fb.bug.desc": "Broken timer, scoring discrepancy, audio playback, or layout glitch.",
      "fb.idea.title": "Suggest New Practice Content",
      "fb.idea.desc": "Propose new original Reading passages, Task 2 prompts, or Lexicon packs.",
      "fb.takedown.title": "24-Hour Attribution / Takedown Request",
      "fb.takedown.desc": "Flag any copyright or attribution concern for immediate removal within 24 hours.",
      "fb.footer": "No account required to study; GitHub is used only for public issue tracking.",

      /* <!-- REFERENCES_START --> */
      "ref.pill": "References",
      "ref.title": "References, Attribution & Compliance Notice",
      "ref.p1": "<strong>Pedagogical References &amp; Acknowledgments:</strong> Selected study frameworks, diagnostic rubrics, and exam-pacing strategies in this studio were inspired by academic IELTS preparation workshops (including Chung Chi College IELTS Workshops) and publicly available IELTS Band Descriptors.",
      "ref.p2": "<strong>Independent &amp; Non-Commercial Notice:</strong> Band 7.5+ IELTS Studio is an independent, 100% free, MIT open-source, non-commercial community project. It is not affiliated with, endorsed by, or officially connected to IELTS, Cambridge University Press &amp; Assessment, British Council, IDP Education, or CUHK / Chung Chi College.",
      "ref.p3": "<strong>Original Content &amp; 24-Hour Takedown:</strong> All practice passages, audio tracks, charts, and prompts hosted on this site are original exam-calibrated materials; official sample tests are linked externally to <a href=\"https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test\" target=\"_blank\" rel=\"noopener noreferrer\">ielts.org</a>. To report any content or attribution concern for removal within 24 hours, please open a <a href=\"https://github.com/Terry-Melwei/ielts-band75-studio/issues/new?labels=takedown&amp;title=%5BAttribution%2FTakedown%5D+\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub Issue</a> on the project repository.",
      /* <!-- REFERENCES_END --> */

      "hub.hero.kicker": "Self-Paced Academic IELTS Platform · Band 7.5+ Target (Min 7.0 Every Module)",
      "hub.hero.title": "Band 7.5+ IELTS Studio & Context Lexicon",
      "hub.hero.sub": "Study one focused lesson at a time with 60-second active recall checks, complete full linked exams offline, and get strict Band 7→8 feedback via BYOK inline grading or one-click copy to ChatGPT, Claude, DeepSeek, or Gemini.",
      "hub.welcome.text": "First time here? Take a quick 45-second tour of the Exam Hub & Context Lexicon.",
      "hub.welcome.cta": "Quick Tour →",
      "hub.welcome.dismiss": "Dismiss",
      "hub.anchor": "<strong>Why Prioritising Productive Skills Accelerates Band 7.5+:</strong> Across publicly reported global IELTS Academic test-taker performance data, candidates consistently score higher in receptive skills (Reading &amp; Listening) than in productive skills (Writing &amp; Speaking) by roughly 0.5&ndash;1.0 Band. Clearing the Band 7.0 floor in Writing and Speaking while maintaining Band 8.0+ accuracy in Reading and Listening is the most reliable path to Band 7.5+ overall.",
      "hub.sec1": "Foldable Workspace Pillars",
      "hub.sec2": "Active Weak-Spots & Error Ledger",
      "hub.sec3": "Three-Step Study & Grading Loop",
      "hub.export.desc": "Export a consolidated summary of all locally saved drafts and scores across all four modules.",
      "hub.export.copy": "Copy All Saved Work",
      "hub.export.dl": "Download Full .md",
      "hub.export.reset": "Reset Local Progress",
      "hub.maint.pill": "Maintenance",
      "hub.maint.title": "Workbench Maintenance & Local Data Health",

      "hub.path.title": "Choose Your Study Path",
      "hub.path.sub": "Highlights the highest-leverage modules for your current goal (saved locally).",
      "hub.path.all": "All-Round Band 7.5+",
      "hub.path.productive": "Productive Focus (Writing + Speaking)",
      "hub.path.lexicon": "Lexicon & Grammar First",
      "hub.path.badge": "Recommended",
      "hub.p1.v1.t": "Practice Real-Format IELTS Tests",
      "hub.p1.v1.b": "Timed Writing, Reading, Listening (20 audio tracks) & Speaking mocks.",
      "hub.p1.v2.t": "Master Exam Techniques",
      "hub.p1.v2.b": "Focused Band 7→8 strategy lessons, distractor autopsies & pacing drills.",
      "hub.p1.v3.t": "Strict AI Examiner Scoring",
      "hub.p1.v3.b": "Conservative Band feedback calibrated to official IELTS standards (free prompt or BYOK).",
      "hub.p2.v1.t": "Learn Words in Context",
      "hub.p2.v1.b": "Memorize 216 academic words inside 24 real passages—never isolated lists.",
      "hub.p2.v2.t": "Fix Common Grammar Errors",
      "hub.p2.v2.b": "Practice correcting nested S-V agreement, uncountable nouns & verb-frame traps.",
      "hub.p2.v3.t": "Review & Retain for Exam Day",
      "hub.p2.v3.b": "Spaced-repetition review to enrich vocabulary and avoid IELTS grammar mistakes.",

      "tour.overview.kicker": "Welcome to Band 7.5+ IELTS Studio",
      "tour.overview.stepOf": "Card {n} of {total}",
      "tour.o1.title": "100% Free, Offline-Capable Band 7.5+ Workbench",
      "tour.o1.body": "Master all four IELTS Academic papers plus C1/C2 Context Lexicon in one distraction-free studio — zero ads, zero logins, zero paywalls.",
      "tour.o1.b1": "16 original Writing tasks (6 linked 60-min exams) & 10 linked Speaking sets.",
      "tour.o1.b2": "5 full Reading exams (200 Qs) & 5 full Listening exams with 20 multi-accent audio tracks.",
      "tour.o1.b3": "All drafts, scores, highlights, and SRS progress auto-save locally in your browser.",

      "tour.o2.title": "Two Core Pillars: IELTS Exam Hub + Context Lexicon",
      "tour.o2.body": "Use the highlighted Hub and Lexicon switcher in the topbar to jump between exam practice and vocabulary/grammar mastery anytime.",
      "tour.o2.b1": "Exam Hub: Practice authentic IELTS tests, learn high-scoring exam techniques, and get strict AI examiner scoring.",
      "tour.o2.b2": "Context Lexicon: Memorize 216 academic words in real context, fix common grammar mistakes, and review via Leitner SRS.",
      "tour.o2.b3": "Both pillars work 100% offline with local autosave.",

      "tour.o3.title": "Two-Tier AI Grading Loop (Free Prompt + Instant BYOK)",
      "tour.o3.body": "Get strict IELTS rubric diagnostics on every Writing draft and Speaking transcript without paying for a subscription.",
      "tour.o3.b1": "Universal Free Tier: Click 'Copy Grading Prompt' to paste a rubric-calibrated prompt into ChatGPT, Claude, DeepSeek, or Gemini.",
      "tour.o3.b2": "Optional BYOK Examiner: Paste your own key in AI Examiner Settings and click 'Save & Enable' to activate inline grading site-wide.",
      "tour.o3.b3": "Privacy Guarantee: Your API key stays strictly in localStorage and is never exported in backups.",

      "tour.o4.title": "Auto-Populated Weak-Spots & JSON Backups",
      "tour.o4.body": "Every Reading and Listening exam automatically logs your recurring trap codes (RDG-FNG, LIS-DIST, etc.) to your Personal Weak-Spot Ledger.",
      "tour.o4.b1": "Switch devices safely via More → Export / Import JSON Backup (API keys excluded).",
      "tour.o4.b2": "Toggle the Highlighter pen in any module to mark passages just like computer-delivered IELTS.",
      "tour.o4.b3": "Switch UI language between English and Chinese anytime while keeping exam texts 100% English.",

      "tour.o5.title": "Ready to Start? Pick Your Study Path",
      "tour.o5.body": "Each page also includes a brief 3-step Spotlight Guide on your first visit. You can replay or reset any guide anytime from the topbar Guide menu.",
      "tour.o5.b1": "Recommended: Pick your Study Path on the Hub, then launch your first timed set.",
      "tour.o5.b2": "Shortcut: In Context Lexicon, press 'C' to toggle Chinese glosses and 'Enter' to check answers.",
      "tour.o5.b3": "Let's close the Band 6.5 → 7.5+ gap systematically.",

      "tour.spot.kicker": "Page Guide · Step {n}/{total}",
      "tour.idx.s1.t": "Topbar Core Switcher: Hub & Lexicon",
      "tour.idx.s1.b": "Jump anytime between the 4-paper IELTS Exam Hub (tests, techniques, AI scoring) and the Context Lexicon & Grammar Studio from the topbar.",
      "tour.idx.s2.t": "Pillar 1: IELTS 4-Session Practice Hub",
      "tour.idx.s2.b": "Practice full exam-calibrated IELTS tests, learn high-scoring exam techniques, and get scored by AI examiners against strict official IELTS standards.",
      "tour.idx.s3.t": "Pillar 2: Context Lexicon & Grammar Studio",
      "tour.idx.s3.b": "Memorize academic words inside real context, practice fixing high-frequency grammar errors, and review with spaced repetition to enrich vocabulary and avoid IELTS mistakes.",
      "tour.idx.s4.t": "Choose Your Study Path",
      "tour.idx.s4.b": "Highlight the highest-leverage modules for your current bottleneck — All-Round, Productive Focus (Writing + Speaking), or Lexicon & Grammar First.",
      "tour.idx.s5.t": "AI Examiner (BYOK), JSON Backup & Language",
      "tour.idx.s5.b": "Paste an API key and click Save & Enable to activate AI grading site-wide (no extra checkbox needed), export JSON backups via More, or toggle EN / ZH anytime.",

      "tour.wri.s1.t": "Switch Between Study Curriculum & Practice Desk",
      "tour.wri.s1.b": "Start in Study Curriculum for Band 7 vs 8 rubrics and worked examples, then switch to Interactive Practice for timed 60-minute drafting.",
      "tour.wri.s2.t": "Linked 60-Min Exams & 16 Original Tasks",
      "tour.wri.s2.b": "Run a full 60-minute linked Task 1 + Task 2 pair or practice any of the 16 individual tasks with live word counters and autosave.",
      "tour.wri.s3.t": "Copy Grading Prompt or Grade Inline (BYOK)",
      "tour.wri.s3.b": "Paste your rubric-calibrated prompt into any free AI chat, or connect your own key via AI Grader for instant inline Band 7→8 feedback.",

      "tour.rdg.s1.t": "Study Trap Rules or Launch 5 Full Exams",
      "tour.rdg.s1.b": "Review TFNG, Headings, and Keyword Paraphrase rules in Study Curriculum, then jump to Interactive Practice for 5 full 40-question exams.",
      "tour.rdg.s2.t": "Built-In Highlighter & Instant Band Scoring",
      "tour.rdg.s2.b": "Toggle the topbar Highlighter to mark passage evidence; grading automatically logs recurring trap codes to your Weak-Spot Ledger.",
      "tour.rdg.s3.t": "Official External Sample Links",
      "tour.rdg.s3.b": "All 5 hosted exams are original exam-calibrated passages; use the Official Free Portals tab for direct links to ielts.org samples.",

      "tour.lis.s1.t": "Study Distractor Traps or Run 5 Full Audio Exams",
      "tour.lis.s1.b": "Master Part 1-4 distractor traps and map signposting in Study Curriculum, then switch to Interactive Practice for 5 full 40-question exams.",
      "tour.lis.s2.t": "20 Built-In Multi-Accent Audio Tracks",
      "tour.lis.s2.b": "Every part includes original multi-accent audio, playback speed controls, and collapsible transcripts for post-test error autopsy.",
      "tour.lis.s3.t": "Automatic Weak-Spot Logging",
      "tour.lis.s3.b": "Grading any part scales your Band score and automatically records recurring LIS-DIST, LIS-SPEC, or LIS-MAP errors.",

      "tour.spk.s1.t": "Band Ladder Calibration & 10 Linked Sets",
      "tour.spk.s1.b": "Calibrate Band 4 to Band 8 responses in Study Curriculum, then practice 10 complete Parts 1-3 linked mock interviews.",
      "tour.spk.s2.t": "Authentic Part 2 Dual Timers & Local Recorder",
      "tour.spk.s2.b": "Use the 1-minute keyword prep timer, 2-minute long-turn timer, and optional local browser audio recorder.",
      "tour.spk.s3.t": "Strict Transcript Grading (Pronunciation N/A)",
      "tour.spk.s3.b": "Copy Grading Prompt or click Grade with AI (BYOK) for strict FC/LR/GRA diagnostics (Pronunciation is honestly marked N/A for text transcripts).",

      "tour.lex_studio.s1.t": "4-View Context Lexicon Navigation",
      "tour.lex_studio.s1.b": "Move seamlessly across Context Studio (24 passages), Grammar Spine Lab, SRS Review Hub, and Advanced Grammar Interference Lab.",
      "tour.lex_studio.s2.t": "3-Stage Mastery Loop (Read → Cloze → Rewrite)",
      "tour.lex_studio.s2.b": "Read each target word in authentic academic context, press 'C' to toggle Chinese glosses, then test recall in Cloze and Rewrite.",
      "tour.lex_studio.s3.t": "Hybrid Offline + Optional BYOK AI Judge",
      "tour.lex_studio.s3.b": "Smart Offline Engine catches spelling/form slips instantly; optionally connect your own API key via AI Judge for deeper nuance feedback.",

      "tour.lex_grammar.s1.t": "Interactive Grammar Spine Mind Map",
      "tour.lex_grammar.s1.b": "Explore high-frequency Band 7.5+ grammatical frames visually and click any node to inspect sentence patterns and traps.",
      "tour.lex_grammar.s2.t": "Linked Context Examples",
      "tour.lex_grammar.s2.b": "Every grammar node links back to live passages in Context Studio so you see the structure in real academic prose.",

      "tour.lex_review.s1.t": "Spaced-Repetition (Leitner SRS) & Archive",
      "tour.lex_review.s1.b": "Review due words across 5 Leitner boxes, star high-priority items, or dissolve already-known vocabulary to keep your deck lean.",
      "tour.lex_review.s2.t": "Progress Syncs Automatically",
      "tour.lex_review.s2.b": "Your SRS boxes and learned archive save locally and are included whenever you Export JSON Backup from the More menu.",

      "tour.lex_advanced.s1.t": "28 Complex-Clause Interference Drills",
      "tour.lex_advanced.s1.b": "Target the exact Band 7→8 grammar collisions: nested S-V agreement, uncountable nouns, verb-frame traps, and clause synthesis.",
      "tour.lex_advanced.s2.t": "Offline Collision Detector + AI Diagnosis",
      "tour.lex_advanced.s2.b": "Run instant offline structural checks anytime, or enable BYOK AI Judge for line-by-line Band 8 rewrite feedback."
    },

    zh: {
      "common.close": "关闭",
      "common.back": "上一步",
      "common.next": "下一步",
      "common.skip": "跳过",
      "common.done": "开始使用",
      "common.start": "开始",

      "nav.hub.index": "总览 Hub",
      "nav.hub.writing": "总览 · 写作",
      "nav.hub.reading": "总览 · 阅读",
      "nav.hub.listening": "总览 · 听力",
      "nav.hub.speaking": "总览 · 口语",
      "nav.hub.lexicon": "总览 Hub",
      "nav.hubLabel": "雅思四科总览",
      "nav.lexicon": "语境词汇",
      "nav.lexLabel": "语境词汇与语法工作室",
      "nav.seriesLabel": "快速跳转系列",
      "nav.guide": "引导",
      "nav.guideLabel": "新手交互引导",
      "nav.guideOverview": "重看全站总览引导",
      "nav.guideOverviewSub": "5 张核心卡片",
      "nav.guideModule": "重看当前页面引导",
      "nav.guideModuleSub": "高亮聚光灯教学",
      "nav.guideReset": "重置所有引导记录",
      "nav.guideResetSub": "重新显示提示",
      "nav.more": "更多",
      "nav.dataLabel": "数据备份与工具",
      "nav.exportJson": "导出 JSON 学习备份",
      "nav.exportJsonSub": "不含 API 密钥",
      "nav.importJson": "导入 JSON 学习备份",
      "nav.importJsonSub": "恢复本地进度",
      "nav.health": "数据与本地健康度",
      "nav.healthSub": "存储与恢复说明",
      "nav.aiSettings": "AI 批改设置 (BYOK)",
      "nav.aiSettingsSub": "仅本地保存密钥",
      "nav.feedback": "反馈 / 报告问题",
      "nav.feedbackSub": "GitHub Issues",

      "mode.study": "方法论与课程",
      "mode.practice": "交互式模考练习",

      "ai.btnOn": "AI 批改：已开启",
      "ai.btnOff": "AI 批改：关",
      "ai.modalTitle": "自带密钥 AI 批改设置（可选）",
      "ai.enableLabel": "开启全站 AI 批改（覆盖写作、口语与语境词汇）",
      "ai.statusActive": "AI 状态：已开启",
      "ai.statusPaused": "AI 状态：已暂停",
      "ai.statusOff": "AI 状态：未开启",
      "ai.pauseBtn": "暂停 AI",
      "ai.resumeBtn": "恢复 AI",
      "ai.providerLabel": "模型服务商",
      "ai.baseUrlLabel": "接口地址 (Base URL)",
      "ai.modelLabel": "模型 ID",
      "ai.keyLabel": "API 密钥（仅保存在本地浏览器）",
      "ai.advSummary": "高级服务商设置（接口地址与模型 ID）",
      "ai.noKeyNote": "暂时没有 API 密钥？您仍可在任意写作或口语题目中一键复制到 ChatGPT / DeepSeek 获取批改。",
      "ai.privacyNote": "<strong>本地隐私承诺：</strong>您的密钥仅保存在当前浏览器的 <code>localStorage</code> 中，导出 JSON 学习备份时会自动剔除。请求由浏览器直连所选模型服务商，不经过任何第三方中转服务器。",
      "ai.saveVerify": "保存并验证连接",
      "ai.saveEnable": "保存并启用",
      "ai.testBtn": "测试连接",
      "ai.clearBtn": "清除密钥",

      "fb.title": "意见反馈与问题报告",
      "fb.intro": "Band 7.5+ IELTS Studio 是 100% 免费、MIT 开源的非商业学习项目。欢迎通过 GitHub Issues 提交纠错、建议或合规通知。",
      "fb.bug.title": "报告 Bug 或题目勘误",
      "fb.bug.desc": "计时器异常、判分逻辑、音频播放或页面排版问题。",
      "fb.idea.title": "建议新增练习内容",
      "fb.idea.desc": "提议新增原创阅读文章、写作大作文题目或词汇主题包。",
      "fb.takedown.title": "24 小时版权归属 / 下架通道",
      "fb.takedown.desc": "如发现任何版权或署名疑虑，提交后我们将在 24 小时内响应并移除。",
      "fb.footer": "日常学习无需注册账号；GitHub 仅用于公开追踪改进记录。",

      /* <!-- REFERENCES_START --> */
      "ref.pill": "参考与声明",
      "ref.title": "参考来源、致谢与独立非商业合规声明",
      "ref.p1": "<strong>教学参考与致谢：</strong>本站部分备考框架、评分自查表与考场控时策略受高校学术雅思备考工作坊（含崇基学院雅思工作坊 Chung Chi College IELTS Workshops）及官方公开的 IELTS Band Descriptors 启发整理。",
      "ref.p2": "<strong>独立非商业声明：</strong>Band 7.5+ IELTS Studio 为独立发起、100% 免费、MIT 开源的非商业学习工具，与 IELTS、剑桥大学出版社与考评院、英国文化教育协会、IDP 教育集团或香港中文大学 / 崇基学院无任何官方隶属或背书关系。",
      "ref.p3": "<strong>原创内容与 24 小时下架机制：</strong>本站托管的全部练习文章、音频、图表与题目均为对标真题难度的原创内容；官方样题仅提供外链跳转至 <a href=\"https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test\" target=\"_blank\" rel=\"noopener noreferrer\">ielts.org</a>。若有任何内容或署名疑虑，请在项目仓库提交 <a href=\"https://github.com/Terry-Melwei/ielts-band75-studio/issues/new?labels=takedown&amp;title=%5BAttribution%2FTakedown%5D+\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub Issue</a>，我们将在 24 小时内处理。",
      /* <!-- REFERENCES_END --> */

      "hub.hero.kicker": "自主步调学术雅思备考平台 · 目标 Band 7.5+（单科不低于 7.0）",
      "hub.hero.title": "Band 7.5+ 雅思学术工作台与语境词汇",
      "hub.hero.sub": "每次专注攻克一节核心课与 60 秒主动回忆测验，离线完成全套联考，并支持自带密钥页内直评或一键复制到 ChatGPT、Claude、DeepSeek、Gemini 获取严格 Band 7→8 诊断。",
      "hub.welcome.text": "第一次使用？花 45 秒快速了解雅思四科模考与语境词汇闭环。",
      "hub.welcome.cta": "快速导览 →",
      "hub.welcome.dismiss": "关闭",
      "hub.anchor": "<strong>为何优先突破输出项能最快冲上 7.5+：</strong>全球公开的学术类雅思成绩数据显示，考生的输入项（阅读与听力）普遍比输出项（写作与口语）高出约 0.5&ndash;1.0 分。在保持阅读与听力 8.0+ 稳定底盘的同时，守住写作与口语 7.0+ 底线，是最稳妥的总分 7.5+ 路径。",
      "hub.sec1": "可折叠核心工作区",
      "hub.sec2": "个人高频弱点与错因账本",
      "hub.sec3": "三步闭环学习与 AI 批改流程",
      "hub.export.desc": "将本地保存的四科草稿、计时记录与模考得分打包导出为一份汇总文档。",
      "hub.export.copy": "复制全部已保存进度",
      "hub.export.dl": "下载汇总 .md 文档",
      "hub.export.reset": "重置本地全部进度",
      "hub.maint.pill": "数据维护",
      "hub.maint.title": "工作台维护与本地数据健康度",

      "hub.path.title": "选择你的备考主线",
      "hub.path.sub": "高亮当前最值得优先突破的模块（本地自动记住选择）。",
      "hub.path.all": "全科均衡冲 7.5+",
      "hub.path.productive": "输出项突破（写作 + 口语）",
      "hub.path.lexicon": "词汇与复杂句先行",
      "hub.path.badge": "推荐优先",
      "hub.p1.v1.t": "实战演练雅思全真模考",
      "hub.p1.v1.b": "覆盖写作、阅读、听力（含 20 条多口音音频）与口语计时训练。",
      "hub.p1.v2.t": "掌握高分拆题技巧",
      "hub.p1.v2.b": "聚焦 Band 7→8 核心策略课、干扰项拆解与考场控时训练。",
      "hub.p1.v3.t": "严苛 AI 考官标准评分",
      "hub.p1.v3.b": "对照官方雅思评分细则保守估分（免费 Prompt 或自带密钥直评）。",
      "hub.p2.v1.t": "在真实语境中记词汇",
      "hub.p2.v1.b": "在 24 篇原创学术短文中内化 216 个高频词，拒绝孤立死背词表。",
      "hub.p2.v2.t": "纠正高频语法硬伤",
      "hub.p2.v2.b": "专项攻克复杂从句主谓一致、不可数名词、动词框架与词形失误。",
      "hub.p2.v3.t": "间隔复习冲刺考场零失误",
      "hub.p2.v3.b": "5 盒间隔复习巩固记忆，丰富雅思词汇表达并避免考场语法丢分。",

      "tour.overview.kicker": "欢迎来到 Band 7.5+ IELTS Studio",
      "tour.overview.stepOf": "第 {n} / {total} 步",
      "tour.o1.title": "100% 免费、支持离线的学术雅思 7.5+ 工作台",
      "tour.o1.body": "一站整合雅思学术类四科训练与 C1/C2 语境词汇工作室——零广告、零登录、零付费墙。",
      "tour.o1.b1": "16 道原创写作任务（6 套 60 分钟联考）与 10 套口语 Parts 1-3 完整联考。",
      "tour.o1.b2": "5 套完整阅读模考（200 题）与 5 套完整听力模考（内置 20 条多口音音频）。",
      "tour.o1.b3": "所有草稿、得分、荧光笔标注与艾宾浩斯复习记录均自动保存在本地浏览器。",

      "tour.o2.title": "两大核心支柱：雅思模考总览 + 语境词汇工作室",
      "tour.o2.body": "通过顶部高亮的「总览 Hub」与「语境词汇」切换区，随时在四科模考训练与词汇语法精修之间无缝跳转。",
      "tour.o2.b1": "雅思模考总览：演练全真雅思模考、掌握提分技巧，并由 AI 考官对照严格官方标准评分。",
      "tour.o2.b2": "语境词汇工作室：结合上下文记忆 216 个学术词、纠正高频语法错误，并通过间隔复习巩固。",
      "tour.o2.b3": "两大模块均支持纯本地自动保存与离线使用。",

      "tour.o3.title": "双轨 AI 考官批改（免费 Prompt + 一键启用 BYOK）",
      "tour.o3.body": "无需购买任何付费订阅，即可对每一篇写作草稿和口语逐字稿获取严格对标官方标准的 Band 7→8 诊断。",
      "tour.o3.b1": "通用免费轨：点击「Copy Grading Prompt」一键复制标准提示词，粘贴到 ChatGPT / Claude / DeepSeek / Gemini 即可免费批改。",
      "tour.o3.b2": "可选 BYOK 轨：填入个人密钥后直接点击「保存并启用」即可验证并开启全站页内诊断，无需额外勾选。",
      "tour.o3.b3": "隐私保障：密钥仅存本地 localStorage，导出备份时自动排除。",

      "tour.o4.title": "错题弱点自动归档与 JSON 跨设备备份",
      "tour.o4.body": "每次完成阅读或听力判分，系统都会自动将高频错因标签（如 RDG-FNG、LIS-DIST）累计写入你的「个人弱点账本」。",
      "tour.o4.b1": "更换设备或清理缓存前，在「更多 → 导出/导入 JSON 备份」一键迁移全部学习进度。",
      "tour.o4.b2": "任意模块均可开启顶部「Highlighter」荧光笔，模拟机考阅读划词标注。",
      "tour.o4.b3": "随时点击右上角 EN / 中文 切换界面语言——所有考题、文章与听力文本始终保持 100% 纯英文沉浸。",

      "tour.o5.title": "准备就绪？选择你的备考主线",
      "tour.o5.body": "首次进入每个子模块时，还会弹出简短的 3 步聚光灯引导；随时可在顶部「引导」菜单重看或重置。",
      "tour.o5.b1": "推荐起步：在总览页选定备考主线，然后进入第一套计时模考。",
      "tour.o5.b2": "效率快捷键：在语境词汇页按 C 键切换中文释义，按 Enter 键即时校验填空。",
      "tour.o5.b3": "祝你系统打通 6.5 → 7.5+ 的最后瓶颈！",

      "tour.spot.kicker": "页面引导 · 第 {n}/{total} 步",
      "tour.idx.s1.t": "顶部核心切换区：总览 Hub 与语境词汇",
      "tour.idx.s1.b": "在任意页面都可通过此处快速切换「四科雅思模考（Hub）」与「语境词汇与语法精修（Lexicon）」。",
      "tour.idx.s2.t": "核心支柱一：雅思四科实战总览",
      "tour.idx.s2.b": "在这里练习全真学术雅思模考、掌握各科高分技巧，并让 AI 考官按严格官方雅思标准为你的写作与口语评分。",
      "tour.idx.s3.t": "核心支柱二：语境词汇与语法实战工作室",
      "tour.idx.s3.b": "结合真实上下文记忆单词、专项纠正最常见的雅思语法错误，并通过间隔复习巩固记忆，丰富词汇量并避免考场语法丢分。",
      "tour.idx.s4.t": "选择你的备考主线",
      "tour.idx.s4.b": "按当前短板选择「全科均衡」「输出项突破（写作+口语）」或「词汇与复杂句先行」，系统会自动高亮推荐模块。",
      "tour.idx.s5.t": "AI 考官（BYOK）、JSON 备份与中英切换",
      "tour.idx.s5.b": "填入密钥后点「保存并启用」即可一键激活全站 AI 评分（无需额外勾选）；还可在「更多」导出 JSON 备份或随时切换界面语言。",

      "tour.wri.s1.t": "切换「方法论课程」与「交互式模考」",
      "tour.wri.s1.b": "先在方法论页对照 Band 7 vs 8 范文差异，再切换到练习台进行计时写作。",
      "tour.wri.s2.t": "60 分钟联考控制器与 16 道原创题",
      "tour.wri.s2.b": "支持按真实考试 60 分钟完成 Task 1 + Task 2 组合，或单独训练任意题目，字数与草稿实时自动保存。",
      "tour.wri.s3.t": "复制批改 Prompt 或一键 AI 考官诊断",
      "tour.wri.s3.b": "免费复制标准化批改指令到任意大模型对话，或开启 BYOK 密钥在页内直接生成四维评分与 Band 8 改写。",

      "tour.rdg.s1.t": "掌握题型规则，挑战 5 套完整阅读模考",
      "tour.rdg.s1.b": "先在课程区吃透 TFNG、段落标题匹配与同义替换规律，再进入 5 套 40 题原创全真模考。",
      "tour.rdg.s2.t": "机考荧光笔与即时分数换算",
      "tour.rdg.s2.b": "开启顶部荧光笔即可在文章中划词定位；提交判分后会自动换算 Band 分并写入弱点账本。",
      "tour.rdg.s3.t": "官方样题外链入口",
      "tour.rdg.s3.b": "站内 5 套模考均为原创题；如需刷官方免费样题，可点击 Official Free Portals 直达 ielts.org。",

      "tour.lis.s1.t": "拆解干扰项陷阱，实练 5 套听力全真模考",
      "tour.lis.s1.b": "先在课程区熟悉 Part 1-4 改口陷阱与地图题方位词，再进入 5 套 40 题模考。",
      "tour.lis.s2.t": "内置 20 条多口音音频与原文抽屉",
      "tour.lis.s2.b": "每个 Part 均内置多口音音频、倍速控制与可折叠原文，方便考后逐句精听复盘。",
      "tour.lis.s3.t": "错因自动记入弱点账本",
      "tour.lis.s3.b": "判分后自动统计 LIS-DIST（干扰项）、LIS-SPEC（拼写复数）与 LIS-MAP（地图方位）错因。",

      "tour.spk.s1.t": "分数梯队校准与 10 套完整联考",
      "tour.spk.s1.b": "先在课程区辨析 Band 4 到 Band 8 的回答差异，再实战 10 套 Parts 1-3 主题联动口语模考。",
      "tour.spk.s2.t": "Part 2 双计时器与本地录音机",
      "tour.spk.s2.b": "内置 1 分钟关键词准备倒计时、2 分钟独白倒计时，以及浏览器本地录音下载功能。",
      "tour.spk.s3.t": "严格逐字稿批改（发音诚实标注 N/A）",
      "tour.spk.s3.b": "支持复制 Prompt 或使用 BYOK AI 考官批改 FC/LR/GRA，文本逐字稿会严格标注 Pronunciation: N/A。",

      "tour.lex_studio.s1.t": "语境词汇四大视图切换",
      "tour.lex_studio.s1.b": "在「语境短文」「语法主干导图」「SRS 复习中心」与「高级语法干扰实验室」之间一键切换。",
      "tour.lex_studio.s2.t": "三步内化闭环（阅读 → 语境填空 → 句式改写）",
      "tour.lex_studio.s2.b": "在真实学术段落中理解目标词，按 C 键可临时解锁中文释义，再通过填空与改写巩固输出。",
      "tour.lex_studio.s3.t": "智能离线判分 + 可选 BYOK AI 诊断",
      "tour.lex_studio.s3.b": "离线引擎可即时识别拼写/词形微误；开启 BYOK AI 后还可获得同义替换细微语境辨析。",

      "tour.lex_grammar.s1.t": "交互式语法主干思维导图",
      "tour.lex_grammar.s1.b": "可视化梳理雅思 7.5+ 核心语法框架，点击任意节点即可展开高频句型与易错点。",
      "tour.lex_grammar.s2.t": "联动真实语境例句",
      "tour.lex_grammar.s2.b": "每个语法节点都关联语境短文中的真实学术例句，拒绝脱离语境死记规则。",

      "tour.lex_review.s1.t": "莱特纳间隔复习（SRS）与已掌握词库",
      "tour.lex_review.s1.b": "按 5 盒间隔复习到期词汇，收藏高频重点词，或将已完全掌握的词移出主池以保持精简。",
      "tour.lex_review.s2.t": "本地自动同步并支持 JSON 备份",
      "tour.lex_review.s2.b": "所有复习盒与星标记录自动保存在本地，并通过顶部「更多 → 导出 JSON 备份」一并保存。",

      "tour.lex_advanced.s1.t": "28 道复杂从句干扰专项训练",
      "tour.lex_advanced.s1.b": "专攻 Band 7→8 最易失分语法碰撞：嵌套主谓一致、不可数名词、动词搭配框架与长难句合成。",
      "tour.lex_advanced.s2.t": "离线冲突检测 + AI 精细诊断",
      "tour.lex_advanced.s2.b": "随时运行离线结构检测，或开启 BYOK AI 考官获取逐句 Band 8 升级建议。"
    }
  };

  function getLang() {
    try {
      var saved = global.localStorage.getItem(LANG_KEY);
      return saved === "zh" ? "zh" : "en";
    } catch (e) {
      return "en";
    }
  }

  function t(key, vars) {
    var lang = getLang();
    var table = DICT[lang] || DICT.en;
    var val = Object.prototype.hasOwnProperty.call(table, key) ? table[key] : DICT.en[key];
    if (val === undefined) return key;
    if (vars && typeof vars === "object") {
      Object.keys(vars).forEach(function (k) {
        val = val.replace(new RegExp("\\{" + k + "\\}", "g"), String(vars[k]));
      });
    }
    return val;
  }

  function syncLangSwitch() {
    var lang = getLang();
    document.querySelectorAll("#ieltsLangSwitch [data-lang-set]").forEach(function (btn) {
      var active = btn.getAttribute("data-lang-set") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function applyChromeSelectors(root) {
    var scope = root || document;
    var lang = getLang();
    scope.querySelectorAll('.mode-tab[data-mode="masterclass"], .mode-tab[data-mode="study"]').forEach(function (el) {
      if (!el.dataset.origEn) el.dataset.origEn = el.textContent;
      el.textContent = lang === "zh" ? t("mode.study") : el.dataset.origEn;
    });
    scope.querySelectorAll('.mode-tab[data-mode="practice"]').forEach(function (el) {
      if (!el.dataset.origEn) el.dataset.origEn = el.textContent;
      el.textContent = lang === "zh" ? t("mode.practice") : el.dataset.origEn;
    });
  }

  function apply(root) {
    var scope = root || document;
    var lang = getLang();
    if (!root && document.documentElement) {
      document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    }
    scope.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (!key) return;
      var translated = t(key);
      if (translated !== key) el.textContent = translated;
    });
    scope.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (!key) return;
      var translated = t(key);
      if (translated !== key) el.innerHTML = translated;
    });
    applyChromeSelectors(scope);
    syncLangSwitch();
  }

  function setLang(lang) {
    var next = lang === "zh" ? "zh" : "en";
    try {
      global.localStorage.setItem(LANG_KEY, next);
    } catch (e) {}
    apply();
    try {
      if (global.dispatchEvent && typeof CustomEvent === "function") {
        global.dispatchEvent(new CustomEvent("ielts-lang-change", { detail: { lang: next } }));
      }
    } catch (e) {}
    if (global.IELTSCore && global.IELTSCore.toast) {
      global.IELTSCore.toast(next === "zh"
        ? "已切换为中文界面（考题与阅读听力文本保持纯英文）"
        : "Switched to English UI (100% English immersion)");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { apply(); });
  } else {
    apply();
  }

  global.IELTSI18n = {
    LANG_KEY: LANG_KEY,
    DICT: DICT,
    getLang: getLang,
    setLang: setLang,
    t: t,
    apply: apply
  };
})(window);
