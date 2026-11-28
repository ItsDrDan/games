/* Readers for "My progress" (progress.html): each turns one game's OWN saved progress (localStorage, same origin)
   into {n answered, r right, first (r is first-try?), last 'YYYY-MM-DD'|null, topics {name:[n,r]}, courses [..]}.
   That lets practice from before the shared tally (track.js, from 2026-11-28) show up. Written 2026-11-28 from each
   game's own save code; if a game changes its save format, update its reader here. A reader must never throw.
   get(key) returns parsed JSON or null; get(/regex/) returns {key: parsed} for matching keys. */
window.READERS = window.READERS || {};
(function (READERS) {

/* ---- labpractical ---- */
READERS['labpractical'] = {
  keys: ['ddLabPractical.v1'],
  read(get) {
    // P.lab[id] = {c, a}: one per Practice question (c = right on the first Check) and one per Mock Practical station (c = full 10/10).
    // Virtual Lab steps and PhET tasks are not in P.lab (P.correct/P.tried mix in Virtual Lab retries, so they are not used).
    var NAMES = { '0a': 'Lab Exploration', '1a': 'Making Measurements', '2a': 'Atomic Mass', '3a': 'Electrons in Atoms', '3z': 'Found or Forgery', '4a': 'Law of Constant Composition', '4b': 'Rolling for Compound Initiative', '5a': 'Empirical Formula', '6a': 'Molecular Modeling', '7a': 'Calorimetry', '8a': 'Gas Constant R', '9a': 'Solutions and Dilutions', '10a': 'Types of Reactions', '11a': 'Synthesis of Alum', '12a': 'pH of Household Items', '12b': 'Citric Acid in Soda' };
    var P = get('ddLabPractical.v1');
    if (!P || typeof P !== 'object' || Array.isArray(P)) return null;
    var lab = P.lab && typeof P.lab === 'object' && !Array.isArray(P.lab) ? P.lab : {};
    var n = 0, r = 0, topics = {};
    Object.keys(lab).forEach(function (id) {
      var s = lab[id]; if (!s || typeof s !== 'object') return;
      var a = Math.max(0, Math.floor(+s.a || 0)), c = Math.max(0, Math.min(a, Math.floor(+s.c || 0)));
      if (a < 1) return;
      n += a; r += c;
      topics[NAMES[id] ? 'Exp ' + id + ' · ' + NAMES[id] : 'Exp ' + id] = [a, c];
    });
    if (n < 1) return null;
    return { n: n, r: r, first: true, last: null, topics: topics };
  }
};

/* ---- carbohydrates ---- */
READERS['carbohydrates'] = {
  keys: ['itsdrdan-carbs-journey-v1', 'itsdrdan-carbs-exam-v1'],
  read(get) {
    // Exam Practice save: n = questions finished, first = right on the first pick, byT[topicId] = [first, n].
    // Journey save: correct = right without Show answer (Practice, retries allowed) + Exam first-try right;
    // assisted = Practice Show answer + Exam not-first-try. Exam answers are taken out of the journey so nothing is counted twice.
    var NAMES = { classify: 'Classify Sugars', fischer: 'Fischer Projections', haworth: 'Haworth Rings', stereo: 'Stereochemistry', disacc: 'Di- & Polysaccharides', react: 'Sugar Reactions' };
    var num = function (v) { v = Math.floor(+v || 0); return v > 0 ? v : 0; };
    var obj = function (v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : null; };
    var J = obj(get('itsdrdan-carbs-journey-v1')) || {}, E = obj(get('itsdrdan-carbs-exam-v1')) || {};
    var eN = num(E.n), eR = Math.min(eN, num(E.first));
    var modes = obj(J.modes) || {};
    var pR = Math.max(0, num(J.correct) - num(modes.exam));          // Practice: right (not revealed)
    var pA = Math.max(0, num(J.assisted) - (eN - eR));               // Practice: answer shown
    var n = pR + pA + eN, r = pR + eR;
    if (n < 1) return null;
    var topics = {}, byT = obj(E.byT) || {};
    Object.keys(byT).forEach(function (t) {
      var a = byT[t]; if (!Array.isArray(a)) return;
      var tn = num(a[1]), tr = Math.min(tn, num(a[0]));
      if (tn >= 1) topics['Exam Practice · ' + (NAMES[t] || t)] = [tn, tr];
    });
    var out = { n: n, r: r, first: false, last: null };
    if (Object.keys(topics).length) out.topics = topics;
    return out;
  }
};

/* ---- lipids ---- */
READERS['lipids'] = {
  keys: ['ddLipidLab.v2'],
  read(get) {
    // P.tried / P.correct and P.topic[id] = {c, a} are counted once per question on the first answer (or Show answer); c = right on the first try.
    var NAMES = { satur: 'Saturated or unsaturated?', cistrans: 'Cis or trans?', omega: 'Omega numbers', locate: 'Find α, β and ω', melt: 'Melting points', names: 'Shorthand and essential acids', build: 'Making fats and waxes', hydro: 'Hydrolysis', sapon: 'Saponification and soap', hydrog: 'Hydrogenation', rancid: 'Rancidity and trans fats', lab: 'Hands-on: build and break fats', classify: 'Name the lipid family', hydrolyzable: 'Hydrolyzable or not?', steroid: 'Steroids and hormones', eico: 'Eicosanoids and NSAIDs', vitamin: 'Fat-soluble vitamins', bilayer: 'Bilayers and membranes', transport: 'Membrane transport', clinic: 'Lipids in the clinic', final: 'Final-exam review' };
    var num = function (v) { v = Math.floor(+v || 0); return v > 0 ? v : 0; };
    var P = get('ddLipidLab.v2');
    if (!P || typeof P !== 'object' || Array.isArray(P)) return null;
    var topics = {}, tn = 0, tr = 0, T = P.topic && typeof P.topic === 'object' && !Array.isArray(P.topic) ? P.topic : {};
    Object.keys(T).forEach(function (id) {
      var s = T[id]; if (!s || typeof s !== 'object') return;
      var a = num(s.a), c = Math.min(a, num(s.c)); if (a < 1) return;
      tn += a; tr += c; topics[NAMES[id] || id] = [a, c];
    });
    var n = num(P.tried), r = Math.min(n, num(P.correct));
    if (n < 1) { n = tn; r = tr; }          // fall back to the topic sums
    if (n < 1) return null;
    var out = { n: n, r: r, first: true, last: null };
    if (Object.keys(topics).length) out.topics = topics;
    return out;
  }
};

/* ---- finalboss ---- */
READERS['finalboss'] = {
  keys: ['itsdrdan-finalboss-rec', /^cgp-r-/],
  read(get) {
    // itsdrdan-finalboss-rec: R[id] = {r, w, last, t, fx}, first-try results only (retries are not recorded). id = '<course>-<index>', t = ms time of the last answer.
    // cgp-r-<code>: Class Game phone, {questionIndex: 1 right / 0 wrong}, this phone's one answer per question (no course, no date).
    var num = function (v) { v = Math.floor(+v || 0); return v > 0 ? v : 0; };
    var COURSES = ['3A', '3B', '1A', '1B', '28A', '28B'];
    var n = 0, r = 0, lastT = 0, cs = {};
    var R = get('itsdrdan-finalboss-rec');
    if (R && typeof R === 'object' && !Array.isArray(R)) {
      Object.keys(R).forEach(function (id) {
        var s = R[id]; if (!s || typeof s !== 'object') return;
        var rr = num(s.r), ww = num(s.w); if (rr + ww < 1) return;
        n += rr + ww; r += rr;
        var t = +s.t; if (isFinite(t) && t > lastT) lastT = t;
        var c = String(id).split('-')[0]; if (COURSES.indexOf(c) >= 0) cs[c] = 1;
      });
    }
    var G = get(/^cgp-r-/);
    if (G && typeof G === 'object') {
      Object.keys(G).forEach(function (k) {
        var m = G[k]; if (!m || typeof m !== 'object' || Array.isArray(m)) return;
        Object.keys(m).forEach(function (i) { var v = m[i]; if (v === 1 || v === 0) { n++; if (v === 1) r++; } });
      });
    }
    if (n < 1) return null;
    var last = null;
    if (lastT > 1e12 && lastT < 1e13) { var d = new Date(lastT); last = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
    var out = { n: n, r: r, first: true, last: last };
    var cl = COURSES.filter(function (c) { return cs[c]; }); if (cl.length) out.courses = cl;
    return out;
  }
};

/* ---- gaslaws ---- */
READERS['gaslaws'] = {
  keys: ['drdan.gaslaws.v25'],
  read(get) {
    // P.attempts = questions the student answered at least once (one per question, incl. Readiness Check and Lab Bench predictions).
    // P.correct = questions finished right at some point (retries allowed; it also counts a right answer typed after Show solution).
    // The save has no first-try count, no per-topic counts, no course and no date.
    var num = function (v) { v = Math.floor(+v || 0); return v > 0 ? v : 0; };
    var P = get('drdan.gaslaws.v25');
    if (!P || typeof P !== 'object' || Array.isArray(P)) return null;
    var n = num(P.attempts), r = Math.min(n, num(P.correct));
    if (n < 1) return null;
    return { n: n, r: r, first: false, last: null };
  }
};

/* ---- metabolism ---- */
READERS['metabolism'] = {
  keys: ['ddMetabolicMarathon.v2', 'itsdrdan-metabolism-exam-v1'],
  read(get) {
    // Main save: tried/correct count first attempts only (practice, Exam Prep and the Final Boss tab all add here).
    // correct++ only on a first-try right answer; topic {c,a} likewise (practice and Exam Prep only, not Final Boss).
    var P = get('ddMetabolicMarathon.v2');
    if (!P || typeof P !== 'object' || Array.isArray(P)) return null;
    var num = function (v) { return typeof v === 'number' && isFinite(v) && v > 0 ? Math.floor(v) : 0; };
    var n = num(P.tried), r = Math.min(num(P.correct), n);
    if (!n) return null;
    var L = { big: 'Big picture', glucose: 'Glucose pathways', where: 'Where it happens', diagram: 'Read the diagram',
      order: 'Put it in order', count: 'Coenzyme count', fatty: 'Fatty acid ATP', carbon: 'Carbon tracking',
      energy: 'ATP & energy', rxn: 'Name the reaction', structq: 'Read the structures', coenz: 'Which coenzyme?',
      predict: 'Predict the product', enzclass: 'Enzyme class', vit: 'Vitamins & coenzymes', fates: 'Fuel scenarios',
      reg: 'Hormones & regulation', nitrogen: 'Protein & nitrogen', clinic: 'Health & dental',
      rosa13: 'Case 13: Low sugar in the chair', rosa14: 'Case 14: The evening walk',
      rosa15: 'Case 15: Sick day & kidneys', rosarx: 'Rosa’s medicines' };
    var topics = {}, any = false;
    var T = P.topic && typeof P.topic === 'object' && !Array.isArray(P.topic) ? P.topic : {};
    Object.keys(T).forEach(function (id) {
      var s = T[id]; if (!s || typeof s !== 'object' || !L[id]) return;
      var a = num(s.a), c = Math.min(num(s.c), a);
      if (a >= 1) { topics[L[id]] = [a, c]; any = true; }
    });
    // Final Boss tab (shared FBX module): n answered, first = right on the first try. Already inside P.tried/P.correct.
    var X = get('itsdrdan-metabolism-exam-v1');
    if (X && typeof X === 'object' && !Array.isArray(X)) {
      var xn = num(X.n), xr = Math.min(num(X.first), xn);
      if (xn >= 1) { topics['Final Boss questions'] = [xn, xr]; any = true; }
    }
    var out = { n: n, r: r, first: true, last: null };
    if (any) out.topics = topics;
    return out;
  }
};

/* ---- aminoacids ---- */
READERS['aminoacids'] = {
  keys: ['itsdrdan-amino-journey-v1', 'itsdrdan-amino-exam-v1'],
  read(get) {
    // Journey save: correct = solved without Show answer (practice, may follow wrong tries) or first-try right (Exam Practice);
    // assisted = Show answer in practice, or a missed Exam Practice question. Each finished question adds to exactly one.
    var num = function (v) { return typeof v === 'number' && isFinite(v) && v > 0 ? Math.floor(v) : 0; };
    var J = get('itsdrdan-amino-journey-v1');
    var ok = J && typeof J === 'object' && !Array.isArray(J);
    var first = false, r = ok ? num(J.correct) : 0, n = r + (ok ? num(J.assisted) : 0);
    var topics = {}, any = false;
    // Exam Practice (shared FBX module): byT[id] = [first-try right, answered]
    var X = get('itsdrdan-amino-exam-v1');
    if (X && typeof X === 'object' && !Array.isArray(X)) {
      var L = { aa: 'Amino Acids & Charges', peptide: 'Peptide Bonds & Naming', codon: 'Codons & Translation',
        levels: 'Protein Structure', interact: 'R-Group Interactions & Denaturation', func: 'Protein Function' };
      var B = X.byT && typeof X.byT === 'object' && !Array.isArray(X.byT) ? X.byT : {};
      Object.keys(B).forEach(function (id) {
        var a = B[id]; if (!Array.isArray(a) || !L[id]) return;
        var tn = num(a[1]), tr = Math.min(num(a[0]), tn);
        if (tn >= 1) { topics[L[id]] = [tn, tr]; any = true; }
      });
      // if the journey save was reset or lost but the exam save is still there, count the exam answers
      var xn = num(X.n);
      if (!n && xn) { n = xn; r = Math.min(num(X.first), xn); first = true; }
    }
    if (!n) return null;
    var out = { n: n, r: Math.min(r, n), first: first, last: null };
    if (any) out.topics = topics;
    return out;
  }
};

/* ---- quantumchemistry ---- */
READERS['quantumchemistry'] = {
  keys: ['itsdrdan-quantum-v1'],
  read(get) {
    // solved = finished without Show answer (wrong tries allowed first); assisted = Show answer used. Practice only:
    // Skill Check Prep answers are not saved. Wrong tries that were never finished are not saved either.
    var P = get('itsdrdan-quantum-v1');
    if (!P || typeof P !== 'object' || Array.isArray(P)) return null;
    var num = function (v) { return typeof v === 'number' && isFinite(v) && v > 0 ? Math.floor(v) : 0; };
    var r = num(P.solved), n = r + num(P.assisted);
    if (!n) return null;
    return { n: n, r: r, first: false, last: null };
  }
};

/* ---- bondingtheories ---- */
READERS['bondingtheories'] = {
  keys: ['ddOrbitalOverlap.v1'],
  read(get) {
    // One save per course: { '1A': P, '1B': P, last: '1A' }. P.tried = finished questions, P.correct = every step right
    // with no miss and no Show answer (first try). P.topic[id] = { c, a } on the same terms.
    var ALL = get('ddOrbitalOverlap.v1');
    if (!ALL || typeof ALL !== 'object' || Array.isArray(ALL)) return null;
    var num = function (v) { return typeof v === 'number' && isFinite(v) && v > 0 ? Math.floor(v) : 0; };
    var L = { whatbond: 'What makes a bond', pecurve: 'Energy curve (H₂)', gallery: 'Overlap Gallery',
      which: 'Which orbitals overlap?', strength: 'Why bond strengths differ', bondenergy: 'Bond energies → ΔH (§7.5)',
      bequick: 'Quick ΔH from bond energies', isomer: 'Which structure is more stable?', bestrong: 'Bond strength & energy concepts',
      why: 'Why hybridize?', table: 'Hybrid table', groups: 'Hybridize the center', angle: 'Flat Lewis → real angle',
      boxes: 'Orbital boxes & roles', bondtype: 'σ or π? Label & count', mixer: 'Hybrid Mixer',
      howmany: 'How many are sp²?', reverse: 'Shape → groups & lone pairs', atomshape: 'Shape around an atom',
      tagger: 'Tag every atom', termhyb: 'End atoms: C=O oxygen, C≡N nitrogen', expanded: 'sp³d and sp³d²',
      count: 'Count σ and π', skelcount: 'σ/π in line drawings', label: 'Label one bond',
      bonddesc: 'Describe a whole bond', labeler: 'Bond Labeler (every bond)', studio: 'Orbital Studio (3D)',
      pisource: 'Where π bonds come from', rotation: 'Restricted rotation', resonance: 'Resonance & delocalized π',
      resbo: 'Bond order with resonance', boss: 'Boss molecules', lcao: 'LCAO pictures', ordering: 'Which ordering?',
      builder: 'MO Diagram Builder', read: 'Read a diagram', trends: 'Bond order trends', ranker: 'Ranker',
      paralist: 'Which is paramagnetic?', moorder: 'Order the MOs', moconcept: 'MO concepts',
      ionize: 'HOMO & ionization', theory: 'Which theory?', o2magnet: 'O₂ and the magnet' };
    var n = 0, r = 0, topics = {}, any = false, courses = [];
    ['1A', '1B'].forEach(function (c) {
      var P = ALL[c]; if (!P || typeof P !== 'object' || Array.isArray(P)) return;
      var cn = num(P.tried); if (!cn) return;
      n += cn; r += Math.min(num(P.correct), cn); courses.push(c);
      var T = P.topic && typeof P.topic === 'object' && !Array.isArray(P.topic) ? P.topic : {};
      Object.keys(T).forEach(function (id) {
        var s = T[id]; if (!s || typeof s !== 'object' || !L[id]) return;
        var a = num(s.a), k = Math.min(num(s.c), a); if (a < 1) return;
        var t = topics[L[id]] || (topics[L[id]] = [0, 0]); t[0] += a; t[1] += k; any = true;
      });
    });
    if (!n) return null;
    var out = { n: n, r: Math.min(r, n), first: true, last: null, courses: courses };
    if (any) out.topics = topics;
    return out;
  }
};

/* ---- nucleicacids ---- */
READERS['nucleicacids'] = {
  keys: ['ddHelixHustle.v1'],
  read(get) {
    // P.tried and P.topic[id].a count every question once (first answer or Show answer). P.topic[id].c = right on the
    // first try. P.correct counts right at all (also after a miss), so first-try right comes from the topic counts.
    var P = get('ddHelixHustle.v1');
    if (!P || typeof P !== 'object' || Array.isArray(P)) return null;
    var num = function (v) { return typeof v === 'number' && isFinite(v) && v > 0 ? Math.floor(v) : 0; };
    var L = { bases: 'Name that base', sugars: 'Ribose or deoxyribose?', nucleo: 'Nucleoside or nucleotide?',
      naming: 'Naming nucleotides', backbone: 'Backbone and 5′→3′', pairing: 'Complementary strands',
      hbonds: 'Counting H bonds', chargaff: 'Chargaff’s rules', helix: 'DNA vs RNA, types of RNA',
      replication: 'DNA replication', transcribe: 'Transcribe it', splicing: 'Introns and exons',
      transfacts: 'How transcription works', codons: 'Read the genetic code', anticodon: 'Codons and anticodons',
      translation: 'Translation steps', mutations: 'Mutations', viruses: 'Viruses and medicine', final: 'Final-exam review' };
    var T = P.topic && typeof P.topic === 'object' && !Array.isArray(P.topic) ? P.topic : {};
    var topics = {}, any = false, sa = 0, sc = 0;
    Object.keys(T).forEach(function (id) {
      var s = T[id]; if (!s || typeof s !== 'object') return;
      var a = num(s.a), c = Math.min(num(s.c), a); if (a < 1) return;
      sa += a; sc += c;
      if (L[id]) { topics[L[id]] = [a, c]; any = true; }
    });
    var n = num(P.tried), r, first;
    if (sa > 0) { if (!n) n = sa; r = Math.min(sc, n); first = true; }
    else { r = Math.min(num(P.correct), n); first = false; }
    if (!n) return null;
    var out = { n: n, r: r, first: first, last: null };
    if (any) out.topics = topics;
    return out;
  }
};

})(window.READERS);
