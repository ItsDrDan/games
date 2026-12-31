/* watch.v1.js: "🎬 Watch It Happen", the textbooks' step-by-step animations inside any study game.

   One copy of each animation lives in its textbook: CHEM 3B in ItsDrDan/textbook (anim.html), CHEM 3A in
   ItsDrDan/CHEM3Atextbook (anim.html). This file only shows them in a frame, so a fix there reaches every game.

   Load:  <script src="https://itsdrdan.github.io/games/brand/watch.v1.js" data-watch="glycolysis cac etc" defer></script>
          data-watch lists the animations, in order. That one line is all a game needs: it adds a "🎬 Watch It Happen"
          button after the Tour button (#tourSlot) and opens the animations right under that row (.dd-help).
          "condensation:2" opens an animation on its third version (0 is the first): here, Join two sugars.
   Tour:  give the game's tour the step ['#ddWatchBtn', '...'].
   Use:   ddWatch.list                [{id, title, topic, book}] for every animation
          ddWatch.open(id) / ddWatch.close()
          ddWatch.mount(el, 'doors friends hydrolysis:2')   puts the list straight into el, on a page with no Tour button
                                      (the Study Hub's unit pages and 3b.html). Tap a title to open it, tap it again to close it.
   Offline: games/tools/build_offline_list.js reads data-watch and saves the animation files with the game.
   No score: these are for learning. Never edited in a way that changes a game's line once live: that is a watch.v2.js. */
(function () {
  if (window.ddWatch) return;
  var me = document.currentScript, B = 'textbook', A = 'CHEM3Atextbook';
  var LIST = [
    /* CHEM 3B */
    ['doors', 'Open the Doors', 'Addition', B], ['friends', 'Hydrogen Makes Friends', 'Markovnikov\u2019s rule', B],
    ['hunt', 'Predator and Prey', 'Zaitsev\u2019s rule', B], ['oxidation', 'Lose H, or Gain O', 'Oxidation', B],
    ['reduction', 'Gain H, or Lose O', 'Reduction', B], ['hemiacetal', 'Break 2, Form 2', 'Hemiacetals and acetals', B],
    ['condensation', 'Remove the Water', 'Condensation', B], ['hydrolysis', 'Water Scissors', 'Hydrolysis', B],
    ['soap', 'Three Snips Make Soap', 'Saponification', B], ['amine', 'Donate and Receive', 'Amine meets acid', B],
    ['benzene', 'Swap One H', 'Benzene substitution', B], ['snake', 'The Snake Bites Its Own Tail', 'Glucose closes into a ring', B],
    ['haworth', 'Fischer to Haworth, and Back', 'Sugar drawings and mutarotation', B],
    ['disulfide', 'Link Up, Break Apart, Curl', 'Disulfide bonds and perms', B], ['denature', 'Unfold It or Cut It', 'Denaturation and hydrolysis', B],
    ['transamination', 'Trade Places', 'Transamination', B], ['betaox', 'Close, Open, Cut', '\u03b2-Oxidation of fatty acids', B],
    ['aaph', 'Low pH, Add H. High pH, Remove H.', 'Amino acids and pH', B], ['enzyme', 'One Parking Spot', 'Active sites and inhibitors', B],
    ['protein', 'DNA to Protein', 'Transcription and translation', B], ['glycolysis', 'Spend, Cut, Earn', 'Glycolysis', B],
    ['cac', 'Two In, Two Out', 'Citric acid cycle', B], ['etc', 'Pump, Then Spin', 'Electron transport and ATP synthase', B],
    /* CHEM 3A */
    ['ray', 'Thomson\u2019s Cathode Ray Tube', 'How we found the electron', A], ['drop', 'Millikan\u2019s Oil Drops', 'The charge of one electron', A],
    ['lines', 'Bohr and Hydrogen\u2019s Colored Lines', 'Energy levels', A], ['neutron', 'Chadwick Finds the Neutron', 'The particle with no charge', A],
    ['foil', 'The Gold Foil Experiment', 'How we found the nucleus', A], ['give', 'Give and Take', 'Ionic bonding', A],
    ['boil', 'Vapor Pressure and Boiling', 'Why liquids boil', A], ['dissolve', 'Surround and Conquer', 'Dissolving', A],
    ['metal', 'LEO Goes GER', 'Electrons change hands', A], ['kw', 'Water Meets Water', 'Kw', A],
    ['balance', 'Both Ways at Once', 'Dynamic equilibrium', A]
  ].map(function (x) { return { id: x[0], title: x[1], topic: x[2], book: x[3] }; });
  function info(id) { for (var i = 0; i < LIST.length; i++) if (LIST[i].id === id) return LIST[i]; return null; }
  // 'hydrolysis:2' -> that animation, opened on its third version
  function item(s) { var p = String(s).split(':'), w = info(p[0]); return w && { id: w.id, title: w.title, topic: w.topic, book: w.book, v: +p[1] || 0 }; }
  function parse(s) { return String(s || '').split(/[\s,]+/).map(item).filter(Boolean); }
  function has(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  // local test copies (localhost) use their own textbook folders; everything else the live ones
  function url(w) {
    var h = location.hostname, o = h === 'localhost' || h === '127.0.0.1' ? location.origin : 'https://itsdrdan.github.io';
    return o + '/' + w.book + '/anim.html?a=' + w.id + (w.v ? '&v=' + w.v : '');
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var items = parse(me && me.getAttribute('data-watch')), btn, panel, now = '';
  var CSS = '#ddWatchBtn[aria-expanded=true]{background:#e3f0fb;border-color:#2f6f9f}' +
    '.ddw{box-sizing:border-box;width:100%;max-width:860px;margin:10px auto 16px;padding:12px;border:1.5px solid #9cc4e4;border-radius:18px;background:#f6fbff;color:#26343c;text-align:left}' +
    '.ddw *{box-sizing:border-box}.ddw-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 2px 8px}' +
    '.ddw-head h2{font-size:1.1rem;line-height:1.25;margin:0;color:#26343c}' +
    '.ddw-tip{margin:0 2px 8px;font-size:.95rem;line-height:1.4;color:#46555e}' +
    '.ddw-pick{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:0 0 10px}' +
    '.ddw-pick button{font:inherit;text-align:left;color:#26343c;background:#fff;border:2px solid #6b9cc0;border-radius:12px;padding:8px 10px;min-height:52px;cursor:pointer}' +
    '.ddw-pick b,.ddw-pick small{display:block;line-height:1.25}.ddw-pick small{color:#46555e;font-size:13px;margin-top:2px}' +
    '.ddw-pick button[aria-pressed=true],.ddw-pick button[aria-expanded=true]{background:#dcedfa;box-shadow:inset 0 0 0 2px #2f6f9f}' +
    '.ddw-frame{display:block;width:100%;height:750px;border:1px solid #cfd8dc;border-radius:14px;background:#fff}' +
    '@media(max-width:480px){.ddw{padding:10px 6px}.ddw-frame{height:790px}}';
  function style() { if (document.getElementById('ddw-css')) return; var st = document.createElement('style'); st.id = 'ddw-css'; st.textContent = CSS; document.head.appendChild(st); }
  function draw(id) {
    now = id; var w = has(items, id) || info(id), many = items.length > 1;
    panel.innerHTML = '<div class="ddw-head"><h2>\ud83c\udfac Watch It Happen</h2><button type="button" class="dd-btn-quiet" data-x>Close</button></div>' +
      '<p class="ddw-tip">' + (many ? 'Pick one, then tap' : 'Tap') + ' <b>Next</b> to go one step at a time. No score here.</p>' +
      (many ? '<div class="ddw-pick" role="group" aria-label="Choose an animation">' + items.map(function (x) {
        return '<button type="button" data-w="' + x.id + '" aria-pressed="' + (x.id === id) + '"><b>' + esc(x.title) + '</b><small>' + esc(x.topic) + '</small></button>'; }).join('') + '</div>' : '') +
      '<iframe class="ddw-frame" title="Step-by-step animation: ' + esc(w.title) + '" src="' + url(w) + '"></iframe>';
    panel.querySelector('[data-x]').onclick = function () { close(); btn.focus(); };
    Array.prototype.forEach.call(panel.querySelectorAll('[data-w]'), function (b) {
      b.onclick = function () { draw(b.getAttribute('data-w')); panel.querySelector('[data-w="' + now + '"]').focus({ preventScroll: true }); see(panel.querySelector('.ddw-frame')); };
    });
  }
  function see(el) { if (window.ddView) window.ddView.toQuestion(el); }
  function open(id) {
    if (!btn) return; var w = has(items, id) || info(id) || items[0]; if (!w) return;
    if (!panel) { panel = document.createElement('section'); panel.className = 'ddw'; panel.id = 'ddWatchPanel'; panel.setAttribute('aria-label', 'Watch It Happen animations'); }
    var row = btn.closest('.dd-help') || btn.parentNode; row.parentNode.insertBefore(panel, row.nextSibling);
    btn.setAttribute('aria-expanded', 'true'); draw(w.id); see(panel);
  }
  function close() { if (panel && panel.parentNode) { panel.innerHTML = ''; panel.parentNode.removeChild(panel); } if (btn) btn.setAttribute('aria-expanded', 'false'); }
  function place() {
    var t = document.querySelector('#tourSlot'); if (!t || !items.length || btn) return;
    style();
    btn = document.createElement('button'); btn.type = 'button'; btn.id = 'ddWatchBtn'; btn.className = 'dd-btn-quiet';
    btn.setAttribute('aria-expanded', 'false'); btn.textContent = '\ud83c\udfac Watch It Happen';
    btn.onclick = function () { if (btn.getAttribute('aria-expanded') === 'true') close(); else open(now); };
    t.parentNode.insertBefore(btn, t.nextSibling);
  }
  /* the list on its own, for a page with no Tour button; one animation is open at a time */
  function mount(el, ids) {
    var list = parse(ids); if (!el || !list.length) return; style();
    el.innerHTML = '<p class="ddw-tip">Tap a title to open it, then tap <b>Next</b> to go one step at a time. Tap the title again to close it.</p><div class="ddw-pick" role="group" aria-label="Choose an animation">' +
      list.map(function (x) { return '<button type="button" data-w="' + x.id + '" aria-expanded="false"><b>' + esc(x.title) + '</b><small>' + esc(x.topic) + '</small></button>'; }).join('') + '</div><div data-spot></div>';
    var spot = el.querySelector('[data-spot]'), all = el.querySelectorAll('[data-w]');
    Array.prototype.forEach.call(all, function (b) {
      b.onclick = function () {
        var on = b.getAttribute('aria-expanded') !== 'true', w = has(list, b.getAttribute('data-w'));
        Array.prototype.forEach.call(all, function (x) { x.setAttribute('aria-expanded', String(x === b && on)); });
        spot.innerHTML = on ? '<iframe class="ddw-frame" title="Step-by-step animation: ' + esc(w.title) + '" src="' + url(w) + '"></iframe>' : '';
        if (on) see(spot);
      };
    });
  }
  window.ddWatch = { list: LIST, open: open, close: close, mount: mount };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', place); else place();
})();
