#!/usr/bin/env node
/* Keeps the hub's CHEM 3A calendar in step with the one copy in syllabus/chem3a/weeks.js.
   Checks data/now.js (PLAN_3A) row by row: Sunday dates, week numbers, Skill Checks, exams.
   Walks every day of the term to be sure each has a plan whose five picks exist in the question bank.
   --write also rebuilds the 3A part of data/syllabus.json (weeks only, no dates).
     ~/.local/node/bin/node tools/sync-3a-weeks.js [--write] */
const fs = require('fs'), path = require('path'), vm = require('vm');
const HUB = path.join(__dirname, '..'), ROOT = path.join(HUB, '..'), bad = [];
const ctx = {window: {}}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'syllabus/chem3a/weeks.js'), 'utf8'), ctx);
vm.runInContext(fs.readFileSync(path.join(HUB, 'data/now.js'), 'utf8'), ctx);
vm.runInContext(fs.readFileSync(path.join(HUB, 'data/hub.js'), 'utf8'), ctx);
const W = ctx.WEEKS, P = ctx.window.HUB_PLAN_3A, courses = ctx.window.HUB_DATA.courses;
/* 1. same weeks */
const rows = P.filter(r => r.week || r.brk);
W.forEach((w, i) => {
  const r = rows[i]; if (!r) return bad.push(`week ${w.w || 'break'}: no row in now.js`);
  if (r.from !== w.d) bad.push(`week ${w.w || 'break'}: now.js starts ${r.from}, weeks.js ${w.d}`);
  if (w.brk) { if (!r.brk) bad.push(`${w.d}: break is missing in now.js`); return; }
  if (r.week !== w.w) bad.push(`${w.d}: now.js says week ${r.week}, weeks.js ${w.w}`);
  const sc = w.ev.find(e => e[0] === 'sc'), m = sc && sc[1].match(/#(\d+): (.+)$/);
  if (!!m !== !!r.check || (m && (r.check.n !== m[1] || r.check.topic !== m[2]))) bad.push(`week ${w.w}: Skill Check differs (${sc && sc[1]} / ${JSON.stringify(r.check)})`);
});
if (rows.length !== W.length) bad.push(`now.js has ${rows.length} rows, weeks.js ${W.length}`);
/* the next exam named in each row */
const exam = w => (w.ev || []).map(e => (e[1].match(/^Exam #(\d)/) || (/Final Exam/.test(e[1]) ? [0, 'final'] : []))[1]).find(Boolean);
W.forEach((w, i) => { if (w.brk) return; const n = W.slice(i).map(exam).find(Boolean); if (rows[i] && rows[i].next !== n) bad.push(`week ${w.w}: next exam ${rows[i].next}, weeks.js ${n}`); });
/* 2. every planned pick has enough questions */
const bankDir = path.join(ROOT, 'questionbank/bank'), all = fs.readdirSync(bankDir).flatMap(f => JSON.parse(fs.readFileSync(path.join(bankDir, f), 'utf8')));
const count = (cid, a) => a.gen ? 99 : all.filter(q => (q.courses || []).includes(cid) && (q.chapters || []).includes(cid + '-' + a.ch) && ['mc', 'number', 'text', 'reaction'].includes(q.type) && (!a.diff || a.diff.includes(q.difficulty)) && a.skills.some(s => q.skill === s || (s.endsWith('.') && q.skill.startsWith(s)))).length;
const seen = new Map(); let days = 0;
for (let d = new Date(2026, 11, 24, 12); d < new Date(2027, 7, 1); d.setDate(d.getDate() + 1)) {
  days++;
  for (const [cid, n] of Object.entries(ctx.window.HUB_NOW_FOR(d))) {
    const five = n.daily.mix.reduce((t, g) => t + g.n, 0); if (five !== 5) bad.push(`${cid} ${n.updated}: ${five} questions`);
    for (const g of n.daily.mix) for (const a of g.pool) {
      const k = cid + JSON.stringify(a); if (seen.has(k)) continue;
      if (!courses.find(c => c.id === cid).chapters.some(c => c.id === a.ch)) bad.push(`${cid}: no chapter ${a.ch}`);
      for (const s of a.skills || []) if (!all.some(q => q.skill === s || (s.endsWith('.') && q.skill.startsWith(s)))) bad.push(`no question has the skill ${s}`);
      const c = count(cid, a); seen.set(k, c); if (c < (a.diff ? 1 : 10)) bad.push(`${cid} ${k}: only ${c} questions`);
    }
  }
}
/* 3. data/syllabus.json, 3A part */
const f = path.join(HUB, 'data/syllabus.json'), S = JSON.parse(fs.readFileSync(f, 'utf8')), first = W[0].d.split('-').map(Number), last = W[W.length - 1].d.split('-').map(Number);
const us = (d, n) => { const x = new Date(d[0], d[1] - 1, d[2] + n); return String(x.getMonth() + 1).padStart(2, '0') + '/' + String(x.getDate()).padStart(2, '0') + '/' + x.getFullYear(); };
const want = {term: '2027SP', title: 'Introductory General Chemistry', section: 'CHEM 3A', url: 'https://itsdrdan.github.io/syllabus/chem3a/', start: us(first, 1), end: us(last, 5),
  weeks: W.filter(w => !w.brk).map(w => ({week: w.w, lecture: w.lec, lab: w.lab, events: w.ev.map(e => { const sc = e[1].match(/^Skill Check #(\d+): (.+)$/), id = exam({ev: [e]}); return sc ? {type: 'check', id: sc[1], topic: sc[2]} : id ? {type: 'exam', id} : null; }).filter(Boolean)}))};
if (JSON.stringify(S.courses['3A']) !== JSON.stringify(want)) {
  if (process.argv.includes('--write')) { S.courses['3A'] = want; const raw = fs.readFileSync(f, 'utf8'), ind = (raw.match(/^\{\n( +)/) || [])[1]; fs.writeFileSync(f, JSON.stringify(S, null, ind ? ind.length : undefined) + (raw.endsWith('\n') ? '\n' : '')); console.log('data/syllabus.json: 3A rebuilt'); }
  else bad.push('data/syllabus.json: the 3A weeks are out of date (run with --write)');
}
bad.forEach(b => console.log('✗ ' + b));
console.log(bad.length ? `${bad.length} problem(s)` : `✓ now.js matches weeks.js; ${days} days checked, ${seen.size} question sets, smallest has ${Math.min(...seen.values())} questions`);
process.exit(bad.length ? 1 : 0);
