#!/usr/bin/env bash
#
# build.sh — Packages the SearchBlocker extension as a Firefox .xpi file.
#
# Usage:
#   ./build.sh              # build an unsigned dist/SearchBlocker.xpi
#   ./build.sh --sign       # build, then sign via Mozilla's AMO (unlisted)
#   ./build.sh /path/to/dir # build into a custom output directory
#   ./build.sh /path/to/dir --sign
#
# Requires: zip
# With --sign additionally requires: web-ext (npm install -g web-ext)
#   and the environment variables:
#     WEB_EXT_API_KEY     (AMO JWT Issuer, e.g. user:12345678)
#     WEB_EXT_API_SECRET  (AMO JWT Secret)

set -euo pipefail

# --- parse args: optional output dir + --sign flag ---
SIGN=0
OUTPUT_DIR=""
for arg in "$@"; do
  case "${arg}" in
    --sign) SIGN=1 ;;
    -h|--help)
      sed -n '2,15p' "$0" | sed 's/^# \{0,1\}//'
      exit 0 ;;
    *)
      OUTPUT_DIR="${arg}" ;;
  esac
done

# --- paths ---
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUTPUT_DIR="${OUTPUT_DIR:-${ROOT_DIR}/dist}"
XPI_PATH="${OUTPUT_DIR}/SearchBlocker.xpi"
WORK_DIR="$(mktemp -d)"

trap 'rm -rf "${WORK_DIR}"' EXIT

# --- files included in the Firefox build ---
INCLUDE=(
  manifest_ff.json
  background.js
  content.js
  blocked.html
  blocked.js
  newtab.html
  newtab.js
  options.html
  options.js
  icons
)

echo "Building SearchBlocker.xpi for Firefox..."

# --- stage files ---
for item in "${INCLUDE[@]}"; do
  src="${ROOT_DIR}/${item}"
  if [[ ! -e "${src}" ]]; then
    echo "Error: missing required file '${item}'" >&2
    exit 1
  fi
  cp -r "${src}" "${WORK_DIR}/"
done

# Firefox uses manifest.json as the entry point; use the Firefox variant.
mv "${WORK_DIR}/manifest_ff.json" "${WORK_DIR}/manifest.json"

# --- package ---
mkdir -p "${OUTPUT_DIR}"
rm -f "${XPI_PATH}"

# zip stores paths relative to cwd, so run inside the staging dir.
( cd "${WORK_DIR}" && zip -r -X "${XPI_PATH}" . > /dev/null )

echo "Done: ${XPI_PATH}"

# --- optional AMO signing ---
if [[ "${SIGN}" -eq 1 ]]; then
  if ! command -v web-ext > /dev/null 2>&1; then
    echo "Error: web-ext not found. Install with: npm install -g web-ext" >&2
    exit 1
  fi
  if [[ -z "${WEB_EXT_API_KEY:-}" || -z "${WEB_EXT_API_SECRET:-}" ]]; then
    echo "Error: WEB_EXT_API_KEY and WEB_EXT_API_SECRET must be set in the environment." >&2
    echo "Get credentials at https://addons.mozilla.org/developers/api/key/" >&2
    exit 1
  fi

  echo "Signing via Mozilla AMO (unlisted)..."
  # web-ext sign reads WEB_EXT_API_KEY / WEB_EXT_API_SECRET automatically.
  # It writes <id>-<version>.xpi; rename it to SearchBlocker.xpi below.
  web-ext sign \
    --source-dir "${WORK_DIR}" \
    --artifacts-dir "${OUTPUT_DIR}" \
    --channel unlisted \
    --api-key "${WEB_EXT_API_KEY}" \
    --api-secret "${WEB_EXT_API_SECRET}"

  # web-ext writes <id>-<version>.xpi; rename it to the stable name.
  SIGNED_XPI="$(find "${OUTPUT_DIR}" -maxdepth 1 -name '*.xpi' \
    -not -name 'SearchBlocker.xpi' -printf '%T@ %p\n' | sort -rn | head -1 | cut -d' ' -f2-)"
  if [[ -n "${SIGNED_XPI}" ]]; then
    rm -f "${XPI_PATH}"
    mv -f "${SIGNED_XPI}" "${XPI_PATH}"
    echo "Done: ${XPI_PATH} (signed)"
  else
    echo "Error: signed .xpi not found in ${OUTPUT_DIR}" >&2
    exit 1
  fi
fi
