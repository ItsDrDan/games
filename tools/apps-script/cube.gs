/* ---------- Teacher Hub "Over time" cube (added 2026-12-01) ----------
 * ?cube=1&days=30 → {"generated":…, "days":30, "cube":[[day, game, course, mode, answers, wrong], …]}
 * Read-only: reads the 'events' tab through sheet_(), counts like doGet's topics (blank correct skipped,
 * wrong = correct 0), days in America/Los_Angeles like doGet. No names or IDs exist in the sheet.
 * Installed by appending this to Code.gs and adding this as the first line of doGet:
 *   if (e && e.parameter && e.parameter.cube) return cubeResponse_(e);
 */
function cubeResponse_(e) {
  const days = Math.min(Math.max(Number(e && e.parameter && e.parameter.days) || 30, 1), 120);
  const since = Date.now() - days * 864e5;
  const values = sheet_().getDataRange().getValues().slice(1);
  const agg = {};
  for (const [t, game, course, mode, , ok] of values) {
    const time = new Date(t).getTime();
    if (!(time >= since) || ok === '' || ok === null) continue;
    const day = Utilities.formatDate(new Date(time), 'America/Los_Angeles', 'yyyy-MM-dd');
    const k = [day, game, course, mode].join('\u0001');
    const a = agg[k] || (agg[k] = [0, 0]);
    a[0]++; if (Number(ok) === 0) a[1]++;
  }
  const cube = Object.keys(agg).sort().map(k => k.split('\u0001').concat(agg[k]));
  return ContentService.createTextOutput(JSON.stringify({generated: new Date().toISOString(), days, cube}))
    .setMimeType(ContentService.MimeType.JSON);
}
