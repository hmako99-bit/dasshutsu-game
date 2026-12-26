#!/bin/bash
# src の中で実行すると、1つ上の index.html を作り直す
cd "$(dirname "$0")"
{ cat head.html; echo '<script>'; echo "if(!window.THREE)document.getElementById('load').textContent='3Dを よみこめませんでした。インターネットを たしかめて、ひらきなおしてね。';else{"; echo 'try{'; cat engine.js rooms.js game.js stage4.js stage5.js stage6.js boot.js; echo "}catch(e){document.getElementById('load').textContent='この きかいでは 3Dを うつせませんでした。';console.error(e)}}"; echo '</script></body></html>'; } > ../index.html
