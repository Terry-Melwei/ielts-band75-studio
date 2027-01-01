#!/usr/bin/env python3
"""
Cleanroom, Integrity & Repo-Wide PII Audit — Band 7.5+ IELTS Studio
Verifies all 6 deterministic gates:
  1. Zero forbidden copyright/PII/local-path strings in web/ (Chung Chi & CUHK allowed ONLY inside REFERENCES block)
  2. Zero forbidden files (official packs, official MP3s, build spec)
  3. Zero JS syntax errors across all .js files and inline HTML <script> blocks (node --check)
  4. All 20 audio/*.m4a references exist, valid AAC > 60s (via afinfo/ffprobe or ftyp+size fallback on CI), total audio < 20 MB
  5. BYOK up-to-date model presets preserved in web/lexicon-judge.js and web/ai-examiner.js
  6. Repo-wide zero-PII & local-path leak check + required open-source/deployment files present
"""

import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WEB = ROOT / "web"

FORBIDDEN_EVERYWHERE = [
    "Richard Goss",
    "progress_log",
    "repugnance",
    "BCG_OA_Prep",
    "bain_gc_pta",
    "Jobs/",
    "/Users/",
    "Cambridge IELTS",
    "Cambridge Practice Booklet",
    "Croft Valley",
    "Sophie Bird",
    "Crop-Growing Skyscrapers",
    "Tackling Obesity",
    "Alfred Wegener",
    "official_t1",
    "official-reading-pack",
    "official-listening-pack",
    "20-Hour",
    "20h Studio",
    "Examiner Coach",
    "Prompt for Coach",
    "Slides 26",
    "Slides 85",
    "Handout Pt.",
    "Olympics",
    "Car Theft",
    "UK Migration",
    "Brick Manufacturing",
    "Further Education in Britain",
    "Radio and Television Audiences",
    "Multinational Corporations",
]

REF_ONLY_TERMS = ["Chung Chi", "CUHK"]

FORBIDDEN_FILES = [
    WEB / "official-reading-pack.js",
    WEB / "official-listening-pack.js",
    WEB / "MODULE_BUILD_SPEC.md",
]

REQUIRED_BYOK_PRESETS = ["deepseek-flash", "deepseek-v4-pro", "gemini-3.8-flash"]


def strip_references_block(text: str) -> str:
    return re.sub(
        r"<!-- REFERENCES_START -->.*?<!-- REFERENCES_END -->",
        "",
        text,
        flags=re.DOTALL,
    )


def gate_1_cleanroom_strings() -> list[str]:
    errors = []
    ref_found_in_core = False

    for path in sorted(WEB.rglob("*")):
        if not path.is_file() or path.suffix not in {".html", ".js", ".css"}:
            continue
        raw = path.read_text(encoding="utf-8", errors="replace")
        rel = path.relative_to(ROOT)

        for term in FORBIDDEN_EVERYWHERE:
            if re.search(re.escape(term), raw, flags=re.IGNORECASE):
                errors.append(f"[FORBIDDEN] {rel}: matched '{term}'")

        stripped = strip_references_block(raw)
        for term in REF_ONLY_TERMS:
            if re.search(re.escape(term), stripped, flags=re.IGNORECASE):
                errors.append(f"[OUTSIDE-REF] {rel}: matched '{term}' outside REFERENCES block")

        if path.name == "workbench-core.js":
            m = re.search(
                r"<!-- REFERENCES_START -->(.*?)<!-- REFERENCES_END -->",
                raw,
                flags=re.DOTALL,
            )
            if m and "Chung Chi" in m.group(1):
                ref_found_in_core = True

    if not ref_found_in_core:
        errors.append("[MISSING-REF] web/workbench-core.js missing Chung Chi acknowledgment inside REFERENCES block")

    return errors


def gate_2_forbidden_files() -> list[str]:
    errors = []
    for f in FORBIDDEN_FILES:
        if f.exists():
            errors.append(f"[FORBIDDEN-FILE] {f.relative_to(ROOT)} must not exist")
    for mp3 in (WEB / "audio").glob("official_*.mp3"):
        errors.append(f"[FORBIDDEN-AUDIO] {mp3.relative_to(ROOT)} must not exist")
    return errors


def gate_3_js_syntax() -> list[str]:
    errors = []
    for js_file in sorted(WEB.glob("*.js")):
        res = subprocess.run(["node", "--check", str(js_file)], capture_output=True, text=True)
        if res.returncode != 0:
            errors.append(f"[JS-SYNTAX] {js_file.name}: {res.stderr.strip()}")

    script_re = re.compile(r"<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>", flags=re.DOTALL | re.IGNORECASE)
    for html_file in sorted(WEB.glob("*.html")):
        content = html_file.read_text(encoding="utf-8")
        for idx, m in enumerate(script_re.finditer(content), 1):
            code = m.group(1).strip()
            if not code:
                continue
            with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as tf:
                tf.write(code)
                tmp_path = Path(tf.name)
            try:
                res = subprocess.run(["node", "--check", str(tmp_path)], capture_output=True, text=True)
                if res.returncode != 0:
                    errors.append(f"[INLINE-JS] {html_file.name} script #{idx}: {res.stderr.strip()}")
            finally:
                tmp_path.unlink(missing_ok=True)
    return errors


def gate_4_audio_integrity() -> list[str]:
    errors = []
    refs = set()
    for path in list(WEB.glob("*.js")) + list(WEB.glob("*.html")):
        txt = path.read_text(encoding="utf-8", errors="replace")
        for m in re.findall(r"audio/[A-Za-z0-9_.-]+\.m4a", txt):
            refs.add(m)

    if len(refs) < 20:
        errors.append(f"[AUDIO-COUNT] Expected 20 .m4a references across web/, found {len(refs)}")

    afinfo_bin = shutil.which("afinfo")
    ffprobe_bin = shutil.which("ffprobe")
    total_bytes = 0
    for ref in sorted(refs):
        fpath = WEB / ref
        if not fpath.exists():
            errors.append(f"[AUDIO-MISSING] Referenced file not found: web/{ref}")
            continue
        sz = fpath.stat().st_size
        total_bytes += sz
        if afinfo_bin:
            res = subprocess.run([afinfo_bin, str(fpath)], capture_output=True, text=True)
            if res.returncode != 0:
                errors.append(f"[AUDIO-AFINFO] Failed on {ref}: {res.stderr.strip()}")
                continue
            dur_m = re.search(r"estimated duration:\s*([0-9.]+)\s*sec", res.stdout)
            dur = float(dur_m.group(1)) if dur_m else 0.0
            if dur < 60.0:
                errors.append(f"[AUDIO-SHORT] {ref} duration {dur:.1f}s < 60s")
        elif ffprobe_bin:
            res = subprocess.run(
                [ffprobe_bin, "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(fpath)],
                capture_output=True,
                text=True,
            )
            if res.returncode != 0:
                errors.append(f"[AUDIO-FFPROBE] Failed on {ref}: {res.stderr.strip()}")
                continue
            try:
                dur = float(res.stdout.strip())
            except ValueError:
                dur = 0.0
            if dur < 60.0:
                errors.append(f"[AUDIO-SHORT] {ref} duration {dur:.1f}s < 60s")
        else:
            header = fpath.read_bytes()[:16]
            if b"ftyp" not in header:
                errors.append(f"[AUDIO-HEADER] {ref} missing MP4/M4A ftyp signature")
            if sz < 200_000:
                errors.append(f"[AUDIO-SIZE-ITEM] {ref} size {sz} bytes < 200 KB")

    mb = total_bytes / (1024 * 1024)
    if mb >= 20.0:
        errors.append(f"[AUDIO-SIZE] Total audio {mb:.2f} MB >= 20 MB limit")

    print(f"  Audio summary: {len(refs)} tracks verified, total {mb:.2f} MB")
    return errors


def gate_5_byok_presets() -> list[str]:
    errors = []
    for fname in ("lexicon-judge.js", "ai-examiner.js"):
        fpath = WEB / fname
        if not fpath.exists():
            errors.append(f"[BYOK-FILE] Missing web/{fname}")
            continue
        txt = fpath.read_text(encoding="utf-8")
        for preset in REQUIRED_BYOK_PRESETS:
            if preset not in txt:
                errors.append(f"[BYOK-PRESET] Missing required live preset '{preset}' in web/{fname}")
    return errors


REPO_PII_TERMS = [
    "/Users/",
    "C:\\Users\\",
    "Richard Goss",
    "BCG_OA_Prep",
    "bain_gc_pta",
    "progress_log",
    "repugnance",
]

REQUIRED_REPO_FILES = [
    "LICENSE",
    "README.md",
    "AGENTS.md",
    "CONTRIBUTING.md",
    "docs/DEPLOY_CLOUDFLARE.md",
    "web/_headers",
    ".github/workflows/ci-audit.yml",
]


def gate_6_repo_pii_and_paths() -> list[str]:
    errors = []
    for rel_str in REQUIRED_REPO_FILES:
        if not (ROOT / rel_str).is_file():
            errors.append(f"[MISSING-REPO-FILE] Required file missing: {rel_str}")

    scan_targets = []
    for root_md in ("README.md", "AGENTS.md", "CONTRIBUTING.md"):
        p = ROOT / root_md
        if p.is_file():
            scan_targets.append(p)
    for sub in ("scripts", "docs", ".github"):
        d = ROOT / sub
        if d.is_dir():
            for p in sorted(d.rglob("*")):
                if p.is_file() and p.suffix in {".py", ".mjs", ".js", ".md", ".yml", ".yaml", ".txt"}:
                    if p.resolve() == Path(__file__).resolve():
                        continue
                    scan_targets.append(p)

    for path in scan_targets:
        raw = path.read_text(encoding="utf-8", errors="replace")
        rel = path.relative_to(ROOT)
        for term in REPO_PII_TERMS:
            if re.search(re.escape(term), raw, flags=re.IGNORECASE):
                errors.append(f"[REPO-PII] {rel}: matched '{term}'")
    return errors


def main() -> int:
    print("Running Cleanroom & Repo Integrity Audit on", ROOT)
    all_errors = []
    gates = [
        ("Gate 1 — Cleanroom Strings & Attribution (web/)", gate_1_cleanroom_strings),
        ("Gate 2 — Forbidden Files Absent", gate_2_forbidden_files),
        ("Gate 3 — JS & Inline Script Syntax", gate_3_js_syntax),
        ("Gate 4 — Audio Integrity & Size Budget", gate_4_audio_integrity),
        ("Gate 5 — BYOK Model Presets Preserved", gate_5_byok_presets),
        ("Gate 6 — Repo-Wide Zero-PII, Paths & Required Files", gate_6_repo_pii_and_paths),
    ]
    for name, fn in gates:
        errs = fn()
        status = "PASS" if not errs else f"FAIL ({len(errs)})"
        print(f"[{status}] {name}")
        all_errors.extend(errs)

    if all_errors:
        print("\nViolations:")
        for e in all_errors:
            print("  -", e)
        return 1

    print("\nALL 6 CLEANROOM & REPO INTEGRITY GATES PASSED!")
    return 0


if __name__ == "__main__":
    sys.exit(main())
