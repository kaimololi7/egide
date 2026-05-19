#!/usr/bin/env bash
# Build onepager.pdf from onepager.html using headless Brave (Chromium-based).
#
# Why Brave : it's the only Chromium-family browser installed on this
# machine and it inherits all the Chromium PDF rendering flags.
#
# If you have Chromium / Google Chrome / Edge installed, set BROWSER_BIN
# to its path and re-run.
#
# Usage:
#   ./build.sh            # produce onepager.pdf next to onepager.html
#   ./build.sh --open     # also open the PDF on macOS
#
# Tested on macOS Darwin 25.x. For Linux, install chromium and run
# the same script with BROWSER_BIN=/usr/bin/chromium.

set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
INPUT="${HERE}/onepager.html"
OUTPUT="${HERE}/onepager.pdf"

# Resolve the browser binary. Brave is the macOS default in this repo.
BROWSER_BIN="${BROWSER_BIN:-}"

if [[ -z "${BROWSER_BIN}" ]]; then
  for candidate in \
    "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser" \
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
    "/Applications/Chromium.app/Contents/MacOS/Chromium" \
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge" \
    "/usr/bin/chromium" \
    "/usr/bin/chromium-browser" \
    "/usr/bin/google-chrome" \
    "/snap/bin/chromium"; do
    if [[ -x "${candidate}" ]]; then
      BROWSER_BIN="${candidate}"
      break
    fi
  done
fi

if [[ -z "${BROWSER_BIN}" ]]; then
  echo "error: no chromium-family browser found." >&2
  echo "       set BROWSER_BIN=/path/to/your/browser and retry." >&2
  exit 1
fi

if [[ ! -f "${INPUT}" ]]; then
  echo "error: ${INPUT} not found." >&2
  exit 1
fi

echo "using browser : ${BROWSER_BIN}"
echo "input         : ${INPUT}"
echo "output        : ${OUTPUT}"

# --headless=new is the modern headless mode (Chromium 109+).
# --no-pdf-header-footer strips the default url/page header.
# --print-to-pdf accepts file:// URLs.
"${BROWSER_BIN}" \
  --headless=new \
  --disable-gpu \
  --no-sandbox \
  --no-pdf-header-footer \
  --print-to-pdf="${OUTPUT}" \
  --print-to-pdf-no-header \
  --virtual-time-budget=10000 \
  "file://${INPUT}"

if [[ ! -s "${OUTPUT}" ]]; then
  echo "error: output PDF is empty. Inspect headless logs above." >&2
  exit 1
fi

SIZE_KB=$(( $(wc -c < "${OUTPUT}") / 1024 ))
echo "done          : ${OUTPUT} (${SIZE_KB} KB)"

if [[ "${1:-}" == "--open" ]]; then
  if command -v open >/dev/null 2>&1; then
    open "${OUTPUT}"
  fi
fi
