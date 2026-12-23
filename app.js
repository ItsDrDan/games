/* Dr. Dan's Study Hub as a phone app (installable web app).
   - Registers the site-wide offline script /sw.js (lives in the itsdrdan.github.io repo), so every repo works
     offline once it has been opened or saved.
   - "📲 App" opens a sheet: how to install (iPhone, Android, computer), Save a course for offline, and a note
     that YouTube videos need internet.
   - Shows a small "You're offline" note when the phone has no connection.
   Needs window.HUB_DATA (data/hub.js). Not shown inside Canvas or any other frame. */
(function () {
  'use strict';
  var framed = (function () { try { return window.top !== window; } catch (e) { return true; } })();
  var LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  var canSW = 'serviceWorker' in navigator && (location.protocol === 'https:' || LOCAL);
  var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  var ua = navigator.userAgent;
  var isAndroid = /Android/.test(ua);
  var isIOS = !isAndroid && (/iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
  var installEvt = null;
  var SAVED_KEY = 'hub-app-saved';
  /* private browsing and locked-down phones can refuse storage */
  function getLS(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function setLS(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  /* sites with their own offline script save themselves the first time they are opened */
  var OWN_WORKER = /^https?:\/\/[^/]+\/(finalexam|MCAT|teas|virtualpractical)\//;

  /* ---------- offline script ---------- */
  var ready = canSW && !framed ? navigator.serviceWorker.register('/sw.js', {scope: '/'}).then(function () { return navigator.serviceWorker.ready; }).catch(function () { return null; }) : Promise.resolve(null);
  function ask(msg, onProgress) {
    return ready.then(function (reg) {
      if (!reg || !reg.active) throw new Error('no offline support');
      return new Promise(function (resolve, reject) {
        var ch = new MessageChannel(), timer = 0;
        /* a save that goes quiet for 30 seconds (phone asleep, connection lost) is given up, so the button comes back */
        function wait() { clearTimeout(timer); timer = setTimeout(function () { ch.port1.onmessage = null; reject(new Error('stalled')); }, 30000); }
        ch.port1.onmessage = function (e) {
          if (msg.type === 'save' && !e.data.finished) { wait(); if (onProgress) onProgress(e.data); return; }
          clearTimeout(timer); resolve(e.data);
        };
        wait();
        reg.active.postMessage(msg, [ch.port2]);
      });
    });
  }
  /* the hub itself, once a week, so the app opens offline even if a student never saves a course */
  ready.then(function (reg) {
    if (!reg || framed) return;
    var last = +getLS('hub-app-core') || 0;
    if (Date.now() - last < 7 * 864e5) return;
    fileList().then(function (lists) { return ask({type: 'save', urls: ['/games/'], files: (lists && lists.hub) || ['/games/progress.html']}); }).then(function (r) { if (!r.failed) setLS('hub-app-core', String(Date.now())); }).catch(function () {});
  });

  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); installEvt = e; paint(); });
  window.addEventListener('appinstalled', function () { installEvt = null; standalone = true; paint(); });

  if (framed) return;

  /* game addresses in hub.js are the live ones; on a test server use the same paths here */
  function local(u) { return u.replace(/^https:\/\/itsdrdan\.github\.io(?=\/)/, location.origin); }
  function courseUrls(c) {
    var D = window.HUB_DATA || {}, ids = {}, out = [];
    (c.chapters || []).forEach(function (ch) { (ch.games || []).forEach(function (id) { ids[id] = 1; }); });
    (D.games || []).concat(D.merged || []).forEach(function (g) {   /* merged: a game shown inside another one is saved with it */
      if (!(ids[g.id] || ids[g.into]) || !g.url) return;
      var u = g.url.indexOf('https://itsdrdan.github.io/') === 0 ? local(g.url) : /^\/[^/]/.test(g.url) ? location.origin + g.url : null;
      if (u && !OWN_WORKER.test(u)) out.push(u);
    });
    return out;
  }
  /* every game's site files (data/offline.json, built by tools/build_offline_list.js) */
  var listP = null;
  function fileList() {
    if (!listP) listP = fetch('data/offline.json', {cache: 'no-cache'}).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; });
    return listP;
  }
  function filesFor(urls, lists) {
    var repos = (lists && lists.repos) || {}, out = [];
    urls.forEach(function (u) {
      var m = /^https?:\/\/[^/]+\/([^/]+)\//.exec(u), base = m ? '/' + m[1] + '/' : null;
      ((base && repos[m[1]]) || []).forEach(function (f) { out.push(f.charAt(0) === '/' ? f : base + f); });
    });
    return out.concat((lists && lists.shared) || []);
  }
  function savedMap() { try { return JSON.parse(getLS(SAVED_KEY) || '{}') || {}; } catch (e) { return {}; } }
  function noteSaved(id, n) { var m = savedMap(); m[id] = {at: Date.now(), n: n}; setLS(SAVED_KEY, JSON.stringify(m)); }

  /* ---------- styles ---------- */
  var css = document.createElement('style');
  css.textContent = [
    '.appnav{display:inline-flex;align-items:center;gap:4px;font-weight:800;text-decoration:none;white-space:nowrap;cursor:pointer;background:none;border:0;padding:0;color:inherit;font:inherit}',
    '.appsheet{border:0;border-radius:24px;padding:0;width:min(520px,calc(100% - 24px));max-height:calc(100% - 24px);color:#1f3a40;box-shadow:0 20px 60px #0004}',
    '.appsheet::backdrop{background:#1f3a4066}',
    '.appsheet .in{padding:22px 22px 18px;display:grid;gap:14px}',
    '.appsheet h2{margin:0;padding-right:46px;font-size:1.35rem;display:flex;align-items:center;gap:10px}.appsheet h2 img{width:44px;height:44px;border-radius:12px}',
    '.appsheet h3{margin:0 0 6px;font-size:1.05rem}',
    '.appsheet p{margin:0;color:#45605f}',
    '.appsheet ol{margin:0;padding-left:1.3em;display:grid;gap:6px}',
    '.appsheet .box{background:#f6faf7;border:1px solid #dde8e3;border-radius:16px;padding:14px}',
    '.appsheet .ok{background:#e4f3ec;border-color:#b9e0cf;font-weight:800;color:#17544c}',
    '.appsheet .row{display:flex;align-items:center;gap:10px;justify-content:space-between;padding:8px 0;border-top:1px solid #dde8e3}',
    '.appsheet .row:first-of-type{border-top:0}',
    '.appsheet .row small{display:block;color:#5c7276;font-weight:600}',
    '.appsheet .abtn{flex:none;min-height:44px;min-width:96px;border:0;border-radius:14px;background:#23776c;color:#fff;font-weight:800;padding:10px 16px;cursor:pointer}',
    '.appsheet .abtn.sec{background:#fff;color:#17544c;border:2px solid #23776c}',
    '.appsheet .abtn:disabled{opacity:.7;cursor:default}',
    '.appsheet .x{position:absolute;top:12px;right:12px;width:44px;height:44px;border-radius:50%;border:0;background:#eef4f1;font-size:1.2rem;cursor:pointer}',
    '.appsheet .share{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:7px;background:#e8eefc;vertical-align:-6px}',
    '.offnote{position:fixed;left:50%;bottom:calc(12px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:60;background:#1f3a40;color:#fff;border-radius:999px;padding:8px 16px;font-weight:700;font-size:.92rem;box-shadow:0 6px 20px #0003;max-width:calc(100% - 24px);text-align:center}',
    '@media (display-mode: standalone){.top{padding-top:env(safe-area-inset-top)}}',
    '.appcard{display:none;align-items:center;gap:12px;margin:14px auto 0;width:min(1180px,calc(100% - 40px));background:#fff;border:2px solid #b9e0cf;border-radius:20px;padding:12px 14px;box-shadow:0 4px 0 #b9e0cf}',
    '.appcard img{width:46px;height:46px;border-radius:12px;flex:none}.appcard span{flex:1;min-width:0}.appcard b{display:block}.appcard small{display:block;color:#5c7276;font-weight:650;line-height:1.3}',
    '.appcard .abtn{flex:none;min-height:44px;border:0;border-radius:14px;background:#23776c;color:#fff;font-weight:800;padding:8px 14px;cursor:pointer}',
    '.appcard .ax{flex:none;width:36px;height:36px;border:0;border-radius:50%;background:#eef4f1;cursor:pointer}',
    '@media (max-width:640px){.appnav{display:none!important}body.is-home .appcard{display:flex;width:calc(100% - 28px)}}'
  ].join('\n');
  document.head.appendChild(css);

  /* ---------- the sheet ---------- */
  var dlg = document.createElement('dialog');
  dlg.className = 'appsheet';
  dlg.setAttribute('aria-labelledby', 'appsheetTitle');
  document.body.appendChild(dlg);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    for (var k in attrs || {}) { if (k === 'text') n.textContent = attrs[k]; else if (k === 'html') n.innerHTML = attrs[k]; else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), attrs[k]); else n.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  var SHARE = '<span class="share" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2f6fde" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg></span>';

  function installBox() {
    if (standalone) return el('div', {class: 'box ok', text: '✓ You’re using the app. Find it on your home screen any time.'});
    var box = el('div', {class: 'box'}, [el('h3', {text: 'Put it on your phone'})]);
    if (installEvt) {
      box.appendChild(el('p', {text: 'One tap adds Dr. Dan’s Study Hub to your home screen, like any other app.'}));
      box.appendChild(el('p', {style: 'margin-top:10px'}, [el('button', {class: 'abtn', type: 'button', text: 'Install the app', onclick: function () {
        var ev = installEvt; installEvt = null; ev.prompt(); ev.userChoice.then(function (r) { if (r && r.outcome === 'accepted') standalone = true; paint(); });
      }})]));
    } else if (isIOS) {
      box.appendChild(el('ol', {}, [
        el('li', {html: 'Tap the <b>Share</b> button ' + SHARE + '. In Safari it may be inside the <b>⋯</b> menu next to the address; in Chrome it’s at the top right.'}),
        el('li', {html: 'Tap <b>Add to Home Screen</b> (tap <b>View More</b> first if you don’t see it).'}),
        el('li', {html: 'Tap <b>Add</b>. The Study Hub is now an app on your home screen.'})
      ]));
    } else if (isAndroid) {
      box.appendChild(el('ol', {}, [
        el('li', {html: 'Open this page in <b>Chrome</b>.'}),
        el('li', {html: 'Tap the <b>⋮</b> menu at the top right.'}),
        el('li', {html: 'Tap <b>Add to Home screen</b> (or <b>Install app</b>), then <b>Install</b>.'})
      ]));
    } else {
      box.appendChild(el('p', {html: 'On a phone, open <b>itsdrdan.github.io</b> and follow the steps here. On a computer, use the <b>install</b> icon at the right end of the address bar (Chrome or Edge).'}));
    }
    return box;
  }

  function offlineBox() {
    var D = window.HUB_DATA, box = el('div', {class: 'box'}, [
      el('h3', {text: 'Study without internet'}),
      el('p', {text: 'Every game you open is saved on this phone. To save a whole course now (good before a long bus ride), tap Save. Final Boss saves itself the first time you open it.'})
    ]);
    if (!canSW) { box.appendChild(el('p', {style: 'margin-top:8px', text: 'This browser can’t save games for offline use.'})); return box; }
    var list = el('div', {style: 'margin-top:6px'}), saved = savedMap();
    ((D && D.courses) || []).forEach(function (c) {
      var urls = courseUrls(c); if (!urls.length) return;
      var s = saved[c.id];
      var info = el('small', {'aria-live': 'polite', text: s ? '✓ Saved ' + new Date(s.at).toLocaleDateString() + ' · tap to update' : urls.length + ' games'});
      var btn = el('button', {class: 'abtn' + (s ? ' sec' : ''), type: 'button', text: s ? 'Update' : 'Save', 'aria-label': (s ? 'Update ' : 'Save ') + c.name + ' for offline'});
      btn.addEventListener('click', function () {
        btn.disabled = true; btn.textContent = 'Saving…'; info.textContent = 'Getting ready…';
        fileList().then(function (lists) { return ask({type: 'save', urls: urls, files: filesFor(urls, lists)}, function (p) { info.textContent = 'Saving… ' + p.done + ' of ' + p.total + ' files'; }); })
          .then(function (r) {
            btn.disabled = false;
            if (r.failed >= urls.length) { btn.textContent = 'Try again'; info.textContent = 'Could not save. Connect to the internet and try again.'; return; }
            noteSaved(c.id, r.done); btn.textContent = 'Update'; btn.className = 'abtn sec';
            info.textContent = '✓ Saved ' + (r.failed ? (urls.length - r.failed) + ' of ' + urls.length + ' games' : 'all ' + urls.length + ' games') + ' for offline';
          })
          .catch(function (err) { btn.disabled = false; btn.textContent = 'Try again'; info.textContent = err && err.message === 'stalled' ? 'Saving stopped. Check your internet and tap Try again; files already saved are kept.' : 'Saving isn’t ready yet. Reload the page and try again.'; });
      });
      list.appendChild(el('div', {class: 'row'}, [el('span', {}, [el('b', {text: c.name + (c.title ? ': ' + c.title : '')}), info]), btn]));
    });
    box.appendChild(list);
    return box;
  }

  function paint() {
    if (!dlg || !dlg.open) return;
    dlg.replaceChildren(el('div', {class: 'in'}, [
      el('button', {class: 'x', type: 'button', 'aria-label': 'Close', text: '✕', onclick: function () { dlg.close(); }}),
      el('h2', {id: 'appsheetTitle'}, [el('img', {src: 'assets/app/icon-180.png', alt: ''}), standalone ? 'Study offline' : 'Get the Study Hub app']),
      standalone ? null : el('p', {text: 'Every game, lab, study guide and video lesson, in one app. Free, nothing to sign up for, and it updates itself.'}),
      installBox(),
      offlineBox(),
      el('p', {html: '<b>Videos</b> play from YouTube, so they need internet. Search, games and study guides work offline.'})
    ]));
  }
  function open() { if (!dlg.open) { dlg.showModal(); paint(); } }
  window.ddApp = {open: open};

  /* ---------- buttons: top bar and footer ---------- */
  function addLinks() {
    var nav = document.querySelector('.navlinks');
    if (nav && !nav.querySelector('.appnav')) {
      var a = el('button', {class: 'appnav', type: 'button', 'data-nav': 'app', 'aria-haspopup': 'dialog', text: standalone ? '📲 Offline' : '📲 App', onclick: open});
      nav.insertBefore(a, nav.querySelector('a[href="progress.html"]') || null);
    }
    var foot = document.querySelector('.flinks');
    if (foot && !foot.querySelector('.appfoot')) { var mp = foot.querySelector('a[href="progress.html"]'); foot.insertBefore(el('a', {href: '?app', class: 'appfoot', text: '📲 Get the app', onclick: function (e) { e.preventDefault(); open(); }}), mp ? mp.nextSibling : null); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addLinks); else addLinks();

  /* phones: one small card at the top of the home page (the top bar has no room), until it is closed */
  function addCard() {
    if (document.querySelector('.appcard') || getLS('hub-app-card') === 'closed') return;
    var main = document.getElementById('app'); if (!main) return;
    var card = el('div', {class: 'appcard', role: 'region', 'aria-label': 'Study Hub app'}, [
      el('img', {src: 'assets/app/icon-180.png', alt: ''}),
      el('span', {}, standalone ? [el('b', {text: 'Studying without Wi-Fi?'}), el('small', {text: 'Save your course on this phone.'})]
        : [el('b', {text: 'Get the Study Hub app'}), el('small', {text: 'Free. Works offline.'})]),
      el('button', {class: 'abtn', type: 'button', text: standalone ? 'Save' : 'How', onclick: open}),
      el('button', {class: 'ax', type: 'button', 'aria-label': 'Close this tip', text: '✕', onclick: function () { card.remove(); setLS('hub-app-card', 'closed'); }})
    ]);
    main.parentNode.insertBefore(card, main);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addCard); else addCard();
  if (/[?&]app\b/.test(location.search)) setTimeout(open, 300);

  /* ---------- offline note ---------- */
  var note = null;
  /* navigator.onLine can say "offline" on a working connection (seen in the iPhone simulator), so check for real:
     /sw.js is never answered from saved copies */
  function reachable() { return fetch('/sw.js?ping=' + Date.now(), {method: 'HEAD', cache: 'no-store'}).then(function (r) { return r.ok; }, function () { return false; }); }
  function onlineState() {
    (navigator.onLine ? Promise.resolve(true) : reachable()).then(function (on) {
      if (on) { if (note) { note.remove(); note = null; } return; }
      if (!note) { note = el('div', {class: 'offnote', role: 'status', text: '📶 You’re offline. Saved games still work; videos need internet.'}); document.body.appendChild(note); }
    });
  }
  window.addEventListener('online', onlineState); window.addEventListener('offline', onlineState);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', onlineState); else onlineState();
})();
