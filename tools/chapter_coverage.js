/* How much of the stats data data/chapters.js can place in a chapter, and what it can't.
   node tools/chapter_coverage.js summary.json   (summary.json = the receiver's ?days=120 output)
   add --list to print every topic with its chapter and outcomes (to spot a topic in the wrong place) */
const C = require('../data/chapters.js'), d = require(require('path').resolve(process.argv[2]));
const by = {}, miss = {};
for (const x of d.topics) { const c = x.course; if (!C.bookOf(c)) continue; const n = C.chapterOf(x), o = by[c] || (by[c] = { all: 0, ok: 0, ch: {} });
  o.all += x.answers; if (n) { o.ok += x.answers; o.ch[n] = (o.ch[n] || 0) + x.answers; } else { const k = c + ' ' + x.game + ' | ' + x.topic.split(' · ')[0]; miss[k] = (miss[k] || 0) + x.answers; } }
for (const [c, o] of Object.entries(by)) { console.log(`${c}: ${Math.round(100 * o.ok / o.all)}% of ${o.all} answers placed`); console.log('   ' + Object.entries(o.ch).map(([n, a]) => C.chapterName(c, +n).slice(0, 28) + ' ' + a).join(' | ')); }
console.log('\nNot placed (most answers first):'); Object.entries(miss).sort((a, b) => b[1] - a[1]).slice(0, 40).forEach(([k, n]) => console.log(n, k));
if (process.argv.includes('--list')) {
  console.log('\nEvery topic → chapter · outcomes (answers)');
  const rows = d.topics.filter(x => C.bookOf(x.course) || (C.SLOS && C.SLOS[x.course])).map(x => [x.course, C.chapterOf(x), (C.sloOf ? C.sloOf(x) : []).join(','), x.answers, x.game, x.topic]);
  rows.sort((a, b) => a[0].localeCompare(b[0]) || a[1] - b[1] || b[3] - a[3]).forEach(r => console.log(`${r[0]}  ch ${String(r[1]).padStart(2)}  slo ${r[2].padEnd(5)} ${String(r[3]).padStart(5)}  ${r[4]} | ${r[5]}`));
}
