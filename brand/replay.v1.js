/* ItsDrDan replay library, version 1 (ddReplay): the pieces that bring students back, written once for every game.
   Built from the working versions in Salt Mine! (J.mist spacing, streaks), Chirality Pilot! (J.skill last-10 bars, mergeJ for
   two tabs, "You can now" text) and Mole-ky Way! v1.26 (no-repeat memory shared across modes).

   <script src="https://itsdrdan.github.io/games/brand/replay.v1.js"
     onerror="var s=document.createElement('script');s.src='../games/brand/replay.v1.js';document.head.appendChild(s)"></script>
   The fallback copy loads after the page's own script, so a game makes its instance when ddReplay is there:
     let R = null;
     function rp() { if (!R && window.ddReplay) R = ddReplay.create({...}); return R; }
     addEventListener('ddreplay-ready', () => { rp(); renderMyPanel(); });
   Every call in the game stays behind `rp() &&`, so the game still works if the file never loads.

   const R = ddReplay.create({
     id: 'sigfig',                // localStorage key ddReplay.sigfig (one per game)
     scope: '3A',                 // optional: a separate record per class → ddReplay.sigfig.3A
     skills: {count: {label: 'Counting sig figs', can: 'count the sig figs in a measured number'}, ...},
                                  // or a function(skill) → {label, can}; order here = order of the bars
     slips: {leading: 'counted the zeros in front', ...},   // optional: plain words for slip codes
     onChange: () => redraw()     // optional: another tab saved something (already merged in)
   });

   1. Mistakes come back (the game owns the question; the library only keeps a key and a little data)
     R.answer(key, ok, {skill, data, slip})  → call once per question, on the FIRST try only.
         key   = a string the game can rebuild the question from (or a question "kind" it can make a new one of)
         ok    = right on the first try with no answer shown
         data  = small JSON the game wants back (optional)
       A miss saves the key, due in 18 hours. Right when it is due: comes back in 3 days. Right again: fixed (2 right
       answers clear it), with one last check-up in 7 days. A miss at any point starts it over at 18 hours.
       Returns {saved, fixed, step, checkup}.
     R.due(filter)  → due items, oldest first: [{key, skill, data, slip, rights, checkup, misses, due}]
     R.nextDue(filter) → the oldest due item or null.   R.dueCount(filter)   R.counts() → {due, waiting, fixed}
     R.isDue(key)   R.forget(key) (a key the game can no longer rebuild)

   2. 🎯 Skill bars: R.skill(skill) → {n, ok, pct, word} from the last 10 first tries.   R.skillsHTML([skills])
   3. No-repeat memory (shared by every mode, kept between visits):
     R.seen(id)  mark shown    R.age(id) → when it was last shown (0 = never)
     R.pick(list, idOf) → the item shown longest ago (never shown first; ties at random)   R.order(list, idOf)
   4. "✅ You can now…": R.roundStart(); …answers…; R.roundResult() → {n, ok, skills, slips, saved, fixed}
     R.summaryHTML({title}) → the block to show at the end of a round or lesson (empty string if nothing was answered)
   5. Day streak: R.streak() → {n, best, today}; R.streakText() → '📅 3-day streak · play today to keep it'
   Panel: R.panel(el, {skills, onReview, title}) fills el with streak, due mistakes (a quiet 🔁 Review button) and skill bars.
   R.say(text) reads text out through a polite live region.   R.reset() erases this record (wins over the other tab too).

   Two open tabs: every save reads what the other tab saved and merges (newest record per mistake, removals kept as
   tombstones, union of skill tries and play days), never a plain overwrite; the storage event merges the other tab in.
   Plain words, regular numbers, no color-only signals (bars carry "7/10 · getting there"), motion only without
   prefers-reduced-motion. Never edited once live: a change is a new file (replay.v2.js). No optional chaining, no lookbehind. */
(function (root) {
'use strict';
if (root.ddReplay) return;
var HOUR = 36e5, DAY = 864e5;
var DEFAULTS = { spacing: [18 * HOUR, 3 * DAY, 7 * DAY], clearAfter: 2, lastN: 10, recentMax: 800, mistakesMax: 80, daysMax: 400 };
var hasDoc = typeof document !== 'undefined';
var CSS = '.ddr-panel{display:grid;gap:10px;font-size:15px}' +
  '.ddr-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px}' +
  '.ddr-streak{font-weight:700}.ddr-streak small{font-weight:500;opacity:.8}' +
  '.ddr-due{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:10px 12px;border-radius:12px;border:1.5px dashed var(--line2,#c7cbe0);background:var(--card2,rgba(127,127,127,.06))}' +
  '.ddr-due b{font-weight:800}.ddr-due small{opacity:.8}' +
  '.ddr-sk-h{margin:2px 0 0;font-weight:800}.ddr-sk-h small{font-weight:500;opacity:.75}' +
  '.ddr-sk{display:grid;grid-template-columns:minmax(120px,1.2fr) minmax(80px,1fr) auto;align-items:center;gap:6px 10px;font-size:14px}' +
  '.ddr-sk i{display:block;height:10px;border-radius:6px;background:rgba(127,127,127,.18);overflow:hidden;border:1px solid rgba(127,127,127,.25)}' +
  '.ddr-sk i b{display:block;height:100%;background:var(--accent,#4b57d1);border-radius:6px}' +
  '.ddr-sk em{font-style:normal;font-size:13px;white-space:nowrap}' +
  '.ddr-sks{display:grid;gap:8px 28px}@media (min-width:900px){.ddr-sks{grid-template-columns:repeat(auto-fill,minmax(380px,1fr))}}' +
  '.ddr-sum{margin:10px 0;padding:12px 14px;border-radius:14px;border:1.5px solid var(--line2,#c7cbe0);text-align:left}' +
  '.ddr-sum p{margin:4px 0}.ddr-sum ul{margin:4px 0 4px 1.2em;padding:0}' +
  '.ddr-live{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}' +
  '@media (max-width:480px){.ddr-sk{grid-template-columns:1fr auto}.ddr-sk i{grid-column:1/-1;grid-row:2}}' +
  '@media (min-width:1400px){.ddr-panel{font-size:16px}.ddr-sk{font-size:15px}}' +
  '@media (prefers-reduced-motion:no-preference){.ddr-sk i b{transition:width .4s ease}}';
function addCSS() {
  if (!hasDoc || document.getElementById('ddr-css')) return;
  var s = document.createElement('style'); s.id = 'ddr-css'; s.textContent = CSS; (document.head || document.documentElement).appendChild(s);
}
function pad(n) { return (n < 10 ? '0' : '') + n; }
function dayStr(t) { var d = new Date(t); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function dayShift(s, n) { var p = s.split('-'); return dayStr(new Date(+p[0], +p[1] - 1, +p[2] + n, 12).getTime()); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function blank() { return { v: 1, mist: {}, gone: {}, fixed: {}, skill: {}, recent: {}, days: {}, resetAt: 0 }; }
function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
function clean(o) {   /* any stored shape → a full record */
  var b = blank(); if (!o || typeof o !== 'object') return b;
  ['mist', 'gone', 'fixed', 'skill', 'recent', 'days'].forEach(function (k) { if (o[k] && typeof o[k] === 'object' && !Array.isArray(o[k])) b[k] = o[k]; });
  b.resetAt = +o.resetAt || 0; return b;
}
/* merge two records: same answer whichever tab merges first (newest wins per item; removals win over older copies) */
function merge(a, b, lim) {
  a = clean(a); b = clean(b); lim = lim || DEFAULTS;
  var o = blank(), k, r = Math.max(a.resetAt, b.resetAt); o.resetAt = r;
  function maxMap(x, y, out) { var kk; for (kk in x) if (own(x, kk) && +x[kk] > r) out[kk] = +x[kk]; for (kk in y) if (own(y, kk) && +y[kk] > r && !(out[kk] >= +y[kk])) out[kk] = +y[kk]; }
  maxMap(a.gone, b.gone, o.gone); maxMap(a.fixed, b.fixed, o.fixed); maxMap(a.recent, b.recent, o.recent); maxMap(a.days, b.days, o.days);
  [a.mist, b.mist].forEach(function (M) {
    for (k in M) if (own(M, k)) { var m = M[k]; if (!m || +m.t <= r) continue; if (!o.mist[k] || +m.t > +o.mist[k].t) o.mist[k] = m; }
  });
  for (k in o.mist) if (own(o.mist, k) && o.gone[k] >= +o.mist[k].t) delete o.mist[k];
  var sk = {}; [a.skill, b.skill].forEach(function (S) { for (var s in S) if (own(S, s) && Array.isArray(S[s])) S[s].forEach(function (e) { if (!Array.isArray(e) || +e[0] <= r) return; (sk[s] = sk[s] || {})[e[0] + ':' + (e[1] ? 1 : 0)] = [+e[0], e[1] ? 1 : 0]; }); });
  for (k in sk) { var list = Object.keys(sk[k]).map(function (x) { return sk[k][x]; }).sort(function (p, q) { return p[0] - q[0]; }); o.skill[k] = list.slice(-lim.lastN); }
  trim(o.recent, lim.recentMax); trim(o.days, lim.daysMax); trim(o.fixed, 300);
  var g = Object.keys(o.gone), cut = Date.now() - 60 * DAY; if (g.length > 400) g.forEach(function (x) { if (o.gone[x] < cut) delete o.gone[x]; });
  var ms = Object.keys(o.mist); if (ms.length > lim.mistakesMax) ms.sort(function (p, q) { return o.mist[p].t - o.mist[q].t; }).slice(0, ms.length - lim.mistakesMax).forEach(function (x) { delete o.mist[x]; });
  return o;
}
function trim(map, max) { var ks = Object.keys(map); if (ks.length <= max) return; ks.sort(function (p, q) { return map[p] - map[q]; }).slice(0, ks.length - max).forEach(function (x) { delete map[x]; }); }
function memStore() { var m = {}; return { getItem: function (k) { return own(m, k) ? m[k] : null; }, setItem: function (k, v) { m[k] = String(v); }, removeItem: function (k) { delete m[k]; } }; }
function getStore() { try { var s = root.localStorage, t = '__ddr'; s.setItem(t, '1'); s.removeItem(t); return s; } catch (e) { return memStore(); } }

var liveEl = null;
function say(text) {
  if (!hasDoc || !text) return;
  if (!liveEl) { liveEl = document.createElement('div'); liveEl.className = 'ddr-live'; liveEl.setAttribute('aria-live', 'polite'); liveEl.setAttribute('role', 'status'); (document.body || document.documentElement).appendChild(liveEl); addCSS(); }
  liveEl.textContent = ''; setTimeout(function () { liveEl.textContent = String(text).replace(/<[^>]+>/g, ''); }, 60);
}
function waitWords(ms) {
  if (ms <= 0) return 'now';
  var h = ms / HOUR; if (h < 1) return 'in under an hour'; if (h < 30) return 'tomorrow';
  var d = Math.round(ms / DAY); return 'in ' + d + ' day' + (d === 1 ? '' : 's');
}

function create(opts) {
  opts = opts || {};
  var lim = {}; for (var dk in DEFAULTS) lim[dk] = opts[dk] != null ? opts[dk] : DEFAULTS[dk];
  var KEY = 'ddReplay.' + (opts.id || 'game') + (opts.scope ? '.' + opts.scope : '');
  var store = opts.storage || getStore(), clock = opts.now || function () { return Date.now(); };
  var lastT = 0, D = blank(), round = null, listeners = [];
  function tick() { var t = clock(); lastT = t > lastT ? t : lastT + 1; return lastT; }
  function read() { try { return clean(JSON.parse(store.getItem(KEY) || 'null')); } catch (e) { return blank(); } }
  function sync() { D = merge(D, read(), lim); if (D.resetAt > lastT) lastT = D.resetAt; }
  function save() { try { sync(); store.setItem(KEY, JSON.stringify(D)); } catch (e) {} }
  function seenMax() { var m = 0, k; for (k in D.recent) if (D.recent[k] > m) m = D.recent[k]; for (k in D.mist) if (D.mist[k].t > m) m = D.mist[k].t; return m; }
  D = read(); lastT = Math.max(lastT, seenMax());
  if (opts.onChange) listeners.push(opts.onChange);
  if (!opts.storage && root.addEventListener) root.addEventListener('storage', function (e) {
    if (e.key !== KEY) return;
    try { D = merge(D, e.newValue ? JSON.parse(e.newValue) : null, lim); } catch (err) { return; }
    listeners.forEach(function (f) { try { f(); } catch (err) {} });
  });
  function info(s) {
    var L = typeof opts.skills === 'function' ? opts.skills(s) : (opts.skills || {})[s];
    if (typeof L === 'string') L = { label: L };
    return { label: (L && L.label) || String(s || ''), can: (L && L.can) || '' };
  }
  function slipName(c) { var S = opts.slips; var t = typeof S === 'function' ? S(c) : S && S[c]; return t || ''; }
  function view(k) { var m = D.mist[k]; return { key: k, skill: m.s, data: m.d, slip: m.slip || '', rights: m.r || 0, checkup: !!m.c, misses: m.n || 1, due: m.due }; }

  var R = {
    key: KEY,
    answer: function (key, ok, o) {
      o = o || {}; key = String(key || ''); sync(); var t = tick(), now = clock(), res = { saved: false, fixed: false, step: 0, checkup: false };
      var s = o.skill || '';
      if (s) { var L = (D.skill[s] || []).concat([[t, ok ? 1 : 0]]); D.skill[s] = L.slice(-lim.lastN); }
      D.days[dayStr(now)] = D.days[dayStr(now)] || t;
      var m = key ? D.mist[key] : null;
      if (key && !ok) {
        D.mist[key] = { k: key, s: s || (m && m.s) || '', d: o.data !== undefined ? o.data : m && m.d, slip: o.slip || '', r: 0, c: 0, n: ((m && m.n) || 0) + 1, at: (m && m.at) || t, due: now + lim.spacing[0], t: t };
        res.saved = true;
      } else if (key && ok && m && m.due <= now) {
        if (m.c) { delete D.mist[key]; D.gone[key] = t; res.checkup = true; res.fixed = true; }
        else {
          m.r = (m.r || 0) + 1; m.t = t; res.step = m.r;
          if (m.r >= lim.clearAfter) { D.fixed[key] = t; m.c = 1; m.due = now + lim.spacing[Math.min(lim.spacing.length - 1, lim.clearAfter)]; res.fixed = true; }
          else m.due = now + lim.spacing[Math.min(m.r, lim.spacing.length - 1)];
        }
      }
      if (round) { round.list.push({ key: key, skill: s, ok: !!ok, slip: ok ? '' : (o.slip || '') }); if (res.saved) round.saved++; if (res.fixed && !res.checkup) round.fixed++; }
      save(); return res;
    },
    due: function (filter) {
      var now = clock(), out = [];
      for (var k in D.mist) if (own(D.mist, k) && D.mist[k].due <= now) { var v = view(k); if (!filter || filter(v)) out.push(v); }
      return out.sort(function (a, b) { return a.due - b.due; });
    },
    nextDue: function (filter) { return R.due(filter)[0] || null; },
    dueCount: function (filter) { return R.due(filter).length; },
    isDue: function (key) { var m = D.mist[key]; return !!m && m.due <= clock(); },
    mistakes: function () { return Object.keys(D.mist).map(view).sort(function (a, b) { return a.due - b.due; }); },
    counts: function () {
      var now = clock(), c = { due: 0, waiting: 0, checkups: 0, fixed: Object.keys(D.fixed).length, nextAt: 0 };
      for (var k in D.mist) if (own(D.mist, k)) { var m = D.mist[k]; if (m.due <= now) c.due++; else { if (m.c) c.checkups++; else c.waiting++; if (!c.nextAt || m.due < c.nextAt) c.nextAt = m.due; } }
      return c;
    },
    forget: function (key) { if (D.mist[key]) { delete D.mist[key]; D.gone[key] = tick(); save(); } },
    skill: function (s) {
      var L = D.skill[s] || [], ok = 0; L.forEach(function (e) { if (e[1]) ok++; });
      var n = L.length, pct = n ? Math.round(100 * ok / n) : 0;
      return { n: n, ok: ok, pct: pct, word: !n ? 'not tried yet' : n >= 5 && pct >= 80 ? '✅ mastered' : pct >= 50 ? 'getting there' : '🔁 practice' };
    },
    skillsTried: function () { return Object.keys(D.skill).filter(function (s) { return (D.skill[s] || []).length; }); },
    skillsHTML: function (list, o) {
      o = o || {}; addCSS();
      list = list || (typeof opts.skills === 'object' ? Object.keys(opts.skills) : R.skillsTried());
      if (o.triedOnly) list = list.filter(function (s) { return R.skill(s).n; });
      if (!list.length) return '<p class="ddr-sk-h">🎯 Skills <small>(your last 10 first tries)</small></p><p class="ddr-none">Answer a few questions and your skill bars show up here.</p>';
      return '<p class="ddr-sk-h">🎯 Skills <small>(your last 10 first tries)</small></p><div class="ddr-sks">' + list.map(function (s) {
        var m = R.skill(s), lab = info(s).label;
        return '<div class="ddr-sk"><span>' + esc(lab) + '</span><i role="img" aria-label="' + esc(lab + ': ' + (m.n ? m.ok + ' of ' + m.n + ' right' : 'not tried yet')) + '"><b style="width:' + m.pct + '%"></b></i><em>' + (m.n ? m.ok + '/' + m.n + ' · ' : '') + m.word + '</em></div>';
      }).join('') + '</div>';
    },
    /* no-repeat memory */
    seen: function (id) { if (id == null || id === '') return; sync(); D.recent[String(id)] = tick(); save(); },
    age: function (id) { return D.recent[String(id)] || 0; },
    order: function (list, idOf) {
      idOf = idOf || function (x) { return x; };
      var a = list.map(function (x) { return { x: x, a: R.age(idOf(x)), r: Math.random() }; });
      a.sort(function (p, q) { return p.a - q.a || p.r - q.r; }); return a.map(function (e) { return e.x; });
    },
    pick: function (list, idOf) { return list && list.length ? R.order(list, idOf)[0] : null; },
    /* day streak */
    streak: function () {
      var today = dayStr(clock()), has = function (d) { return !!D.days[d]; }, n = 0, d = has(today) ? today : dayShift(today, -1);
      while (has(d)) { n++; d = dayShift(d, -1); }
      var best = 0, run = 0, prev = null; Object.keys(D.days).sort().forEach(function (x) { run = prev && dayShift(prev, 1) === x ? run + 1 : 1; prev = x; if (run > best) best = run; });
      return { n: n, best: Math.max(best, n), today: has(today) };
    },
    streakText: function () {
      var s = R.streak();
      if (!s.n) return '📅 Play today to start a day streak';
      return '📅 ' + s.n + '-day streak · ' + (s.today ? 'played today ✅' : 'play today to keep it');
    },
    /* rounds and the "You can now" summary */
    roundStart: function (name) { round = { name: name || '', list: [], saved: 0, fixed: 0 }; },
    roundResult: function () {
      if (!round) return null;
      var by = {}, slips = {}, order = [];
      round.list.forEach(function (e) {
        var s = e.skill || ''; if (!by[s]) { by[s] = { skill: s, label: info(s).label, can: info(s).can, n: 0, ok: 0 }; order.push(s); }
        by[s].n++; if (e.ok) by[s].ok++; else if (e.slip) slips[e.slip] = (slips[e.slip] || 0) + 1;
      });
      var ok = round.list.filter(function (e) { return e.ok; }).length;
      return { name: round.name, n: round.list.length, ok: ok, skills: order.filter(function (s) { return s; }).map(function (s) { return by[s]; }), slips: slips, saved: round.saved, fixed: round.fixed };
    },
    summaryHTML: function (o) {
      o = o || {}; addCSS(); var r = R.roundResult(); if (!r || !r.n) return '';
      var good = r.skills.filter(function (s) { return s.ok === s.n || (s.n >= 3 && s.ok / s.n >= 0.8); }), more = r.skills.filter(function (s) { return good.indexOf(s) < 0; });
      var h = '<div class="ddr-sum" role="status">';
      if (o.title) h += '<p><b>' + o.title + '</b></p>';
      if (good.length) h += '<p>✅ <b>You can now:</b></p><ul>' + good.map(function (s) { return '<li>' + esc(s.can || s.label) + ' <small>(' + s.ok + ' of ' + s.n + ' right)</small></li>'; }).join('') + '</ul>';
      if (more.length) h += '<p>🔁 <b>Keep practicing:</b> ' + more.map(function (s) { return esc(s.label) + ' (' + s.ok + ' of ' + s.n + ')'; }).join(' · ') + '</p>';
      var sl = Object.keys(r.slips).map(function (c) { var w = slipName(c); return w ? esc(w) + (r.slips[c] > 1 ? ' (' + r.slips[c] + ' times)' : '') : ''; }).filter(Boolean);
      if (sl.length) h += '<p>🔎 <b>Slips to watch:</b> ' + sl.join(' · ') + '</p>';
      if (r.saved) h += '<p>📌 ' + r.saved + ' missed question' + (r.saved === 1 ? '' : 's') + ' saved. ' + (r.saved === 1 ? 'It comes' : 'They come') + ' back tomorrow in 🔁 Review.</p>';
      if (r.fixed) h += '<p>🔁 Fixed ' + r.fixed + ' old mistake' + (r.fixed === 1 ? '' : 's') + '.</p>';
      return h + '</div>';
    },
    /* the panel: streak, due mistakes, skill bars */
    panel: function (el, o) {
      if (!el) return; o = o || {}; addCSS();
      var c = R.counts(), h = '<div class="ddr-panel">' + (o.title ? '<p class="ddr-sk-h">' + o.title + '</p>' : '') + '<div class="ddr-row ddr-streak">' + R.streakText() + (R.streak().best > 1 ? ' <small>(best ' + R.streak().best + ' days)</small>' : '') + '</div>';
      if (c.due) h += '<div class="ddr-due"><span>🔁 <b>' + c.due + ' mistake' + (c.due === 1 ? '' : 's') + ' to review</b> <small>(questions you missed, back for another try)</small></span>' + (o.onReview ? '<button type="button" class="dd-btn-quiet ddr-review">🔁 Review ' + (c.due === 1 ? 'it' : 'them') + '</button>' : '') + '</div>';
      else if (c.waiting || c.checkups) h += '<div class="ddr-due"><span>🔁 ' + (c.waiting + c.checkups) + ' saved mistake' + (c.waiting + c.checkups === 1 ? '' : 's') + ' · next one comes back ' + waitWords(c.nextAt - clock()) + '</span></div>';
      h += R.skillsHTML(o.skills, { triedOnly: o.triedOnly }) + (c.fixed ? '<p class="ddr-fixed"><small>🔁 Mistakes fixed so far: ' + c.fixed + '</small></p>' : '') + '</div>';
      el.innerHTML = h;
      var b = el.querySelector('.ddr-review'); if (b && o.onReview) b.onclick = function () { o.onReview(R.nextDue(o.filter)); };
    },
    say: say,
    waitWords: waitWords,
    on: function (f) { listeners.push(f); },
    reset: function () { sync(); D = blank(); D.resetAt = tick(); round = round ? { name: round.name, list: [], saved: 0, fixed: 0 } : null; save(); },
    data: function () { return JSON.parse(JSON.stringify(D)); },
    _merge: merge
  };
  return R;
}

root.ddReplay = { create: create, merge: merge, dayStr: dayStr, version: 1, DEFAULTS: DEFAULTS };
try { if (root.dispatchEvent && typeof Event === 'function') root.dispatchEvent(new Event('ddreplay-ready')); } catch (e) {}
if (typeof module !== 'undefined' && module.exports) module.exports = root.ddReplay;
})(typeof window !== 'undefined' ? window : globalThis);
