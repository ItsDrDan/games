/* ItsDrDan first-time tour, version 2: a short walk-through that points at each part of a game, one step at a time.
   Never edited once live: a change is a new file (tour.v3.js). Same API as tour.v1.js, so a game changes one script line.

   <script src="https://itsdrdan.github.io/games/brand/tour.v2.js"></script>
   ddTour.init({
     id: 'gaslaws',                       // remembers "seen" per game on this device (localStorage ddTour.gaslaws)
     steps: [['#modes', 'These are the modes...'], ...],   // [CSS selector, HTML text, {place}]; hidden or missing ones are skipped
                                          // optional third item {place: 'above' | 'below' | 'inside'} forces where the card goes
     button: '#tourSlot',                 // where the Tour button goes (appended inside); omit for no button
     label: '🧭 Tour',                    // optional: the button's text (default 🧭 Tour)
     isNew: () => !progressSaved,         // optional: false = a returning student, so no automatic tour
     auto: () => true,                    // optional: false = do not start on its own this visit (deep links, etc.)
     delay: 700                           // optional: ms after init before the automatic tour
   });
   ddTour.start() / ddTour.end() / ddTour.active()

   What changed from v1 (TOUR-AUDIT-2026-12-03.md, section 4):
   - Canvas: in a frame that has grown to the game's full height (so it cannot scroll), the card stays inside the part of the
     frame the student can see, with "⬇ Scroll down to see this part" until the target comes into view. The page around
     the frame is never moved (scrolling a cross-origin parent does not work on iPhones anyway).
   - A tall target gets the card above it, not on top of it. A sticky or fixed target (a Check row stuck to the bottom of
     the screen) gets the card next to it, and it is measured again once scrolling stops.
   - One card for the whole tour: its text is a polite live region ("2 of 6 ..."), focus stays on Next, ← Back from step 2,
     ← → arrow keys, Tab moves between the card and the outlined part, and the tour ends with focus on the Tour button.
   - Steps are counted from what is on screen now, so numbers never skip.
   - Resizing only moves the card (no focus change, so a phone keyboard stays open). A tap inside the outlined part
     measures again 300 ms later.
   - The closing step points at the Tour button only when it is near; otherwise it says where the button is, in place.
   - The automatic tour is marked seen when it starts, so it truly runs once per device.
   - The outline keeps the element's own rounded corners. A frame under 560 px tall counts as small (no automatic tour).

   The automatic tour runs once per device, only for a new student, never over an open dialog, and never in a small frame
   (the textbook's Explore It boxes). The Tour button replays it any time. */
(function () {
  if (window.ddTour) return;
  var CSS = '.ddtour-pop{position:absolute;z-index:9995;width:min(340px,92vw);box-sizing:border-box;background:#1e1b4b;color:#fff;border-radius:16px;padding:12px 14px;box-shadow:0 12px 40px rgba(0,0,0,.3);font:15px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;text-align:left}' +
    '.ddtour-pop .ddtour-n{font-size:12.5px;opacity:.8}' +
    '.ddtour-pop .ddtour-hint{font-weight:800;color:#fde68a;margin-bottom:4px}' +
    '.ddtour-pop .ddtour-row{display:flex;gap:8px;margin-top:10px;justify-content:space-between;align-items:center}' +
    '.ddtour-pop .ddtour-right{display:flex;gap:8px;margin-left:auto}' +
    '.ddtour-pop button{min-height:44px;padding:6px 14px;border-radius:12px;border:0;font:800 15px system-ui,-apple-system,sans-serif;background:#ffffff26;color:#fff;cursor:pointer;touch-action:manipulation}' +
    '.ddtour-pop button.ddtour-go{background:#f59e0b;color:#1e1b4b}' +
    '.ddtour-pop button[hidden]{display:none}' +
    '.ddtour-pop button:focus-visible{outline:3px solid #fde68a;outline-offset:2px}' +
    '.ddtour-hi{outline:4px solid #f59e0b!important;outline-offset:3px}' +
    '.ddtour-btn{border:2px solid #cdbbec;background:#f6f1ff;color:#4c1d95;border-radius:999px;padding:6px 14px;font-weight:800;font-size:14px;min-height:44px;cursor:pointer;touch-action:manipulation;font-family:inherit}' +
    '.ddtour-btn:focus-visible{outline:3px solid #7c3aed;outline-offset:2px}' +
    '@media print{.ddtour-pop,.ddtour-btn{display:none!important}.ddtour-hi{outline:0!important}}';
  var cfg = null, list = [], i = -1, pop = null, back = null, cur = null, band = null, tabbed = null, moveT = 0;
  function $(s) { try { return document.querySelector(s); } catch (e) { return null; } }
  function key() { return 'ddTour.' + cfg.id; }
  function seen() { try { return localStorage.getItem(key()) === '1'; } catch (e) { return false; } }
  function mark() { try { localStorage.setItem(key(), '1'); } catch (e) {} }
  function visible(el) { if (!el || !document.contains(el)) return false; var r = el.getBoundingClientRect(); return (r.width > 0 || r.height > 0) && getComputedStyle(el).visibility !== 'hidden'; }
  function reduce() { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  function label() { return (cfg && cfg.label) || '🧭 Tour'; }
  function inFrame() { return window.parent !== window; }
  /* a frame that has grown to the whole game (Canvas) cannot scroll: only part of it is on the student's screen */
  function stuckFrame() { return inFrame() && document.documentElement.scrollHeight <= innerHeight + 1; }
  function docH() { return document.documentElement.scrollHeight; }
  /* height of a pinned (fixed or sticky) bar across the top, so the card never hides under it */
  function bar() {
    if (pop) pop.style.visibility = 'hidden';
    var e = document.elementFromPoint(innerWidth / 2, 2);
    if (pop) pop.style.visibility = '';
    while (e && e !== document.body && e !== document.documentElement) {
      var p = getComputedStyle(e).position;
      if (p === 'fixed' || p === 'sticky') { var b = e.getBoundingClientRect().bottom; return b > 0 && b < innerHeight / 3 ? { el: e, h: b } : null; }
      e = e.parentElement;
    }
    return null;
  }
  function pinned(el) {   /* the element or an ancestor is sticky or fixed */
    for (var e = el; e && e !== document.body && e !== document.documentElement; e = e.parentElement) {
      var p = getComputedStyle(e).position; if (p === 'fixed' || p === 'sticky') return true;
    }
    return false;
  }
  function clearHi() { var h = document.querySelectorAll('.ddtour-hi'); for (var k = 0; k < h.length; k++) h[k].classList.remove('ddtour-hi'); }
  function untab() { if (tabbed) { tabbed.removeAttribute('tabindex'); tabbed = null; } }

  function addButton() {
    if (!cfg || !cfg.button) return;
    var slot = $(cfg.button); if (!slot || slot.querySelector('.ddtour-btn')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'ddtour-btn'; b.textContent = label();
    b.title = 'A short tour of this game'; b.setAttribute('aria-label', 'Tour: a short walk-through of this game');
    b.onclick = function () { start(b); };
    slot.appendChild(b);
  }
  function tourBtn() { return cfg && cfg.button ? $(cfg.button + ' .ddtour-btn') : null; }

  /* ---- which steps count right now ---- */
  function elOf(k) { var s = list[k]; return s && s.fin ? tourBtn() : s && $(s[0]); }
  function showsNow(k) { var s = list[k]; if (!s) return false; if (s.fin) return visible(tourBtn()) || k > 0; return visible(elOf(k)); }
  function shown() { var v = []; for (var k = 0; k < list.length; k++) if (showsNow(k)) v.push(k); return v; }

  function build() {
    pop = document.createElement('div'); pop.className = 'ddtour-pop';
    pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Tour');
    pop.innerHTML = '<div class="ddtour-live" aria-live="polite" aria-atomic="true"><div class="ddtour-hint" hidden></div>' +
      '<div class="ddtour-n"></div><div class="ddtour-text"></div></div>' +
      '<div class="ddtour-row"><button type="button" class="ddtour-skip">Skip tour</button><span class="ddtour-right">' +
      '<button type="button" class="ddtour-back">← Back</button><button type="button" class="ddtour-go">Next →</button></span></div>';
    pop.querySelector('.ddtour-skip').onclick = end;
    pop.querySelector('.ddtour-back').onclick = function () { move(-1); };
    pop.querySelector('.ddtour-go').onclick = function () { move(1); };
    pop.addEventListener('keydown', function (e) {   /* Tab: from the card to the outlined part and back */
      if (e.key !== 'Tab' || !cur) return;
      var bs = [].filter.call(pop.querySelectorAll('button'), function (b) { return !b.hidden; });
      if ((!e.shiftKey && document.activeElement === bs[bs.length - 1]) || (e.shiftKey && document.activeElement === bs[0])) {
        e.preventDefault(); untab();
        if (cur.tabIndex < 0 && !cur.hasAttribute('tabindex')) { cur.setAttribute('tabindex', '-1'); tabbed = cur; }
        try { cur.focus({ preventScroll: true }); } catch (x) {}
      }
    });
    document.body.appendChild(pop);
  }

  function move(d) {
    if (i < 0) return;
    for (var k = i + d; k >= 0 && k < list.length; k += d) if (showsNow(k)) { i = k; return show(true); }
    if (d > 0) end();
  }

  function show(scroll) {
    if (i < 0) return;
    if (!showsNow(i)) { for (var k = i + 1; k < list.length; k++) if (showsNow(k)) { i = k; break; } if (!showsNow(i)) return end(); }
    if (!pop) build();
    var v = shown(), n = v.indexOf(i) + 1, last = n === v.length, step = list[i], text = step[1];
    var btn = tourBtn(), far = false;
    if (step.fin) {
      if (!visible(btn)) far = true;
      else { var br = btn.getBoundingClientRect(); far = stuckFrame() ? !band || br.bottom < band.top || br.top > band.bottom : (br.bottom < -innerHeight || br.top > 2 * innerHeight); }
      text = far ? "That's the tour." + (visible(btn) ? ' <b>' + label() + '</b> near the top of the page shows it again.' : '')
                 : 'Tap <b>' + label() + '</b> any time to see this again.';
    }
    pop.querySelector('.ddtour-n').textContent = n + ' of ' + v.length;
    pop.querySelector('.ddtour-text').innerHTML = text;
    pop.querySelector('.ddtour-skip').hidden = last;
    pop.querySelector('.ddtour-back').hidden = n === 1;
    var go = pop.querySelector('.ddtour-go'); go.textContent = last ? 'Done' : 'Next →';
    if (document.activeElement && document.activeElement.hidden) go.focus({ preventScroll: true });
    clearHi(); untab();
    cur = far ? null : elOf(i);
    if (cur) cur.classList.add('ddtour-hi');
    place(scroll);
  }

  /* ---- where the card goes ---- */
  function scrollTo(y) {
    y = Math.max(0, Math.min(y, docH() - innerHeight));
    if (Math.abs(y - scrollY) < 2) return;
    try { window.scrollTo({ top: y, behavior: reduce() ? 'auto' : 'smooth' }); } catch (e) { window.scrollTo(0, y); }
  }
  function place(scroll) {
    if (i < 0 || !pop) return;
    var w = Math.min(340, innerWidth * 0.92), stuck = stuckFrame(), hint = pop.querySelector('.ddtour-hint');
    hint.hidden = true; pop.style.left = '8px';
    var b = bar(), hb = b ? b.h : 0;
    /* the strip of the page the student can see, in page coordinates */
    var vt = stuck ? (band ? band.top : 0) : scrollY + hb, vb = stuck ? (band ? band.bottom : Math.min(innerHeight, 700)) : scrollY + innerHeight;
    var top, left, ph;
    if (!cur) {   /* closing card with nothing to point at: where the student is now */
      ph = pop.offsetHeight; top = vb - ph - 24; left = (innerWidth - w) / 2;
    } else {
      var r = cur.getBoundingClientRect(), at = scrollY + r.top, ab = scrollY + r.bottom, want = (list[i][2] || {}).place;
      var inBar = !!(b && b.el.contains(cur)), pin = !inBar && pinned(cur);
      ph = pop.offsetHeight;
      var room = (stuck ? vb - vt : innerHeight - hb) - 16, fits = r.height + ph + 26 <= room, inside = false;
      if (inBar) top = ab + 10;
      else if (pin) top = r.top > innerHeight / 2 ? at - ph - 10 : ab + 10;
      else if (want === 'inside' || (!want && !fits && at - ph - 10 < 8)) { top = at + 12; inside = true; }
      else if (want === 'above' || (!want && !fits)) top = at - ph - 10;
      else { top = ab + 10; if (want !== 'below' && top + ph + 8 > docH()) top = at - ph - 10; }
      left = scrollX + r.left + (inside ? 12 : 0);
      if (stuck) {   /* Canvas: keep the card on screen; point the way if the part is off screen */
        if (at > vb - 40 || ab < vt + 40) {
          hint.hidden = false; hint.textContent = at > vb - 40 ? '⬇ Scroll down to see this part' : '⬆ Scroll up to see this part';
          ph = pop.offsetHeight; top = at > vb - 40 ? vb - ph - 12 : vt + 12;
        } else top = Math.max(vt + 8, Math.min(top, vb - ph - 8));
      } else if (scroll && !inBar && !pin) {
        var lo = Math.min(top, at), hi = Math.max(top + ph, inside || !fits ? Math.min(ab, top + ph + 120) : ab), pad = hb + 16;
        if (!fits && !inside) scrollTo(top - pad);
        else if (lo - scrollY < pad) scrollTo(lo - pad);
        else if (hi - scrollY > innerHeight - 12) scrollTo(Math.min(hi - innerHeight + 20, lo - pad));
      }
    }
    pop.style.top = Math.max(0, top) + 'px';
    pop.style.left = Math.max(8, Math.min(left, scrollX + innerWidth - w - 8)) + 'px';
  }
  function later(ms) { clearTimeout(moveT); moveT = setTimeout(function () { if (i >= 0) place(false); }, ms); }

  function start(from) {
    if (!cfg) return;
    list = (typeof cfg.steps === 'function' ? cfg.steps() : cfg.steps).slice();
    if (cfg.button) { var f = [cfg.button + ' .ddtour-btn', '']; f.fin = true; list.push(f); }
    back = from || document.activeElement; i = 0;
    show(true);
    if (i >= 0 && pop) pop.querySelector('.ddtour-go').focus({ preventScroll: true });
    setTimeout(function () { if (i >= 0) place(false); }, 400); setTimeout(function () { if (i >= 0) place(false); }, 1200);   /* Canvas may still be growing the frame */
  }
  function end() {
    if (i < 0) return;
    i = -1; cur = null; clearHi(); untab(); clearTimeout(moveT);
    if (pop) { pop.remove(); pop = null; }
    mark();
    var t = tourBtn(); if (!visible(t)) t = back;
    if (t && t.focus && document.contains(t)) try { t.focus({ preventScroll: true }); } catch (e) {}
    back = null;
  }
  addEventListener('keydown', function (e) {
    if (i < 0) return;
    if (e.key === 'Escape') { if (!document.querySelector('dialog[open]')) end(); return; }
    var a = document.activeElement, typing = a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable);
    if (typing || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); move(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
  });
  addEventListener('resize', function () { if (i >= 0) later(150); });
  addEventListener('scroll', function () { if (i >= 0) later(150); }, { passive: true });   /* scroll has stopped: sticky parts have moved */
  document.addEventListener('click', function (e) {   /* a tap inside the outlined part often redraws or scrolls the page */
    if (i >= 0 && cur && cur.contains(e.target)) later(300);
  }, true);

  /* Canvas: what part of the (unscrollable) frame is on the student's screen, from an IntersectionObserver */
  function watchBand() {
    if (!inFrame()) return;
    try { new ResizeObserver(function () { if (i >= 0) later(60); }).observe(document.documentElement); } catch (e) {}   /* the frame grew or shrank */
    if (!window.IntersectionObserver) return;
    var th = []; for (var k = 0; k <= 100; k++) th.push(k / 100);
    try {
      new IntersectionObserver(function (es) {
        var e = es[es.length - 1], r = e.intersectionRect;
        band = e.isIntersecting && r.height > 0 ? { top: r.top, bottom: r.bottom } : null;
        if (i >= 0) later(60);
      }, { threshold: th }).observe(document.documentElement);
    } catch (e) {}
  }

  function smallFrame() { return inFrame() && (innerHeight < 560 || innerWidth < 360); }
  function init(c) {
    cfg = c; if (!cfg || !cfg.id || !cfg.steps) return;
    if (!document.getElementById('ddtourCss')) { var s = document.createElement('style'); s.id = 'ddtourCss'; s.textContent = CSS; document.head.appendChild(s); }
    var go = function () {
      addButton(); watchBand();
      if (seen() || smallFrame()) return;
      if (cfg.isNew && !cfg.isNew()) { mark(); return; }   // returning student: never auto-show later either
      if (cfg.auto && !cfg.auto()) return;
      setTimeout(function () {
        if (i >= 0 || seen() || document.querySelector('dialog[open]')) return;
        mark();   /* once per device, even if the student walks away mid-tour */
        start(null);
      }, cfg.delay == null ? 700 : cfg.delay);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  }
  window.ddTour = { init: init, start: function () { start(null); }, end: end, active: function () { return i >= 0; }, addButton: addButton };
})();
