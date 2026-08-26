#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
CSS="$ROOT/base.css"
GENERATOR="$ROOT/docs/generator/generator.js"
COPIED_CSS="$ROOT/docs/generator/base.css"

if [[ ! -f "$CSS" || ! -f "$GENERATOR" ]]; then
  echo "base.css or generator.js not found" >&2
  exit 1
fi

cp "$CSS" "$COPIED_CSS"

python3 - "$CSS" "$GENERATOR" <<'PY'
import json
import pathlib
import re
import sys

css_path = pathlib.Path(sys.argv[1])
generator_path = pathlib.Path(sys.argv[2])
css = css_path.read_text(encoding="utf-8")
import_urls = []
for line in css.splitlines():
    if line.lstrip().lower().startswith("@import"):
        match = re.search(r"url\(\s*(['\"]?)(.*?)\1\s*\)", line, flags=re.IGNORECASE)
        if match:
            import_urls.append(match.group(2))
css = "\n".join(l for l in css.splitlines() if not l.lstrip().startswith("@import"))
if len(import_urls) != 1:
    raise SystemExit(f"expected exactly one @import URL, found {len(import_urls)}")
source = generator_path.read_text(encoding="utf-8")
replacement = (
    "/* PAPER_CSS_START */\n"
    "  const PAPER_FONT_URL = " + json.dumps(import_urls[0], ensure_ascii=False) + ";\n"
    "  const PAPER_CSS = " + json.dumps(css, ensure_ascii=False) + ";\n"
    "  /* PAPER_CSS_END */"
)
source, count = re.subn(
    r"/\* PAPER_CSS_START \*/.*?/\* PAPER_CSS_END \*/",
    lambda _match: replacement,
    source,
    count=1,
    flags=re.DOTALL,
)
if count != 1:
    raise SystemExit("PAPER_CSS markers not found exactly once")
generator_path.write_text(source, encoding="utf-8")
PY

echo "Embedded base.css in docs/generator/generator.js"
echo "Copied base.css to docs/generator/base.css"
