/* gameframe.v1.js (ddFrame): show one study game inside another as a mode, instead of copying its code.

   Used when two games are merged for students: the smaller game keeps its one copy, its old link, its saved progress
   and its class-report id, and the bigger game opens it from a tile. First used by Convert It! (Prefix Power-Up) and
   Organic Origins (Functional Group Flashcards), 2026-12-23.

   Load:  <script src="https://itsdrdan.github.io/games/brand/gameframe.v1.js"></script>
   Use:   ddFrame.mount(el, 'metric', {title: 'Prefix Power-Up', query: {course: '1A'}})
            draws the game into el; call it once and hide or show el afterwards, so a half-done question is still there.
   The page inside gets ?embed=1 (it hides its own title, steps and tour) and must load brand/embed.js, which sends its
   height; the frame grows to fit, so nothing scrolls inside it. ?course, ?class, ?mute and ?preview are passed on. */
(function () {
  if (window.ddFrame) return;
  var frames = [];
  // local test copies (http://localhost, 127.0.0.1) use their own neighbor folder; everything else the live game
  function base(repo) {
    var h = location.hostname;
    return (h === 'localhost' || h === '127.0.0.1' ? location.origin : 'https://itsdrdan.github.io') + '/' + repo + '/';
  }
  function style() {
    if (document.getElementById('ddgf-css')) return;
    var st = document.createElement('style'); st.id = 'ddgf-css';
    st.textContent = '.ddgf{display:block;width:100%;height:760px;border:0;background:transparent}.ddgf-foot{margin:6px 4px 0;text-align:right;font-size:.88rem}.ddgf-foot a{display:inline-block;padding:8px 0}';
    document.head.appendChild(st);
  }
  window.addEventListener('message', function (e) {
    var d = e.data; if (!d || d.subject !== 'lti.frameResize') return;
    for (var i = 0; i < frames.length; i++) {
      var h = +d.height;
      if (e.source === frames[i].contentWindow && h > 120) frames[i].style.height = Math.min(Math.ceil(h), 12000) + 'px';
    }
  });
  function mount(el, repo, o) {
    if (!el || !/^[\w-]+$/.test(repo || '')) return null;
    o = o || {}; style();
    var here = new URLSearchParams(location.search), q = new URLSearchParams();
    ['course', 'class', 'mute', 'preview'].forEach(function (k) { if (here.has(k)) q.set(k, here.get(k)); });
    if (here.has('project')) q.set('preview', '1');          // a projected game saves and sends nothing, so neither does the one inside
    Object.keys(o.query || {}).forEach(function (k) { if (o.query[k] != null) q.set(k, o.query[k]); });
    var full = base(repo) + (String(q) ? '?' + q : ''); q.set('embed', '1');
    var f = document.createElement('iframe');
    f.className = 'ddgf'; f.title = o.title || repo; f.allow = 'fullscreen; encrypted-media; picture-in-picture; web-share';
    f.src = base(repo) + '?' + q;
    var foot = document.createElement('div'), a = document.createElement('a');
    foot.className = 'ddgf-foot'; a.href = full; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Open on its own page ↗';
    foot.appendChild(a); el.textContent = ''; el.appendChild(f); el.appendChild(foot);
    frames = frames.filter(function (x) { return document.contains(x); }); frames.push(f);
    return f;
  }
  window.ddFrame = { mount: mount };
})();
