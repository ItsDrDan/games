/* labbench.v1.js: the CHEM 3A lab practical's hands-on Virtual Lab benches, inside any study game.

   One copy of each bench lives in the lab practical (ItsDrDan/labpractical, index.html, BENCH_*). This file only shows
   it in a frame (labpractical/?bench=<id>), so a fix there reaches every game.

   Load:  <script src="https://itsdrdan.github.io/games/brand/labbench.v1.js" defer></script>
   Use:   ddBench.mount(el, 'mix', {                 draws the bench card into el (replaces what was there)
            onStep: function (ok, step) {},          after each checked step: ok = right on the first try
            onDone: function () {},                  the student finished every step of one run
            note: '...'                              the line under the title ('' for none)
          })
          ddBench.list                               [{id, title, lab, blurb}] for every bench
          ddBench.info('mix')                        one entry of that list

   Benches: density (Exp 1a), water (0a/1a), beads (2a), model (6a), gas (8a), salt (9a), mix (10a), ph (12a), titrate (12b).
   The frame sets its own height from the bench (no inner scrolling), never scrolls the game's page, and keeps the
   practical's own Beginner/Intermediate choice and Calculator. Steps also count in the practical's own stats. */
(function () {
  if (window.ddBench) return;
  var LIST = [
    { id: 'density', lab: '1a', title: 'Density by Displacement', blurb: 'Weigh a metal, add water, drop it in, find the density.' },
    { id: 'water', lab: '0a/1a', title: 'Water Density Challenge', blurb: 'Fill to a target line, weigh it, and get water\u2019s density as close as you can.' },
    { id: 'beads', lab: '2a', title: 'Fresnocitium Atomic Mass', blurb: 'Scoop, sort, weigh and count bead \u201catoms\u201d, then find the average atomic mass.' },
    { id: 'model', lab: '6a', title: 'Build a Model', blurb: 'Build the Lewis structure, then see its 3D shape.' },
    { id: 'gas', lab: '8a', title: 'Collect Hydrogen Gas', blurb: 'React Mg with HCl, read the gas tube, use the water vapor table.' },
    { id: 'salt', lab: '9a', title: 'Salt Solution Density', blurb: 'Weigh an exact volume of NaCl solution, then use the standard curve.' },
    { id: 'mix', lab: '10a', title: 'Mix and Observe', blurb: 'Combine two chemicals in a test tube and watch what happens.' },
    { id: 'ph', lab: '12a', title: 'Red Cabbage Indicator', blurb: 'Add a household product, then the indicator, and read the color.' },
    { id: 'titrate', lab: '12b', title: 'Titrate the Soda', blurb: 'Drip NaOH into soda until the first light pink that stays.' }
  ];
  function info(id) { for (var i = 0; i < LIST.length; i++) if (LIST[i].id === id) return LIST[i]; return null; }
  // local test copies (python http.server at 127.0.0.1/localhost) use their own /labpractical/; everything else the live one
  function base() {
    var h = location.hostname;
    return (h === 'localhost' || h === '127.0.0.1') ? location.origin + '/labpractical/' : 'https://itsdrdan.github.io/labpractical/';
  }
  var CSS = '.ddb-card{border:1.5px solid #cfe0f2;border-radius:18px;background:#f6fbff;padding:12px 12px 6px;margin:12px 0}' +
    '.ddb-head{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;margin:0 4px 6px}' +
    '.ddb-head b{font-size:1.08rem}.ddb-tag{font-size:.82rem;font-weight:700;color:#2f6f9f;background:#e3f0fb;border-radius:999px;padding:2px 10px}' +
    '.ddb-note{margin:0 4px 8px;font-size:.92rem;color:#4f5a74}' +
    '.ddb-frame{display:block;width:100%;height:640px;border:0;border-radius:12px;background:#fff}' +
    '.ddb-foot{display:flex;justify-content:flex-end;margin:4px}.ddb-foot a{font-size:.88rem;color:#4b57d1}';
  function style() {
    if (document.getElementById('ddb-css')) return;
    var st = document.createElement('style'); st.id = 'ddb-css'; st.textContent = CSS; document.head.appendChild(st);
  }
  var frames = [];
  window.addEventListener('message', function (e) {
    var d = e.data; if (!d || d.ddBench !== 1) return;
    for (var i = 0; i < frames.length; i++) {
      var f = frames[i]; if (e.source !== f.el.contentWindow) continue;
      try {
        if (d.type === 'height' && d.h > 200) f.el.style.height = Math.min(d.h, 4000) + 'px';
        else if (d.type === 'step' && f.opts.onStep) f.opts.onStep(!!d.ok, String(d.step || ''));
        else if (d.type === 'done' && f.opts.onDone) f.opts.onDone();
      } catch (x) {}
    }
  });
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function mount(el, id, opts) {
    var b = info(id); if (!el || !b) return null;
    opts = opts || {}; style();
    frames = frames.filter(function (f) { return document.contains(f.el); });
    var url = base() + '?bench=' + encodeURIComponent(id) + '&embed=1';
    el.innerHTML = '<div class="ddb-card"><div class="ddb-head"><b>\ud83e\uddea ' + esc(b.title) + '</b><span class="ddb-tag">From the lab practical \u00b7 Exp ' + esc(b.lab) + '</span></div>' +
      (opts.note === '' ? '' : '<p class="ddb-note">' + esc(opts.note || 'Do it hands-on, the way you will in lab: drag (or tap) each item onto the equipment, then answer each step.') + '</p>') +
      '<iframe class="ddb-frame" title="' + esc(b.title) + ' virtual lab bench" src="' + url + '" allow="fullscreen"></iframe>' +
      '<div class="ddb-foot"><a href="' + url.replace('&embed=1', '') + '" target="_blank" rel="noopener">Open full screen \u2197</a></div></div>';
    var fr = { el: el.querySelector('iframe'), opts: opts }; frames.push(fr);
    return fr.el;
  }
  window.ddBench = { mount: mount, list: LIST.slice(), info: info };
})();
