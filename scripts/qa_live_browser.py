#!/usr/bin/env python3
"""
Phase 2 Live-Server Headless Chrome QA — Band 7.5+ IELTS Studio
Serves web/ over http://127.0.0.1:<ephemeral-port>/ (with full CSS + JS loaded)
and verifies all 6 pages at both desktop (1280x900) and mobile (390x844):
  - 0 uncaught JS errors / unhandled promise rejections
  - 0 horizontal overflow (scrollWidth <= innerWidth + 1)
  - 0 visible CJK characters in default EN mode (outside [data-i18n-exempt])
  - Tour overlay/popover stays inside viewport bounds
  - Page-specific Phase 2 assertions:
      * index.html: Layer 1 #ieltsTourOverview.open, #studyPathBar, zh toggle updates lang & Hub chrome
      * lexicon.html: #lexApiBtn present and 0 duplicate #sharedAiTopBtn / #sharedAiModal
      * writing.html: #wFullAiBtn + 16 [id^="ai-WT"] buttons present
      * speaking.html: #aiP1Btn, #aiP2Btn, #aiP3Btn, #aiFullSetBtn present
"""
import functools
import http.server
import json
import re
import socketserver
import subprocess
import sys
import tempfile
import threading
from pathlib import Path

WEB = Path(__file__).resolve().parent.parent / "web"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PAGES = [
    "index.html",
    "writing.html",
    "reading.html",
    "listening.html",
    "speaking.html",
    "lexicon.html",
]

AUDIT_INJECT = """
<script data-live-qa="1">
(function () {
  var jsErrors = [];
  window.addEventListener("error", function (e) {
    jsErrors.push(String(e.message || e.error || "error"));
  });
  window.addEventListener("unhandledrejection", function (e) {
    jsErrors.push("rejection:" + String(e.reason || "unknown"));
  });
  window.addEventListener("load", function () {
    setTimeout(function () {
      var errs = [];
      if (jsErrors.length) errs.push("js-errors:" + jsErrors.slice(0, 3).join(";"));
      var vw = window.innerWidth;
      var sw = document.documentElement.scrollWidth;
      if (sw > vw + 1) errs.push("h-overflow:" + Math.round(sw) + ">" + vw);

      // Zero visible CJK in default EN mode
      var cjkRe = /[\\u4e00-\\u9fff]+/g;
      var leaks = [];
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      var node;
      while ((node = walker.nextNode())) {
        var txt = (node.nodeValue || "").trim();
        if (!txt) continue;
        var parent = node.parentElement;
        if (!parent || parent.closest("script, style, [data-i18n-exempt]")) continue;
        var st = window.getComputedStyle(parent);
        if (st.display === "none" || st.visibility === "hidden") continue;
        var m = txt.match(cjkRe);
        if (m) leaks.push(m[0].slice(0, 10));
      }
      if (leaks.length) errs.push("en-cjk-leak:" + leaks.slice(0, 4).join(","));

      // Tour popover bounds check
      document.querySelectorAll(".tour-popover").forEach(function (pop) {
        var st = window.getComputedStyle(pop);
        if (st.display === "none" || st.visibility === "hidden") return;
        var r = pop.getBoundingClientRect();
        if (r.width > 0 && (r.left < -1 || r.right > vw + 1 || r.top < -1 || r.bottom > window.innerHeight + 1)) {
          errs.push("tour-popover-oob:" + Math.round(r.left) + "," + Math.round(r.top) + "," + Math.round(r.right));
        }
      });

      var fn = (location.pathname.split("/").pop() || "index.html").toLowerCase();

      // Zero forced auto-popping tour on first load
      if (document.getElementById("ieltsTourPopover")) errs.push("unexpected-auto-tour-popover");
      if (document.getElementById("navGuideDd")) errs.push("legacy-navGuideDd-still-in-topbar");

      if (fn === "index.html") {
        var wStrip = document.getElementById("hubWelcomeStrip");
        if (!wStrip || window.getComputedStyle(wStrip).display === "none") errs.push("missing-hubWelcomeStrip");
        if (document.getElementById("ieltsHlToggle")) errs.push("unexpected-highlighter-on-hub");
        var aiTop = document.getElementById("sharedAiTopBtn");
        if (!aiTop || aiTop.textContent.trim() !== "AI Grader: Off") errs.push("bad-sharedAiTopBtn-label:" + (aiTop ? aiTop.textContent.trim() : "missing"));
        if (!document.getElementById("navPrimarySwitch")) errs.push("missing-navPrimarySwitch");
        if (!document.querySelector("#foldExamHub[open]")) errs.push("foldExamHub-not-open");
        if (!document.querySelector("#foldLexiconHub[open]")) errs.push("foldLexiconHub-not-open");
        if (document.querySelectorAll(".pillar-value-strip").length !== 2) errs.push("missing-pillar-value-strips");
        if (!document.getElementById("studyPathBar")) errs.push("missing-study-path");
        if (window.IELTSTour) {
          window.IELTSTour.openOverview(false);
          if (!document.querySelector("#ieltsTourOverview.open")) errs.push("overview-modal-failed");
          window.IELTSTour.closeOverview(false);
          window.IELTSTour.startCurrentModule(true);
          if (!document.getElementById("ieltsTourPopover")) errs.push("manual-hub-spotlight-failed");
          window.IELTSTour.closeSpotlight(false);
        }
        if (window.IELTSI18n) {
          window.IELTSI18n.setLang("zh");
          if (document.documentElement.lang !== "zh-CN") errs.push("zh-lang-attr-not-set");
          var h1Txt = (document.querySelector(".hero h1") || {}).textContent || "";
          if (!cjkRe.test(h1Txt)) errs.push("zh-hub-h1-not-translated");
          window.IELTSI18n.setLang("en");
        } else {
          errs.push("missing-IELTSI18n");
        }
      } else if (fn === "lexicon.html") {
        var lexBtn = document.getElementById("lexApiBtn");
        if (!lexBtn) errs.push("missing-lexApiBtn");
        else if (lexBtn.textContent.trim() !== "AI Grader: Off") errs.push("bad-lexApiBtn-label:" + lexBtn.textContent.trim());
        if (document.getElementById("ieltsHlToggle")) errs.push("unexpected-highlighter-on-lexicon");
        if (document.querySelector(".topbar #lexSoundToggle")) errs.push("sound-toggle-still-in-topbar");
        if (!document.getElementById("lexAiPowerBar")) errs.push("missing-lexAiPowerBar");
        if (document.getElementById("apiEnabledChk")) errs.push("legacy-apiEnabledChk-still-present");
        if (document.getElementById("sharedAiTopBtn")) errs.push("dup-sharedAiTopBtn-on-lexicon");
        if (document.getElementById("sharedAiModal")) errs.push("dup-sharedAiModal-on-lexicon");
      } else if (fn === "writing.html") {
        if (!document.getElementById("ieltsHlToggle")) errs.push("missing-highlighter-on-writing");
        if (document.querySelector(".topbar #globalQuizBtn")) errs.push("quiz-btn-still-in-topbar");
        if (!document.getElementById("wFullAiBtn")) errs.push("missing-wFullAiBtn");
        var aiBtns = document.querySelectorAll('[id^="ai-WT"]').length;
        if (aiBtns !== 16) errs.push("writing-ai-btns:" + aiBtns + "!=16");
      } else if (fn === "reading.html" || fn === "listening.html") {
        if (!document.getElementById("ieltsHlToggle")) errs.push("missing-highlighter-on-" + fn);
        if (document.querySelector(".topbar #globalQuizBtn")) errs.push("quiz-btn-still-in-topbar");
      } else if (fn === "speaking.html") {
        if (document.getElementById("ieltsHlToggle")) errs.push("unexpected-highlighter-on-speaking");
        if (document.querySelector(".topbar #globalQuizBtn")) errs.push("quiz-btn-still-in-topbar");
        if (!document.getElementById("sttConfigStrip")) errs.push("missing-sttConfigStrip");
        ["aiP1Btn", "aiP2Btn", "aiP3Btn", "aiFullSetBtn"].forEach(function (id) {
          if (!document.getElementById(id)) errs.push("missing-" + id);
        });
      }

      document.body.setAttribute("data-live-qa-result", errs.length ? "FAIL:" + errs.join("|") : "PASS");
    }, 750);
  });
})();
</script>
"""


class InjectingHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        return

    def do_GET(self):
        clean_path = self.path.split("?", 1)[0].split("#", 1)[0]
        if clean_path.endswith(".html") or clean_path == "/":
            rel = "index.html" if clean_path == "/" else clean_path.lstrip("/")
            fpath = WEB / rel
            if fpath.is_file():
                raw = fpath.read_text(encoding="utf-8", errors="replace")
                patched = re.sub(
                    r"</body>",
                    lambda _m: AUDIT_INJECT + "\n</body>",
                    raw,
                    count=1,
                    flags=re.IGNORECASE,
                )
                data = patched.encode("utf-8")
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(len(data)))
                self.end_headers()
                self.wfile.write(data)
                return
        super().do_GET()


def main() -> int:
    handler = functools.partial(InjectingHandler, directory=str(WEB))
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()

    failures = []
    try:
        for page in PAGES:
            for label, w, h in (("desktop_1280", 1280, 900), ("mobile_390", 390, 844)):
                with tempfile.TemporaryDirectory(prefix="ielts_live_qa_") as td:
                    prof = Path(td) / "profile"
                    prof.mkdir()
                    url = f"http://127.0.0.1:{port}/{page}"
                    cmd = [
                        CHROME,
                        "--headless=new",
                        "--disable-gpu",
                        "--no-first-run",
                        f"--user-data-dir={prof}",
                        f"--window-size={w},{h}",
                        "--virtual-time-budget=3000",
                        "--dump-dom",
                        url,
                    ]
                    proc = subprocess.run(cmd, capture_output=True, text=True, timeout=25)
                    m = re.search(r'data-live-qa-result="([^"]+)"', proc.stdout)
                    res = m.group(1) if m else f"NO_RESULT(rc={proc.returncode})"
                    if res == "PASS":
                        print(f"  [PASS] {page} @ {label}")
                    else:
                        print(f"  [FAIL] {page} @ {label} -> {res}")
                        failures.append(f"{page}@{label}: {res}")
    finally:
        httpd.shutdown()
        httpd.server_close()

    if failures:
        print(f"\nLIVE BROWSER QA FAILED ({len(failures)} findings)")
        return 1
    print("\nALL 6 PAGES PASSED LIVE-SERVER HEADLESS CHROME QA (1280px & 390px)!")
    return 0


if __name__ == "__main__":
    sys.exit(main())
