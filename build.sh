#!/bin/bash
set -e
cd /home/claude/house
{ cat p0_head.html; echo '<script type="module">'; cat p1_core.js p2_plan.js p3_build.js p4_interior.js p5_site.js p6_nav.js; echo '</script>'; echo '</body>'; echo '</html>'; } > index.html
wc -c index.html
