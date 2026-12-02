/* Chapters for the Chemistry Professor Hub (stats.html): which textbook chapter each practice topic belongs to.
   CHEM 3A  → the published LibreTexts book (Introductory General Chemistry, FCC), 14 chapters
   CHEM 3B  → the in-development LibreTexts book in github/textbook (Introductory Organic and Biological Chemistry), 15 chapters
   CHEM 1A / 1B → OpenStax Chemistry 2e, 21 chapters
   chapterOf({course, game, mode, topic}) returns a chapter number, or 0 when the topic can't be placed.
   Order matters: the first rule that matches wins. Edit here, then check coverage with tools/chapter_coverage.js. */
(function (root) {
  const BOOKS = {
    '3A': ['Basics of Measurement', 'Atomic Structure', 'Light, Electrons, and the Periodic Table', 'Compounds and Chemical Bonds', 'The Mole and Chemical Formulas',
      'Lewis Structures, Shapes, and Intermolecular Forces', 'Solids, Liquids, and Phase Changes', 'Gases', 'Aqueous Solutions', 'Chemical Reactions',
      'Stoichiometry: Quantities in Chemical Reactions', 'Acids and Bases', 'Chemical Equilibrium', 'Radioactivity and Nuclear Chemistry'],
    '3B': ['Bonding Review', 'Alkanes and Cycloalkanes', 'Alkenes, Alkynes, and Aromatic Compounds', 'Alcohols, Phenols, Ethers, and Thiols', 'Aldehydes and Ketones',
      'Carboxylic Acids and Esters', 'Amines and Amides', 'Carbohydrates', 'Lipids', 'Amino Acids and Proteins', 'Enzymes and Vitamins',
      'Nucleic Acids and Protein Synthesis', 'Carbohydrate Metabolism', 'Metabolism and Energy Production', 'Metabolism of Lipids and Proteins'],
    OS: ['Essential Ideas', 'Atoms, Molecules, and Ions', 'Composition of Substances and Solutions', 'Stoichiometry of Chemical Reactions', 'Thermochemistry',
      'Electronic Structure and Periodic Properties', 'Chemical Bonding and Molecular Geometry', 'Advanced Theories of Covalent Bonding', 'Gases', 'Liquids and Solids',
      'Solutions and Colloids', 'Kinetics', 'Fundamental Equilibrium Concepts', 'Acid-Base Equilibria', 'Equilibria of Other Reaction Classes', 'Thermodynamics',
      'Electrochemistry', 'Representative Metals, Metalloids, and Nonmetals', 'Transition Metals and Coordination Chemistry', 'Organic Chemistry', 'Nuclear Chemistry']
  };
  const bookOf = c => c === '3A' || c === '3B' ? c : c === '1A' || c === '1B' ? 'OS' : '';
  const BOOK_NAME = { '3A': 'CHEM 3A LibreTexts book', '3B': 'CHEM 3B LibreTexts book (in development)', OS: 'OpenStax Chemistry 2e' };

  // keyword rules: [regex on the lower-case topic, chapter]
  const K3A = [
    [/atom\/ion chart/, 2], [/density/, 1], [/configuration|orbital diagram|unpaired|valence, core|core and valence|shells, subshells/, 3],
    [/solid, liquid or gas/, 4], [/lone pair|lewis dot/, 6], [/oxidation state|oxidation number/, 10],
    [/temperature conversion|°c|kelvin|fahrenheit|health conversion|tablet|dosage/, 1],
    [/nuclear symbol|isotope|atomic mass|nature’s mix|fresnocitium/, 2],
    [/nuclear|radioact|half-?life|decay|fission|fusion|radiation dose/, 14],
    [/equilibri|le chatelier|k expression|shift it/, 13],
    [/naming acid|name the acid|acids?:? (name|formula)|naming: ionic|formulas: ionic/, 4],
    [/\bph\b|acid|base|buffer|titrat|indicator|cabbage|neutral|citric/, 12],
    [/stoichiometr|limiting|percent yield|theoretical yield|mole ratio|recipe ratio|alum|grams → grams|moles → moles/, 11],
    [/reaction|displacement|precipitat|combustion|redox|oxidi[sz]|reduc|balanc|spectator|net ionic|activity series|decomposition|combination|gas evolution|mix and observe|which pair reacts/, 10],
    [/solution|molarity|dilution|concentrat|solubility|soluble|electrolyte|colligative|tonicity|tonic|osmo|mixing|like dissolves|salt solution/, 9],
    [/\bgas|pressure|boyle|charles|gay-lussac|avogadro.s law|ideal gas|dalton|kinetic molecular|stp|molar volume|gas constant|hydrogen gas|piston/, 8],
    [/heat|calorim|specific heat|phase change|phase transition|heating curve|melting|boiling|sublim|endotherm|exotherm|q ?= ?m|energy|types of solids|crystalline|surface tension|viscos|solid, liquid or gas|phase diagram|vapor/, 7],
    [/lewis|vsepr|shape|polar|electronegativ|resonance|octet|intermolecular|imf|hydrogen bond|dispersion|dipole|electron group|bond angle|valence electrons|molecular model|build a model|bond type/, 6],
    [/mole|molar mass|avogadro|empirical|molecular formula|percent composition|hydrate|constant composition/, 5],
    [/nam(e|ing)|formula|ionic|polyatomic|ion charge|predictable ion|type i|molecular compound|physical vs chemical|physical or chemical|matter|diatomic|compound|green sheet|-ate|-ite/, 4],
    [/light|photon|wavelength|frequency|electron config|orbital|quantum|periodic trend|ionization|atomic size|core and valence|bohr|noble gas config|spectrum|flame|electrons in atoms|forgery/, 3],
    [/atom|proton|neutron|electron|\bions?\b|periodic table|element|subatomic|particle/, 2],
    [/measure|sig fig|significant|scientific notation|metric|prefix|unit|conversion|density|displacement|glassware|equipment|accuracy|precision|round|exact|digital|reading/, 1]
  ];
  const K3B = [
    [/codon|anticodon|translation|transcri|dna|rna|nucleo|chargaff|replication|mutation|intron|exon|genetic code|virus|base pair/, 12],
    [/glycoly|gluconeo|glycogen|pentose|glucose pathway|carbohydrate metabolism/, 13],
    [/fatty acid atp|β-oxidation|beta-oxidation|ketone bod|lipid metabolism|amino acid metabolism|urea|nitrogen|protein & nitrogen|transamin/, 15],
    [/citric acid cycle|electron transport|oxidative phos|atp|metabolism|coenzyme count|big picture|fuel/, 14],
    [/enzyme|vitamin|inhibit|cofactor|coenzyme|activation energy|lock|induced fit|specificity/, 11],
    [/amino|protein|peptide|r-group|r group|zwitter|\bpi\b|isoelectric|denatur|folding/, 10],
    [/lipid|fat|wax|soap|saponif|steroid|cholesterol|eicosanoid|membrane|bilayer|omega|triglycer|rancid|colloid/, 9],
    [/sugar|carbohydrate|haworth|fischer|monosacch|disacch|polysacch|glucose|fructose|anomer|aldose|ketose/, 8],
    [/amine|amide|neurotransmit|alkaloid/, 7],
    [/carboxylic|ester|acid strength|hydrolysis/, 6],
    [/chiral|enantiomer|diastereomer|stereoisomer|aldehyde|ketone|hemiacetal|carbonyl|2ⁿ|optical/, 5],
    [/alcohol|phenol|ether|thiol|disulfide|sulfide|dehydration|oxidation|1° 2° 3°/, 4],
    [/alkene|alkyne|aromatic|arene|benzene|addition|hydrogenation|hydrohalogenation|hydration|cis or trans alkene/, 3],
    [/alkane|cycloalkane|haloalkane|alkyl halide|substitution|combustion|cis or trans ring|conformation/, 2],
    [/functional group|structure|bonding|imf|polarity|hydrogen bond|isomer|lewis|med molecule|spot the group/, 1]
  ];
  const KOS = [
    [/orbital shape|configuration|quantum number/, 6],
    [/nuclear|radioact|half-?life|decay/, 21],
    [/organic/, 20],
    [/coordination|transition metal complex|ligand/, 19],
    [/electrochem|galvanic|electrolysis|cell potential/, 17],
    [/entropy|gibbs|thermodynamic|spontane/, 16],
    [/ksp|solubility product|complex ion|equilibria of other/, 15],
    [/acid|base|\bph\b|buffer|titrat/, 14],
    [/equilibri|le chatelier|reaction quotient/, 13],
    [/kinetic(?!.*molecular)|rate law|half-life|activation|catalys/, 12],
    [/mixing|like dissolves|van.t hoff|tonicity|colligative|solution|dissolv|freezing and boiling point|solubility/, 11],
    [/liquid|solid|imf|intermolecular|hydrogen bond|dispersion|phase diagram|phase-change|boils higher|energy well|coin-flip|surface tension|vapor pressure|crystal/, 10],
    [/\bgas|boyle|charles|dalton|graham|ideal gas|van der waals|kinetic molecular|rms|effusion|stp|units first/, 9],
    [/hybrid|σ|π|sigma|\bpi\b|mo diagram|\bmo\b|molecular orbital|lcao|homo|bond order|valence bond|orbital box|overlap|orbital studio|paramagnet|o₂ and the magnet|delocalized/, 8],
    [/bond energ|δh from bond|lewis|vsepr|shape|lone pair|polar|electronegativ|resonance|formal charge|octet|angle|bond strength|bond type|ionic bond|lattice/, 7],
    [/light|photon|wave|frequency|rydberg|photoelectric|de broglie|electron config|orbital|quantum|periodic trend|ionization|atomic size|isoelectronic|core and valence|filling|transition metal ion|energy transition|spectr/, 6],
    [/thermo|calorim|enthalpy|hess|heat|formation data|phase-change heat|temperature & heat/, 5],
    [/stoichiom|limiting|yield|recipe|reaction|displacement|precipitat|spectator|combustion|neutraliz|redox|oxidation number|balanc|decomposition|combination|gas evolution|which pair/, 4],
    [/mole|molar mass|molarity|composition|empirical|concentration|dilution|mole match/, 3],
    [/atom|ion|isotope|naming|name|formula|polyatomic|acid name|hydrate|covalent molecule|element|symbol|group and period|nomenclature/, 2],
    [/measure|sig fig|unit|conversion|density|scientific notation|dimensional/, 1]
  ];
  const kw = (rules, t) => { for (const [re, ch] of rules) if (re.test(t)) return ch; return 0; };

  // games whose every topic sits in one chapter
  const FIXED = {
    '3A': { sigfig: 1, metric: 1, dosage: 1, elements: 2, moles: 5, polyatomic: 4, ionicformula: 4, lewisstructures: 6, gaslaws: 8, stoichiometry: 11, thermochemistry: 7, reactions: 10, redox: 10, equilibrium: 13, acidbase: 12, nuclear: 14 },
    '3B': { carbohydrates: 8, lipids: 9, enzymes: 11, nucleicacids: 12 },
    OS: { quantumchemistry: 6, polyatomic: 2, ionicformula: 2, elements: 2, reactions: 4, redox: 4, stoichiometry: 4, thermochemistry: 5, gaslaws: 9, lewisstructures: 7 }
  };
  // Final Boss topic training names
  const FB = {
    '3A': { 'Measurement & Math': 1, 'Atoms & Isotopes': 2, 'Electrons & Periodic Table': 3, 'Naming & Formulas': 4, 'Matter & Changes': 4, 'Moles & Formulas': 5,
      'Bonding, Shapes & IMFs': 6, 'Heat & States': 7, 'Gases': 8, 'Solutions': 9, 'Reactions & Redox': 10, 'Stoichiometry': 11, 'Acids & Bases': 12, 'Rates & Equilibrium': 13, 'Nuclear Chemistry': 14 },
    '3B': { 'Structure & Functional Groups': 1, 'IMFs, Polarity & Acid–Base': 1, 'Alkanes, Alkenes & Alkynes': 2, 'Isomers': 2, 'Aromatic Compounds': 3, 'Alcohols, Phenols, Thiols & Ethers': 4,
      'Aldehydes & Ketones': 5, 'Chirality': 5, 'Carboxylic Acids & Esters': 6, 'Amines & Amides': 7, 'Carbohydrates': 8, 'Lipids': 9, 'Amino Acids & Proteins': 10,
      'Enzymes & Vitamins': 11, 'Nucleic Acids': 12, 'Metabolism': 14 },
    OS: { Measurement: 1, 'Atoms, Ions & Naming': 2, 'Moles & Composition': 3, 'Reactions & Stoichiometry': 4, Thermochemistry: 5, 'Light & Electrons': 6, 'Periodic Trends': 6,
      'Bonding & Shapes': 7, 'Hybrids & MO Theory': 8, Gases: 9, 'Liquids, Solids & IMFs': 10, Solutions: 11, Kinetics: 12, Equilibrium: 13, 'Acids & Bases': 14,
      'Buffers & Titrations': 14, 'Solubility & Complex Ions': 15, Thermodynamics: 16, Electrochemistry: 17, 'Coordination Chemistry': 19, 'Organic Chemistry': 20, 'Nuclear Chemistry': 21 }
  };
  // the CHEM 3B Study Hub's Unit numbers (old course units) → book chapters
  const UNIT3B = [0, 1, 2, 3, 4, 5, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 15];
  // CHEM 3B virtual labs (lab manual Exp 1–15) → book chapters
  const LAB3B = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 6, 10, 10, 11, 11, 12];
  // CHEM 3A lab practical: Virtual Lab and PhET benches by name (the Exp number is the chapter, Exp 0a is Chapter 1)
  const LAB3A = [[/density|water density/, 1], [/fresnocitium|atomic mass/, 2], [/build a model|molecule shapes/, 6], [/hydrogen gas|gas properties/, 8], [/salt solution|molarity/, 9],
    [/mix and observe|balancing/, 10], [/cabbage|titrate/, 12]];

  function chapterOf(x) {
    const c = String(x.course || ''), b = bookOf(c); if (!b) return 0;
    const g = x.game || '', t = String(x.topic || ''), lt = t.toLowerCase(), max = BOOKS[b].length;
    const ok = n => (n >= 1 && n <= max ? n : 0);
    // the Study Hub's chapter pages already say the chapter ("Ch 8 Gases"); the 3B hub uses its own Unit numbers, so match by title
    const ch = /^Ch (\d+)\b/.exec(t) || /\(Ch (\d+)\)/.exec(t); if (ch && b !== '3B') return ok(+ch[1]);
    const u = /^Unit (\d+)\b/.exec(t); if (u && b === '3B') return UNIT3B[+u[1]] || 0;
    if (g === 'finalboss' || g === 'textbook' || g === 'textbook3a') { const n = (FB[b] || {})[t.split(' · ')[0]]; if (n) return n; }
    const f = (FIXED[b] || {})[g]; if (f) return f;
    if (b === '3A' && g === 'imf') return /mixing|cells|tonic|like dissolves|solution/.test(lt) ? 9 : /heating curve|plateau|phase|boils|heat in|surface tension|viscos|freeze/.test(lt) ? 7 : 6;
    if (b === '3A' && g === 'labpractical') {
      const e = /^Exp (\d+)/.exec(t); if (e) return ok(Math.max(1, +e[1]));
      for (const [re, n] of LAB3A) if (re.test(lt)) return n;
    }
    if (b === '3B') {
      if (g === 'chem3blabs') { const e = /^Exp (\d+)/.exec(t); if (e) return LAB3B[+e[1]] || 0; }
      if (g === 'organicreactions') return /combustion|substitution/.test(lt) ? 2 : /addition|hydrogenation|hydrohalogenation|hydration/.test(lt) ? 3 : /dehydration|oxidation/.test(lt) ? 4
        : /reduction|hemiacetal|acetal/.test(lt) ? 5 : /ester|saponif|hydrolysis/.test(lt) ? 6 : /amide|amine/.test(lt) ? 7 : 0;
      if (g === 'aminoacids') return /codon/.test(lt) ? 12 : 10;
      if (g === 'stereochemistry') return /alkene/.test(lt) ? 3 : /ring/.test(lt) ? 2 : /amino/.test(lt) ? 10 : /fischer/.test(lt) ? 8 : 5;
      if (g === 'organic') return /alkane|haloalkane|alkyl halide/.test(lt) ? 2 : /alkene|alkyne|arom|arene/.test(lt) ? 3 : /alcohol|phenol|ether|thiol|sulfide|disulfide/.test(lt) ? 4
        : /aldehyde|ketone/.test(lt) ? 5 : /carboxylic|ester/.test(lt) ? 6 : /amine|amide/.test(lt) ? 7 : 1;
      if (g === 'phcharge') return /amino|\bpi\b|aspartic|glutam|lysine|histidine/.test(lt) ? 10 : /amine|base/.test(lt) ? 7 : 6;
      if (g === 'metabolism') return kw(K3B.slice(1, 4), lt) || 14;
      if (g === 'imf') return /protein|amino|side chain/.test(lt) ? 10 : /dna/.test(lt) ? 12 : /membrane|soap|colloid|cells/.test(lt) ? 9 : 1;
      if (g === 'functionalgroups' || g === 'lewisstructures') return kw(K3B.slice(-5), lt) || 1;
    }
    if (b === 'OS') {
      if (g === 'bondingtheories') return /bond energ|δh|bond strength|shape|lone pair|flat lewis|angle|resonance/.test(lt) ? 7 : 8;
      if (g === 'imf') return /mixing|like dissolves|van.t hoff|tonicity|solution|freezing and boiling/.test(lt) ? 11 : 10;
    }
    return kw(b === '3A' ? K3A : b === '3B' ? K3B : KOS, lt.replace(/^exam \d+: /, ''));
  }
  /* ---------- Student Learning Outcomes ----------
     CHEM 3A and 3B: the SLOs in each Course Outline of Record (github/CHEM3Atextbook/tools/COR_outline.md, github/textbook/tools/COR_outline.md).
     CHEM 1A and 1B: the COR (Spring 2027) lists numbered course Objectives and no separate SLO list, so those are used.
     sloOf(x) returns every outcome a topic practices (a lab calculation is both "lab data" and "quantitative"). */
  const SLOS = {
    '3A': ['Apply appropriate theories and techniques to solve quantitative problems.',
      'Apply appropriate theories and techniques to solve qualitative problems.',
      'Collect, record, organize, and analyze experimental data, and recognize the limitations of measurements.'],
    '3B': ['Draw and name structures for common mono-functional organic molecules and differentiate functional groups when they appear in organic molecules.',
      'Employ the concept of functional groups to predict both chemical and physical properties of an organic molecule.',
      'Recognize functional groups in structures of biological molecules and classify biological molecules based on structure.',
      'Employ the concept of organic functional groups to predict both chemical and physical properties of biological molecules.',
      'Collect, record, organize and analyze experimental data and recognize the limitations of measurements.'],
    '1A': ['Solve quantitative problems by applying appropriate theory and techniques and properly report results.',
      'Effectively collect, record, and analyze experimental data, recognize the limitations of measurements and identify sources of error, and interpret experimental results.',
      'Use systematic nomenclature to name and classify chemical species.',
      'Identify types of reactions, predict the outcomes of chemical reactions, and write and balance chemical reaction equations.',
      'Use stoichiometric relationships to calculate quantities of reactants, products, heat, limiting reactants, theoretical yields, and percent yields.',
      'Apply the first law of thermodynamics, contrast internal energy and enthalpy, and perform thermochemical calculations.',
      'Draw structures of molecules and apply bonding theory to predict shapes and polarities of molecules.',
      'Compare and contrast ionic bonding, covalent bonding, and intermolecular forces. Explain properties of liquids, solids, and phase changes.',
      'Connect atomic and kinetic theories of matter to submicroscopic properties to explain macroscopic properties.',
      'Apply gas laws and the kinetic molecular theory to processes involving gases.',
      'Understand colligative properties and predict the behavior of solutions based on energetics of molecular interactions.'],
    '1B': ['Analyze quantitative and qualitative chemical data, including graphical and schematics, to identify components of mixtures and/or predict their chemical properties.',
      'Evaluate the kinetics of chemical reactions, including the relationship between the reaction mechanism and effects of varying reaction conditions.',
      'Analyze the reversibility of chemical reactions leading to a dynamic equilibrium and employ these principles to estimate and affect the progress of reactions.',
      'Compare and contrast acid/base theories and predict the acid/base characteristics of various compounds and solutions.',
      'Perform thermodynamic calculations and apply thermodynamic concepts to assess the spontaneity and outcomes of chemical reactions.',
      'Apply thermodynamic and electromotive force criteria in predicting outcomes of electron transfer reactions.',
      'Apply ligand field theory and predict the shapes and properties of transition metal coordination compounds.',
      'Understand nuclear reactions (including decays, fission, and fusion), their rates, and the equivalence of mass and energy.']
  };
  const SLO_SOURCE = { '3A': 'CHEM 3A COR student learning outcomes', '3B': 'CHEM 3B COR student learning outcomes', '1A': 'CHEM 1A COR objectives (Spring 2027)', '1B': 'CHEM 1B COR objectives (Spring 2027)' };
  // a calculation: numbers in, number out
  const CALC = /calc|convert|conversion|density|molar mass|moles|grams|mass|stoich|yield|limiting|molarity|dilution|concentrat|gas law|ideal gas|boyle|charles|avogadro|dalton|combined|pressure|q ?= ?|heat of|heat with|total-heat|calorim|specific heat|percent|empirical|molecular formula|ph →|ph of|poh|→ \[|\[oh|\[h|scientific notation|sig fig|significant|round|half-?life|wavelength|frequency|photon energy|rydberg|de broglie|metric|prefix|unit|temperature|experimental r|gas constant|titrat|\bratios?\b|recipe|counting sig|how many|δh|hess|enthalpy|formation|kexpr|k expression|abundance|atomic mass|dosage|tablet|reading|measure|glassware|equipment|digital/;
  const CALC3A = { gaslaws: 1, stoichiometry: 1, moles: 1, metric: 1, sigfig: 1, thermochemistry: 1, dosage: 1 };
  const LABGAME = { labpractical: 1, chem3alabs: 1, chem3blabs: 1, virtuallabs: 1 };
  // OpenStax chapter → 1A/1B objective(s)
  const OS_SLO = { '1A': { 1: [1], 2: [3, 9], 3: [1, 5], 4: [4, 5], 5: [6], 6: [9], 7: [7], 8: [7], 9: [10], 10: [8], 11: [11] },
    '1B': { 12: [2], 13: [3], 14: [4], 15: [3, 4], 16: [5], 17: [6], 19: [7], 21: [8] } };
  function sloOf(x) {
    const c = String(x.course || ''); if (!SLOS[c]) return [];
    const g = x.game || '', lt = String(x.topic || '').toLowerCase(), lab = !!LABGAME[g] || /^exp \d|lab practical|lab:/.test(lt), ch = chapterOf(x), out = new Set();
    if (c === '3A') { out.add(CALC3A[g] || CALC.test(lt) || [1, 5, 8, 11].includes(ch) && !/name|naming|classif|type|identify|which/.test(lt) ? 1 : 2); if (lab || /measure|sig fig|significant|glassware|equipment|accuracy|precision|reading|digital/.test(lt)) out.add(3); }
    else if (c === '3B') {
      if (lab) out.add(5);
      if (ch >= 1 && ch <= 7) out.add(/name|naming|draw|structure|identify|spot|which group|functional group|classif|isomer|line|condensed|1° 2° 3°|med molecule|chiral|enantiomer|cis or trans/.test(lt) || g === 'organic' || g === 'functionalgroups' ? 1 : 2);
      else if (ch >= 8) out.add(/classif|name|naming|structure|recogni|identify|fischer|haworth|which|spot|label|family|shorthand|omega|find α|ribose|base|nucleoside|nucleotide|codon| vs |types of|r group|r-group|amino acids &|cis or trans|saturated or|hydrolyzable or/.test(lt) ? 3 : 4);
    } else {
      (OS_SLO[c][ch] || []).forEach(n => out.add(n));
      if (c === '1A') { if (lab) out.add(2); if (/nam(e|ing)|formula|polyatomic|acid|ion/.test(lt) && ch === 2) out.add(3); if (CALC.test(lt) && ch && ch !== 5 && ch !== 9) out.add(ch === 4 || ch === 3 ? 5 : 1); }
      if (c === '1B' && (lab || /graph|data|mixture|identify/.test(lt))) out.add(1);
    }
    return [...out].filter(n => n >= 1 && n <= SLOS[c].length).sort((a, b) => a - b);
  }
  const api = { BOOKS, BOOK_NAME, bookOf, chapterOf, SLOS, SLO_SOURCE, sloOf, sloName: (course, n) => SLOS[course] && n ? 'SLO ' + n + ': ' + SLOS[course][n - 1] : '',
    chapterName: (course, n) => { const b = bookOf(course); return b && n ? 'Ch ' + n + ' ' + BOOKS[b][n - 1] : '(no chapter)'; } };
  if (typeof module !== 'undefined') module.exports = api; else root.CHAPTERS = api;
})(this);
