#!/bin/bash
# build one branch's page: ./build.sh [output.html]
set -e
SRC="$(cd "$(dirname "$0")" && pwd)"; OUT="${1:-$SRC/index.html}"
{ cat "$SRC/p0_head.html"; echo '<script type="module">'; echo "const BRANCH=$(cat "$SRC/branch.json" 2>/dev/null || echo null);"; cat "$SRC/p1_core.js" "$SRC/p2_plan.js" "$SRC/p3_build.js" "$SRC/p4_interior.js" "$SRC/p5_site.js" "$SRC/p6_nav.js" "$SRC/p7_light.js" "$SRC/p75_theme.js" "$SRC/p8_plan.js" "$SRC/p9_start.js"; echo '</script>'; echo '</body>'; echo '</html>'; } > "$OUT"
wc -c "$OUT"
