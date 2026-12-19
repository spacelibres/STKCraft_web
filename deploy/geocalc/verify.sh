#!/usr/bin/env bash
set -euo pipefail
APP_DIR=${APP_DIR:-/opt/stkcraft-geocalc}
cd "$APP_DIR/web"
# The VPS Node build omits TypeScript stripping; use the main site's installed
# tsx loader without changing the upstream workspace or dependency lockfile.
NODE_OPTIONS="--import /opt/stkscraft/node_modules/tsx/dist/loader.mjs" npm run test:scene
# GeoCalc pins a registry version with 20 tools. VPS builds also test the
# reviewed time/main extension against the exact names of all 21 tools.
if [[ -f ../time-source/src/mcp.rs ]] && grep -q '"name": "wgc_format_output"' ../time-source/src/mcp.rs && grep -q 'assert.equal(data.timeTools.length,20)' tests/integration.mjs; then
  suite=$(mktemp tests/integration-vps-XXXXXXXX.mjs)
  trap 'rm -f "$suite"' EXIT
  python3 - "$suite" <<'PY'
import sys
from pathlib import Path
src = Path("tests/integration.mjs").read_text()
previous = "assert.equal(data.timeTools.length,20);assert.equal(new Set(data.timeTools.map(tool=>tool.name)).size,20);"
if src.count(previous) != 1:
    raise SystemExit("Review changed upstream time assertions before deployment")
expected = """["delta_at", "et_to_sclk", "et_to_utc", "etcal", "format_utc", "gps_to_tai", "lsk_info", "sclk_to_et", "tai_to_gps", "tai_to_tt", "tai_to_utc", "ut1_to_utc", "utc_to_et", "utc_to_tai", "utc_to_ut1", "wgc_et_to_calendar", "wgc_et_to_gps_seconds", "wgc_format_output", "wgc_gps_seconds_to_et", "wgc_gps_seconds_to_week_tow", "wgc_week_tow_to_et"]"""
check = "assert.deepEqual(data.timeTools.map(t=>t.name).sort()," + expected + ");"
check += "assert.deepEqual(data.timeTools.find(t=>t.name==='wgc_format_output').inputSchema.required,['et','system','format']);"
Path(sys.argv[1]).write_text(src.replace(previous, check).replace("and 20 time tools", "and 21 time tools"))
PY
  node --test "$suite"
else
  npm run test:integration
fi
python3 -m unittest discover -s tests -p test_nasa_compare.py
git -C "$APP_DIR" rev-parse HEAD > "$APP_DIR/target/deployed-source.txt"
