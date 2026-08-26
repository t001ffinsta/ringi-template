#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
SRC_INPUT="${1:?Usage: bash build.sh path/to/file.html}"

if [[ "$SRC_INPUT" = /* ]]; then
  SRC="$SRC_INPUT"
else
  SRC="$SCRIPT_DIR/$SRC_INPUT"
fi

if [[ ! -f "$SRC" ]]; then
  echo "Input HTML not found: $SRC_INPUT" >&2
  exit 1
fi

SRC_DIR="$(cd "$(dirname "$SRC")" && pwd)"
SRC="$SRC_DIR/$(basename "$SRC")"
DIST="${SRC%.html}.dist.html"
PDF="${SRC%.html}.pdf"

python3 - "$SRC" "$DIST" <<'PY'
import base64
import html as html_lib
import mimetypes
import pathlib
import re
import sys

source = pathlib.Path(sys.argv[1])
destination = pathlib.Path(sys.argv[2])
html = source.read_text(encoding="utf-8")
base = source.parent
missing = []
external_stylesheets = []

import_patterns = (
    re.compile(r"@import\s+url\(\s*(['\"])([^'\"]*)\1\s*\)\s*[^;]*;", re.IGNORECASE),
    re.compile(r"@import\s+(['\"])([^'\"]*)\1\s*[^;]*;", re.IGNORECASE),
)

def remove_external_imports(css):
    def remember_url(match):
        reference = match.group(2)
        if re.match(r"^(?:https?:)?//", reference):
            if reference.startswith("//"):
                reference = "https:" + reference
            if reference not in external_stylesheets:
                external_stylesheets.append(reference)
            return ""
        return match.group(0)

    for pattern in import_patterns:
        css = pattern.sub(remember_url, css)
    return css

def inline_css(match):
    reference = match.group(1)
    if re.match(r"^(?:https?:)?//", reference):
        return match.group(0)
    path = (base / reference).resolve()
    if not path.is_file():
        missing.append(str(path))
        return match.group(0)
    css = path.read_text(encoding="utf-8")
    css = remove_external_imports(css)
    return "<style>\n" + css + "\n</style>"

def inline_image(match):
    reference = match.group(1)
    if reference.startswith(("data:", "http://", "https://")):
        return match.group(0)
    path = (base / reference).resolve()
    if not path.is_file():
        missing.append(str(path))
        return match.group(0)
    media_type = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    payload = base64.b64encode(path.read_bytes()).decode("ascii")
    return f'src="data:{media_type};base64,{payload}"'

html = re.sub(
    r'<link\b[^>]*\brel=["\']stylesheet["\'][^>]*\bhref=["\']([^"\']+\.css)["\'][^>]*>',
    inline_css,
    html,
    flags=re.IGNORECASE,
)
html = re.sub(
    r'<link\b[^>]*\bhref=["\']([^"\']+\.css)["\'][^>]*\brel=["\']stylesheet["\'][^>]*>',
    inline_css,
    html,
    flags=re.IGNORECASE,
)
html = re.sub(r'src="([^"]+)"', inline_image, html, flags=re.IGNORECASE)

if external_stylesheets:
    links = "\n".join(
        f'  <link rel="stylesheet" href="{html_lib.escape(url, quote=True)}">'
        for url in external_stylesheets
    )
    html, count = re.subn(
        r"</head>",
        links + "\n</head>",
        html,
        count=1,
        flags=re.IGNORECASE,
    )
    if count == 0:
        print("HTML head element not found", file=sys.stderr)
        raise SystemExit(1)

if missing:
    for path in missing:
        print(f"Missing local asset: {path}", file=sys.stderr)
    raise SystemExit(1)

destination.write_text(html, encoding="utf-8")
PY

echo "HTML: $DIST"

if [[ -n "${CHROME:-}" ]]; then
  CHROME_BIN="$CHROME"
else
  CHROME_BIN="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
fi

if [[ -x "$CHROME_BIN" ]]; then
  if "$CHROME_BIN" \
    --headless=new \
    --disable-gpu \
    --no-pdf-header-footer \
    --print-to-pdf="$PDF" \
    "file://$DIST" >/dev/null 2>&1; then
    echo "PDF: $PDF"
  else
    echo "PDF generation failed; HTML was generated successfully." >&2
  fi
else
  echo "Chrome not found; skipped PDF generation." >&2
fi

exit 0
