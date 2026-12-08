/* party.v1.js: shared celebrations for Dr. Dan's study games.

   Load:  <script src="https://itsdrdan.github.io/games/brand/party.v1.js" defer></script>
   Use:   ddParty.celebrate()                      a different effect each time
          ddParty.celebrate({effect: 'balloons'})   one effect by name (see ddParty.effects)
          ddParty.celebrate({big: true})            two effects at once (streaks, level-ups, a finished quiz)
          ddParty.celebrate({effects: ['confetti','sparkles']})   pick only from these
          ddParty.big()                            the next celebration (within 3 s) plays two effects: call it just
                                                   before a game's own confetti() when a student finishes a quiz/mode,
                                                   earns an achievement or levels up

   Streaks: games/track.js announces every answer on the page (a 'dd:answer' event; nothing extra is sent anywhere).
   At 5 and 10 right in a row, then every 10, the celebration for that answer is big. If the game's own celebration
   already started, a second effect joins it; if the game shows none, a big one plays on its own.

   Effects: confetti, balloons (they pop at the top), fireworks, sparkles, bubbles (rise and pop), emoji (🧪⚛️🎉 rain).
   Drawn on one canvas over the student's screen, also inside Canvas (uses ddView.screen() from embed.js when it is
   loaded). Nothing happens when the student asked for reduced motion or the tab is hidden. Taps go through to the game. */
(function () {
  if (window.ddParty) return;
  var COLS = ['#ff7d73', '#70b7e8', '#8fd8c8', '#f7c968', '#b9a3e6', '#f2a8c4', '#7fc98f'];
  var EMOJI = ['🧪', '⚛️', '🎉', '✨', '🔬', '🧬', '⭐', '🎈', '💡'];
  var cv = null, ctx = null, frame = 0, last = '', active = [], lastAt = -1e9, bigNext = -1e9, streakBig = -1e9, soloT = 0, streak = 0, sGame = '';
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function col() { return pick(COLS); }
  function reduce() { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  function inCanvas() { try { return !!(window.ddView && ddView.inCanvas && ddView.inCanvas()); } catch (e) { return false; } }
  function screenBox() {   // the part of the page the student sees
    try { if (window.ddView && ddView.screen) return ddView.screen(); } catch (e) {}
    return { top: window.scrollY || 0, height: window.innerHeight };
  }
  function stage() {
    if (!cv) {
      cv = document.createElement('canvas'); cv.id = 'ddPartyCanvas'; cv.setAttribute('aria-hidden', 'true');
      cv.dataset.ddFloat = 'self';   // embed.js: placed here, not moved like the games' own layers
      cv.style.cssText = 'position:fixed;left:0;top:0;width:100%;pointer-events:none;z-index:2147483000';
      document.body.appendChild(cv); ctx = cv.getContext('2d');
    }
    var w = document.documentElement.clientWidth || window.innerWidth, b = screenBox(), h = Math.max(200, Math.round(b.height)), d = Math.min(window.devicePixelRatio || 1, 2);
    if (inCanvas()) { cv.style.position = 'absolute'; cv.style.top = b.top + 'px'; }   // over the slice Canvas shows
    else { cv.style.position = 'fixed'; cv.style.top = '0'; }
    cv.style.height = h + 'px'; cv.width = Math.round(w * d); cv.height = Math.round(h * d); ctx.setTransform(d, 0, 0, d, 0, 0);
    cv.hidden = false;
    return { w: w, h: h };
  }

  /* Each effect: make(w, h) -> {dur, draw(ctx, ms)} */
  var FX = {
    confetti: function (w, h) {
      var P = []; for (var i = 0; i < 130; i++) P.push({ x: rnd(0, w), y: rnd(-h * .6, -10), v: rnd(.13, .32), dx: rnd(-.09, .09), s: rnd(5, 11), ph: rnd(0, 7), c: col() });
      return { dur: 3600, draw: function (c, ms) {
        P.forEach(function (p) {
          var x = p.x + p.dx * ms + Math.sin(ms * .003 + p.ph) * 13, y = p.y + p.v * ms + .000018 * ms * ms; if (y > h + 20) return;
          c.save(); c.translate(x, y); c.rotate(ms * .005 + p.ph); c.fillStyle = p.c; c.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .7); c.restore();
        });
      } };
    },
    balloons: function (w, h) {
      var n = Math.max(9, Math.round(w / 34)), P = [];
      for (var i = 0; i < n; i++) P.push({ x: (i + .5) * w / n + rnd(-w / (2 * n), w / (2 * n)), y: h + rnd(30, h * .5), v: rnd(.16, .27), s: rnd(15, 25), ph: rnd(0, 7), c: col(), popAt: rnd(h * .06, h * .3), popped: -1 });
      return { dur: 5200, draw: function (c, ms) {
        P.forEach(function (p) {
          var x = p.x + Math.sin(ms * .002 + p.ph) * 14, y = p.y - p.v * ms;
          if (p.popped < 0 && y <= p.popAt) p.popped = ms;
          if (p.popped >= 0) {   // pop: a ring of bits flying out, then gone
            var a = ms - p.popped; if (a > 450) return; c.save(); c.globalAlpha = 1 - a / 450; c.fillStyle = p.c;
            for (var k = 0; k < 10; k++) { var t = k / 10 * Math.PI * 2, r = p.s * .6 + a * .12; c.fillRect(p.x + Math.cos(t) * r - 2, p.popAt + Math.sin(t) * r - 2, 4, 4); }
            c.restore(); return;
          }
          if (y > h + 80) return;
          c.save(); c.strokeStyle = 'rgba(90,90,110,.55)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y + p.s * 1.2);
          c.bezierCurveTo(x + 8, y + p.s * 1.8, x - 8, y + p.s * 2.4, x + 3, y + p.s * 3.1); c.stroke();
          c.fillStyle = p.c; c.beginPath(); c.ellipse(x, y, p.s * .8, p.s, 0, 0, Math.PI * 2); c.fill();
          c.beginPath(); c.moveTo(x - 4, y + p.s * .92); c.lineTo(x + 4, y + p.s * .92); c.lineTo(x, y + p.s * 1.2); c.fill();
          c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(x - p.s * .3, y - p.s * .35, p.s * .16, p.s * .26, -.5, 0, Math.PI * 2); c.fill();
          c.restore();
        });
      } };
    },
    fireworks: function (w, h) {
      var B = []; for (var i = 0; i < 6; i++) { var R = []; for (var k = 0; k < 36; k++) R.push({ a: rnd(0, Math.PI * 2), v: rnd(.055, .15), r: rnd(1.4, 3.3) }); B.push({ x: rnd(w * .12, w * .88), y: rnd(h * .14, h * .55), t0: i * 330, c: col(), R: R }); }
      return { dur: 3100, draw: function (c, ms) {
        B.forEach(function (b) {
          var age = ms - b.t0; if (age < 0 || age > 1250) return;
          c.save(); c.globalAlpha = Math.max(0, 1 - age / 1250); c.fillStyle = b.c; c.shadowColor = b.c; c.shadowBlur = 9;
          b.R.forEach(function (r) { c.beginPath(); c.arc(b.x + Math.cos(r.a) * r.v * age, b.y + Math.sin(r.a) * r.v * age + .00004 * age * age, r.r, 0, Math.PI * 2); c.fill(); });
          c.restore();
        });
      } };
    },
    sparkles: function (w, h) {
      var S = []; for (var i = 0; i < 42; i++) S.push({ x: rnd(0, w), y: rnd(0, h), t0: rnd(0, 1800), s: rnd(6, 15), c: pick(['#f7c968', '#ffffff', '#b9a3e6', '#70b7e8', '#f2a8c4']) });
      function star(c, x, y, r) { c.beginPath(); for (var k = 0; k < 8; k++) { var t = k * Math.PI / 4, q = k % 2 ? r * .32 : r; c.lineTo(x + Math.cos(t) * q, y + Math.sin(t) * q); } c.closePath(); c.fill(); }
      return { dur: 3000, draw: function (c, ms) {
        S.forEach(function (s) {
          var a = ms - s.t0; if (a < 0 || a > 1100) return; var k = Math.sin(a / 1100 * Math.PI);
          c.save(); c.globalAlpha = k; c.fillStyle = s.c; c.shadowColor = s.c; c.shadowBlur = 10; c.translate(s.x, s.y); c.rotate(a * .002); star(c, 0, 0, s.s * k); c.restore();
        });
      } };
    },
    bubbles: function (w, h) {
      var P = []; for (var i = 0; i < 34; i++) P.push({ x: rnd(0, w), y: h + rnd(10, h * .6), v: rnd(.14, .3), r: rnd(7, 22), ph: rnd(0, 7), popAt: rnd(h * .05, h * .6), popped: -1, c: pick(['#70b7e8', '#8fd8c8', '#b9a3e6']) });
      return { dur: 4600, draw: function (c, ms) {
        P.forEach(function (p) {
          var x = p.x + Math.sin(ms * .003 + p.ph) * 10, y = p.y - p.v * ms;
          if (p.popped < 0 && y <= p.popAt) { p.popped = ms; p.px = x; }
          c.save();
          if (p.popped >= 0) {   // pop: a quick expanding ring
            var a = ms - p.popped; if (a > 260) { c.restore(); return; }
            c.globalAlpha = 1 - a / 260; c.strokeStyle = p.c; c.lineWidth = 2; c.beginPath(); c.arc(p.px, p.popAt, p.r + a * .08, 0, Math.PI * 2); c.stroke(); c.restore(); return;
          }
          if (y > h + 30) { c.restore(); return; }
          c.globalAlpha = .85; c.fillStyle = p.c + '33'; c.strokeStyle = p.c; c.lineWidth = 1.6;
          c.beginPath(); c.arc(x, y, p.r, 0, Math.PI * 2); c.fill(); c.stroke();
          c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.arc(x - p.r * .35, y - p.r * .35, p.r * .2, 0, Math.PI * 2); c.fill();
          c.restore();
        });
      } };
    },
    emoji: function (w, h) {
      var set = [pick(EMOJI), pick(EMOJI), '🎉'], P = [];
      for (var i = 0; i < 28; i++) P.push({ x: rnd(10, w - 10), y: rnd(-h * .7, -30), v: rnd(.14, .26), s: rnd(22, 36), rot: rnd(-.002, .002), ph: rnd(0, 7), e: pick(set) });
      return { dur: 4200, draw: function (c, ms) {
        c.textAlign = 'center'; c.textBaseline = 'middle';
        P.forEach(function (p) {
          var y = p.y + p.v * ms + .000012 * ms * ms; if (y > h + 40) return;
          c.save(); c.translate(p.x + Math.sin(ms * .002 + p.ph) * 12, y); c.rotate(ms * p.rot); c.font = p.s + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; c.fillText(p.e, 0, 0); c.restore();
        });
      } };
    }
  };
  var NAMES = Object.keys(FX);

  function loop() {   // one animation loop draws every running effect
    if (frame) return;
    (function draw(now) {
      if (!active.length || document.visibilityState === 'hidden') { active = []; if (ctx) ctx.clearRect(0, 0, cv.width, cv.height); if (cv) cv.hidden = true; frame = 0; return; }
      ctx.clearRect(0, 0, cv.width, cv.height);
      active = active.filter(function (a) { var ms = now - a.t0; if (ms > a.run.dur) return false; if (ms >= 0) a.run.draw(ctx, ms); return true; });
      frame = requestAnimationFrame(draw);
    })(performance.now());
  }
  function start(names, add) {
    var sz = stage(), t0 = performance.now();
    if (!add) active = [];
    names.forEach(function (n) { active.push({ run: FX[n](sz.w, sz.h), t0: t0, name: n }); });
    loop();
  }

  function celebrate(o) {
    o = o || {};
    if (reduce() || document.visibilityState === 'hidden' || !document.body) return null;
    var now = performance.now(), big = !!o.big;
    if (now - bigNext < 3000) { big = true; bigNext = -1e9; }                                 // ddParty.big() just before
    if (now - streakBig < 1000) { big = true; streakBig = -1e9; clearTimeout(soloT); }        // a streak milestone just before
    var pool = (o.effects || NAMES).filter(function (n) { return FX[n]; }); if (!pool.length) pool = NAMES;
    var names;
    if (o.effect && FX[o.effect]) names = [o.effect];
    else {
      var fresh = pool.filter(function (n) { return n !== last; }); if (!fresh.length) fresh = pool;
      names = [pick(fresh)];
      if (big) { var more = pool.filter(function (n) { return n !== names[0]; }); if (more.length) names.push(pick(more)); }
    }
    last = names[0]; lastAt = now;
    start(names, false);
    return names.join('+');
  }

  /* add a second effect to the celebration already on screen (a streak milestone that arrives just after it) */
  function joinIn() {
    var on = active.map(function (a) { return a.name; }), more = NAMES.filter(function (n) { return on.indexOf(n) < 0; });
    if (!more.length || on.length > 1) return; start([pick(more)], true);
  }

  function milestone(n) { return n === 5 || n === 10 || (n > 10 && n % 10 === 0); }
  addEventListener('dd:answer', function (e) {
    var d = e.detail || {}, g = String(d.game || '');
    if (g !== sGame) { sGame = g; streak = 0; }
    if (!d.correct) { streak = 0; return; }
    if (!milestone(++streak) || reduce() || document.visibilityState === 'hidden') return;
    var now = performance.now();
    streakBig = now; clearTimeout(soloT);                              // the game's celebration for this answer will be big,
    if (now - lastAt < 1500 && active.length) { joinIn(); return; }   // or, if it already started, a second effect joins it
    soloT = setTimeout(function () { if (streakBig > 0) { streakBig = -1e9; celebrate({ big: true }); } }, 700);   // or play one if none comes
  });

  window.ddParty = { celebrate: celebrate, big: function () { bigNext = performance.now(); }, effects: NAMES.slice(), streak: function () { return streak; }, on: function () { return active.map(function (a) { return a.name; }); } };
})();
