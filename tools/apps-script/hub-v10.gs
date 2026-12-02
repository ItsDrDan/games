/* ===== Chemistry Professor Hub, receiver version 10 (2026-12-01) =====
 * Appended to Code.gs after the version 9 block. Also changed in Code.gs:
 *   - ITEMS_HEADERS gained 'course', 'inst' (columns 12-13) and logItems_ stores clean_(r.course, 4), clean_(r.inst, 12)
 *   - the v9 doGet sends ?items=1 (without rows=1) to hubItemsResponse_ and ?terms=1 to hubTermsResponse_
 *
 *   GET ?items=1&game=G&days=N[&course=C][&inst=X]  per-question summary, now filterable by class and instructor.
 *       Older rows have no course: Final Boss / FBX ids (3B-90, fb-3B-0090) give it, Lab Practical is 3A, TEAS and
 *       MCAT are their own; other old rows are kept in every class (they can't be told apart).
 *   GET ?terms=1   answers, misses and gave (blank or shown; v11) per term (Fall / Spring / Summer) from the archive summaries + the live sheet.
 *
 * archiveOldRows (monthly trigger): rows older than 150 days move from 'events' and 'items' to a separate
 * spreadsheet "ItsDrDan Game Stats archive" (made on first run, id kept in Script Properties), after their counts are
 * added to the 'term summaries' tab, so the live sheet stays small and fast and old terms can still be compared.
 * checkMiskeys (daily trigger): emails the owner when a multiple-choice question (10+ answers in 30 days) has a wrong
 * choice picked more often than the key; each question is mentioned once (remembered in Script Properties).
 * No names, emails or student IDs exist in these tabs. */
const HUB_ARCHIVE_DAYS = 150;

/* ---------- question stats by class / instructor ---------- */
function hubItemCourse_(game, item) {
  const m = /^(?:final\.)?(?:fb-)?(1A|1B|3A|3B|28A|28B)-\d+$/.exec(String(item));
  if (m) return m[1];
  if (game === 'labpractical') return '3A';
  if (game === 'teas') return 'TEAS';
  if (game === 'mcat') return 'MCAT';
  return '';
}
function hubItemsResponse_(p) {
  const game = String(p.game || 'mcat').slice(0, 40), days = Math.min(Math.max(Number(p.days) || 365, 1), 3650);
  const course = String(p.course || '').replace(/^CHEM\s*/i, '').slice(0, 4), inst = String(p.inst || '').toLowerCase().slice(0, 12);
  const key = 'hub10|items|' + game + '|' + days + '|' + course + '|' + inst;
  if (!p.fresh) { const hit = hubCacheGet_(key); if (hit) return hubJson_(hit); }
  const sh = itemsSheet_(), values = sh.getDataRange().getValues(), head = values[0].map(h => String(h).toLowerCase());
  const cC = head.indexOf('course'), cI = head.indexOf('inst'), since = Date.now() - days * 864e5, agg = {};
  for (let r = 1; r < values.length; r++) {
    const [t, g, item, ver, k, pick, ok, , session] = values[r];
    if (g !== game || !(new Date(t).getTime() >= since)) continue;
    if (course) { const rc = (cC >= 0 && values[r][cC]) || hubItemCourse_(g, item); if (rc && rc !== course) continue; }
    if (inst && (cI < 0 || String(values[r][cI] || '') !== inst)) continue;
    const ak = item + '|' + ver;
    const a = agg[ak] || (agg[ak] = {item, ver, key: k, n: 0, correct: 0, picks: [0, 0, 0, 0], sessions: {}});
    a.n++; if (Number(ok) === 1) a.correct++;
    if (pick !== '' && pick >= 0 && pick <= 3) a.picks[pick]++;
    if (session) a.sessions[session] = 1;
  }
  const items = Object.values(agg).map(a => ({item: a.item, ver: a.ver, key: a.key, n: a.n, correct: a.correct, picks: a.picks, sessions: Object.keys(a.sessions).length}));
  const text = JSON.stringify({generated: new Date().toISOString(), game, days, course, inst, items});
  hubCachePut_(key, text);
  return hubJson_(text);
}

/* ---------- terms ---------- */
function hubTerm_(t) {
  const d = new Date(t), y = d.getFullYear(), m = d.getMonth() + 1;
  return (m <= 5 ? 'Spring ' : m <= 7 ? 'Summer ' : 'Fall ') + y;
}
function hubTermSheet_() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sh = ss.getSheetByName('term summaries');
  if (!sh) { sh = ss.insertSheet('term summaries'); sh.appendRow(['term', 'game', 'course', 'mode', 'topic', 'answers', 'wrong', 'added', 'gave']); sh.setFrozenRows(1); }
  if (sh.getMaxColumns() < 9) sh.insertColumnsAfter(sh.getMaxColumns(), 9 - sh.getMaxColumns());
  if (sh.getRange(1, 9).getValue() !== 'gave') sh.getRange(1, 9).setValue('gave');   // v11: answers left blank or shown
  return sh;
}
function hubTermsResponse_(p) {
  const key = 'hub11|terms';
  if (!p.fresh) { const hit = hubCacheGet_(key); if (hit) return hubJson_(hit); }
  const agg = {};
  const add = (term, game, course, mode, topic, n, w, g) => {
    const k = [term, game, course, mode, topic].join('|');
    const a = agg[k] || (agg[k] = {term, game, course, mode, topic, answers: 0, wrong: 0, gave: 0});
    a.answers += n; a.wrong += w; a.gave += g || 0;
  };
  const ts = hubTermSheet_();
  if (ts.getLastRow() > 1) ts.getRange(2, 1, ts.getLastRow() - 1, 9).getValues().forEach(r => add(r[0], r[1], r[2], r[3], r[4], Number(r[5]) || 0, Number(r[6]) || 0, Number(r[8]) || 0));   // v11: column 9 = blank or shown
  for (const r of sheet_().getDataRange().getValues().slice(1)) {
    const ok = r[5]; if (ok === '' || ok === null) continue;
    const w = Number(ok) === 0 ? 1 : 0;
    add(hubTerm_(r[0]), r[1], r[2], r[3], r[4], 1, w, w && HUB_GAVE[String(r[9] || '')] ? 1 : 0);
  }
  const text = JSON.stringify({generated: new Date().toISOString(), topics: Object.values(agg)});
  hubCachePut_(key, text);
  return hubJson_(text);
}

/* ---------- monthly archive ---------- */
function hubArchiveBook_() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty('ARCHIVE_ID'), ss = null;
  if (id) { try { ss = SpreadsheetApp.openById(id); } catch (err) { ss = null; } }
  if (!ss) { ss = SpreadsheetApp.create('ItsDrDan Game Stats archive'); props.setProperty('ARCHIVE_ID', ss.getId()); }
  return ss;
}
/* rows are appended in time order, so the old ones are a block at the top; only that leading block moves */
function hubOldBlock_(values, cutoff) {
  let k = 0;
  for (let r = 1; r < values.length; r++) { const t = new Date(values[r][0]).getTime(); if (t < cutoff) k = r; else break; }
  return k;   // number of data rows (2..k+1) to move
}
function archiveOldRows(dryRun) {
  dryRun = dryRun === true;   // a time trigger passes an event object, which must not count as a dry run
  const cutoff = Date.now() - HUB_ARCHIVE_DAYS * 864e5;
  const ev = sheet_(), it = itemsSheet_();
  const evVals = ev.getDataRange().getValues(), itVals = it.getDataRange().getValues();
  const kE = hubOldBlock_(evVals, cutoff), kI = hubOldBlock_(itVals, cutoff);
  const msg = kE + ' events rows and ' + kI + ' items rows are older than ' + HUB_ARCHIVE_DAYS + ' days';
  if (dryRun || (!kE && !kI)) return (dryRun ? 'Dry run: ' : 'Nothing to move: ') + msg + '.';
  const book = hubArchiveBook_();
  const tab = (name, head) => { let s = book.getSheetByName(name); if (!s) { s = book.insertSheet(name); s.appendRow(head); s.setFrozenRows(1); } return s; };
  if (kE) {
    /* rows already counted by a run that timed out before deleting them are moved again but not counted twice */
    const props = PropertiesService.getScriptProperties(), summed = Number(props.getProperty('ARCHIVE_SUMMED_TO') || 0);
    const rows = evVals.slice(1, kE + 1), agg = {};
    rows.forEach(r => { const ok = r[5]; if (ok === '' || ok === null || new Date(r[0]).getTime() <= summed) return; const k = [hubTerm_(r[0]), r[1], r[2], r[3], r[4]].join('\u0001'); const a = agg[k] || (agg[k] = [0, 0, 0]); a[0]++; if (Number(ok) === 0) { a[1]++; if (HUB_GAVE[String(r[9] || '')]) a[2]++; } });
    const ts = hubTermSheet_(), now = new Date(), sum = Object.keys(agg).map(k => k.split('\u0001').concat([agg[k][0], agg[k][1], now, agg[k][2]]));
    if (sum.length) ts.getRange(ts.getLastRow() + 1, 1, sum.length, 9).setValues(sum);
    props.setProperty('ARCHIVE_SUMMED_TO', String(Math.max(summed, new Date(rows[rows.length - 1][0]).getTime())));
    const a = tab('events', evVals[0]); a.getRange(a.getLastRow() + 1, 1, rows.length, evVals[0].length).setValues(rows);
    ev.deleteRows(2, kE);
  }
  if (kI) {
    const rows = itVals.slice(1, kI + 1), a = tab('items', itVals[0]);
    a.getRange(a.getLastRow() + 1, 1, rows.length, itVals[0].length).setValues(rows);
    it.deleteRows(2, kI);
  }
  CacheService.getScriptCache().remove('hub11|terms#n');
  return 'Moved ' + msg + ' to "' + book.getName() + '" (' + book.getUrl() + ').';
}

/* ---------- daily mis-key alert ---------- */
function checkMiskeys(dryRun) {
  dryRun = dryRun === true;
  const values = itemsSheet_().getDataRange().getValues(), since = Date.now() - 30 * 864e5, agg = {};
  for (let r = 1; r < values.length; r++) {
    const [t, g, item, ver, key, pick, ok] = values[r];
    if (ver === 'out1' || ver === 'lp1' || key === '' || key === null || !(new Date(t).getTime() >= since)) continue;
    const k = g + '|' + item + '|' + ver;
    const a = agg[k] || (agg[k] = {g, item, ver, key: Number(key), n: 0, picks: [0, 0, 0, 0]});
    a.n++; if (pick !== '' && pick >= 0 && pick <= 3) a.picks[pick]++;
  }
  const props = PropertiesService.getScriptProperties(), sent = JSON.parse(props.getProperty('MISKEY_SENT') || '{}'), fresh = [];
  for (const k in agg) {
    const a = agg[k]; if (a.n < 10 || a.key > 3 || sent[k]) continue;
    const kp = a.picks[a.key], wrong = a.picks.map((p, i) => i === a.key ? -1 : p), top = Math.max(...wrong);
    if (top >= 3 && top > kp) { fresh.push(Object.assign(a, {top: wrong.indexOf(top), topN: top, keyN: kp})); sent[k] = new Date().toISOString().slice(0, 10); }
  }
  if (!fresh.length) return 'No new questions to check.';
  if (dryRun) return 'Dry run: would email ' + fresh.length + ' question(s): ' + fresh.map(a => a.g + ' ' + a.item + ' (choice ' + (a.top + 1) + ' ' + a.topN + ' vs key ' + a.keyN + ' of ' + a.n + ')').join('; ');
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[ch]));
  let html = '<div style="font-family:Arial,sans-serif;max-width:640px;color:#222"><div style="background:#8D191B;color:#fff;padding:10px 14px;border-radius:8px 8px 0 0"><b>Chemistry Professor Hub</b> · questions to check</div><div style="border:1px solid #e2dcdc;border-top:4px solid #A80000;padding:12px 14px;border-radius:0 0 8px 8px">';
  html += '<p>In the last 30 days students picked a wrong choice more often than the key on ' + fresh.length + ' question' + (fresh.length > 1 ? 's' : '') + '. The key or the wording may be off.</p><ul>';
  fresh.forEach(a => { html += '<li><b>' + esc(a.item) + '</b> (' + esc(a.g) + '): choice ' + (a.top + 1) + ' picked ' + a.topN + ' times, the key (choice ' + (a.key + 1) + ') ' + a.keyN + ' times, out of ' + a.n + ' answers. <a href="' + HUB_URL + '?tab=questions&game=' + encodeURIComponent(a.g) + '&days=30">Open in the hub</a></li>'; });
  html += '</ul><p style="color:#888;font-size:12px">Each question is mentioned once. Choices are numbered in the bank’s order. Sent by the ItsDrDan Game Stats Receiver.</p></div></div>';
  MailApp.sendEmail({to: HUB_DIGEST_TO || Session.getEffectiveUser().getEmail(), subject: 'Chemistry Professor Hub: ' + fresh.length + ' question' + (fresh.length > 1 ? 's' : '') + ' to check', htmlBody: html});
  props.setProperty('MISKEY_SENT', JSON.stringify(sent));
  return 'Emailed ' + fresh.length + ' question(s) to check.';
}

/* run once: adds the monthly archive and the daily key check to the version 9 triggers */
function setupHubTriggersV10() {
  ScriptApp.getProjectTriggers().filter(t => ['archiveOldRows', 'checkMiskeys'].includes(t.getHandlerFunction())).forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('archiveOldRows').timeBased().onMonthDay(1).atHour(3).inTimezone(HUB_TZ).create();
  ScriptApp.newTrigger('checkMiskeys').timeBased().everyDays(1).atHour(6).inTimezone(HUB_TZ).create();
  return 'Triggers set: archiveOldRows on the 1st of each month about 3 am, checkMiskeys daily about 6 am.';
}
function setupHubTriggersV10AndLog() { console.log(setupHubTriggersV10()); }
function archiveDryRun() { console.log(archiveOldRows(true)); }
function checkMiskeysDryRun() { console.log(checkMiskeys(true)); }
