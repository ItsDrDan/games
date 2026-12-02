/* ===== Chemistry Professor Hub, receiver version 9 (2026-12-01) =====
 * Appended to Code.gs of "ItsDrDan Game Stats Receiver". The old doGet was renamed doGetLegacy_ (kept, unused).
 * Also in Code.gs: HEADERS gained 'inst' (11th column) and doPost stores clean_(r.inst, 12).
 *
 *   GET ?days=N[&inst=X]          summary (same JSON as before) + slipsBy (slips by course/game/mode) + insts (answers per instructor tag)
 *   GET ?cube=1&days=N[&inst=X]   [day, game, course, mode, answers, wrong] rows (the hub's per-day charts)
 *   GET ?reports=1                students' "Report a problem" counts by game, question and reason (no notes: notes stay in the sheet)
 *   GET ?items=1 …                unchanged (per-question stats)
 *   add &fresh=1 to skip the saved copy.
 *
 * Speed: every answer is saved in CacheService for 15 minutes, and warmHubCache (time trigger, every 10 minutes)
 * rebuilds the ranges the hub opens with, so pages almost never wait for the sheet.
 * Weekly email: weeklyDigest (time trigger, Mondays about 7 am) mails the owner a one-page summary with links.
 * Run setupHubTriggers once from the editor (it asks the owner to Allow the trigger and email permissions).
 * cleanupBossBlanks(true) = dry run; cleanupBossBlanks(false) backs up 'events', then blanks the correct cell of old
 * Final Boss Boss Battle rows whose question was left blank (pick empty in 'items'), so they stop counting as misses.
 * No names, emails or student IDs exist in these tabs, and nothing here returns students' typed notes. */
const HUB_TZ = 'America/Los_Angeles';
const HUB_CACHE_SEC = 900;
const HUB_DIGEST_TO = '';            // empty = the script owner's address
const HUB_URL = 'https://itsdrdan.github.io/games/stats.html';

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.items) return itemsResponse_(e);
  const kind = p.cube ? 'cube' : p.reports ? 'reports' : 'sum';
  const days = Math.min(Math.max(Number(p.days) || (kind === 'cube' ? 30 : 7), 1), 120);
  const inst = String(p.inst || '').replace(/[^a-z0-9_-]/gi, '').slice(0, 12).toLowerCase();
  const key = hubKey_(kind, days, inst);
  if (!p.fresh) { const hit = hubCacheGet_(key); if (hit) return hubJson_(hit); }
  const text = JSON.stringify(hubBuild_(kind, days, inst, kind === 'reports' ? null : hubValues_()));
  hubCachePut_(key, text);
  return hubJson_(text);
}

function hubJson_(text) { return ContentService.createTextOutput(text).setMimeType(ContentService.MimeType.JSON); }
/* read the events tab once and work out each row's time and day once (formatDate is the slow part) */
function hubValues_() {
  const vals = sheet_().getDataRange().getValues(), out = [], cut = Date.now() - 121 * 864e5;
  let lastDayKey = '', lastDay = '';
  for (let i = 1; i < vals.length; i++) {
    const r = vals[i], t = r[0] instanceof Date ? r[0].getTime() : new Date(r[0]).getTime();
    if (!(t >= cut)) continue;
    const dk = Math.floor((t - 8 * 36e5) / 36e5);   // same Pacific hour → same day; only call formatDate when the hour changes
    if (dk !== lastDayKey) { lastDayKey = dk; lastDay = Utilities.formatDate(new Date(t), HUB_TZ, 'yyyy-MM-dd'); }
    out.push([t, lastDay, r[1], r[2], r[3], r[4], r[5], r[7], r[9], String(r[10] || '')]);
  }
  return out;
}
function hubBuild_(kind, days, inst, values) {
  if (kind === 'cube') return {generated: new Date().toISOString(), days, inst, cube: hubCube_(values, days, inst)};
  if (kind === 'reports') return hubReports_();
  return hubSummary_(values, days, inst);
}

const HUB_GAVE = {blank: 1, revealed: 1, 'gave-up': 1};
/* the summary: same numbers as the old doGet, plus slipsBy and insts (v11: plus gave = misses that were blank or answer shown) */
function hubSummary_(values, days, instF) {
  const since = Date.now() - days * 864e5;
  const byTopic = {}, byGame = {}, byDay = {}, sessions = {}, bySlip = {}, slipsBy = {}, insts = {};
  let answers = 0, correct = 0;
  for (const r of values) {
    const time = r[0], day = r[1], game = r[2], course = r[3], mode = r[4], topic = r[5], ok = r[6], session = r[7], slip = r[8], ins = r[9];
    if (!(time >= since)) continue;
    if (ok !== '' && ok !== null) insts[ins] = (insts[ins] || 0) + 1;
    if (instF && ins !== instF) continue;
    byGame[game] = byGame[game] || {game, answers: 0, wrong: 0, gave: 0, sessions: {}};
    byDay[day] = byDay[day] || {day, answers: 0, wrong: 0};
    if (session) { byGame[game].sessions[session] = 1; sessions[session] = 1; }
    if (ok === '' || ok === null) continue;
    const tk = [game, course, mode, topic].join('|');
    byTopic[tk] = byTopic[tk] || {game, course, mode, topic, answers: 0, wrong: 0, gave: 0};
    const w = Number(ok) === 0 ? 1 : 0;
    byTopic[tk].answers++; byTopic[tk].wrong += w;
    byGame[game].answers++; byGame[game].wrong += w;
    byDay[day].answers++; byDay[day].wrong += w;
    answers++; correct += 1 - w;
    if (w && HUB_GAVE[slip]) { byTopic[tk].gave++; byGame[game].gave++; }   // v11: left blank, tapped Show answer or gave up (not a real try)
    if (slip) {
      bySlip[slip] = (bySlip[slip] || 0) + 1;
      const sk = [course, game, mode, slip].join('|');
      slipsBy[sk] = slipsBy[sk] || {course, game, mode, slip, n: 0}; slipsBy[sk].n++;
    }
  }
  return {
    generated: new Date().toISOString(), days, inst: instF,
    totals: {answers, correct, sessions: Object.keys(sessions).length},
    games: Object.values(byGame).map(g => ({game: g.game, answers: g.answers, wrong: g.wrong, gave: g.gave, sessions: Object.keys(g.sessions).length}))
      .sort((a, b) => b.answers - a.answers),
    topics: Object.values(byTopic).sort((a, b) => b.wrong - a.wrong),
    slips: Object.entries(bySlip).map(([slip, n]) => ({slip, n})).sort((a, b) => b.n - a.n),
    slipsBy: Object.values(slipsBy).sort((a, b) => b.n - a.n),
    insts: Object.entries(insts).map(([inst, n]) => ({inst, n})).sort((a, b) => b.n - a.n),
    daily: Object.values(byDay).sort((a, b) => a.day < b.day ? -1 : 1)
  };
}

function hubCube_(values, days, instF) {
  const since = Date.now() - days * 864e5, agg = {};
  for (const r of values) {
    const time = r[0], ok = r[6];
    if (!(time >= since) || ok === '' || ok === null) continue;
    if (instF && r[9] !== instF) continue;
    const k = [r[1], r[2], r[3], r[4]].join('\u0001');
    const a = agg[k] || (agg[k] = [0, 0]);
    a[0]++; if (Number(ok) === 0) a[1]++;
  }
  return Object.keys(agg).sort().map(k => k.split('\u0001').concat(agg[k]));
}

/* students' "Report a problem" counts; the notes they typed are NOT returned (they stay in the sheet) */
function hubReports_() {
  const sh = feedbackSheet_('Question reports', ['Time', 'Game', 'Question ID', 'Reason', 'Note', 'Status']);
  const rows = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 6).getValues() : [], agg = {};
  for (const [t, game, qid, reason, , status] of rows) {
    if (!qid) continue;
    const k = [game, qid, reason].join('|');
    const a = agg[k] || (agg[k] = {game: String(game), qid: String(qid), reason: String(reason || 'Other'), n: 0, open: 0, last: ''});
    a.n++; if (!status || String(status).toLowerCase() === 'new') a.open++;
    const d = t instanceof Date ? t.toISOString() : String(t); if (d > a.last) a.last = d;
  }
  return {generated: new Date().toISOString(), reports: Object.values(agg).sort((a, b) => b.n - a.n)};
}

/* ---------- saved copies (CacheService keeps 100 KB per key, so long answers are split) ---------- */
function hubKey_(kind, days, inst) { return 'hub9|' + kind + '|' + days + '|' + (inst || ''); }
function hubCachePut_(key, text) {
  try {
    const c = CacheService.getScriptCache(), parts = {}, size = 40000, n = Math.max(1, Math.ceil(text.length / size));
    for (let i = 0; i < n; i++) parts[key + '#' + i] = text.slice(i * size, (i + 1) * size);
    parts[key + '#n'] = String(n);
    c.putAll(parts, HUB_CACHE_SEC);
  } catch (err) {}
}
function hubCacheGet_(key) {
  try {
    const c = CacheService.getScriptCache(), n = Number(c.get(key + '#n'));
    if (!n) return null;
    const ks = []; for (let i = 0; i < n; i++) ks.push(key + '#' + i);
    const got = c.getAll(ks); let s = '';
    for (const k of ks) { if (got[k] == null) return null; s += got[k]; }
    return s;
  } catch (err) { return null; }
}

/* time trigger: rebuild what the hub opens with, reading the sheet once */
function warmHubCache() {
  const values = hubValues_(), recent = hubSummary_(values, 120, '');
  const insts = [''].concat(recent.insts.map(x => x.inst).filter(x => x).slice(0, 4));
  for (const inst of insts) {
    for (const d of [1, 2, 7, 14, 30, 60, 120]) hubCachePut_(hubKey_('sum', d, inst), JSON.stringify(hubSummary_(values, d, inst)));
    for (const d of [1, 7, 30, 120]) hubCachePut_(hubKey_('cube', d, inst), JSON.stringify({generated: new Date().toISOString(), days: d, inst, cube: hubCube_(values, d, inst)}));
  }
  hubCachePut_(hubKey_('reports', 7, ''), JSON.stringify(hubReports_()));
}

/* ---------- weekly email ---------- */
function weeklyDigest() {
  const values = hubValues_(), now = hubSummary_(values, 7, ''), two = hubSummary_(values, 14, ''), month = hubSummary_(values, 30, '');
  MailApp.sendEmail({to: HUB_DIGEST_TO || Session.getEffectiveUser().getEmail(), subject: 'Chemistry Professor Hub: last 7 days (' + Utilities.formatDate(new Date(), HUB_TZ, 'MMM d') + ')', htmlBody: hubDigestHtml_(now, two, month)});
}
/* v12: the email body, separate so it can be previewed without sending (hubDigestPreview). Chapters and SLOs come from the
   HubRules block at the end of Code.gs (a copy of games/data/chapters.js and topicnames.js); without it they are left out. */
function hubDigestHtml_(now, two, month) {
  const R = typeof CHAPTERS !== 'undefined' ? CHAPTERS : null, N = typeof HUBNAMES !== 'undefined' ? HUBNAMES : null;
  const gv = t => t.gave || 0, tries = t => t.answers - gv(t), rmiss = t => tries(t) > 0 ? Math.max(0, Math.min(1, (t.wrong - gv(t)) / tries(t))) : 0;
  const cname = c => /^\d/.test(c) ? 'CHEM ' + c : c === 'CHEM' || c === '—' ? 'Not set' : c, courseOf = t => String(t.course || '—').replace(/^CHEM\s*/, '') || '—';
  const tname = t => N ? N.cleanTopic(t.game, t.topic) : t.topic, gname = g => N ? N.gname(g) : g;
  const by = (s) => { const o = {}; s.topics.forEach(t => { const c = courseOf(t); const a = o[c] || (o[c] = {answers: 0, wrong: 0, gave: 0, topics: []}); a.answers += t.answers; a.wrong += t.wrong; a.gave += gv(t); a.topics.push(t); }); return o; };
  const cur = by(now), all = by(two), mon = by(month), esc = s => String(s).replace(/[&<>"]/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[ch]));
  const group = (ts, keyOf) => { const o = {}; ts.forEach(t => { [].concat(keyOf(t)).forEach(k => { if (!k) return; const a = o[k] || (o[k] = {answers: 0, wrong: 0, gave: 0}); a.answers += t.answers; a.wrong += t.wrong; a.gave += gv(t); }); }); return o; };
  const courses = Object.keys(cur).filter(c => cur[c].answers >= 10).sort((a, b) => cur[b].answers - cur[a].answers);
  let html = '<div style="font-family:Arial,sans-serif;max-width:640px;color:#222"><div style="background:#8D191B;color:#fff;padding:10px 14px;border-radius:8px 8px 0 0"><b>Chemistry Professor Hub</b> · last 7 days</div><div style="border:1px solid #e2dcdc;border-top:4px solid #A80000;padding:12px 14px;border-radius:0 0 8px 8px">';
  html += '<p><b>' + now.totals.answers.toLocaleString() + '</b> questions answered · <b>' + (now.totals.answers ? Math.round(100 * now.totals.correct / now.totals.answers) : 0) + '%</b> right on the first try · ' + now.totals.sessions + ' study sessions.</p>';
  if (!courses.length) html += '<p>No class had 10 or more answers this week.</p>';
  for (const c of courses) {
    const a = cur[c], r = 1 - a.wrong / a.answers, prevA = all[c] ? all[c].answers - a.answers : 0, prevW = all[c] ? all[c].wrong - a.wrong : 0;
    const chg = prevA >= 200 && prevA * 10 >= a.answers ? Math.round(100 * (r - (1 - prevW / prevA))) : null;
    const top = a.topics.filter(t => tries(t) >= 10).sort((x, y) => rmiss(y) - rmiss(x) || tries(y) - tries(x)).slice(0, 5);
    html += '<h3 style="color:#8D191B;margin:16px 0 4px">' + esc(cname(c)) + ': ' + Math.round(100 * r) + '% first try' + (chg == null ? '' : chg === 0 ? ' <span style="color:#666">(no change)</span>' : ' <span style="color:' + (chg > 0 ? '#1f8a5b' : '#c9302c') + '">(' + (chg > 0 ? '▲' : '▼') + Math.abs(chg) + ' pts)</span>') + ' · ' + a.answers + ' answers</h3>';
    /* chapters and outcomes: the last 30 days, so a quiet week still has enough tries */
    if (R && mon[c]) {
      const ts = mon[c].topics, lines = [];
      if (R.bookOf(c)) {
        const ch = group(ts, t => R.chapterOf({course: c, game: t.game, mode: t.mode, topic: t.topic}) || null);
        const ranked = Object.keys(ch).map(k => ({k: +k, ...ch[k]})).filter(x => tries(x) >= 20).sort((x, y) => rmiss(y) - rmiss(x)).slice(0, 2);
        if (ranked.length) lines.push('<b>Chapters to review</b> (30 days, lowest right on the first try): ' + ranked.map(x => '<a href="' + HUB_URL + '?days=30&course=' + encodeURIComponent(c) + '&ch=' + x.k + '" style="color:#8D191B">' + esc(R.chapterName(c, x.k)) + '</a> ' + Math.round(100 * (1 - rmiss(x))) + '% right of ' + tries(x).toLocaleString()).join('; '));
      }
      if (R.SLOS && R.SLOS[c]) {
        const sl = group(ts, t => R.sloOf({course: c, game: t.game, mode: t.mode, topic: t.topic}).map(String));
        const parts = R.SLOS[c].map((txt, i) => { const o = sl[String(i + 1)]; return o && tries(o) >= 20 ? {n: i + 1, right: 1 - rmiss(o), t: tries(o)} : null; }).filter(Boolean);
        if (parts.length) { const lo = parts.reduce((m, x) => x.right < m.right ? x : m);
          lines.push('<b>Learning outcomes</b> (30 days, right on the first try): ' + parts.map(x => (x === lo && parts.length > 1 ? '<b>' : '') + 'SLO ' + x.n + ' ' + Math.round(100 * x.right) + '%' + (x === lo && parts.length > 1 ? '</b>' : '')).join(' · ') +
            (parts.length > 1 ? '<br><span style="color:#666">Lowest: SLO ' + lo.n + ', ' + esc(R.SLOS[c][lo.n - 1]) + '</span>' : '')); }
      }
      if (lines.length) html += '<p style="margin:4px 0 6px;line-height:1.5">' + lines.join('<br>') + '</p>';
    }
    html += top.length ? '<p style="margin:6px 0 0"><b>Topics to review</b> (this week, lowest % right, 10+ real tries):</p><ol style="margin:4px 0 0 18px;padding:0">' + top.map(t => '<li>' + esc(tname(t) || '(no topic)') + ' <span style="color:#666">· ' + esc(gname(t.game)) + ' · ' + Math.round(100 * (1 - rmiss(t))) + '% right of ' + tries(t) + (gv(t) ? ' (+' + gv(t) + ' blank or shown)' : '') + '</span></li>').join('') + '</ol>' : '<p style="color:#666">No topic had 10+ tries yet.</p>';
    html += '<p style="margin:6px 0"><a href="' + HUB_URL + '?days=7&course=' + encodeURIComponent(c) + '">Open ' + esc(cname(c)) + ' in the hub</a></p>';
  }
  html += '<p style="margin-top:16px"><a href="' + HUB_URL + '?days=7&tab=questions" style="background:#A80000;color:#fff;padding:8px 14px;border-radius:999px;text-decoration:none">See the questions with the lowest % right</a></p>';
  html += '<p style="color:#888;font-size:12px">Anonymous practice data from the study games: no names or student IDs. Class headlines count every answer (blank or Show answer = a miss); chapter, outcome and topic percents count real tries, with blank or shown answers listed separately. Chapters and outcomes follow itsdrdan.github.io/games/sorting.html. Sent by the ItsDrDan Game Stats Receiver every Monday.</p></div></div>';
  return html;
}
/* run from the editor to check the email without sending it: logs its size and the class headings */
function hubDigestPreview() {
  const values = hubValues_(), html = hubDigestHtml_(hubSummary_(values, 7, ''), hubSummary_(values, 14, ''), hubSummary_(values, 30, ''));
  const heads = (html.match(/<h3[^>]*>[^<]*/g) || []).map(h => h.replace(/<h3[^>]*>/, ''));
  Logger.log('Digest preview: ' + html.length + ' characters; rules loaded: ' + (typeof CHAPTERS !== 'undefined') + '; classes: ' + heads.join(' | ') + '; chapter lines: ' + (html.match(/Chapters to review/g) || []).length + '; SLO lines: ' + (html.match(/Learning outcomes/g) || []).length);
  return html;
}

/* run once from the editor: refresh the saved copies every 10 minutes, email the summary on Mondays */
function setupHubTriggers() {
  ScriptApp.getProjectTriggers().filter(t => ['warmHubCache', 'weeklyDigest'].includes(t.getHandlerFunction())).forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('warmHubCache').timeBased().everyMinutes(10).create();
  ScriptApp.newTrigger('weeklyDigest').timeBased().onWeekDay(ScriptApp.WeekDay.MONDAY).atHour(7).inTimezone(HUB_TZ).create();
  warmHubCache();
  return 'Triggers set: warmHubCache every 10 min, weeklyDigest Mondays about 7 am.';
}

/* one-time cleanup (2026-12-01): Boss Battle questions left blank at submit were sent as misses before Final Boss 5b5daf0.
   Pairs each Final Boss Boss Battle row in 'events' with its row in 'items' (same session, same batch, same order) and,
   where the items row has no pick, blanks the events 'correct' cell so the row stops counting. dryRun = true only counts. */
function cleanupBossBlanks(dryRun) {
  if (dryRun === undefined) dryRun = true;
  const sh = sheet_(), ev = sh.getDataRange().getValues(), it = itemsSheet_().getDataRange().getValues();
  const ih = it[0].map(h => String(h).toLowerCase()), col = n => ih.indexOf(n);
  const iT = Math.max(0, col('time')), iG = col('game'), iP = col('pick'), iM = col('mode'), iS = col('session');
  if (iG < 0 || iP < 0 || iM < 0 || iS < 0) return 'Stopped: the items tab headers are not what this expects (' + ih.join(', ') + ').';
  /* every Final Boss Boss Battle answer writes one events row and one items row, in the same order; pair them per session,
     and only where both lists are the same length and each pair is within 60 s (otherwise skip that session) */
  const items = {}, evs = {};
  for (let r = 1; r < it.length; r++) if (it[r][iG] === 'finalboss' && it[r][iM] === 'Boss Battle') (items[it[r][iS]] = items[it[r][iS]] || []).push([new Date(it[r][iT]).getTime(), it[r][iP]]);
  for (let r = 1; r < ev.length; r++) if (ev[r][1] === 'finalboss' && ev[r][3] === 'Boss Battle') (evs[ev[r][7]] = evs[ev[r][7]] || []).push([new Date(ev[r][0]).getTime(), ev[r][5], r + 1]);
  const blankRows = []; let skipped = 0, paired = 0;
  for (const s in evs) {
    const a = evs[s], b = items[s] || [];
    if (a.length !== b.length || a.some((x, i) => Math.abs(x[0] - b[i][0]) > 60000)) { skipped++; continue; }
    paired += a.length;
    a.forEach((x, i) => { if ((b[i][1] === '' || b[i][1] === null) && x[1] !== '' && Number(x[1]) === 0) blankRows.push(x[2]); });
  }
  const info = paired + ' Boss Battle answers paired, ' + skipped + ' sessions skipped (rows did not line up)';
  if (dryRun) return 'Dry run: ' + blankRows.length + ' rows would change from missed to blank. ' + info + '.';
  const ss = SpreadsheetApp.openById(SHEET_ID), name = 'events backup ' + Utilities.formatDate(new Date(), HUB_TZ, 'yyyy-MM-dd HHmm') + ' bossblanks';
  sh.copyTo(ss).setName(name);
  const cCol = HEADERS.indexOf('correct') + 1, sCol = HEADERS.indexOf('slip') + 1;
  blankRows.forEach(row => { sh.getRange(row, cCol).setValue(''); sh.getRange(row, sCol).setValue('blank'); });
  return 'Backed up to "' + name + '", then blanked ' + blankRows.length + ' Boss Battle rows. ' + info + '.';
}
