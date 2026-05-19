#!/usr/bin/env bash
# Build all 3 design direction onepagers into PDFs via Brave headless.

set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BROWSER="/Applications/Brave Browser.app/Contents/MacOS/Brave Browser"

if [[ ! -x "${BROWSER}" ]]; then
  echo "error: Brave Browser not found" >&2
  exit 1
fi

for dir in direction-a direction-b direction-c direction-d direction-e direction-f; do
  INPUT="${HERE}/${dir}/onepager.html"
  OUTPUT="${HERE}/${dir}/onepager.pdf"
  if [[ ! -f "${INPUT}" ]]; then
    echo "skip ${dir} : no onepager.html"
    continue
  fi
  echo "building ${dir}..."
  "${BROWSER}" \
    --headless=new \
    --no-sandbox \
    --disable-gpu \
    --no-pdf-header-footer \
    --print-to-pdf="${OUTPUT}" \
    --print-to-pdf-no-header \
    --virtual-time-budget=10000 \
    "file://${INPUT}" >/dev/null 2>&1
  if [[ -s "${OUTPUT}" ]]; then
    SIZE=$(( $(wc -c < "${OUTPUT}") / 1024 ))
    echo "  → ${OUTPUT} (${SIZE} KB)"
  else
    echo "  → FAILED (empty file)"
  fi
done

echo ""
echo "All 3 directions built. Open with:"
echo "  open ${HERE}/direction-a/onepager.pdf"
echo "  open ${HERE}/direction-b/onepager.pdf"
echo "  open ${HERE}/direction-c/onepager.pdf"
