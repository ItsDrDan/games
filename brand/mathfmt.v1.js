/* ddMath — OpenStax-style math typesetting for game text (ItsDrDan shared file, v1).
   Load:  <script src="https://itsdrdan.github.io/games/brand/mathfmt.v1.js"></script>
   Display only: run it on the HTML string just before it goes into the page. Never grade from its output.

   ddMath.config({vars:['P','V','n','T','R'], delta:'HTSGn', coef:['x'], units:['atm','kPa']})
       vars  : variables to set in italic (single letters or short tokens such as 'RT' or 'λ').
               Guards are built in: not inside a word, not in a formula (K₂O, K⁺), not a phase label ((s), (l), (g)),
               and not a unit after a number (298 K, 30 s, 5 g) unless the variable is listed in coef.
       delta : letters that are italic after Δ (ΔH → Δ<i>H</i>).
       coef  : variables that may follow a number (2x, 3n).
       units : extra unit words that may follow a number inside a fraction operand.
       prose : extra words that mark a line as prose (it then stays left-aligned).
   ddMath.ts(html)    italic variables; "a / b" and "a ÷ b" between math terms become stacked fractions.
   ddMath.disp(html)  ts() plus: the math lines of a worked answer become centered display equations,
                      and (chem:true, default) a chemical equation on its own sentence line is centered.
   ddMath.eq(text)    one centered equation line (wraps only before =, ≈, →, ⇌, × on narrow screens).
   ddMath.fr(a,b)     a stacked fraction.   ddMath.v(x)  an italic variable.
   ddMath.plain(html) the text a student reads (tags, spaces, "/", "÷" and periods removed): for checks.
   ddMath.verify(before, after) → [] when the wording is unchanged, else a list of problems (Node or browser).
   CSS is added to the page once, on load. Class names start with dd- so they never collide with a game's own CSS. */
(function (root) {
  'use strict';
  const C = { vars: [], delta: '', coef: [], units: [], prose: [], chem: true };
  const SUB = '₀-₉ₐₑₒₓₙ', SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼', esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const UNITS = 'mCi|Ci|Bq|lb/kg|mg/kg|mL/h|g/mol|g/L|mol/L|J/mol|kJ/mol|J/\\(g·°C\\)|J/g·°C|mol|mL|L|M|m|g|kg|mg|atm|torr|mmHg|kPa|Pa|J|kJ|K|°C|s|min|nm|cm|mm|km|h|lb|in|ft|%';
  let RX = null, VONE = null;

  function build() {
    const vars = C.vars.slice().sort((a, b) => b.length - a.length).map(esc);
    const coef = new Set(C.coef);
    const tok = `(?:(?:${vars.join('|') || '(?!)'})[₀-₉]*)+`;
    const coefAlt = C.coef.length ? C.coef.map(esc).join('|') : '(?!)';
    /* no lookbehind (Safari before iOS 16.4 cannot parse it): the guards on what comes before a variable live in varOk() */
    const parts = vars.length ? [`(${tok})(?![A-Za-z₀-₉’'_⁺⁻])(?![⁰-⁹]+[⁺⁻])`] : [];
    if (C.delta) parts.unshift(`Δ([${esc(C.delta)}])(?![A-Za-z])`);
    const it = parts.length ? new RegExp(parts.join('|'), 'g') : null;
    const varAlt = vars.length ? vars.join('|') : '(?!)';
    const ualt = C.units.map(esc).concat(UNITS.split('|')).sort((a, b) => b.length - a.length).join('|');
    const unit = `(?: (?:${ualt})[⁻⁰¹²³]*(?:/(?:${ualt})[⁻⁰¹²³]*)*(?![A-Za-z]))*`;
    const U = `(?:\\((?:[^()<>]|<su[bp]>[^<]*</su[bp]>|\\((?:[^()<>]|<su[bp]>[^<]*</su[bp]>)*\\))*\\)|\\[[^\\]<>]*\\]|√?(?:\\d[\\d,]*\\.\\d+|\\d[\\d,]*\\.?)%?(?: ?× ?10[${SUP}]+)?|\\d*(?:Δ?(?:${varAlt})°?[₀-₉]*)+(?![A-Za-z]))(?:<su[bp]>[^<]*</su[bp]>|[${SUB}${SUP}])*`;
    const OP = `(?:${U})+${unit}`;
    const fr = new RegExp(`(${OP}) (/|÷) (${OP})`, 'g');
    const mathStart = new RegExp(`^(?:(?:${varAlt})(?![A-Za-z])|(?:pH|pOH|pK[ab]?|log|ln|mol|M|E°|K)(?![A-Za-z])|(?:${varAlt}|Σ|[A-Z]{1,3})[A-Za-z₀-₉]{0,5}(?:\\([^)]*\\))? ?[=≈] (?=[^.;]*\\d)(?![^.;]*, [a-z])(?![^.;]*\\b(?!(?:mol|atm|torr|mmHg|kPa|min|days?|hours?|cal|kcal)\\b)[a-z]{3,})|-\\d|Δ|√|\\[|\\(|\\d(?![\\d.,]*[′'])|−)`);
    const prose = new RegExp(`\\b(so|the|is|are|because|then|this|that|over|each|as|with|of|to|from|for|only|in|In|and|or|by|if|when|not|after|we|you|your|it|its|was|were|has|have|which|than|use|Use|gives|means|per|times|into|on|at|be|${C.prose.map(esc).join('|') || '(?!)'})\\b`);
    VONE = new RegExp(vars.join('|') || '(?!)', 'g');
    RX = { it, itVar: vars.length > 0, coefAt: new RegExp(`(?:${coefAlt})`, 'y'), fr, mathStart, prose, varAlt, vstart: new RegExp(`^(?:${varAlt})(?![a-z])`) };
  }

  function config(o) { Object.assign(C, o || {}); for (const k of ['vars', 'coef', 'units', 'prose']) C[k] = [].concat(C[k] || []); build(); return api; }

  const bare = a => /^\([^()]*\)$/.test(a) ? a.slice(1, -1) : a;
  /* A phase label: the variable sits alone inside parentheses, (s) (l) (g) */
  const EL2 = new Set('He Li Be Ne Na Mg Al Si Cl Ar Ca Sc Ti Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te Xe Cs Ba La Ce Hf Ta Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa Np Pu Am'.split(' '));
  /* What comes before a variable (same rules as the old lookbehinds): not right after a letter, ’ ' # & ; _ or a
     subscript/superscript digit, and not right after a number ("298 K", "30s") unless the variable is a coef. */
  const NOT_BEFORE = /[A-Za-z’'#&;_₀-₉⁰-⁹]/;
  function varOk(src, p) {
    if (p > 0 && NOT_BEFORE.test(src[p - 1])) return false;
    RX.coefAt.lastIndex = p;
    if (RX.coefAt.test(src)) return true;
    return !(p > 0 && /\d/.test(src[p - 1])) && !(p > 1 && src[p - 1] === ' ' && /\d/.test(src[p - 2]));
  }
  /* text.replace(RX.it, fn), except a variable match that fails varOk() is skipped and the search goes on from the next character */
  function replaceIt(text, fn) {
    const re = RX.it; let out = '', last = 0, mt;
    re.lastIndex = 0;
    while ((mt = re.exec(text))) {
      const p = mt.index;
      if (RX.itVar && mt[mt.length - 1] !== undefined && !varOk(text, p)) { re.lastIndex = p + 1; continue; }
      out += text.slice(last, p) + fn(...mt, p, text);
      last = re.lastIndex = p + mt[0].length;
    }
    return out + text.slice(last);
  }
  function italic(text, prev, nextTag, nextText, afterSub) {
    if (!RX.it) return text;
    prev = prev || ''; nextTag = nextTag || ''; nextText = nextText || ''; afterSub = afterSub || '';
    return replaceIt(text, (m, ...g) => {
      const off = g[g.length - 2], src = g[g.length - 1];
      if (C.delta && g[0] && m[0] === 'Δ') return 'Δ<i class="dd-v">' + g[0] + '</i>';
      const before = src.slice(0, off), after = src.slice(off + m.length);
      if (before.endsWith('(') && after.startsWith(')') && !/(?:\/|=\s?)\($/.test(before) && !/^\)\//.test(after)) return m;               /* (s) (M) (n): labels and units in parentheses */
      if (prev === '<sub>' || (/^\s*$/.test(before) && prev === '</sup>')) return m; /* K<sub>c</sub>, 10<sup>8</sup> m/s, sp<sup>3</sup>d */
      if (after === '' && nextTag === '<sub>' && /^\d/.test(nextText) && /^[A-Z]/.test(afterSub) && !RX.vstart.test(afterSub)) return m; /* P<sub>4</sub>O<sub>10</sub> is a formula */
      if (EL2.has(m)) return m;                                                  /* Mn, Co, Ni: element symbols */
      if (/^(?:i|em)$/i.test(prev.replace(/[<>]/g, ''))) return m;               /* already in <i> */
      const across = /\/$/.test(before) ? (before.match(/([A-Za-z]+)\/$/) || [, ''])[1] : /^\//.test(after) ? (after.match(/^\/([A-Za-z]*)/) || [, ''])[1] : null;
      if (across !== null && across !== '' && across.replace(VONE, '') !== '') return m; /* M/s, N/P, m/v */
      if (/[“‘"]$/.test(before) || /^[”’"]/.test(after) || /^-[a-z]/.test(after)) return m; /* “T”, T-shaped */
      if (/^ (?:orbital|notation|block)/.test(after) || /(?:Group|group|type|Type) $/.test(before)) return m;
      if (/^[a-z]{2,}$/.test(m.replace(/[₀-₉]/g, '')) && !/^(?:Δ|[²³]|\(| ?=|\/)/.test(after) && !/(?:= ?|\/|\/\()$/.test(before) && !/^\)\//.test(after) && (before + after).trim() !== '') return m; /* dry, mm, nm: words, not products */
      return m.replace(VONE, x => '<i class="dd-v">' + x + '</i>');
    });
  }

  function ts(html) {
    if (html == null) return html;
    if (!RX) build();
    return String(html).replace(/<(?![a-zA-Z\/!])/g, '&lt;')
      .split(/(<svg[\s\S]*?<\/svg>|<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>|<span class="dd-fr">[\s\S]*?<\/span><\/span>|<i class="dd-v">[^<]*<\/i>|<(?:code|textarea|input|select)[\s\S]*?(?:<\/(?:code|textarea|select)>|>))/)
      .map((chunk, i) => {
        if (i % 2) return chunk;
        chunk = chunk.replace(RX.fr, (m, a, op, b) => `<span class="dd-fr"><span>${bare(a)}</span><span>${bare(b)}</span></span>`);
        const bits = chunk.split(/(<span class="dd-fr">|<[^>]*>)/);
        return bits.map((p, j) => p[0] === '<' || !p ? p : italic(p, bits[j - 1], bits[j + 1], bits[j + 2], bits[j + 4])).join('');
      }).join('');
  }

  function topSplit(c) {
    const out = []; let depth = 0, frd = 0, tagd = 0, cur = '';
    for (let i = 0; i < c.length; i++) {
      if (c.startsWith('<span class="dd-fr">', i)) frd++;
      if (frd && c.startsWith('</span></span>', i)) { frd--; cur += '</span></span>'; i += 13; continue; }
      const ch = c[i];
      if (ch === '<') { const j = c.indexOf('>', i), tag = c.slice(i, j + 1); if (!frd && /^<(b|strong|em|sup|sub|small|span|a|u)\b/i.test(tag)) tagd++; else if (!frd && /^<\/(b|strong|em|sup|sub|small|span|a|u)>/i.test(tag)) tagd = Math.max(0, tagd - 1); cur += tag; i = j; continue; }
      if (ch === '(' || ch === '[') depth++; else if (ch === ')' || ch === ']') depth = Math.max(0, depth - 1);
      if (ch === ' ' && !depth && !frd && !tagd && (/^ (?:=|≈|&gt;|&lt;|→|⇌|×) /.test(c.slice(i, i + 6)) || (/^ (?:\+|−|÷) /.test(c.slice(i, i + 3)) && cur.replace(/<[^>]*>/g, '').length > 18)) && !/(?:&gt;|&lt;) [^ ]+$/.test(cur)) { out.push(cur); cur = ''; continue; }
      cur += ch;
    }
    out.push(cur); return out;
  }
  function facts(p) {
    const out = []; let depth = 0, frd = 0, cur = '';
    for (let i = 0; i < p.length; i++) {
      if (p.startsWith('<span class="dd-fr">', i)) frd++;
      if (frd && p.startsWith('</span></span>', i)) { frd--; cur += '</span></span>'; i += 13; continue; }
      const ch = p[i];
      if (ch === '<') { const j = p.indexOf('>', i); cur += p.slice(i, j + 1); i = j; continue; }
      if (ch === '(' && !depth && !frd && cur.endsWith(')')) { out.push(cur); cur = ''; }
      if (ch === '(') depth++; else if (ch === ')') depth = Math.max(0, depth - 1);
      cur += ch;
    }
    out.push(cur);
    return out.map(f => '<span class="dd-nw">' + f + '</span>').join('');
  }
  const nw = c => topSplit(c.replace(/(\d) × (?=10)/g, '$1\u00a0×\u00a0')).map(p => /\)\(/.test(p) && p.replace(/<[^>]*>/g, '').length > 22 ? facts(p) : '<span class="dd-nw">' + p + '</span>').join(' ');
  function eq(text) { return `<span class="dd-eq">${nw(String(text))}</span>`; }
  const fr = (a, b) => `<span class="dd-fr"><span>${a}</span><span>${b}</span></span>`;
  const v = x => `<i class="dd-v">${x}</i>`;
  const strip = s => s.replace(/<[^>]*>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();

  /* chemical equation: formula terms joined by + on both sides of → or ⇌, nothing else */
  const TERM = `(?:\\d+ ?)?[⁰-⁹]*[₀-₉₋]*(?:n|γ|β|α|[A-Z][A-Za-z0-9${SUB}${SUP}()\\[\\]·+−-]*?|e[⁻−-]|hν|energy|heat)(?: ?\\((?:s|l|g|aq)\\))?`;
  const CHEM = new RegExp(`^${TERM}(?: \\+ ${TERM})* (?:→|⇌|⟶|⇄) ${TERM}(?: \\+ ${TERM})*$`);
  function isMath(t) { return RX.mathStart.test(t) && / [=≈] /.test(t) && !/: \S/.test(t) && !RX.prose.test(t.replace(/\b[a-z]{1,3}\/[a-z]+\b/g, '')); }
  function isChem(t) { return C.chem && CHEM.test(t) && !t.split(/ (?:\+|→|⇌|⟶|⇄) /).some(x => /[a-z]{3,}/.test(x.replace(/\((?:s|l|g|aq)\)|^\d+ ?|energy|heat/g, ''))) && !t.split(/ (?:\+|→|⇌|⟶|⇄) /).every(x => /^[ACGTU]+$/.test(x.replace(/[()\s]/g, ''))); }

  function disp(w) {
    if (!w) return w;
    if (!RX) build();
    const html = ts(w);
    return String(html).split(/(<br\s*\/?>|<div[\s\S]*?<\/div>|<table[\s\S]*?<\/table>|<svg[\s\S]*?<\/svg>|<ul[\s\S]*?<\/ul>|<ol[\s\S]*?<\/ol>|<p[^>]*>|<\/p>)/).map(seg => {
      if (!seg || /^<(br|div|table|svg|ul|ol|p|\/p)/.test(seg)) return seg;
      /* each sentence on its own: math or chemical-equation sentences become centered lines */
      const pieces = [];
      /* split after . ! ? and the spaces that follow; after "<digit>." only when a capital letter comes next (no lookbehind: old iPhones) */
      const marked = seg.replace(/([.!?])\s+(?=(\S))/g, (m, pt, nx, off, src) => pt === '.' && /\d/.test(src[off - 1] || '') && !/[A-Z]/.test(nx) ? m : pt + '\u0002');
      for (const x of marked.split('\u0002')) {
        const open = pieces.length && (pieces[pieces.length - 1].match(/<(?:b|strong|em|i|span|sup|sub|a|u|small)\b[^>]*>/gi) || []).length > (pieces[pieces.length - 1].match(/<\/(?:b|strong|em|i|span|sup|sub|a|u|small)>/gi) || []).length;
        if (open) pieces[pieces.length - 1] += ' ' + x; else pieces.push(x);
      }
      return pieces.map(p => {
        const body = p.replace(/\.\s*$/, ''), t = strip(body);
        const so = body.split(/, so (?=\S)/);
        if (so.length === 2 && so.every(x => isMath(strip(x)))) return `<span class="dd-eq">${nw(so[0].trim())},</span><span class="dd-so">so</span><span class="dd-eq">${nw(so[1].trim())}</span>\u0001`;
        if (t && (isMath(t) || isChem(t))) return `<span class="dd-eq">${nw(body.trim())}</span>\u0001`;
        /* prose that ends in a worked line ("…, so x = 0.25."): center that last line */
        if (!/ · |;/.test(p)) for (const sm of p.matchAll(/, so |: so |, giving |: /g)) {
          const head = p.slice(0, sm.index + sm[0].length), rest = p.slice(sm.index + sm[0].length).replace(/\.\s*$/, ''), mt = strip(rest);
          if (/[=≈→⇌]/.test(mt) && (isMath(mt) || isChem(mt)) && !/[,;:]/.test(mt) && (mt.match(/\(/g) || []).length === (mt.match(/\)/g) || []).length) return `${head.replace(/ $/, '')}<span class="dd-eq">${nw(rest)}</span>\u0001`;
        }
        return p;
      }).join(' ').replace(/\u0001 /g, '\u0001');
    }).join('').replace(/<br\s*\/?>(?=<span class="dd-eq">)/g, '').replace(/\u0001(<br\s*\/?>)?/g, '');
  }

  const plain = h => String(h == null ? '' : h).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/[\s /÷.()]/g, '');
  function verify(before, after) {
    const out = [];
    before = String(before).replace(/<(?![a-zA-Z\/!])/g, '&lt;');
    if (plain(before) !== plain(after)) out.push('text changed: ' + plain(before).slice(0, 80) + ' ⟶ ' + plain(after).slice(0, 80));
    const tags = s => (s.match(/<\/?([a-z0-9]+)/gi) || []).map(t => t.replace(/[<\/]/g, '').toLowerCase());
    const cnt = a => a.reduce((m, t) => (m[t] = (m[t] || 0) + 1, m), {});
    const b = cnt(tags(String(before).replace(/<(?![a-zA-Z\/!])/g, ''))), a = cnt(tags(String(after).replace(/<span class="dd-(?:fr|eq|nw|so)">|<i class="dd-v">/g, '').replace(/<span>(?=[\s\S])/g, '')));
    /* tags must nest: <b>1.8</span> <span>× 10</b> is a crossed tag */
    const st = [];
    for (const m of String(after).matchAll(/<(\/?)([a-z0-9]+)[^>]*?(\/?)>/gi)) { const t = m[2].toLowerCase(); if (m[3] || /^(br|img|input|hr|wbr|meta|link|source|col|area)$/.test(t)) continue; if (!m[1]) st.push(t); else if (st.pop() !== t) { out.push('crossed tags near </' + t + '>'); break; } }
    const s = String(after), opens = (s.match(/<span\b/g) || []).length, closes = (s.match(/<\/span>/g) || []).length;
    if (opens !== closes) out.push(`unbalanced spans (${opens} open, ${closes} close)`);
    if ((s.match(/<i\b/g) || []).length !== (s.match(/<\/i>/g) || []).length) out.push('unbalanced <i>');
    for (const m of s.matchAll(/<i class="dd-v">([^<]*)<\/i>/g)) if (/^\(?(s|l|g|aq)\)?$/.test(m[1]) && /\($/.test(s.slice(0, m.index))) out.push('phase label in italic');
    for (const seg of s.split('<span class="dd-eq">').slice(1)) {
      let d = 1, body = ''; for (const t of seg.split(/(<\/?span\b[^>]*>)/)) { if (/^<span/.test(t)) d++; else if (/^<\/span/.test(t) && !--d) break; body += t; }
      if (!body.replace(/<[^>]*>/g, '').trim() || /<(?:div|table|br|p|ul|ol)\b/i.test(body)) { out.push('empty or block content in an equation'); break; }
    }
    if (/\u0001/.test(s)) out.push('leftover marker');
    for (const t of ['b', 'strong', 'sub', 'sup', 'em', 'a', 'button', 'small', 'table', 'div', 'svg', 'img']) if ((b[t] || 0) !== (a[t] || 0)) out.push(`<${t}> count changed ${b[t] || 0}→${a[t] || 0}`);
    return out;
  }

  const CSS = `.dd-fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 3px;line-height:1.25;text-align:center}
.dd-fr>span{padding:0 4px}
.dd-fr>span:first-child{border-bottom:1.6px solid currentColor;padding-bottom:1px}
.dd-fr>span:last-child{padding-top:1px}
.dd-fr .dd-fr{font-size:.9em}
.dd-eq{display:block;width:fit-content;max-width:100%;min-width:0;box-sizing:border-box;margin:6px auto;padding:.1em .6em;text-align:center;background:#ffffffd0;border:1px solid #d6e6dc;border-radius:12px;line-height:2;font-weight:600;overflow-wrap:anywhere;white-space:normal;color:inherit}
.dd-eq .dd-nw{display:inline-block;max-width:100%}
.dd-eq .dd-fr{font-size:.92em}
.dd-so{display:block;text-align:center;font-size:.92em;opacity:.75;margin:-4px 0}
i.dd-v{font-family:"Times New Roman",Times,Georgia,serif;font-style:italic;font-size:1.14em;font-weight:inherit;line-height:1;padding:0 .04em}`;
  function addCSS() {
    if (typeof document === 'undefined' || document.getElementById('dd-math-css')) return;
    const st = document.createElement('style'); st.id = 'dd-math-css'; st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }
  addCSS();

  const api = { version: '1.0', config, ts, disp, eq, fr, v, plain, verify, css: CSS };
  build();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.ddMath = api;
})(typeof window !== 'undefined' ? window : globalThis);
