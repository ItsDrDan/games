/* ItsDrDan Canvas embed helper — removes the inner scrollbar when a game is iframed into Canvas.
   <script src="https://itsdrdan.github.io/games/brand/embed.js" defer></script>
   Opened directly (not in an iframe) it does nothing. In an iframe it measures the page height and
   posts an `lti.frameResize` message; Canvas listens for that from any iframe on a page and sets the
   iframe's height to match, so the game scrolls with the Canvas page instead of inside its own box.
   Idea and reference implementation: Rob Gilley (FCC-Chem/tools, gilley/stoich-game). */
/* Every game loads this file, so it also brings in the "Rate this game" feedback button (brand/feedback.js). */
(function () {
  try {
    if (window.ddFeedbackLoaded || document.querySelector('script[src*="brand/feedback.js"]')) return;
    var me = document.currentScript && document.currentScript.src;
    var s = document.createElement('script'); s.defer = true;
    s.src = me ? me.replace(/embed\.js(\?.*)?$/, 'feedback.js') : 'https://itsdrdan.github.io/games/brand/feedback.js';
    (document.head || document.documentElement).appendChild(s);
  } catch (e) {}
})();
/* ?mute=1 — silent test runs. Add it to a game's link (index.html?mute=1) and the page makes no sound:
   every Web Audio context starts suspended and stays that way, and <audio>/<video> play muted.
   For automated tests and the iPhone simulator / browser pane, so test runs don't play on Dr. Dan's Mac.
   Students never use it: links without ?mute=1 are untouched. Games make their sounds only after a tap,
   so this file (loaded with defer) is always in place before the first sound. */
(function () {
  try {
    if (!/[?&]mute=1(&|#|$)/.test(location.search + '#')) return;
    window.ddMuted = true;
    ['AudioContext', 'webkitAudioContext'].forEach(function (n) {
      var A = window[n]; if (!A || A.ddMuted) return;
      var M = function (o) { var c = o === undefined ? new A() : new A(o); try { c.suspend(); } catch (e) {}
        c.resume = function () { return Promise.resolve(); }; return c; };
      M.prototype = A.prototype; M.ddMuted = true; window[n] = M;
    });
    var P = window.HTMLMediaElement && HTMLMediaElement.prototype, play = P && P.play;
    if (play) P.play = function () { this.muted = true; return play.apply(this, arguments); };
  } catch (e) {}
})();
/* 📽️ ?project — shared projector mode (class vote) for any game: index.html?project. Everything it shows lives in
   brand/project.v1.js, which is loaded ONLY when the link has ?project; without it this block just leaves a stub.
   Here (before anything is tapped) it stops the page saving: localStorage writes go to memory for this visit only
   (reads still see them, so the game runs normally), and ddTrack stats, class-board posts and beacons do nothing.
   Games with their own ?project mode (a #projExit button or body.proj: Buffer Tower, Chirality Pilot, Salt Mine) are left alone.
   A game can tune or switch off the shared mode with ddProject.register({...}); see project.v1.js. */
(function () {
  var q = []; window.ddProject = window.ddProject || { on: false, register: function (o) { q.push(o); }, _q: q };
  try {
    var sp = new URLSearchParams(location.search);
    if (!sp.has('project') || /^(0|off|false)$/i.test(sp.get('project'))) return;
    if (document.getElementById('projExit') || (document.body && document.body.classList.contains('proj')) || window.ddProjectOwn) return;   // the game runs its own projector mode
    var LS = null; try { LS = window.localStorage; } catch (e) {}
    var mem = Object.create(null), gone = Object.create(null), wiped = false, S = window.Storage && Storage.prototype;
    window.ddProject.on = true; window.ddProject.blocked = [];
    if (LS && S && !S.ddProj) {
      var g = S.getItem, s = S.setItem, r = S.removeItem, c = S.clear; S.ddProj = true;
      S.setItem = function (k, v) { if (this !== LS) return s.apply(this, arguments); k = String(k); mem[k] = String(v); delete gone[k]; window.ddProject.blocked.push(k); };
      S.getItem = function (k) { if (this !== LS) return g.apply(this, arguments); k = String(k); return k in mem ? mem[k] : (wiped || gone[k]) ? null : g.call(this, k); };
      S.removeItem = function (k) { if (this !== LS) return r.apply(this, arguments); k = String(k); delete mem[k]; gone[k] = 1; };
      S.clear = function () { if (this !== LS) return c.apply(this, arguments); mem = Object.create(null); wiped = true; };
    }
    var nop = function () {};
    window.ddTrack = nop;
    try { if (navigator.sendBeacon) navigator.sendBeacon = function () { return true; }; } catch (e) {}
    if (window.ddBoard) { window.ddBoard.post = nop; var mk = window.ddBoard.make; if (mk) window.ddBoard.make = function (o) { var b = mk.call(this, o); if (b) b.post = nop; return b; }; }
    var F = window.fetch;   // class-board scores (classboard.v1.js writes PUT/DELETE under /mwboards/) are not sent either
    if (F) window.fetch = function (u, o) { try { if (o && o.method && !/^(GET|HEAD)$/i.test(o.method) && /\/mwboards\//.test(String(u && u.url || u))) return Promise.resolve(new Response('null')); } catch (e) {} return F.apply(this, arguments); };
    document.documentElement.classList.add('dd-proj');
    var me = document.currentScript && document.currentScript.src, el = document.createElement('script');
    el.src = me ? me.replace(/embed\.js(\?.*)?$/, 'project.v1.js') : 'https://itsdrdan.github.io/games/brand/project.v1.js';
    (document.head || document.documentElement).appendChild(el);
  } catch (e) {}
})();
/* ddView: keep the question on the student's screen after Check / Next, on its own page AND inside Canvas.
     ddView.toQuestion(el)            call right after Next has drawn the new question: el's top goes near the top of the screen
                                      (nothing happens if it is already in the top third)
     ddView.reveal(el, {block, keep}) block 'nearest' (default) | 'start' | 'center'; keep: an element whose top must stay on screen
   Call both straight from the tap's click handler (not after a timer): iPhones only allow it there.
   Why: in Canvas this page is an iframe as tall as the game (see below), so the game cannot see or move the Canvas page.
   On iPhone/iPad (WebKit) scrollIntoView, focus() and #hash inside a cross-site frame never scroll the page around it,
   and every getBoundingClientRect() is measured against the tall frame, so "if (top < 0) scroll" never fires. After Next
   the student was left far below the new question ("the screen drags down, they have to scroll back up").
   Fix: an IntersectionObserver says which slice of the frame is on screen (measured as the finger touches down). In WebKit
   the one thing a cross-site frame may use to scroll the page around it is focusing a text field, which the browser centres
   on screen (desktop Safari: for a small move, brings it in flush with the screen edge), so we park a hidden read-only input
   (no keyboard) where it will move the screen to the right spot and focus it, once per tap. Chrome/Android: plain scrollIntoView, which reaches the page around the frame.
   In Canvas this also routes the games' own scrollIntoView / window.scrollTo calls (made right after a tap) to the page. */
(function () {
  if (window.ddView) return;
  var root = document.documentElement, lastInput = 0, cache = null, cacheT = 0, exactH = 0, pristine = null;
  var ua = navigator.userAgent || '', ios = /iP(hone|ad|od)/.test(ua) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(ua)), webkit = /iP(hone|ad|od)|CriOS|FxiOS|EdgiOS/.test(ua) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(ua)) || (/AppleWebKit/.test(ua) && !/(Chrome|Chromium|Edg|OPR|Android|CrOS)\//.test(ua));
  function reduce() { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  function auto() { return window.parent !== window && root.classList.contains('dd-autosize'); }   // Canvas sized the frame to the game
  function docRect(el) { var r = el.getBoundingClientRect(); return { top: r.top + scrollY, bottom: r.bottom + scrollY }; }
  // Which slice of this (tall) frame is on the student's screen, in frame page coordinates. v0 = screen top, H = screen height.
  // top/bottom: the visible part of the frame. When the frame's top or bottom edge is on screen the screen is taller than
  // that part, so H comes from an earlier full-screen reading or a guess.
  function toSlice(top, bottom, docH) {
    var exact = top > 1 && bottom < docH - 1, H, v0;
    if (exact) exactH = bottom - top;
    var oh = window.outerHeight, sh = screen.height || 700;
    var guess = exactH || (oh >= 300 && oh <= sh + 1 ? oh - (ios ? 160 : 0) : Math.max(320, sh - 140));   // iPhone: minus status bar + toolbar
    if (exact) { H = bottom - top; v0 = top; }                                      // the frame fills the screen
    else if (top > 1) { H = Math.max(bottom - top, guess); v0 = top; }              // the frame's bottom is on screen
    else { H = Math.max(bottom - top, guess); v0 = bottom - H; }                    // the frame's top is on screen (v0 <= 0)
    return { v0: v0, H: H, docH: docH, exact: exact };
  }
  function slice() {                 // one-off reading (async)
    return new Promise(function (res) {
      if (!window.IntersectionObserver) return res(null);
      var io = new IntersectionObserver(function (es) {
        io.disconnect(); var e = es[es.length - 1], b = e.boundingClientRect, i = e.intersectionRect;
        if (!e.isIntersecting || !i.height) return res(null);
        res(toSlice(i.top - b.top, i.bottom - b.top, b.height));
      });
      io.observe(root);
    });
  }
  // Live reading, ready at any moment (iPhones only let us move the page inside the tap's click handler, and a reading
  // started at touch-down often arrives after the click): a column of invisible 50 px rows down the page, watched in 10%
  // steps, says which rows are on screen and how much of the edge rows, so the screen's edges are known to ~5 px.
  var STEP = 50, rows = 0, box = null, rio = null, vis = {};
  function track() {
    if (box || !auto() || !window.IntersectionObserver || !document.body) return;
    box = document.createElement('div'); box.setAttribute('aria-hidden', 'true');
    box.style.cssText = 'position:absolute;left:0;top:0;width:1px;height:0;overflow:hidden;opacity:0;pointer-events:none;z-index:-1';
    document.body.appendChild(box);
    var th = []; for (var k = 0; k <= 10; k++) th.push(k / 10);
    rio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var i = +e.target.dataset.r, r = e.intersectionRect;
        if (e.isIntersecting && r.height > 0) { var t = i * STEP + r.top - e.boundingClientRect.top; vis[i] = [t, t + r.height]; } else delete vis[i];
      });
    }, { threshold: th });
    grow();
    if (window.ResizeObserver) new ResizeObserver(grow).observe(document.body);
  }
  function grow() {
    if (!box) return;
    // the box is as tall as the page and clips its rows: rows left over from a taller page must not keep the
    // frame's own page taller than the content (that would make it scrollable inside the frame)
    var bottom = Math.ceil(document.body.getBoundingClientRect().bottom + (window.scrollY || 0)), need = Math.ceil(bottom / STEP) + 1;
    box.style.height = bottom + 'px';
    for (; rows < need; rows++) {
      var r = document.createElement('div'); r.dataset.r = rows;
      r.style.cssText = 'position:absolute;left:0;width:1px;height:' + STEP + 'px;top:' + rows * STEP + 'px';
      box.appendChild(r); rio.observe(r);
    }
  }
  function live() {
    var a = Infinity, b = -Infinity; for (var k in vis) { if (vis[k][0] < a) a = vis[k][0]; if (vis[k][1] > b) b = vis[k][1]; }
    if (a === Infinity) return null;
    var docH = document.body.getBoundingClientRect().bottom + scrollY;
    return toSlice(a < 6 ? 0 : a, b > docH - 6 ? docH : b, docH);
  }
  // Fallback reading taken at every touch / key (the page may have been scrolled since the last tap).
  function measure() { if (auto()) { track(); slice().then(function (s) { if (s) { cache = s; cacheT = Date.now(); } }); } }
  ['pointerdown', 'touchstart', 'keydown'].forEach(function (k) { addEventListener(k, function (e) { lastInput = Date.now(); cache = null; if (Date.now() - movedT > 350) moved = null; if (e.pageY != null) tapY = e.pageY; measure(); screenUnit(); }, { capture: true, passive: true }); });
  var moved = null, movedT = 0;      // where the last move sent the screen (the live rows catch up a moment later)
  /* The part of the page on the student's screen, in page coordinates: {top, height}. Standalone that is the window;
     in Canvas (one frame as tall as the game) it is the slice Canvas shows. Celebrations (confetti) use it so they fall
     across what the student sees, not across the whole game. */
  var tapY = null;
  function screenBox() {
    if (!auto()) return { top: window.scrollY || 0, height: window.innerHeight };
    var s = fresh(), docH = Math.max(document.body ? document.body.getBoundingClientRect().bottom + scrollY : 0, 1);
    if (!s) { var g = exactH || Math.max(320, (screen.height || 700) - 140); return { top: Math.max(0, Math.min((tapY == null ? 0 : tapY - g * 0.6), docH - g)), height: g }; }
    var top = Math.max(0, s.v0), bottom = Math.min(docH, s.v0 + s.H);
    return { top: top, height: Math.max(200, bottom - top) };
  }
  // --ddVh: one hundredth of the screen height (1vh standalone). Celebration CSS falls calc(var(--ddVh,1vh)*105).
  function screenUnit() { if (auto()) root.style.setProperty('--ddVh', (screenBox().height / 100).toFixed(2) + 'px'); }
  function fresh() {
    if (moved && Date.now() - movedT < 900) return moved;
    return live() || (cache && Date.now() - cacheT < 4000 ? cache : null);
  }
  function browser(name) {           // the browser's own method: some games wrap focus()/scrollIntoView(); take them from a blank frame
    if (!pristine) { try { var f = document.createElement('iframe'); f.style.display = 'none'; document.body.appendChild(f); var w = f.contentWindow; pristine = { focus: w.HTMLElement.prototype.focus, siv: w.Element.prototype.scrollIntoView }; f.remove(); } catch (e) { pristine = { focus: HTMLElement.prototype.focus, siv: Element.prototype.scrollIntoView }; } }
    return pristine[name];
  }
  function marker(y, h, f) {         // hidden read-only text field (no keyboard); f = font size, which sets the caret height
    var p = document.createElement('input');
    p.readOnly = true; p.tabIndex = -1; p.setAttribute('aria-hidden', 'true'); p.setAttribute('inputmode', 'none');
    p.style.cssText = 'position:absolute;left:0;top:' + Math.max(0, Math.round(y)) + 'px;width:4px;height:' + (h || 1) + 'px;opacity:0;border:0;padding:0;margin:0;font-size:' + (f || 16) + 'px;line-height:' + (h || 1) + 'px;pointer-events:none;caret-color:transparent';
    document.body.appendChild(p); return p;
  }
  // While the field holds focus, a game's own focus() call (often made in the same tap, e.g. on the Next button) would
  // pull focus off it before the page has moved, cancelling the move. Hold such calls back and replay them at cleanup.
  var parked = null, held = null;
  function cleanup(p, keep) {
    parked = p; held = null;
    setTimeout(function () {          // give the browser time to move the page before the field goes away
      var a = document.activeElement, ours = a === p || a === document.body || !a, want = held;
      parked = null; held = null;
      try { if (a === p) p.blur(); p.remove(); } catch (e) {}
      if (!ours) return;              // the student has tapped or tabbed somewhere else since: leave focus there
      try {
        if (want && want[0].isConnected) browser('focus').call(want[0], Object.assign({}, want[1] || {}, { preventScroll: true }));
        else if (keep && keep !== document.body && keep.isConnected) browser('focus').call(keep, { preventScroll: true });
      } catch (e) {}
    }, 300);
  }
  // Move the Canvas page so that frame y = t is the top of the screen
  function jump(s, t, o) {
    var keep = document.activeElement, H = s.H, p;
    if (!webkit) {                   // Chrome, Edge, Firefox, Android: scrollIntoView reaches the page around the frame
      // The frame's own page can be taller than the frame: for a moment (feedback just added, Canvas has not resized the
      // frame yet) or for good (Chrome counts the content of closed <details>). Then scrollIntoView first scrolls inside the
      // frame, by `over` px (as far as it can), and moves Canvas by that much less; the inside scroll is undone when the frame
      // grows, or by us. So park the marker `over` px lower, and set the inside scroll back to 0 at once. A target below the
      // frame's current bottom can't be reached yet: wait for Canvas to resize the frame (or 400 ms), then go.
      var se = document.scrollingElement || document.documentElement, tries = 0;
      (function go() {
        try { se.scrollTop = 0; } catch (e) {}
        var over = Math.max(0, se.scrollHeight - window.innerHeight);
        if (over && t >= window.innerHeight - 2 && tries++ === 0) {
          var done = false, again = function () { if (done) return; done = true; removeEventListener('resize', again); go(); };
          addEventListener('resize', again); setTimeout(again, 400); return;
        }
        var p = marker(t + over, 1), at = lastInput;
        try { browser('siv').call(p, { block: 'start', behavior: reduce() ? 'auto' : 'smooth' }); } catch (e) {}
        try { se.scrollTop = 0; } catch (e) {}
        // Chrome drops a smooth scroll when the page around the frame changes height mid-way (Canvas resizing the frame
        // for the new question). If the screen did not get there and the student has not touched anything since, jump.
        setTimeout(function () {
          var now = live();
          if (lastInput === at && now && Math.abs(now.v0 - t) > 40) {
            try { se.scrollTop = 0; var o2 = Math.max(0, se.scrollHeight - window.innerHeight); p.style.top = Math.round(t + o2) + 'px'; browser('siv').call(p, { block: 'start' }); se.scrollTop = 0; } catch (e) {}
          }
        }, 700);
        setTimeout(function () { try { p.remove(); } catch (e) {} measure(); }, 1200);
      })();
      moved = { v0: t, H: H, docH: s.docH, exact: s.exact }; movedT = Date.now(); return true;
    }
    // iPhone/iPad scroll a focused text field to the middle of the screen, even one already on screen: park a 1 px field
    // half a screen below the target spot (less 14 px, the middle of its caret). Desktop Safari moves only a field that is
    // off screen: centred if far off, flush with the edge if just past it. So a small move there uses a field as tall as
    // the move (its caret is ~1.093 x its font size) parked 1 px past the edge. Moves under 24 px are skipped.
    var d = t - s.v0, a = Math.abs(d), h;
    if (a < 24) return false;
    if (ios) p = marker(t + H / 2 - 14, 1);
    else if (a <= H * 0.8) { h = Math.max(20, (a - 1) / 1.093); p = marker(d < 0 ? s.v0 - 1 - h : s.v0 + H + 1, h, h); }
    else p = marker(t + H / 2, 1);
    var nv = t;
    try { browser('focus').call(p); } catch (e) {}
    moved = { v0: nv, H: H, docH: s.docH, exact: s.exact }; movedT = Date.now();
    cleanup(p, keep);
    return true;
  }
  function plan(s, d, o) {           // where the screen top should go (frame coords), or null to stay put
    var m = o.margin == null ? 12 : o.margin, v0 = s.v0, H = s.H, b = o.block || 'nearest', t = null;
    if (b === 'start') t = d.top - m;
    else if (b === 'center') t = (d.top + d.bottom) / 2 - H / 2;
    else if (b === 'question') { if (d.top < v0 || d.top > v0 + H * 0.35) t = d.top - m; }
    else { if (d.top < v0 + m) t = d.top - m; else if (d.bottom > v0 + H - m) t = Math.min(d.bottom - H + m, d.top - m); }
    if (t != null && o.keep && t > v0) {   // never push `keep` off the top; if its top is already above the screen, keep its last 80 px on screen
      var k = docRect(o.keep), want = t; t = Math.min(t, k.top >= v0 ? k.top - m : k.bottom - 80);
      // ...but the student must still see the start of `el` (right or wrong?): if the cap leaves it below the screen,
      // scroll at least far enough to show its first 100 px (feedback first, question top second, on a short phone screen)
      t = Math.max(t, Math.min(want, d.top + Math.min(100, d.bottom - d.top) + m - H));
      if (t <= v0) t = null;
    }
    if (t != null) t = Math.max(t, 0);
    if (t == null || Math.abs(t - v0) < 6) return null;
    return t;
  }
  function topBar(el) {               // height of a sticky or fixed bar covering the top of the window (0 if none)
    try {
      var x = Math.round(innerWidth / 2), n = document.elementFromPoint(x, 2), h = 0;
      for (; n && n !== document.body && n !== root; n = n.parentElement) {
        if (n.contains(el)) break;
        var p = getComputedStyle(n).position;
        if (p === 'fixed' || p === 'sticky') { var b = n.getBoundingClientRect(); if (b.top <= 2 && b.bottom < innerHeight / 3) h = b.bottom; break; }
      }
      return Math.max(0, h);
    } catch (e) { return 0; }
  }
  function reveal(el, o) {
    o = o || {}; if (!el || !el.getBoundingClientRect) return false;
    if (auto()) {
      var go = function (s) { if (!s) return false; var t = plan(s, docRect(el), o); if (t == null) return false; o.el = el; return jump(s, t, o); };
      var s = fresh();
      if (s) return go(s);           // synchronous, still inside the tap: iPhones require that
      slice().then(go); return true; // no recent touch (keyboard, timers): best effort
    }
    // own page, or a fixed-height frame (textbook box): this window scrolls. A sticky/fixed bar along the top (the game's
    // top bar) would cover the question, so the screen starts below it.
    var r = el.getBoundingClientRect(), ins = topBar(el), t = plan({ v0: scrollY + ins, H: innerHeight - ins }, { top: r.top + scrollY, bottom: r.bottom + scrollY }, o);
    if (t != null) t -= ins;
    if (t == null) return false;
    try { window.scrollTo({ top: t, behavior: reduce() ? 'auto' : (o.behavior || 'smooth') }); } catch (e) { window.scrollTo(0, t); }
    return true;
  }
  // After Next: the new question's top goes near the top of the screen, unless it is already in the top third
  function toQuestion(el, o) { o = o || {}; o.block = o.block || 'question'; return reveal(el, o); }
  window.ddView = { reveal: reveal, toQuestion: toQuestion, inCanvas: auto, screen: screenBox, _track: track, _unit: screenUnit };

  // In Canvas (sized frame) the games' own scroll calls do nothing on iPhone. Send the ones made right after a tap to the page.
  function recent() { return Date.now() - lastInput < 2500; }
  function hook() {
    if (window.ddViewHooked) return; window.ddViewHooked = true; track();
    var E = Element.prototype, siv = E.scrollIntoView, sTo = window.scrollTo, sBy = window.scrollBy;
    var HE = HTMLElement.prototype, foc = HE.focus;   // see cleanup(): hold a game's focus() while the page is moving
    HE.focus = function (a) { if (parked && this !== parked) { held = [this, a]; return; } return foc.apply(this, arguments); };
    E.scrollIntoView = function (a) {
      if (!auto()) return siv.apply(this, arguments);
      if (!recent()) return;
      var b = a === false ? 'nearest' : (a && typeof a === 'object' && a.block) || 'start';
      reveal(this, { block: b === 'end' ? 'nearest' : b });
    };
    if (E.scrollIntoViewIfNeeded) { var sin = E.scrollIntoViewIfNeeded; E.scrollIntoViewIfNeeded = function () { if (!auto()) return sin.apply(this, arguments); if (recent()) reveal(this, { block: 'nearest' }); }; }
    function toY(y) {                // a game asked this (unscrollable) window to scroll to y: show that spot at the top of the screen
      if (!recent()) return;
      y = Math.max(0, +y || 0);
      var go = function (s) { if (s && Math.abs(y - s.v0) >= 6) jump(s, y, {}); }, s = fresh();
      if (s) go(s); else slice().then(go);
    }
    window.scrollTo = function (a, b) { if (!auto()) return sTo.apply(window, arguments); toY(a && typeof a === 'object' ? a.top : b); };
    window.scrollBy = function (a, b) { if (!auto()) return sBy.apply(window, arguments); var d = a && typeof a === 'object' ? a.top : b, s = fresh(); if (d && s) toY(s.v0 + d); };
  }
  if (window.parent !== window) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hook); else hook(); }
})();
(function () {
  if (window.parent === window) return;                 // standalone page: nothing to do
  var root = document.documentElement, lastSent = 0, pending = false, honored = false, lastY = 0, pointerSeen = false;
  root.classList.add('dd-embedded');
  // A page with body{min-height:100vh} is always at least as tall as its frame, so it could never shrink back. Drop that floor.
  // flow-root keeps a child's top/bottom margin inside the body box, so the measured height includes it.
  var base = document.createElement('style');
  base.textContent = 'html.dd-embedded,html.dd-embedded body{min-height:0!important}html.dd-embedded body{display:flow-root}';
  (document.head || root).appendChild(base);

  function pageHeight() {
    // Measure the body box, not scrollHeight: scrollHeight is never smaller than the frame, so it would ratchet up forever.
    var b = document.body; if (!b) return 0;
    var cs = getComputedStyle(b);
    return Math.ceil(b.getBoundingClientRect().height + parseFloat(cs.marginTop || 0) + parseFloat(cs.marginBottom || 0));
  }
  function sync() {
    pending = false;
    var h = pageHeight(); if (!h) return;
    if (Math.abs(h - lastSent) < 2) return;
    lastSent = h;
    var before = window.innerHeight, asked = h;
    try { window.parent.postMessage({ subject: 'lti.frameResize', height: h }, '*'); } catch (e) {}
    // Switch on the embedded tweaks (incl. overflow:hidden) only once the host has really resized the frame for us:
    // the frame height must have changed after this message AND now match what we asked for. A frame that merely
    // happens to be about the right height already (the Study Hub's fixed 80vh player) does not count: that locked
    // scrolling in Mole-ky Way! on a laptop when its title screen came within 40 px of the frame (2026-12-16).
    setTimeout(function () {
      var now = window.innerHeight;
      if (!honored && Math.abs(now - before) >= 2 && Math.abs(now - asked) < 40) enable();
    }, 400);
  }
  function schedule() { if (pending) return; pending = true; requestAnimationFrame(sync); }

  /* Once the frame equals the content, "fixed" and "vh" mean the whole game, not what the student can see.
     Park toasts, modals and the confetti canvas near where the student last clicked instead. */
  function enable() {
    honored = true; root.classList.add('dd-autosize'); try { window.ddView._track(); setTimeout(window.ddView._unit, 300); } catch (e) {}   // start the live screen reading (ddView above)
    var css = document.createElement('style');
    css.textContent =
      'html.dd-autosize{overflow:hidden}' +
      'html.dd-autosize .toasts{position:absolute;bottom:auto;right:16px}' +
      'html.dd-autosize dialog[open]{position:absolute;margin:0 auto;max-height:640px}' +
      'html.dd-autosize dialog .modal-body{max-height:calc(640px - 64px)}' +
      'html.dd-autosize #celebrationCanvas{position:absolute;height:640px;width:100%}' +
      'html.dd-autosize dialog iframe{max-height:480px}';
    document.head.appendChild(css);
    placeToasts(); adoptFloaters(document.body); schedule();
  }

  /* Older games use their own position:fixed toasts, overlays and confetti layers (not .toasts / #celebrationCanvas).
     In a frame as tall as the game, those would land at the bottom or middle of the whole game, out of sight.
     Turn each one into an absolutely placed box near the student's last tap. */
  var floaters = [];
  var PARTY = '.confetti,.celebration,.celebrate,#celebrate,#celebration,.xp-bonus-layer';   // celebration layers and pieces: placed on the screen
  function docRect(el) { var r = el.getBoundingClientRect(); return { top: r.top + window.scrollY, bottom: r.bottom + window.scrollY, left: r.left, right: r.right }; }
  function screenNow() { try { if (window.ddView && window.ddView.screen) return window.ddView.screen(); } catch (e) {} return { top: anchorY(640), height: 640 }; }
  function isFloater(el) {
    if (!el || el.nodeType !== 1 || el.tagName === 'DIALOG' || el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return false;
    if (el.dataset.ddFloat || getComputedStyle(el).position !== 'fixed') return false;
    for (var a = el.parentElement; a && a !== document.body; a = a.parentElement) {   // only boxes positioned against the page
      if (getComputedStyle(a).position !== 'static' || a.tagName === 'DIALOG') return false;
    }
    return true;
  }
  function adoptFloaters(scope) {
    if (!scope || scope.nodeType !== 1) return;
    var list = [scope].concat(Array.prototype.slice.call(scope.querySelectorAll('*')));
    for (var i = 0; i < list.length; i++) {
      var el = list[i]; if (!isFloater(el)) continue;
      var cs = getComputedStyle(el),
          inset = cs.top !== 'auto' && cs.bottom !== 'auto' && parseFloat(cs.top) <= 1 && parseFloat(cs.bottom) <= 1,   // inset:0 overlay, even while hidden
          big = inset || el.getBoundingClientRect().height > Math.min(window.innerHeight, pageHeight()) * 0.8;
      var party = el.matches && el.matches(PARTY);
      if (party && !big) el.dataset.ddTop = parseFloat(cs.top) || 0;   // a piece's own offset from the screen top (e.g. -20px)
      el.dataset.ddFloat = party ? (big ? 'stage' : 'piece') : big ? 'cover' : 'note';
      el.style.setProperty('position', 'absolute', 'important');
      el.style.setProperty('bottom', 'auto', 'important');
      if (big && !party) { el.style.setProperty('height', '640px', 'important'); el.style.setProperty('max-height', '640px', 'important'); }
      floaters.push(el); placeFloater(el);
    }
  }
  function placeFloater(el, again) {
    var kind = el.dataset.ddFloat;
    if (kind === 'piece') { if (!again) el.style.setProperty('top', (screenNow().top + (+el.dataset.ddTop || 0)) + 'px', 'important'); return; }   // placed once: no jump mid-fall
    if (kind === 'stage') { var b = screenNow(); el.style.setProperty('top', b.top + 'px', 'important'); el.style.setProperty('height', b.height + 'px', 'important'); el.style.setProperty('max-height', b.height + 'px', 'important'); return; }
    var cover = kind === 'cover';
    el.style.setProperty('top', anchorY(cover ? 640 : Math.max(el.offsetHeight, 80)) + 'px', 'important');
  }
  function placeFloaters() { floaters = floaters.filter(function (f) { return f.isConnected; }); for (var i = 0; i < floaters.length; i++) if (!isTool(floaters[i])) placeFloater(floaters[i], true); }
  /* Tools that stay open while the student works (Retake Prep's Book/Calc buttons, the pop-up calculators) must not follow
     the finger: moved at touch-down they slid under it, so the press on Check answer / Grade my exam was lost (2026-12-11).
     They stay put during a press. Afterwards settle() moves small ones to a spot on screen that covers no button or
     answer box, and leaves a big panel where it was opened unless it has scrolled out of sight. */
  var CONTROLS = 'button,a[href],input,select,textarea,summary,label,[role="button"],[role="radio"],[tabindex="0"]', pressing = false, settleT = 0;
  function isTool(el) {
    return el.dataset.ddFloat === 'note' && el.offsetHeight > 0 && getComputedStyle(el).visibility !== 'hidden' &&
      getComputedStyle(el).pointerEvents !== 'none' && (el.matches('button,a[href]') || !!el.querySelector('button,a[href],input,select'));
  }
  function typingIn() {
    var a = document.activeElement;
    try { if (!matchMedia('(pointer:coarse)').matches) return null; } catch (e) { return null; }
    return a && a.matches && a.matches('textarea,input:not([type=radio]):not([type=checkbox]):not([type=range]):not([type=button]):not([type=submit])') && !a.readOnly && !a.disabled && !inFloater(a) ? docRect(a) : null;
  }
  function settleSoon(target, ms) { clearTimeout(settleT); settleT = setTimeout(function () { if (honored && !pressing) settle(target); }, ms || 80); }
  function settle(target) {
    var tools = floaters.filter(function (f) { return f.isConnected && isTool(f); }); if (!tools.length) return;
    var s = screenNow(), boxes = null;
    tools.forEach(function (el) {
      var r = docRect(el), h = r.bottom - r.top, seen = r.bottom > s.top + 8 && r.top < s.top + s.height - 8, max = Math.max(0, pageHeight() - h);
      if (h > 200) {                                     // a calculator or book panel
        if (seen || !target || !target.isConnected) return;
        var t = docRect(target); if (t.right > r.left && t.left < r.right) return;   // it would land on what was just tapped
        el.style.setProperty('top', Math.max(0, Math.min(s.top + 8, max)) + 'px', 'important'); return;
      }
      if (!boxes) boxes = Array.prototype.slice.call(document.querySelectorAll(CONTROLS)).filter(function (c) { return !inFloater(c) && (c.tagName !== 'LABEL' || c.querySelector('input')); }).map(docRect)
        .filter(function (b) { return b.bottom > b.top && b.right > b.left; });
      var near = boxes.filter(function (b) { return b.right > r.left - 6 && b.left < r.right + 6; });
      var over = function (y) { return near.reduce(function (n, b) { return n + Math.max(0, Math.min(b.bottom, y + h) - Math.max(b.top, y) + 6); }, 0); };
      var spot = function (a, z) { var best = a, least = Infinity; for (var y = a; y <= z && least > 0; y += 8) { var n = over(y); if (n < least) { least = n; best = y; } } return { y: best, n: least }; };
      /* typing on a phone: iOS slides the view to keep the answer box above the keyboard, and a framed page is not told.
         Near the box is the one place sure to be in view; used only if it has room that covers no control. */
      var box = typingIn(); if (box) {
        var lo = Math.max(0, box.top - 165), hi = Math.min(max, box.bottom + 90 - h);
        if (r.top >= lo && r.top <= hi && !over(r.top)) return;
        var near1 = hi >= lo ? spot(lo, hi) : { n: 1 };
        if (!near1.n) { el.style.setProperty('top', near1.y + 'px', 'important'); return; }
      }
      if (r.top >= s.top - 2 && r.bottom <= s.top + s.height + 2 && !over(r.top)) return;   // all of it on screen, covering nothing
      var from = Math.max(0, Math.min(s.top + 8, max)), to = Math.max(from, Math.min(s.top + s.height - h - 8, max)), best = spot(from, to).y;
      if (Math.abs(best - r.top) > 1) el.style.setProperty('top', best + 'px', 'important');
    });
  }
  function anchorY(box) {            // top edge for a floating box, near the last tap, kept inside the page
    var y = pointerSeen ? lastY : 0, h = Math.max(pageHeight(), 1);
    return Math.max(0, Math.min(y - (box || 0) / 2, h - (box || 0)));
  }
  function placeToasts() {
    var t = document.querySelector('.toasts'); if (t) t.style.top = anchorY(120) + 'px';
  }
  function placeDialog(d) {
    if (!d.open) return;
    d.style.top = anchorY(Math.min(640, pageHeight())) + 'px';
    try { d.scrollIntoView({ block: 'nearest' }); } catch (e) {}
  }
  function placeCanvas() {
    var c = document.getElementById('celebrationCanvas'); if (!c || c.hidden) return;
    var b = screenNow(); c.style.top = b.top + 'px'; c.style.height = b.height + 'px';   // over the screen; the game sizes its drawing with ddView.screen()
  }
  // A tap or focus INSIDE a floating overlay is not a new place on the page. Re-placing the overlay there would slide
  // its button out from under the pointer between press and release, so the click misses (Station Rotation's
  // "I'm at Station N" needed 3-5 clicks in Canvas).
  function inFloater(t) { return !!(t && t.closest && t.closest('[data-dd-float],dialog,.toasts')); }
  document.addEventListener('pointerdown', function (e) {
    pressing = true;
    if (inFloater(e.target)) {   // a tool's own button may open another panel: have the closed ones ready at this spot
      if (honored) { var was = lastY, seen = pointerSeen; lastY = e.pageY; pointerSeen = true; floaters.forEach(function (f) { if (f.isConnected && !f.offsetHeight) placeFloater(f, true); }); lastY = was; pointerSeen = seen; }
      return;
    }
    lastY = e.pageY; pointerSeen = true; if (honored) placeFloaters(); }, true);
  ['pointerup', 'pointercancel'].forEach(function (n) { document.addEventListener(n, function (e) { pressing = false; settleSoon(e.target, 120); }, true); });
  document.addEventListener('click', function (e) { pressing = false; settleSoon(e.target, 120); }, true);
  document.addEventListener('focusin', function (e) {
    var t = e.target; if (!t || !t.getBoundingClientRect || inFloater(t)) return;   // focus moving into a modal or overlay is not a new place on the page
    { lastY = t.getBoundingClientRect().top + window.scrollY; pointerSeen = true; if (honored) placeFloaters(); }
    if (t.matches('input,textarea,select')) setTimeout(function () { settleSoon(t, 1); }, 900);   // again once the phone's keyboard has opened and shifted the page
  }, true);

  function start() {
    sync();
    if (window.ResizeObserver) { var ro = new ResizeObserver(function () { schedule(); settleSoon(null, 250); }); ro.observe(root); if (document.body) ro.observe(document.body); }
    new MutationObserver(function (muts) {
      schedule();
      if (!honored) return;
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i], t = m.target;
        if (m.type === 'attributes' && t.tagName === 'DIALOG' && m.attributeName === 'open') placeDialog(t);
        if (m.type === 'attributes' && t.id === 'celebrationCanvas' && /^(hidden|width|height)$/.test(m.attributeName)) placeCanvas();   // shown, or redrawn while shown
        if (m.type === 'childList' && t.classList && t.classList.contains('toasts')) placeToasts();
        if (m.type === 'childList') for (var j = 0; j < m.addedNodes.length; j++) adoptFloaters(m.addedNodes[j]);
        if (m.type === 'attributes' && t.dataset && t.dataset.ddFloat && m.attributeName === 'class') placeFloater(t, true);
      }
    }).observe(root, { childList: true, subtree: true, attributes: true, characterData: true });
    window.addEventListener('resize', schedule);
    setTimeout(sync, 500); setTimeout(sync, 1500); setTimeout(sync, 3000);   // fonts/images landing late
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* Phone calculator (2026-12-11): an open calculator must never cover the Check button.
   Used by every game with a pop-up calculator: #calcDock (Retake Preps, Final Boss, Lab Practical, Algebra Trainer) and
   #calc (Scrub In). On screens up to 700 px wide, when the calculator opens:
     own page: the calculator stays a sheet at the bottom; the page gets room below and scrolls so Check sits just above it
     in Canvas (and Scrub In, whose calculator sits in the page): the calculator is placed right under the Check button
   With no Check button on screen (a mock exam), it goes under the answer box the student last used. */
(function () {
  if (window.ddCalcRoom) return; window.ddCalcRoom = true;
  var CHECK = '#bCheck,#checkBtn,#plugCheck,#chk,#lwCheck,#vlCheck,[data-tcheck]', END = '#bGrade,#eSubmit,#submit,#next';
  var dock = null, open = false, lastY = 0, lastField = null, pressing = false, downIn = false, want = false, oldPad = null;
  var ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent)), liftT = 0;
  function phone() { return window.innerWidth <= 700; }
  function canvas() { return !!(window.ddView && window.ddView.inCanvas && window.ddView.inCanvas()); }
  function box(el) { var r = el.getBoundingClientRect(); return { top: r.top + window.scrollY, bottom: r.bottom + window.scrollY, left: r.left, right: r.right, h: r.height }; }
  function shown(el) { return !!el && el.isConnected && el.offsetHeight > 0 && !dock.contains(el); }
  function anchor() {
    var best = null, d = Infinity;
    Array.prototype.forEach.call(document.querySelectorAll(CHECK), function (b) {   // several on a lab page: the one nearest the last tap, below it first
      if (!shown(b)) return; var y = box(b).top - lastY, n = y >= -60 ? y : 5000 - y; if (n < d) { d = n; best = b; }
    });
    return best || (shown(lastField) ? lastField : null);
  }
  function pad(px) {
    if (oldPad === null) oldPad = document.body.style.paddingBottom;
    document.body.style.paddingBottom = px ? px + 'px' : oldPad;
    if (!px) oldPad = null;
  }
  function sheet() { return getComputedStyle(dock).position === 'fixed'; }
  function place() {                                     // calculator that sits in the page: right under the anchor
    var a = anchor(); if (!a) return null;
    var y = box(a).bottom + 10, h = dock.offsetHeight;
    Array.prototype.forEach.call(document.querySelectorAll(END), function (b) { if (shown(b)) { var r = box(b); if (r.top < y + h && r.bottom > y) y = r.bottom + 10; } });
    var op = dock.offsetParent, off = op && op !== document.body && op !== document.documentElement ? box(op).top : 0;
    dock.style.setProperty('top', Math.round(y - off) + 'px', canvas() ? 'important' : '');
    pad(0); var lack = y + h + 16 - (document.body.getBoundingClientRect().bottom + window.scrollY);
    if (lack > 0) pad(Math.ceil(lack + (parseFloat(getComputedStyle(document.body).paddingBottom) || 0)));
    return a;
  }
  function show() {                                      // bring Check and the calculator on screen together
    want = false; if (!open || !phone()) return;
    if (!sheet()) {
      var p = place(); if (!p) return;
      if (canvas()) { window.ddView.reveal(dock, { block: 'nearest', keep: p }); return; }
      var pb = box(p), db = box(dock), y = Math.min(db.bottom + 8 - window.innerHeight, pb.top - 8);
      if (pb.top < window.scrollY || db.bottom > window.scrollY + window.innerHeight) window.scrollTo({ top: Math.max(0, y), behavior: 'auto' });
      return;
    }
    pad(dock.offsetHeight + 24);
    var a = anchor(); if (!a) return;
    var b = box(a), edge = dock.getBoundingClientRect().top - 10, bar = document.querySelector('.topbar'), over = bar && getComputedStyle(bar).position === 'sticky' ? bar.offsetHeight : 0;
    if (b.bottom - window.scrollY > edge || b.top - window.scrollY < over) window.scrollTo({ top: Math.max(0, b.bottom - edge), behavior: 'auto' });
  }
  function change() {
    var now = dock.offsetHeight > 0; if (now === open) return; open = now;
    if (!now) { if (oldPad !== null) pad(0); want = false; return; }
    if (!phone()) return;
    if (pressing) { want = true; setTimeout(function () { if (want) show(); }, 500); }   // opened at touch-down: wait for the tap to finish
    else show();
  }
  function start() {
    dock = document.querySelector('#calcDock,#calc.calc'); if (!dock) return;
    var css = document.createElement('style');
    css.textContent = '@media(max-width:700px){#calcDock .lcd{min-height:64px!important}#calcDock .scr{max-height:84px!important}#calcDock .tcalc-brand,#calcDock .calc-brand,#calcDock .tcalc-help,#calcDock .calc-help{display:none!important}' +
      '#calcDock{max-height:calc(100dvh - 134px)!important;padding-bottom:' + (ios ? 'calc(env(safe-area-inset-bottom) + 62px)' : '0') + '!important;background:#1f2228;overscroll-behavior:contain}html.dd-autosize #calcDock{max-height:none!important}' +
      '#calcDock .tcalc .keys,#calcDock .calc .keys,#calcDock .keys{margin-top:4px!important;row-gap:2px!important}#calcDock .keys button{min-height:36px!important}#calcDock .dpad button{min-height:0!important}}';
    document.head.appendChild(css);
    new MutationObserver(change).observe(dock, { attributes: true, attributeFilter: ['hidden', 'class'] });
    document.addEventListener('pointerdown', function (e) {
      pressing = true; downIn = dock.contains(e.target); if (downIn || (e.target.closest && e.target.closest('#xTools,#calcBtn'))) return; lastY = e.pageY;
    }, true);
    ['pointerup', 'pointercancel'].forEach(function (n) { document.addEventListener(n, function () { pressing = false; }, true); });
    /* iPhone sends no click when something new appeared under the finger, and only lets us move the Canvas page inside the
       tap itself: so move at the finger's lift, and drop a click that still follows (the page has moved under it) */
    if (ios) document.addEventListener('touchend', function () { if (want) { liftT = Date.now(); show(); } }, true);
    document.addEventListener('focusin', function (e) { var t = e.target; if (t.matches && t.matches('input,textarea,select') && !t.readOnly && !dock.contains(t)) lastField = t; }, true);
    document.addEventListener('click', function (e) {
      /* a calculator that opened at touch-down can be under the finger when it lifts: on Android that same tap then hit its
         close button, so it opened and shut at once. A tap that began outside the calculator never presses its keys. */
      if (e.detail > 0 && ((dock.contains(e.target) && !downIn) || Date.now() - liftT < 400)) { e.preventDefault(); e.stopImmediatePropagation(); }
      if (want) { show(); return; }
      if (!open || !phone() || sheet() || dock.contains(e.target)) return;
      setTimeout(function () {                           // the page changed under an open calculator (feedback, next question)
        var a = open && anchor(); if (!a || a === lastField) return; var r = box(a), d = box(dock);
        if (r.top < d.bottom && r.bottom > d.top && r.left < d.right && r.right > d.left) place();
      }, 350);
    }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 0); }); else start();
})();
