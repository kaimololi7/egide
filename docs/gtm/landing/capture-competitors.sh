#!/usr/bin/env bash
# Capture screenshots des landings concurrents pour analyse design + features.
#
# Brave headless screenshot. Échecs silencieux (anti-bot, captcha, JS heavy)
# — on essaie tous, on garde ce qui marche.

set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUT="${HERE}/competitor-screenshots"
mkdir -p "${OUT}"

BROWSER="/Applications/Brave Browser.app/Contents/MacOS/Brave Browser"
if [[ ! -x "${BROWSER}" ]]; then
  echo "error: Brave Browser not found" >&2
  exit 1
fi

# name|url pairs
SITES=(
  "vanta|https://www.vanta.com/"
  "drata|https://drata.com/"
  "sprinto|https://sprinto.com/"
  "secureframe|https://secureframe.com/"
  "cynomi|https://cynomi.com/"
  "apptega|https://www.apptega.com/"
  "mailinblack|https://www.mailinblack.com/"
  "cyberwatch|https://www.cyberwatch.fr/"
  "harfanglab|https://www.harfanglab.io/"
  "tehtris|https://tehtris.com/fr/"
  "ninjaone|https://www.ninjaone.com/"
  "datto|https://www.datto.com/"
  "sophos|https://www.sophos.com/en-us/products/sophos-central"
  "hashicorp|https://www.hashicorp.com/"
  "tailscale|https://tailscale.com/"
  "linear|https://linear.app/"
)

WINDOW="1440,2200"
# Brave's --virtual-time-budget caps page time in headless mode (ms).
VTIME_BUDGET=15000

for entry in "${SITES[@]}"; do
  name="${entry%%|*}"
  url="${entry##*|}"
  outfile="${OUT}/${name}.png"
  echo "[$(date +%H:%M:%S)] capturing ${name} → ${url}"
  set +e
  # Background launch with hard kill after 30s as a safety net.
  "${BROWSER}" \
    --headless=new \
    --no-sandbox \
    --disable-gpu \
    --hide-scrollbars \
    --disable-features=Translate \
    --virtual-time-budget=${VTIME_BUDGET} \
    --window-size="${WINDOW}" \
    --screenshot="${outfile}" \
    "${url}" >/dev/null 2>&1 &
  pid=$!
  (
    sleep 30
    kill -9 ${pid} 2>/dev/null
  ) &
  killer=$!
  wait ${pid} 2>/dev/null
  rc=$?
  kill -9 ${killer} 2>/dev/null
  wait ${killer} 2>/dev/null
  set -e
  if [[ ${rc} -ne 0 ]] || [[ ! -s "${outfile}" ]]; then
    echo "  → failed/timeout (rc=${rc})"
  else
    size=$(stat -f%z "${outfile}" 2>/dev/null || stat -c%s "${outfile}" 2>/dev/null || echo "?")
    echo "  → OK (${size} bytes)"
  fi
  sleep 1
done

echo ""
echo "Captures saved to ${OUT}/"
ls -la "${OUT}"/ | grep -v '^total\|^d'
