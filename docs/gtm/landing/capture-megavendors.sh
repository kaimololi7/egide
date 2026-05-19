#!/usr/bin/env bash
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUT="${HERE}/competitor-screenshots"
mkdir -p "${OUT}"
BROWSER="/Applications/Brave Browser.app/Contents/MacOS/Brave Browser"

SITES=(
  "fortinet|https://www.fortinet.com/"
  "paloalto|https://www.paloaltonetworks.com/"
  "cisco-security|https://www.cisco.com/site/us/en/products/security/index.html"
  "cloudflare|https://www.cloudflare.com/"
  "microsoft-security|https://www.microsoft.com/en-us/security"
  "ibm-security|https://www.ibm.com/security"
  "fortinet-products|https://www.fortinet.com/products"
)

WINDOW="1440,2400"
VTIME=15000

for entry in "${SITES[@]}"; do
  name="${entry%%|*}"
  url="${entry##*|}"
  outfile="${OUT}/${name}.png"
  echo "[$(date +%H:%M:%S)] capturing ${name}"
  set +e
  "${BROWSER}" --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
    --virtual-time-budget=${VTIME} --window-size="${WINDOW}" \
    --screenshot="${outfile}" "${url}" >/dev/null 2>&1 &
  pid=$!
  ( sleep 30; kill -9 ${pid} 2>/dev/null ) &
  killer=$!
  wait ${pid} 2>/dev/null; rc=$?
  kill -9 ${killer} 2>/dev/null
  wait ${killer} 2>/dev/null
  set -e
  if [[ -s "${outfile}" ]]; then
    size=$(( $(wc -c < "${outfile}") / 1024 ))
    echo "  OK ${size}KB"
  else
    echo "  failed"
  fi
  sleep 1
done
