/**
 * ItsDrDan Game Stats Receiver: per-day counts by game, course and mode (2026-12-01), for the Teacher Hub's
 * Explore → "Over time" chart (games/stats.html). Read-only: it only reads the answers tab, never writes.
 *
 *   <your /exec URL>?cube=1&days=30  →  {"generated":…, "days":30, "cube":[[day, game, course, mode, answers, wrong], …]}
 *
 * day is YYYY-MM-DD in the script's time zone. "wrong" counts the same way as the summary's topics (first answer wrong).
 * No names, emails or student IDs exist in the sheet, and none are returned.
 *
 * How to install (about 3 minutes)
 *   1. Open the "ItsDrDan Game Stats Receiver" Apps Script project (itsdrdantv account).
 *   2. File + → Script, name it cube, paste this whole file.
 *   3. In doGet(e), add this as the FIRST line:   if (e && e.parameter && e.parameter.cube) return ddCubeResponse_(e);
 *   4. Deploy → Manage deployments → pencil on the current web-app deployment → Version: New version → Deploy.
 *      Editing the existing deployment keeps the same /exec URL.
 *   5. Check: <your /exec URL>?cube=1&days=7 shows {"cube":[[…]]}.
 */
var DD_CUBE_MAX_DAYS = 120;

/** The answers tab: the first tab whose header row has game, topic and correct columns. */
function ddCubeSheet_() {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var sheets = book.getSheets();
  for (var i = 0; i < sheets.length; i++) {
    var sh = sheets[i];
    if (sh.getLastRow() < 1 || sh.getLastColumn() < 3) continue;
    var head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(function (h) { return String(h).trim().toLowerCase(); });
    if (head.indexOf('game') >= 0 && head.indexOf('topic') >= 0 && head.indexOf('correct') >= 0) return {sh: sh, head: head};
  }
  return null;
}

function ddCubeCol_(head, names) {
  for (var i = 0; i < names.length; i++) { var j = head.indexOf(names[i]); if (j >= 0) return j; }
  return -1;
}

function ddCube_(days) {
  var found = ddCubeSheet_();
  if (!found || found.sh.getLastRow() < 2) return [];
  var h = found.head;
  var cT = ddCubeCol_(h, ['time', 'timestamp', 'date', 'when']), cG = h.indexOf('game'), cC = h.indexOf('course'),
      cM = h.indexOf('mode'), cOk = h.indexOf('correct');
  if (cT < 0) cT = 0;
  var width = found.sh.getLastColumn();
  var data = found.sh.getRange(2, 1, found.sh.getLastRow() - 1, width).getValues();
  var since = new Date(Date.now() - days * 864e5), tz = Session.getScriptTimeZone(), agg = {};
  for (var i = 0; i < data.length; i++) {
    var r = data[i], t = r[cT];
    if (!(t instanceof Date)) t = new Date(t);
    if (isNaN(t) || t < since) continue;
    var ok = r[cOk] === true || r[cOk] === 'TRUE' || r[cOk] === 'true';
    var k = Utilities.formatDate(t, tz, 'yyyy-MM-dd') + '\u0001' + r[cG] + '\u0001' + (cC >= 0 ? r[cC] : '') + '\u0001' + (cM >= 0 ? r[cM] : '');
    var a = agg[k] || (agg[k] = [0, 0]);
    a[0]++; if (!ok) a[1]++;
  }
  var out = [];
  for (var key in agg) { var p = key.split('\u0001'); out.push([p[0], p[1], p[2], p[3], agg[key][0], agg[key][1]]); }
  out.sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0; });
  return out;
}

function ddCubeResponse_(e) {
  var days = Math.max(1, Math.min(DD_CUBE_MAX_DAYS, Number(e.parameter.days) || 30));
  var body = {generated: new Date().toISOString(), days: days, cube: ddCube_(days)};
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
