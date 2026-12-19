/* One-time cleanup (2026-12-18): automated review bots played the live games without ?preview=1 and sent
   test answers on 2026-12-17 and 2026-12-18 (winter break; real traffic those days was a handful of answers).
   Removes rows in 'events' (and their matching 'items' rows, by session) that are ALL of:
     - dated on one of the days in TESTROW_DAYS (Pacific time),
     - source 'direct' (opened straight, not from Canvas, the Study Hub or an embed),
     - no class code (inst blank).
   Paste this whole file at the end of Code.gs in the receiver editor, save, then:
     1. Run cleanupTestRowsDryRun   -> read the log: counts per day and game, nothing changed.
     2. Run cleanupTestRowsApply    -> copies 'events' and 'items' to backup tabs first, then deletes.
   To undo: the backup tabs hold the full tabs as they were before the delete. */
const TESTROW_DAYS = ['2026-12-17', '2026-12-18'];

function cleanupTestRowsDryRun() { const m = cleanupTestRows_(true); Logger.log(m); return m; }
function cleanupTestRowsApply() { const m = cleanupTestRows_(false); Logger.log(m); return m; }

function testRowCols_(head) {
  const h = head.map(x => String(x).trim().toLowerCase()), c = n => h.indexOf(n);
  return {time: c('time') >= 0 ? c('time') : 0, game: c('game'), source: c('source'), inst: c('inst'), session: c('session')};
}
function testRowDay_(t) {
  const d = t instanceof Date ? t : new Date(t);
  return isNaN(d.getTime()) ? '' : Utilities.formatDate(d, HUB_TZ, 'yyyy-MM-dd');
}
/* delete the given 1-based row numbers, bottom first, in contiguous blocks */
function testRowDelete_(sh, rows) {
  rows.sort((a, b) => b - a);
  let i = 0;
  while (i < rows.length) {
    let end = rows[i], start = end;
    while (i + 1 < rows.length && rows[i + 1] === start - 1) { i++; start--; }
    sh.deleteRows(start, end - start + 1);
    i++;
  }
}
function cleanupTestRows_(dryRun) {
  const days = {}; TESTROW_DAYS.forEach(d => days[d] = 1);
  const ev = sheet_(), evVals = ev.getDataRange().getValues(), ce = testRowCols_(evVals[0]);
  if (ce.game < 0 || ce.source < 0 || ce.inst < 0 || ce.session < 0)
    return 'Stopped: the events headers are not what this expects (' + evVals[0].join(', ') + ').';
  const evRows = [], sessions = {}, byDayGame = {}, kept = {};
  for (let r = 1; r < evVals.length; r++) {
    const row = evVals[r], day = testRowDay_(row[ce.time]);
    if (!days[day]) continue;
    const src = String(row[ce.source] || '').trim(), inst = String(row[ce.inst] || '').trim();
    if (src === 'direct' && inst === '') {
      evRows.push(r + 1);
      if (row[ce.session]) sessions[row[ce.session]] = 1;
      const k = day + ' ' + row[ce.game]; byDayGame[k] = (byDayGame[k] || 0) + 1;
    } else {
      const k = day + ' ' + row[ce.game] + ' (' + (src || 'no source') + (inst ? ', class ' + inst : '') + ')';
      kept[k] = (kept[k] || 0) + 1;
    }
  }
  const it = itemsSheet_(), itVals = it.getDataRange().getValues(), ci = testRowCols_(itVals[0]), itRows = [];
  if (ci.session >= 0) for (let r = 1; r < itVals.length; r++) {
    if (days[testRowDay_(itVals[r][ci.time])] && sessions[itVals[r][ci.session]]) itRows.push(r + 1);
  }
  const list = o => Object.keys(o).sort().map(k => '  ' + k + ': ' + o[k]).join('\n') || '  (none)';
  const report = 'Days: ' + TESTROW_DAYS.join(', ') + '\n' +
    'events rows to delete: ' + evRows.length + ' (from ' + Object.keys(sessions).length + ' sessions)\n' + list(byDayGame) + '\n' +
    'items rows to delete (same sessions): ' + itRows.length + '\n' +
    'Rows on those days that STAY (Canvas, Study Hub, embed, or with a class code):\n' + list(kept);
  if (dryRun) return 'DRY RUN, nothing changed.\n' + report;
  if (!evRows.length && !itRows.length) return 'Nothing to delete.\n' + report;
  const ss = SpreadsheetApp.openById(SHEET_ID), stamp = Utilities.formatDate(new Date(), HUB_TZ, 'yyyy-MM-dd HHmm');
  ev.copyTo(ss).setName('events backup ' + stamp + ' testrows');
  it.copyTo(ss).setName('items backup ' + stamp + ' testrows');
  testRowDelete_(ev, evRows);
  if (itRows.length) testRowDelete_(it, itRows);
  try { if (typeof warmHubCache === 'function') warmHubCache(); } catch (e) {}
  return 'Backed up to "events backup ' + stamp + ' testrows" and "items backup ' + stamp + ' testrows", then deleted.\n' + report;
}
