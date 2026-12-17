// Privacy wording checks (build 8 readiness round 2): the policy must match what the app and server do.
// Run: node tests/privacy.test.js
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'privacy', 'index.html'), 'utf8');
let bad = 0;
const ok = (cond, msg) => { if (!cond) { bad++; console.log('FAIL ' + msg); } };
// Reset Progress keeps the hand log; Clear Hand Log deletes it (game/js/ui/settings.js)
ok(!/"Reset progress" in Settings removes it/.test(html), 'EN must not say Reset Progress removes the hand log');
ok(html.includes('"Reset Progress" erases') && html.includes('keeps the log of hands you played') && html.includes('"Clear Hand Log"'), 'EN Reset Progress vs Clear Hand Log');
ok(!html.includes('在「設定」中選擇「重設進度」即可從手機清除'), 'ZH must not say 重設進度 clears the hand log');
ok(html.includes('但會保留牌局記錄') && html.includes('「清除牌局記錄」'), 'ZH 重設進度 vs 清除牌局記錄');
// The 20-message cap is separate from best-effort screenshot cleanup (server/train.js pruneShots)
ok(!html.includes('last 20 feedback messages, with their screenshots'), 'EN must not tie screenshots to the 20-message cap');
ok(html.includes('best-effort basis') && html.includes('can remain until a later cleanup succeeds or you delete your server data'), 'EN screenshot cleanup is best-effort');
ok(!html.includes('最近 20 則意見及其截圖'), 'ZH must not tie screenshots to the 20-message cap');
ok(html.includes('截圖會另行盡力清理') && html.includes('直至之後的清理成功或你刪除伺服器資料'), 'ZH screenshot cleanup is best-effort');
console.log(bad ? bad + ' privacy check(s) failed' : 'privacy wording: all checks pass');
process.exit(bad ? 1 : 0);
