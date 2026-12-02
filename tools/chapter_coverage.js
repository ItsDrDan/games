/* How much of the stats data data/chapters.js can place in a chapter, and what it can't.
   node tools/chapter_coverage.js summary.json   (summary.json = the receiver's ?days=120 output) */
const C = require('../data/chapters.js'), d = require(require('path').resolve(process.argv[2]));
const by = {}, miss = {};
for (const x of d.topics) { const c = x.course; if (!C.bookOf(c)) continue; const n = C.chapterOf(x), o = by[c] || (by[c] = { all: 0, ok: 0, ch: {} });
  o.all += x.answers; if (n) { o.ok += x.answers; o.ch[n] = (o.ch[n] || 0) + x.answers; } else { const k = c + ' ' + x.game + ' | ' + x.topic.split(' · ')[0]; miss[k] = (miss[k] || 0) + x.answers; } }
for (const [c, o] of Object.entries(by)) { console.log(`${c}: ${Math.round(100 * o.ok / o.all)}% of ${o.all} answers placed`); console.log('   ' + Object.entries(o.ch).map(([n, a]) => C.chapterName(c, +n).slice(0, 28) + ' ' + a).join(' | ')); }
console.log('\nNot placed (most answers first):'); Object.entries(miss).sort((a, b) => b[1] - a[1]).slice(0, 40).forEach(([k, n]) => console.log(n, k));
