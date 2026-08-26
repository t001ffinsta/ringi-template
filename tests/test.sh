#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

CHROME="/__ringi_template_chrome_not_present__" bash build.sh examples/sample.html

python3 - <<'PY'
import re
from pathlib import Path

root = Path.cwd()
dist = root / "examples/sample.dist.html"
template = (root / "template.html").read_text(encoding="utf-8")
sample = (root / "examples/sample.html").read_text(encoding="utf-8")

assert dist.is_file() and dist.stat().st_size > 0, "dist HTML was not generated"
built = dist.read_text(encoding="utf-8")
lower = built.lower()

assert "<style>" in lower, "CSS was not expanded into a style element"
assert "@import" not in lower, "an external CSS import remains"
assert '.css"' not in lower and ".css'" not in lower, "a CSS reference remains"
assert "fonts.googleapis.com/css2?" in lower, "Google Fonts stylesheet link is missing"

style_blocks = re.findall(r"<style\b[^>]*>(.*?)</style>", built, flags=re.IGNORECASE | re.DOTALL)
root_styles = [css for css in style_blocks if ":root{" in css]
assert root_styles, "an inlined style containing :root{ is missing"
for css in root_styles:
    before_root = css.split(":root{", 1)[0]
    assert "&family=" not in before_root, "a Google Fonts &family= fragment precedes :root{"
    assert "wght@" not in before_root, "a Google Fonts wght@ fragment precedes :root{"
assert any("--shu:#c8301e" in css for css in root_styles), "the --shu color is missing"

required = [
    "1. 承認してほしい事項",
    "2. 前提知識（初見のための解説）",
    "3. 要点（何を・なぜ）",
    "4. 比較検討（選択肢 × 評価軸）",
    "5. 推奨と決定理由",
    "6. 費用・やらない場合",
]
for heading in required:
    assert heading in template, f"template is missing: {heading}"
    assert heading in sample, f"sample is missing: {heading}"

assert '<span class="hanko">承認</span>' in template, "approval seal is missing"
assert '<span class="hanko">承認</span>' in sample, "sample approval seal is missing"

print("PASS: build, CSS inlining, six sections, and approval seal")
PY
