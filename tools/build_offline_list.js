#!/usr/bin/env node
/* Writes data/offline.json: for every game in data/hub.js, the site files "Save for offline" should save
   (pictures, sounds, scripts, data, pages), read from each game's local clone next to this repo (git ls-files),
   plus its practice bank in questionbank/, and a "shared" list saved with every course (games/brand, track.js,
   the question bank loader). Entries starting with "/" are site addresses; the rest are inside the game's folder.
   Games also save files they load on first open, so a slightly old list only means a few pictures wait for
   the next online visit. Rerun after adding art to a game:
     ~/.local/node/bin/node games/tools/build_offline_list.js */
const fs = require('fs'), path = require('path'), {execFileSync} = require('child_process');
const GAMES = path.join(__dirname, '..'), ROOT = path.join(GAMES, '..');
global.window = {};
require(path.join(GAMES, 'data/hub.js'));
const D = window.HUB_DATA;
const KEEP = /\.(html?|js|mjs|css|json|png|svg|webp|jpe?g|gif|ico|mp3|wav|ogg|woff2?)$/i;
const SKIP = /^(tools|tests?|docs?|node_modules|scratch|drafts?|src)\/|(^|\/)\.|(^|\/)(package(-lock)?|meta)\.json$|\/?sw\.js$|(^|\/)(README|CLAUDE)|(^|\/)(keys?|answer-?keys?|private|instructor)\/|(^|\/)(report|stats|teacher)\.html$/i;
/* sites with their own offline script (sw.js) save themselves; the app leaves them alone */
const OWN_WORKER = new Set(['finalexam', 'MCAT', 'teas', 'virtualpractical']);
const MAX = 4 * 1024 * 1024;
const out = {};
for (const g of D.games.concat(D.merged || [])) {
  const m = /^https:\/\/itsdrdan\.github\.io\/([^/]+)\//.exec(g.url || '');
  if (!m || out[m[1]] || OWN_WORKER.has(m[1])) continue;
  const repo = m[1], dir = path.join(ROOT, repo);
  if (!fs.existsSync(path.join(dir, '.git'))) { console.warn('no local clone, skipped:', repo); continue; }
  const files = execFileSync('git', ['-C', dir, 'ls-files'], {encoding: 'utf8'}).split('\n')
    .filter(f => f && KEEP.test(f) && !SKIP.test(f))
    .filter(f => { try { return fs.statSync(path.join(dir, f)).size <= MAX; } catch { return false; } })
    .map(f => f.replace(/(^|\/)index\.html$/, '$1'))
    .sort();
  out[repo] = files;
}
/* the banks each game practices from (questionbank/bank/<repo>-practice.json and any it names), as site addresses */
const QB = path.join(ROOT, 'questionbank');
for (const repo of Object.keys(out)) {
  const names = new Set([repo + '-practice']);
  /* banks a game asks for by name: QB.get({banks: ['redox', 'reactions']}) */
  for (const f of out[repo].filter(f => f === '' || /\.(html?|js)$/.test(f))) {
    let text = ''; try { text = fs.readFileSync(path.join(ROOT, repo, f || 'index.html'), 'utf8'); } catch { continue; }
    for (const m of text.matchAll(/banks\s*:\s*\[([^\]]*)\]/g)) for (const q of m[1].matchAll(/['"]([\w-]+)['"]/g)) names.add(q[1]);
  }
  for (const b of names) if (fs.existsSync(path.join(QB, 'bank', b + '.json'))) out[repo].push('/questionbank/bank/' + b + '.json');
}
/* Bond Voyage! plays the textbook's reaction animations (Watch It Happen); the page and the scripts it loads, stamps included */
if (out.organicreactions) try {
  const page = fs.readFileSync(path.join(ROOT, 'textbook/anim.html'), 'utf8');
  out.organicreactions.push('/textbook/anim.html', ...[...page.matchAll(/src="(js\/[^"]+)"/g)].map(m => '/textbook/' + m[1]));
} catch { console.warn('no textbook/anim.html, animations skipped'); }
/* games with a Watch It Happen button (brand/watch.v1.js, data-watch="..."): the animation page of each book they show, and its scripts */
const WATCH_BOOK = {};
for (const m of fs.readFileSync(path.join(GAMES, 'brand/watch.v1.js'), 'utf8').matchAll(/\['(\w+)', '[^']*', '[^']*', ([AB])\]/g)) WATCH_BOOK[m[1]] = m[2] === 'A' ? 'CHEM3Atextbook' : 'textbook';
for (const repo of Object.keys(out)) {
  let ids = null; try { ids = /watch\.v1\.js" data-watch="([^"]+)"/.exec(fs.readFileSync(path.join(ROOT, repo, 'index.html'), 'utf8')); } catch { continue; }
  if (!ids) continue;
  for (const book of new Set(ids[1].split(/\s+/).map(s => s.split(':')[0]).map(id => { if (!WATCH_BOOK[id]) throw new Error(repo + ': unknown animation ' + id); return WATCH_BOOK[id]; }))) {
    const page = fs.readFileSync(path.join(ROOT, book, 'anim.html'), 'utf8');
    out[repo].push('/' + book + '/anim.html', ...[...page.matchAll(/<script src="([^"]+)"/g)].map(m => new URL(m[1], 'https://itsdrdan.github.io/' + book + '/')).map(u => u.pathname + u.search));
  }
}
/* saved with every course: the shared brand files, Study Hub tally, question bank loader and its small tables */
const ls = (dir, re) => execFileSync('git', ['-C', dir, 'ls-files'], {encoding: 'utf8'}).split('\n').filter(f => f && re.test(f) && !SKIP.test(f));
const shared = [
  ...ls(GAMES, /^brand\/.*\.(js|css|png|svg|webp)$/).filter(f => !/demo|test/i.test(f)).map(f => '/games/' + f),
  '/games/track.js',
  ...ls(QB, /^(qb\.js|whys\.js|index\.json|skills\.json|data\/.*\.json)$/).map(f => '/questionbank/' + f)
];
/* the Study Hub's own pictures and data, saved once a week by app.js even if no course is saved */
const hub = ['/games/', '/games/progress.html', ...ls(GAMES, /^(assets\/.*\.(png|svg|webp)|data\/.*\.(js|json))$/).filter(f => f !== 'data/offline.json').map(f => '/games/' + f)];
const n = Object.values(out).reduce((a, f) => a + f.length, 0) + shared.length + hub.length;
fs.writeFileSync(path.join(GAMES, 'data/offline.json'), JSON.stringify({built: new Date().toISOString().slice(0, 10), hub, shared, repos: out}) + '\n');
console.log(`data/offline.json: ${Object.keys(out).length} games + ${shared.length} shared + ${hub.length} hub, ${n} files`);
