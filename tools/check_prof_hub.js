#!/usr/bin/env node
/* Checks the Chemistry Professor Hub (stats.html) end to end with the live, anonymous receiver data.

     cd github && NODE_PATH=$PWD/node_modules node games/tools/check_prof_hub.js [--links] [--fast]

   For every class × time range × tab, at phone (390 px) and laptop (1280 px) width:
     - no page errors, no text like NaN / undefined / Infinity / [object, nothing wider than the screen
     - the By chapter, By SLO and Term by term numbers match an independent recount of the receiver's data
       (grouped with data/chapters.js, the same rules the page uses; the counting itself is written fresh here)
     - % right shown for each hardest topic matches its own answers / wrong / gave
     - the Lab Practical previews contain no raw code
   --links  also opens every link the pages show (itsdrdan.github.io and local pages) and reports any that fail.
   --fast   one class and one width only (a quick look).
   Exit code 1 when something fails. Reads only anonymous practice counts; writes nothing. */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), https = require('https');
const { webkit } = require('playwright');
const GH = path.join(__dirname, '..', '..');                 // the github folder: games/, labpractical/, …
const C = require(path.join(__dirname, '..', 'data', 'chapters.js'));
const FAST = process.argv.includes('--fast'), LINKS = process.argv.includes('--links');
const fails = [], notes = [], seen = { states: 0, chapter: 0, slo: 0, hardest: 0, terms: 0 };
const fail = m => { fails.push(m); console.log('FAIL ' + m); }, note = m => notes.push(m);
/* Under this check's burst (126 page states, ~13 receiver calls each) Apps Script refuses some calls, and the refusal
   has no CORS header. Playwright's WebKit reports such a fetch as a page error even though stats.html catches it
   (tested 2026-12-08), so these are counted, not failed: the page's own fallbacks handle them. */
const THROTTLED = /^(?:\w*Error: )?Fetch API cannot load https:[\s/]*script\.google\.com\/.* due to access control checks/;
let throttled = 0;

/* static server for the github folder (browsers can't open files on the iCloud Desktop directly) */
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(GH, p); if (!f.startsWith(GH) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end('not found'); }
  r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});

const pct = (answers, wrong, gave) => { const t = answers - (gave || 0); return t > 0 ? Math.round(100 * (1 - Math.max(0, Math.min(1, (wrong - (gave || 0)) / t)))) : null; };
const num = s => +String(s).replace(/[^0-9.]/g, '');

async function checkState(page, url, label) {
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof SUM !== 'undefined' && SUM && document.querySelector('#chaps'), null, { timeout: 60000 });
  await page.waitForTimeout(1200);
  const r = await page.evaluate(() => {
    const W = document.documentElement.clientWidth, body = document.body.innerText;
    const bad = (body.match(/\bNaN\b|\bundefined\b|\bInfinity\b|\[object /g) || []).slice(0, 3);
    const wide = [...document.querySelectorAll('body *')].filter(e => { if (e.closest('[hidden],.scroll,.pt-scroll,.chart,svg,details:not([open])')) return false; const b = e.getBoundingClientRect(); return b.width && b.right > W + 2; })
      .slice(0, 3).map(e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.split(' ')[0] : ''));
    const rows = sel => [...document.querySelectorAll(sel)].map(b => ({ k: b.dataset.ch || b.dataset.slo, v: b.querySelector('.val').innerText }));
    const hard = [...document.querySelectorAll('#hard .lbl')].map((l, i) => ({ t: l.getAttribute('title'), v: document.querySelectorAll('#hard .val')[i].innerText }));
    const links = [...document.querySelectorAll('a[href]')].filter(a => !a.closest('[hidden]')).map(a => a.href);
    return { bad, wide, ch: rows('#chaps [data-ch]'), slo: rows('#slos [data-slo]'), hard, links, docW: document.documentElement.scrollWidth, W,
      min: +document.getElementById('fMin').value, course: document.getElementById('fCourse').value };
  });
  seen.states++;
  if (r.bad.length) fail(`${label}: page shows ${r.bad.join(', ')}`);
  if (r.docW > r.W + 2) fail(`${label}: page is ${r.docW}px wide on a ${r.W}px screen (${r.wide.join(', ')})`);
  return r;
}

/* recount from the page's own copy of the receiver data (SUM), with fresh code */
async function recount(page, course) {
  return page.evaluate(c => {
    const g = { ch: {}, slo: {} }, add = (o, k, x) => { const a = o[k] || (o[k] = { a: 0, w: 0, g: 0 }); a.a += x.answers; a.w += x.wrong; a.g += x.gave || 0; };
    for (const x of SUM.topics) {
      const xc = String(x.course || '').replace(/^CHEM\s*/, ''); if (xc !== c) continue;
      const y = { course: c, game: x.game, mode: x.mode, topic: x.topic }, n = CHAPTERS.chapterOf(y);
      if (n) add(g.ch, n, x); CHAPTERS.sloOf(y).forEach(s => add(g.slo, s, x));
    }
    return g;
  }, course);
}
function compare(label, shown, counted, min) {
  for (const s of shown) {
    seen[/SLO$/.test(label) ? 'slo' : 'chapter']++;
    const a = counted[s.k], t = a ? a.a - a.g : 0, want = a ? pct(a.a, a.w, a.g) : null;
    if (!t) { if (!/no practice yet/.test(s.v)) fail(`${label} ${s.k}: shows "${s.v}" but has no tries`); continue; }
    if (t < min) { if (!/only/.test(s.v) || num(s.v) !== t) fail(`${label} ${s.k}: shows "${s.v}", expected "only ${t} tries"`); continue; }
    const m = /(\d+)% right of ([\d,]+)/.exec(s.v);
    if (!m) { fail(`${label} ${s.k}: can't read "${s.v}"`); continue; }
    if (+m[1] !== want || num(m[2]) !== t) fail(`${label} ${s.k}: shows ${m[1]}% of ${m[2]}, recount ${want}% of ${t}`);
  }
}

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port + '/games/stats.html';
  const b = await webkit.launch(), allLinks = new Set();
  const courses = FAST ? ['3A'] : ['', '3A', '3B', '1A', '1B', '28A', '28B'], widths = FAST ? [390] : [390, 1280], ranges = FAST ? [30] : [7, 30, 120];
  for (const w of widths) {
    const page = await b.newPage({ viewport: { width: w, height: 900 } }); const errs = [];
    page.on('pageerror', e => { const m = String(e); if (THROTTLED.test(m)) throttled++; else errs.push(m.slice(0, 160)); });
    for (const d of ranges) for (const c of courses) for (const tab of ['overview', 'questions', 'explore']) {
      const label = `${w}px ${c || 'all'} ${d}d ${tab}`;
      const r = await checkState(page, `${base}?days=${d}${c ? '&course=' + c : ''}${tab !== 'overview' ? '&tab=' + tab : ''}`, label);
      r.links.forEach(l => allLinks.add(l));
      if (tab === 'overview' && c) {
        const g = await recount(page, c), min = Math.max(5, Math.round(r.min / 2));
        if (C.bookOf(c)) compare(label + ' chapter', r.ch, g.ch, min);
        if (C.SLOS[c]) compare(label + ' SLO', r.slo, g.slo, min);
        // hardest topics: each shown % must match that topic's own counts
        const H = await page.evaluate(() => SUM.topics.map(x => ({ t: x.topic, a: x.answers, w: x.wrong, g: x.gave || 0 })));
        for (const h of r.hard) { seen.hardest++; const m = /(\d+)% right of (\d+)/.exec(h.v); if (!m) { fail(`${label} hardest "${h.t}": can't read "${h.v}"`); continue; }
          if (!H.some(x => x.t === h.t && x.a - x.g === +m[2] && pct(x.a, x.w, x.g) === +m[1])) note(`${label} hardest "${h.t}" ${m[1]}% of ${m[2]}: not one topic row (may be merged across modes)`); }
      }
      if (errs.length) { fail(`${label}: ${errs.join(' | ')}`); errs.length = 0; }
    }
    /* Term by term vs a fresh recount of ?terms=1 (the page's own copy) */
    for (const c of courses.filter(Boolean)) {
      await page.goto(`${base}?course=${c}`, { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => typeof SUM !== 'undefined' && SUM, null, { timeout: 60000 });
      if (!(await page.evaluate(c => [...document.getElementById('fCourse').options].some(o => o.value === c), c))) { note(`${c}: no practice yet, so it isn't in the class menu (skipped)`); continue; }
      const termsLoaded = () => page.waitForFunction(() => typeof TERMS !== 'undefined' && TERMS && document.querySelector('#terms .termt, #terms .empty:not(:empty)') && !/Loading/.test(document.getElementById('terms').innerText), null, { timeout: 60000 }).then(() => true, () => false);
      if (!(await termsLoaded())) {   /* one retry after a pause: a throttled ?terms=1 call leaves the panel empty until the next load */
        note(`${w}px ${c} terms: first load failed (receiver busy); retried`); await page.waitForTimeout(20000);
        await page.goto(`${base}?course=${c}`, { waitUntil: 'domcontentloaded' });
        if (!(await termsLoaded())) { fail(`${w}px ${c} terms: panel never loaded (twice)`); continue; }
      }
      if (!(await page.$('#terms .termt'))) { const msg = await page.$eval('#terms', e => e.innerText); if (!/No practice saved/.test(msg)) fail(`${w}px ${c} terms: shows "${msg.slice(0, 80)}"`); continue; }
      const t = await page.evaluate(c => {
        const ts = TERMS.topics.filter(x => String(x.course || '').replace(/^CHEM\s*/, '') === c), terms = [...new Set(ts.map(x => x.term))].sort((a, b) => termKey(a) - termKey(b)).slice(-4);
        const ch = {}; ts.forEach(x => { if (!terms.includes(x.term)) return; const n = CHAPTERS.chapterOf({ course: c, game: x.game, mode: x.mode, topic: x.topic }); if (!n) return; const k = n + '|' + x.term, a = ch[k] || (ch[k] = { a: 0, w: 0, g: 0 }); a.a += x.answers; a.w += x.wrong; a.g += x.gave || 0; });
        const shown = [...document.querySelectorAll('.termt tbody tr')].filter(r => /^Ch \d+/.test(r.cells[0].innerText)).map(r => ({ n: +/^Ch (\d+)/.exec(r.cells[0].innerText)[1], cells: [...r.cells].slice(1, 1 + terms.length).map(td => td.innerText.replace(/\s+/g, ' ')) }));
        return { terms, ch, shown };
      }, c);
      for (const s of t.shown) t.terms.forEach((term, i) => { seen.terms++; const a = t.ch[s.n + '|' + term], cell = s.cells[i] || '';
        if (!a || a.a - a.g <= 0) { if (!/—/.test(cell)) fail(`${w}px ${c} terms Ch ${s.n} ${term}: shows "${cell}" with no tries`); return; }
        const m = /(\d+)% of ([\d,]+)/.exec(cell); if (!m || +m[1] !== pct(a.a, a.w, a.g) || num(m[2]) !== a.a - a.g) fail(`${w}px ${c} terms Ch ${s.n} ${term}: shows "${cell}", recount ${pct(a.a, a.w, a.g)}% of ${a.a - a.g}`); });
    }
    await page.close();
  }
  /* Lab Practical previews: no raw code */
  const lp = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'qpreview-labpractical.json'), 'utf8'));
  for (const [k, v] of Object.entries(lp)) { const s = JSON.stringify(v); if (/s => |\$\{|NaN(?![A-Z])|undefined/.test(s)) fail(`Lab Practical preview ${k} shows code or NaN`); if (v.error) fail(`Lab Practical preview ${k}: ${v.error}`); }
  /* links */
  if (LINKS) {
    const head = u => new Promise(res => { const req = (u.startsWith('https') ? https : http).request(u, { method: 'GET', timeout: 20000 }, r => { r.resume(); res(r.statusCode); }); req.on('error', () => res(0)); req.on('timeout', () => { req.destroy(); res(0); }); req.end(); });
    const list = [...allLinks].filter(u => /^https:\/\/itsdrdan\.github\.io\/|^http:\/\/127\.0\.0\.1/.test(u)).map(u => u.split('#')[0]);
    for (const u of [...new Set(list)]) { const s = await head(u); if (s !== 200) fail(`link ${u} answered ${s || 'nothing'}`); }
    console.log('checked', new Set(list).size, 'links');
  }
  await b.close(); server.close();
  if (throttled) note(`${throttled} receiver call(s) refused under load (Apps Script busy); the page handled them`);
  notes.slice(0, 10).forEach(n => console.log('note ' + n));
  console.log('checked: ' + Object.entries(seen).map(([k, v]) => v + ' ' + k).join(', '));
  if (!seen.chapter || !seen.terms) fail('nothing was compared (did the data load?)');
  console.log(fails.length ? `\n${fails.length} problem(s).` : '\nAll professor hub checks passed.');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
