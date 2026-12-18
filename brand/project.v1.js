/* 📽️ ddProject v1: shared projector mode (class vote) for the ItsDrDan study games.
   Open any game with ?project (index.html?project). embed.js loads this file ONLY then, after it has already
   switched off saving for the visit (localStorage writes stay in memory, no ddTrack stats, no class-board posts).
   Without ?project nothing here runs.

   What the room sees
     - The game's current multiple-choice question, big, on a full-screen stage: the question on top, the choices
       as A–D cards (2 × 2 when they are short), sized to fit the screen (1280×720 up to 1920×1080) with no scrolling.
     - Class votes first: the class calls out a letter; the teacher taps that card (or presses A–D / 1–4), then
       Reveal (Enter). The tap goes to the game's own button, so the game grades it; the stage copies the game's
       right/wrong marks and its explanation. Wrong, and the game lets you try again: pick another card.
       Next → (Enter or N) presses the game's own Next button.
     - "▦ Game view" (G) shows the game itself, for menus and modes; "📽️ Big view" returns. When no question is on
       screen (a menu, a start page) the game shows with a slim header and a one-line projector bar.
     - Toasts, tours, badge pop-ups and the feedback pill are hidden; "✕ Exit projector" is always top right.
   Look and rules follow the arcade games' own projector modes (Buffer Tower ?project&mode=daily,
   Chirality Pilot ?project, Salt Mine's projector vault): dark bar, A–D labels, nothing saved.

   Finding the question (works for most games with no change)
     choices  = 2–8 visible, clickable buttons side by side whose class/id says choice / opt / option / answer
                (.choice, .opt, .option, .opts > button, .choices > button, …), or that sit in such a box
     stem     = the visible question text above them: #prompt / #stem / #question / .question / .prompt / #equation …
                in the same card, else the nearest text block above the choices
     marks    = right / correct / ok / good  vs  wrong / incorrect / bad / no  classes on the choices after a tap
     feedback = #feedback / #fb / .feedback / *Feedback / .explain near the question
     check    = a visible Check / Submit button under the choices, pressed after the pick when the tap only selected it
     next     = a visible button reading Next / New question / Continue
   Hook for games the guesswork can't read (call any time; settings merge, later wins):
     ddProject.register({
       off: true,                          // keep the shared stage out (the game has its own, or no MC questions)
       choices:  '.cards > button' | function () { return [el, …] },   // the current answer buttons, in order
       stem:     '#qText' | function () { return [el, …] },            // what to show as the question
       feedback: '#why' | function () { return el },                   // explanation shown after Reveal
       check:    '#lockIn' | function () { return el },                // "pick, then Check" games: the game's Check button
       next:     '#goOn' | function () { return el },                  // the game's Next button
       status:   function (el, i) { return 'ok' | 'bad' | null }       // how the game marks a graded choice
     });
   Before embed.js has loaded (inline scripts), push instead: (window.ddProjectQ = window.ddProjectQ || []).push({...}). */
(function () {
  if (window.ddProjectUI) return; window.ddProjectUI = true;
  var D = document, root = D.documentElement;
  var P = window.ddProject = window.ddProject || { on: true };
  var H = {};
  function register(o) { if (!o) return; for (var k in o) H[k] = o[k]; if (H.off) off(); else soon(); }
  var pend = [].concat(P._q || [], Array.isArray(window.ddProjectQ) ? window.ddProjectQ : []);
  P.register = register; window.ddProjectQ = { push: register };
  pend.forEach(function (o) { for (var k in o) H[k] = o[k]; });

  /* ---------- look ---------- */
  var CSS = [
    /* hidden while projecting: toasts, tours, badge/streak pop-ups, the feedback pill */
    'html.dd-proj .toast,html.dd-proj .toasts,html.dd-proj #toast,html.dd-proj #toasts,html.dd-proj [class*="toast"]:not([class*="ddp-"]),',
    'html.dd-proj .ddtour-pop,html.dd-proj .ddtour-btn,html.dd-proj #tourSlot,html.dd-proj [class*="badge-pop"],html.dd-proj [class*="badgePop"],',
    'html.dd-proj [id*="badgePop"],html.dd-proj [class*="newBadge"],html.dd-proj [class*="new-badge"],html.dd-proj .dd-fb-pill,html.dd-proj #ddFeedbackBtn,',
    'html.dd-proj .ddp-gone{display:none!important}',
    /* slim header in game view */
    'html.dd-proj .ddtour-hi{outline:none!important}',
    'html.dd-proj .intro .lede,html.dd-proj .hero p,html.dd-proj .hero .sub,html.dd-proj .hero .tagline,html.dd-proj .dd-help,html.dd-proj .dd-steps,html.dd-proj .dd-tips,html.dd-proj .howto-row{display:none!important}',
    'html.dd-proj .hero,html.dd-proj header.topbar{padding-top:6px!important;padding-bottom:6px!important;min-height:0!important}',
    'html.dd-proj .intro img,html.dd-proj .hero img{max-height:64px!important;width:auto!important}',
    'html.dd-proj .hero h1,html.dd-proj .intro h1,html.dd-proj header.topbar h1{font-size:clamp(20px,2.2vw,30px)!important;margin:0!important}',
    'html.dd-proj body{padding-top:44px!important}',
    'html.dd-proj.ddp-staged body{overflow:hidden!important}',
    /* the bar (game view) and the exit button */
    '#ddpBar{position:fixed;left:0;right:0;top:0;z-index:2147483600;display:flex;align-items:center;gap:12px;background:#2d3341;color:#fff;',
    ' font:600 16px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;padding:6px 210px 6px 14px;min-height:44px;box-sizing:border-box}',
    '#ddpBar[hidden]{display:none}#ddpBar b{white-space:nowrap}#ddpBar span{flex:1;min-width:0;opacity:.92}',
    '#ddpBar button,#ddpExit,.ddp-btn{font:800 16px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;border-radius:12px;cursor:pointer;min-height:40px;padding:0 16px;border:2px solid transparent}',
    '#ddpBar button{background:#ffd76a;color:#2d3341}#ddpBar button[hidden]{display:none}',
    '#ddpExit{position:fixed;top:4px;right:10px;z-index:2147483647;background:#fff;color:#b3261e;border-color:#b3261e}',
    '#ddpExit:hover,#ddpExit:focus-visible{background:#b3261e;color:#fff}',
    /* the stage */
    '#ddpStage{position:fixed;inset:0;z-index:2147483500;background:#f4f6fb;color:#1d2330;display:flex;flex-direction:column;',
    ' font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;--f:40px}',
    '#ddpStage[hidden]{display:none}',
    '#ddpStage .ddp-top{flex:none;display:flex;align-items:center;gap:14px;background:#2d3341;color:#fff;padding:6px 210px 6px 18px;min-height:52px;box-sizing:border-box;font-size:18px}',
    '#ddpStage .ddp-top b{font-size:20px;white-space:nowrap}#ddpStage .ddp-top .ddp-t{flex:1;min-width:0;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '#ddpStage .ddp-top button{background:transparent;color:#ffd76a;border:2px solid #ffd76a}',
    '#ddpStage .ddp-main{flex:1;min-height:0;overflow:hidden;display:flex;flex-direction:column;gap:calc(var(--f)*.55);padding:calc(var(--f)*.6) 4vw calc(var(--f)*.4);box-sizing:border-box}',
    '#ddpStage .ddp-stem{font-size:var(--f);font-weight:700;line-height:1.28;text-align:center}',
    '#ddpStage .ddp-stem>*{margin:0 auto calc(var(--f)*.25)!important;max-width:100%!important;font-size:inherit!important;color:inherit!important;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;text-align:center!important}',
    '#ddpStage .ddp-stem :not(svg *){font-size:inherit;line-height:inherit;max-width:100%}',
    '#ddpStage img,#ddpStage svg,#ddpStage canvas{max-width:100%;height:auto;max-height:calc(var(--f)*7);vertical-align:middle}',
    '#ddpStage .ddp-ch{display:grid;grid-template-columns:1fr;gap:calc(var(--f)*.35);font-size:calc(var(--f)*.88)}',
    '#ddpStage .ddp-ch.two{grid-template-columns:1fr 1fr}',
    '#ddpStage .ddp-ch.pics{grid-template-columns:repeat(var(--n),minmax(0,1fr))}#ddpStage .ddp-ch.pics .ddp-card{flex-direction:column;justify-content:center}',
    '#ddpStage .ddp-ch.pics .ddp-x{flex:none;text-align:center;overflow:visible}#ddpStage .ddp-ch.pics img,#ddpStage .ddp-ch.pics svg{max-height:none}',
    '#ddpStage .ddp-card{display:flex;align-items:center;gap:calc(var(--f)*.45);text-align:left;background:#fff;color:#1d2330;border:4px solid #c9d1e3;border-radius:18px;',
    ' padding:calc(var(--f)*.3) calc(var(--f)*.5);font:inherit;font-weight:700;line-height:1.25;cursor:pointer;min-height:calc(var(--f)*1.7);box-shadow:0 3px 0 #c9d1e3}',
    '#ddpStage .ddp-card:hover{border-color:#7b5cc4}',
    '#ddpStage .ddp-card :not(svg):not(svg *){font-size:inherit!important;line-height:inherit}',
    '#ddpStage .ddp-L{flex:none;display:inline-grid;place-items:center;width:calc(var(--f)*1.35);height:calc(var(--f)*1.35);border-radius:50%;background:#7b5cc4;color:#fff;font-weight:900}',
    '#ddpStage .ddp-x{flex:1;min-width:0;overflow:hidden;text-align:left}',
    '#ddpStage .ddp-card.pick{border-color:#1565c0;background:#e3efff;box-shadow:0 0 0 5px #90c2ff}',
    '#ddpStage .ddp-card.pick .ddp-L{background:#1565c0}',
    '#ddpStage .ddp-card.ok{border-color:#1b7a35;background:#e3f6e8;box-shadow:0 0 0 5px #8fd3a1}#ddpStage .ddp-card.ok .ddp-L{background:#1b7a35}',
    '#ddpStage .ddp-card.bad{border-color:#b3261e;background:#fde8e6;opacity:.85}#ddpStage .ddp-card.bad .ddp-L{background:#b3261e}',
    '#ddpStage .ddp-card.ok .ddp-x:after{content:"  ✓ correct";color:#1b7a35;white-space:nowrap}',
    '#ddpStage .ddp-card.bad .ddp-x:after{content:"  ✗";color:#b3261e}',
    '#ddpStage.revealed.graded .ddp-card:not(.ok):not(.bad){opacity:.55}',
    '#ddpStage .ddp-fb{font-size:calc(var(--f)*.62);line-height:1.35;background:#fff;border-left:8px solid #7b5cc4;border-radius:12px;padding:calc(var(--f)*.3) calc(var(--f)*.5)}',
    '#ddpStage .ddp-fb[hidden]{display:none}#ddpStage .ddp-fb :not(svg *){font-size:inherit!important;max-width:100%}#ddpStage .ddp-fb{max-height:42%;overflow-y:auto;flex:none}',
    '#ddpStage .ddp-fb button,#ddpStage .ddp-stem button,#ddpStage .ddp-fb input{display:none!important}',
    '#ddpStage .ddp-bot{flex:none;display:flex;align-items:center;gap:14px;padding:10px 4vw 14px;background:#e8ecf5;font-size:18px}',
    '#ddpStage .ddp-say{flex:1;min-width:0;font-weight:600}',
    '#ddpStage .ddp-go{background:#7b5cc4;color:#fff;font-size:22px;min-height:56px;padding:0 28px}',
    '#ddpStage .ddp-go[disabled]{background:#b9b2cc;cursor:default}#ddpStage .ddp-go[hidden]{display:none}',
    '#ddpStage .ddp-btn:focus-visible,#ddpStage .ddp-card:focus-visible,#ddpBar button:focus-visible{outline:4px solid #ffb300;outline-offset:2px}'
  ].join('\n');
  var st = D.createElement('style'); st.id = 'ddpCss'; st.textContent = CSS; (D.head || root).appendChild(st);

  /* ---------- helpers ---------- */
  function $all(sel, r) { try { return Array.prototype.slice.call((r || D).querySelectorAll(sel)); } catch (e) { return []; } }
  function ours(el) { return !!(el && el.closest && el.closest('#ddpStage,#ddpBar,#ddpExit')); }
  function cls(el) { return ((el.id || '') + ' ' + (typeof el.className === 'string' ? el.className : (el.getAttribute && el.getAttribute('class')) || '')); }
  function txt(el) { return (el.textContent || '').replace(/\s+/g, ' ').trim(); }
  function seen(el) {
    if (!el || !el.isConnected || ours(el)) return false;
    var r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false;
    for (var n = el; n && n !== D.body; n = n.parentElement) {
      var cs = getComputedStyle(n); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false;
      if (n.tagName === 'DETAILS' && !n.open && n !== el && !(n.firstElementChild && n.firstElementChild.contains(el))) return false;
      if (n.tagName === 'DIALOG' && !n.open) return false;
      if (n.hasAttribute('hidden') || n.getAttribute('aria-hidden') === 'true') return false;
    }
    return true;
  }
  function pick(v, fallback) { try { if (typeof v === 'function') v = v(); if (typeof v === 'string') v = $all(v); } catch (e) { v = null; } return v == null ? fallback : v; }
  function arr(v) { return !v ? [] : v.length != null && !v.nodeType ? Array.prototype.slice.call(v) : [v]; }
  function clickable(el) { return el.matches('button,[role="button"],[role="radio"],[role="option"],a[href],label,input[type="radio"],input[type="button"]') || el.onclick != null || el.hasAttribute('onclick') || getComputedStyle(el).cursor === 'pointer'; }

  /* ---------- find the current question ---------- */
  var CHOICE = /choice|option|(^|[\s_-])opts?($|[\s_-])|(^|[\s_-])ans(wer)?s?($|[\s_-])|answer-?btn|mcq?($|[\s_-])/i;
  var NOTCHOICE = /(^|\s)dd-(btn|answer|steps|modes|mgroup|group|start)|mode|tab|nav|menu|tool|letter|label-only|opt-body|lab-?choices-head/i;
  var NAV = /^(next|new question|check|hint|skip|start|reset|back|menu|try again|show|reveal|close|ok|play|continue|🔊|🔇|⏭|↻)/i;
  function looksChoice(el) {
    var c = cls(el), pc = el.parentElement ? cls(el.parentElement) : '';
    if (!CHOICE.test(c) && !(el.tagName === 'BUTTON' && CHOICE.test(pc))) return false;
    if (!clickable(el)) return false;
    if (NOTCHOICE.test(c) && !/choice|option/i.test(c)) return false;
    if (NAV.test(txt(el)) && !/choice|option/i.test(c)) return false;
    return CHOICE.test(c) || (el.tagName === 'BUTTON' && CHOICE.test(pc) && !NOTCHOICE.test(pc));
  }
  function choiceGroups() {
    var map = new Map();
    $all('button,[role="button"],[role="radio"],[role="option"],label,li,div,a').forEach(function (el) {
      if (!looksChoice(el) || !seen(el)) return;
      if (el.parentElement && looksChoice(el.parentElement) && map.has(el.parentElement.parentElement)) return;
      var p = el.parentElement; if (!map.has(p)) map.set(p, []); map.get(p).push(el);
    });
    var out = [];
    map.forEach(function (els) {
      els = els.filter(function (e) { return !els.some(function (o) { return o !== e && o.contains(e); }); });
      if (els.length >= 2 && els.length <= 8 && els.every(function (e) { return e.tagName === els[0].tagName; })) out.push(els);
    });
    return out;
  }
  var STEM = /(^|[^a-z])(question|prompt|stem|qtext|q-text|qtxt|problem|scenario|equation|ask|clue)(?![a-z])|question|prompt|stem/i;
  var STEMNOT = /quiz(bar|tag)|progress|score|streak|bar$|count|timer|clock|feedback|hint|lab-?bench-?head/i;
  var LIVE = 'button,input,select,textarea,canvas,video,iframe,[role="slider"],[contenteditable="true"]';
  function before(a, b) { return !!(b.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_PRECEDING); }
  function stemFor(ch) {
    var first = ch[0], start = first.parentElement;
    for (var a = start, up = 0; a && a !== D.body && up < 6; a = a.parentElement, up++) {
      var f = $all('[id],[class]', a).filter(function (el) {
        return !el.contains(first) && before(el, first) && STEM.test(cls(el)) && !STEMNOT.test(cls(el)) && txt(el).length > 1 && !el.matches('button') && seen(el);
      });
      f = f.filter(function (el) { return !f.some(function (o) { return o !== el && o.contains(el); }); });
      if (f.length) {   // plus what sits between the question and the choices (a formula box, a picture, a model)
        for (var n = f[f.length - 1].nextElementSibling; n && !n.contains(first); n = n.nextElementSibling)   // not a live simulation (controls, canvas) or a timer
          if (seen(n) && f.indexOf(n) < 0 && !/hint|tip|feedback|timer|clock|watch|countdown|progress|sim|lab/i.test(cls(n)) && !$all(LIVE, n).length && !n.matches(LIVE)) f.push(n);
        return f;
      }
    }
    for (var n = start; n && n !== D.body; n = n.parentElement) {
      for (var s = n.previousElementSibling; s; s = s.previousElementSibling) {
        if (seen(s) && txt(s).length >= 6 && !$all('button', s).length && !/^H1$/.test(s.tagName)) return [s];
      }
    }
    return [];
  }
  var FB = /(^|[^a-z])(feedback|fb|explain|explanation|result|verdict|why)(?![a-z])|feedback|explain/i;
  var fbSeen = new WeakMap();   // what each feedback box said when the question was drawn: only what changes after Reveal is the answer's feedback
  function fbAll() { return $all('[id],[class]').filter(function (el) { return FB.test(cls(el)) && !ours(el) && !/btn|button|pill|rate|bar|tag/i.test(cls(el)); }); }
  function fbMark() { fbSeen = new WeakMap(); fbAll().forEach(function (el) { fbSeen.set(el, seen(el) ? txt(el) : ''); }); }
  function feedbackFor(ch) {
    var x = pick(H.feedback, null); if (x) return arr(x)[0] || null;
    var first = ch[0], all = fbAll().filter(function (el) { return !el.contains(first) && seen(el) && txt(el).length > 3 && fbSeen.get(el) !== txt(el); });
    all = all.filter(function (el) { return !all.some(function (o) { return o !== el && o.contains(el); }); });
    var a = first.parentElement, up = 0;
    if (!first.isConnected) { up = cur && cur.anc ? cur.anc.indexOf(a = cur.anc.filter(function (x) { return x.isConnected; })[0]) : 0; a = a || D.body; }   // the game redrew the question: start from what is still on the page
    for (; a && up < 8; a = a.parentElement, up++) {
      var f = all.filter(function (el) { return a.contains(el); });
      if (f.length) return f.filter(function (el) { return /feedback|explain/i.test(cls(el)); })[0] || f[0];
      if (a === D.body) break;
    }
    return null;
  }
  function nextBtn() {
    var x = pick(H.next, null); x = arr(x).filter(seen)[0]; if (x) return x;
    var bs = $all('button,a[role="button"],[role="button"]').filter(function (b) {
      return !ours(b) && !b.disabled && /^\s*(next|new question|next question|another|continue|➡|→|next ➜)/i.test(txt(b)) && !/tour|lesson|level|chapter/i.test(txt(b)) && seen(b);
    });
    return bs[0] || null;
  }
  function checkBtn(ch, locked) {   // locked: find a disabled one instead
    var x = pick(H.check, null); x = arr(x).filter(seen)[0]; if (x) return !x.disabled === !locked ? x : null;
    var bs = $all('button,[role="button"],input[type="submit"],input[type="button"]').filter(function (b) {
      return !ours(b) && !b.disabled === !locked && ch.indexOf(b) < 0 && /^\s*(✓|✔|✅)?\s*(check|submit|lock (it )?in|final answer)/i.test(txt(b) || b.value || '') && seen(b);
    });
    var after = bs.filter(function (b) { return before(ch[0], b); });   // the Check under the choices, not one higher up the page
    return after[0] || bs[0] || null;
  }
  function find() {
    var ch = pick(H.choices, null);
    if (ch) ch = arr(ch).filter(seen); else {
      var gs = choiceGroups(); if (!gs.length) return null;
      gs.sort(function (a, b) { return area(b) - area(a); });   // the main question is the biggest set of choices on screen,
      var k = cur && key(cur.ch), same = k && gs.filter(function (g) { return key(g) === k; })[0];
      ch = same || gs[0];                                         // but the one on the stage stays while it is there (a sim unlocking after an answer is not a new question)
    }
    if (!ch || ch.length < 2) return null;
    var stem = pick(H.stem, null); stem = stem ? arr(stem).filter(seen) : stemFor(ch);
    return { ch: ch, stem: stem, sig: (stem[0] ? txt(stem[0]) : '') + ' || ' + key(ch) };   // the question line, not a live count or timer near it
  }
  function key(ch) { return ch.map(function (e) { return txt(e).replace(/[\s✓✔✗✘✕×❌✅⭕•·!]+/g, ''); }).join(' | '); }   // ✓/✗ the game adds after a tap is not a new question
  function area(g) { return g.reduce(function (n, e) { var r = e.getBoundingClientRect(); return n + r.width * r.height; }, 0); }
  function status(el, i) {
    if (H.status) { try { var s = H.status(el, i); if (s !== undefined) return s; } catch (e) {} }
    var c = cls(el) + ' ' + (el.getAttribute('aria-label') || '') + ' ' + (el.dataset ? (el.dataset.state || el.dataset.result || '') : '');
    if (/(^|[\s_-])(right|correct|good|ok|win|is-correct|was-right)($|[\s_-])/i.test(c)) return 'ok';
    if (/(^|[\s_-])(wrong|incorrect|bad|miss|is-wrong|was-wrong|nope|tried)($|[\s_-])/i.test(c)) return 'bad';
    return null;
  }

  /* ---------- copy the game's content onto the stage ---------- */
  function copy(el) {
    var c = el.cloneNode(true), src = [el].concat($all('*', el)), dst = [c].concat($all('*', c));
    for (var i = dst.length - 1; i >= 0; i--) {
      var o = src[i], d = dst[i];
      if (!o || !d) continue;
      if (i > 0 && o.nodeType === 1 && o.getClientRects().length === 0 && !/^(BR|WBR)$/.test(o.tagName)) { d.remove(); continue; }
      if (/^(SCRIPT|STYLE|TEMPLATE|NOSCRIPT)$/.test(d.tagName)) { d.remove(); continue; }
      if (d.tagName === 'CANVAS') { try { var im = D.createElement('img'); im.src = o.toDataURL(); im.width = o.width; d.replaceWith(im); } catch (e) { d.remove(); } continue; }
      d.removeAttribute('id'); d.removeAttribute('tabindex'); d.removeAttribute('contenteditable');
      for (var a = d.attributes.length - 1; a >= 0; a--) if (/^on/i.test(d.attributes[a].name)) d.removeAttribute(d.attributes[a].name);
    }
    return c;
  }
  function choiceBody(el) {
    var c = copy(el);
    $all('.opt-letter,.letter,.ltr,.L,.key,.kbd,kbd,.choice-letter,.opt-key,.num,.choice-num,[aria-hidden="true"]', c).forEach(function (k) { if (txt(k).length <= 3 && !$all('img,svg', k).length) k.remove(); });
    var w = D.createTreeWalker(c, NodeFilter.SHOW_TEXT), t;      // drop a leading "A) " / "b. " / "(2) " the game printed itself (not "3.0 M" or "A few")
    while ((t = w.nextNode())) { if (t.nodeValue.trim()) { t.nodeValue = t.nodeValue.replace(/^\s*(\(?[A-Ha-h][\).:]|\(?[1-8]\))\s+/, ''); break; } }
    var span = D.createElement('span'); span.className = 'ddp-x';
    if (el.tagName === 'BUTTON' || el.tagName === 'LABEL' || el.tagName === 'A') { while (c.firstChild) span.appendChild(c.firstChild); }
    else span.appendChild(c);
    return span;
  }

  /* ---------- the stage ---------- */
  var L = 'ABCDEFGH';
  var stage = D.createElement('section'); stage.id = 'ddpStage'; stage.hidden = true; stage.setAttribute('aria-label', 'Projector: class vote');
  stage.innerHTML = '<div class="ddp-top"><b>📽️ Class vote</b><span class="ddp-t"></span><button type="button" class="ddp-btn" data-k="game">▦ Game view</button></div>' +
    '<div class="ddp-main"><div class="ddp-stem" aria-live="polite"></div><div class="ddp-ch" role="group" aria-label="Choices"></div><div class="ddp-fb" hidden></div></div>' +
    '<div class="ddp-bot"><span class="ddp-say"></span><button type="button" class="ddp-btn ddp-go" data-k="go" disabled>Reveal</button></div>';
  var bar = D.createElement('div'); bar.id = 'ddpBar';
  bar.innerHTML = '<b>📽️ Projector mode</b><span>Start a practice round or quiz: each multiple-choice question goes big for a class vote. Nothing is saved.</span><button type="button" data-k="big" hidden>📽️ Big view</button>';
  var exit = D.createElement('button'); exit.type = 'button'; exit.id = 'ddpExit'; exit.textContent = '✕ Exit projector';
  exit.onclick = function () { var u = new URL(location.href); u.searchParams.delete('project'); location.href = u.toString(); };
  var $s = function (q) { return stage.querySelector(q); };
  var cur = null, note = '', phase = 'vote', choice = -1, asGame = false, gameSig = '', marks = [], nq = 0, fbEl = null;

  function title() { var h = D.querySelector('h1'); return (h ? txt(h) : D.title || '').replace(/\s*[–|·-].*$/, '').slice(0, 60); }
  function show(on) {
    stage.hidden = !on; bar.hidden = on; root.classList.toggle('ddp-staged', on);
    bar.querySelector('[data-k="big"]').hidden = on || !cur;
    bar.querySelector('span').textContent = cur ? 'Game view: tap 📽️ Big view to put the question back on the big screen. Nothing is saved.' :
      'Start a practice round or quiz: each multiple-choice question goes big for a class vote. Nothing is saved.';
  }
  function render(q) {
    q.anc = []; for (var n = q.ch[0].parentElement; n && n !== D.body; n = n.parentElement) q.anc.push(n);
    cur = q; phase = 'vote'; choice = -1; marks = []; nq++; fbEl = null; note = '';
    $s('.ddp-t').textContent = title() + '  ·  Question ' + nq;
    var stem = $s('.ddp-stem'); stem.innerHTML = '';
    q.stem.forEach(function (e) { stem.appendChild(copy(e)); });
    if (!q.stem.length) stem.textContent = 'Which answer is right?';
    var box = $s('.ddp-ch'); box.innerHTML = '';
    var pics = q.ch.every(function (e) { return $all('img,svg,canvas', e).length; }), long = !pics && q.ch.some(function (e) { return txt(e).length > 38; });
    box.classList.toggle('two', !pics && !long && q.ch.length >= 4);
    box.classList.toggle('pics', pics); box.style.setProperty('--n', q.ch.length <= 4 ? q.ch.length : Math.ceil(q.ch.length / 2));   // drawings side by side
    q.ch.forEach(function (e, i) {
      var b = D.createElement('button'); b.type = 'button'; b.className = 'ddp-card'; b.dataset.i = i;
      var l = D.createElement('span'); l.className = 'ddp-L'; l.textContent = L[i]; b.appendChild(l); b.appendChild(choiceBody(e));
      b.setAttribute('aria-label', L[i] + ': ' + txt(e));
      box.appendChild(b);
    });
    var fb = $s('.ddp-fb'); fb.hidden = true; fb.innerHTML = '';
    fbMark(); fbEl = null; shot = -1;
    stage.classList.remove('revealed'); paint(); fit();
  }
  function paint() {
    var cards = $all('.ddp-card', stage), go = $s('.ddp-go'), say = $s('.ddp-say');
    var graded = marks.some(function (m) { return !!m; }); stage.classList.toggle('graded', graded);
    cards.forEach(function (c, i) { c.classList.toggle('pick', phase === 'revealed' ? i === shot && !graded : i === choice); c.classList.toggle('ok', marks[i] === 'ok'); c.classList.toggle('bad', marks[i] === 'bad'); });
    var n = cur ? cur.ch.length : 4, last = L[n - 1];
    if (phase === 'revealed') {
      var nx = nextBtn(); go.disabled = false; go.textContent = nx ? 'Next →' : '▦ Game view'; go.dataset.k = nx ? 'next' : 'game';
      say.textContent = marks.indexOf('ok') >= 0 ? (marks[shot] === 'ok' ? '🎉 The class got it! ' : 'The right answer is in green. ') + (nx ? 'Next → when you are ready.' : '') :
        'The class\'s answer (' + L[shot] + ') went to the game. ' + (nx ? 'Next → when you are ready.' : 'Use ▦ Game view to see what happens next.');
    } else {
      go.dataset.k = 'go'; go.textContent = 'Reveal'; go.disabled = choice < 0;
      say.textContent = note ? note : marks.indexOf('bad') >= 0 ? 'Not that one. Vote again, then tap the class\'s new pick.' :
        choice < 0 ? 'Class votes: call out A–' + last + '. Tap the class\'s pick (or press A–' + last + '), then Reveal.' : 'Class picked ' + L[choice] + '. Reveal (Enter) when the votes are in.';
    }
  }
  function fit() {
    if (stage.hidden) return;
    var main = $s('.ddp-main'), stem = $s('.ddp-stem'), f0 = Math.min(innerHeight * 0.085, innerWidth * 0.048, 96), f = f0, z = 1, k;
    var xs = $all('.ddp-x,.ddp-stem', stage);   // a formula never breaks mid-word: the type shrinks until it fits across too
    var over = function () { return main.scrollHeight > main.clientHeight + 1 || xs.some(function (x) { return x.scrollWidth > x.clientWidth + 1; }); }, set = function () { stage.style.setProperty('--f', f + 'px'); };
    stem.style.zoom = ''; stem.style.width = ''; stem.style.margin = ''; main.style.overflowY = 'hidden'; set();
    var px = $all('.ddp-ch.pics .ddp-x', stage); px.forEach(function (x) { x.style.zoom = ''; });
    for (k = 0; k < 40 && f > f0 * 0.6 && over(); k++) { f *= 0.94; set(); }
    if (px.length) {   // picture choices (structures): grow or shrink the drawings to fill their row of cards
      var chb = $s('.ddp-ch'), cols = +chb.style.getPropertyValue('--n') || px.length, rows = Math.ceil(px.length / cols);
      var free = main.clientHeight - (main.scrollHeight - chb.offsetHeight), cardH = free / rows - f * 2.4;
      var zp = Math.min.apply(null, px.map(function (x) { var c = x.parentElement; return Math.min((c.clientWidth - f) / Math.max(1, x.scrollWidth), cardH / Math.max(1, x.scrollHeight)); }));
      zp = Math.max(0.3, Math.min(4, zp)); px.forEach(function (x) { x.style.zoom = zp; });
      for (k = 0; k < 20 && zp > 0.3 && over(); k++) { zp *= 0.92; px.forEach(function (x) { x.style.zoom = zp; }); }
    }
    for (var w = 100, h; w > 30 && over(); ) {    // a picture or table that grows with the width (a periodic table) gets narrower
      h = main.scrollHeight; w *= 0.88; stem.style.width = w + '%'; stem.style.margin = '0 auto';
      if (main.scrollHeight >= h) { w /= 0.88; stem.style.width = w >= 99 ? '' : w + '%'; if (w >= 99) stem.style.margin = ''; break; }   // no gain (plain text only gets taller): step back
    }
    for (k = 0; k < 12 && z > 0.35 && over(); k++) { z *= 0.9; stem.style.zoom = z; }   // a big fixed-size picture in the question shrinks as a whole
    for (k = 0; k < 40 && f > 13 && over(); k++) { f *= 0.94; set(); }
    main.style.overflowY = main.scrollHeight > main.clientHeight + 1 ? 'auto' : 'hidden';   // last resort: a very long explanation scrolls
  }
  function choose(i) { if (!cur || phase === 'revealed' || i >= cur.ch.length || marks[i] === 'bad') return; choice = i; note = ''; paint(); }
  var shot = -1;   // the choice the last Reveal sent to the game
  function reveal() {
    if (!cur || choice < 0 || phase === 'revealed') return;
    var el = cur.ch[choice], sig = cur.sig; shot = choice;
    phase = 'revealed'; stage.classList.add('revealed');
    try { el.click(); } catch (e) {}
    setTimeout(function () {   // "pick, then Check" games: the tap only selected it, so press the game's own Check button
      if (!cur || cur.sig !== sig) return;
      var q = find(), ch = q && q.sig === sig ? q.ch : cur.ch;
      var graded = ch.some(function (e, i) { return status(e, i); }) || !!feedbackFor(ch);
      var cb = graded ? null : checkBtn(ch); if (cb) try { cb.click(); } catch (e) {}
      else if (!graded && checkBtn(ch, true)) { phase = 'vote'; stage.classList.remove('revealed'); choice = -1; note = 'The game\'s Check is locked: this one needs the simulation first. Use ▦ Game view, then 📽️ Big view.'; paint(); }
    }, 90);
    [200, 450, 900, 1700].forEach(function (ms) { setTimeout(function () { mirror(sig); }, ms); });
    paint();
  }
  function mirror(sig) {
    if (!cur || cur.sig !== sig || shot < 0) return;
    var q = find(), ch = q && q.sig === sig ? q.ch : cur.ch;   // gone from the page: the old buttons still carry the game's last right/wrong marks
    var src = (q || cur) && feedbackFor((q || cur).ch), fb = $s('.ddp-fb');
    if (src) { fbEl = src; fb.innerHTML = ''; fb.appendChild(copy(src)); fb.hidden = false; }
    if (ch) {
      var m = ch.map(status); if (q && q.sig === sig) cur.ch = ch;
      marks = m.map(function (x, i) { return x || (marks[i] === 'bad' ? 'bad' : null); });   // a wrong pick stays crossed out
      if (m.indexOf('ok') < 0 && m[shot] == null && src) {   // no marks on the buttons: read the feedback's tone
        var t = txt(src);
        if (/^(✅|✔|✓|🎉|correct|right|nice|yes|great|exactly|perfect|spot on)/i.test(t)) marks[shot] = 'ok';
        else if (/^(❌|✗|✘|✕|not quite|incorrect|wrong|nope|try again|close|careful)/i.test(t)) marks[shot] = 'bad';
      }
      if (phase === 'revealed' && marks[shot] === 'bad' && marks.indexOf('ok') < 0 && ch.some(function (e, i) { return marks[i] !== 'bad' && !e.disabled; })) { phase = 'vote'; stage.classList.remove('revealed'); choice = -1; }   // the game lets them try again
    }
    paint(); fit();
  }
  function next() {
    var nx = nextBtn(); if (!nx) { game(true); return; }
    var was = cur && cur.sig; try { nx.click(); } catch (e) {}
    setTimeout(function () { scan(); if (cur && cur.sig === was) setTimeout(scan, 400); }, 120);
  }
  function game(on) { asGame = on; gameSig = cur ? cur.sig : ''; show(!on && !!cur); fit(); }

  /* ---------- watch the game ---------- */
  var t = 0;
  function soon() { if (!t) t = setTimeout(function () { t = 0; scan(); }, 150); }   // at most ~7 scans a second, even with a ticking timer
  function scan() {
    if (H.off) return; if (own()) return off();
    try { if (window.ddTour && ddTour.active && ddTour.active()) ddTour.end(); } catch (e) {}   // the first-visit tour would cover the room's view
    var q = null; try { q = find(); } catch (e) {}
    if (q && (!cur || q.sig !== cur.sig)) {
      if (phase === 'revealed' && cur && q.ch.length && cur.stem.length && q.stem.map(txt).join() === cur.stem.map(txt).join() && q.ch.length === cur.ch.length) { cur.ch = q.ch; cur.sig = q.sig; mirror(q.sig); return; }  // same question, redrawn
      render(q); if (asGame && q.sig !== gameSig) asGame = false; show(!asGame); fit();
    } else if (q && cur) { cur.ch = q.ch; cur.stem = q.stem; if (phase === 'revealed') mirror(cur.sig); }
    else if (!q && cur && phase !== 'revealed') { cur = null; show(false); }
    else if (!q && !cur) show(false);
  }
  function own() { return !!(D.getElementById('projExit') || D.body.classList.contains('proj') || window.ddProjectOwn); }   // the game turned on its own projector mode
  function off() { H.off = true; stage.remove(); bar.remove(); exit.remove(); mo.disconnect(); root.classList.remove('ddp-staged', 'dd-proj'); }

  stage.addEventListener('click', function (e) {
    var c = e.target.closest('.ddp-card'); if (c) return choose(+c.dataset.i);
    var b = e.target.closest('[data-k]'); if (!b) return;
    if (b.dataset.k === 'go') reveal(); else if (b.dataset.k === 'next') next(); else if (b.dataset.k === 'game') game(true);
  });
  bar.addEventListener('click', function (e) { if (e.target.closest('[data-k="big"]')) { game(false); scan(); } });
  /* While the stage is up, the game's own key shortcuts (1–4, Enter…) would answer behind the class's back: keys are ours. */
  addEventListener('keydown', function (e) {
    if (stage.hidden || e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key, i = /^[a-h]$/i.test(k) ? L.indexOf(k.toUpperCase()) : /^[1-8]$/.test(k) ? +k - 1 : -1;
    if (k === 'Tab' || (k === 'Enter' || k === ' ') && D.activeElement === exit) return;
    e.stopImmediatePropagation(); if (k !== 'Escape') e.preventDefault();
    if (i >= 0 && !/^[gn]$/i.test(k)) choose(i);
    else if (k === 'Enter' || k === ' ') { if (phase === 'revealed') { if (nextBtn()) next(); else game(true); } else reveal(); }
    else if (/^n$/i.test(k) || k === 'ArrowRight') { if (phase === 'revealed') next(); }
    else if (/^g$/i.test(k)) game(true);
  }, true);
  ['keyup', 'keypress'].forEach(function (n) { addEventListener(n, function (e) { if (!stage.hidden && !e.ctrlKey && !e.metaKey) e.stopImmediatePropagation(); }, true); });

  /* Badge / streak / level-up pop-ups a game adds while projecting: hide them (small fixed boxes that talk about badges). */
  var POP = /badge|unlocked|achievement|streak|level up|new record|personal best/i;
  function hidePops(n) {
    if (!n || n.nodeType !== 1 || ours(n) || n === D.body) return;
    try {
      var cs = getComputedStyle(n);
      if ((cs.position === 'fixed' || n.tagName === 'DIALOG') && POP.test(txt(n).slice(0, 400)) && txt(n).length < 400) n.classList.add('ddp-gone');
    } catch (e) {}
  }
  var mo = new MutationObserver(function (ms) {
    var mine = true;
    ms.forEach(function (m) { if (!ours(m.target) && m.target !== stage) { mine = false; for (var j = 0; j < m.addedNodes.length; j++) hidePops(m.addedNodes[j]); } });
    if (!mine) soon();
  });
  /* The game's own sticky / fixed top bar would sit under the projector bar: move it down by the bar's height (projector only). */
  function dropBars() {
    $all('body *').forEach(function (el) {
      if (ours(el) || el.dataset.ddpDropped) return;
      var cs = getComputedStyle(el); if (cs.position !== 'sticky' && cs.position !== 'fixed' || cs.top !== '0px') return;
      var r = el.getBoundingClientRect(); if (r.width < innerWidth * 0.5 || r.height > innerHeight * 0.4) return;
      el.dataset.ddpDropped = '1'; el.style.setProperty('top', '44px', 'important');
    });
  }
  function boot() {
    if (H.off || own()) return off();
    D.body.appendChild(stage); D.body.appendChild(bar); D.body.appendChild(exit);
    try { if (window.ddTour && ddTour.active && ddTour.active()) ddTour.end(); } catch (e) {}
    dropBars(); setTimeout(dropBars, 1200);
    mo.observe(D.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden', 'style', 'disabled', 'open'], characterData: true });
    addEventListener('resize', function () { fit(); });
    scan(); setTimeout(scan, 900);
  }
  P.on = true; P.scan = scan; P.find = find; P.state = function () { return { question: cur && cur.sig, phase: phase, pick: choice, marks: marks.slice(), staged: !stage.hidden }; };
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', boot); else boot();
})();
