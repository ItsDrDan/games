/* ===== HubRules BEGIN (generated 2026-12-02 from games/data/chapters.js + topicnames.js by tools/build_hub_rules.js; do not edit here) ===== */
var HUB_DATA = {"games":[{"id":"sigfig","title":"Significant Figures"},{"id":"metric","title":"Prefix Power-Up (SI Prefixes)"},{"id":"algebratrainer","title":"Algebra for Chemistry"},{"id":"elements","title":"Symbol Safari (Element Symbols)"},{"id":"polyatomic","title":"Polyatomic Posse (Polyatomic Ions)"},{"id":"ionicformula","title":"Name That Compound! (Naming & Formulas)"},{"id":"quantumchemistry","title":"Quantum Quest"},{"id":"lewisstructures","title":"Lewis Structure Studio"},{"id":"reactions","title":"Reaction Rumble (Chemical Reactions)"},{"id":"redox","title":"LEO Goes GER! (Redox)"},{"id":"moles","title":"The Mole"},{"id":"stoichiometry","title":"Stoichiometry"},{"id":"gaslaws","title":"Under Pressure (Gas Laws)"},{"id":"thermochemistry","title":"Thermochemistry"},{"id":"equilibrium","title":"Equilibrium Park!"},{"id":"acidbase","title":"Proton Swap!"},{"id":"nuclear","title":"Nuclear Glow Up!"},{"id":"dosage","title":"Dose Right!"},{"id":"IMF","title":"Sticky Molecules (Intermolecular Forces)"},{"id":"chem1bready","title":"Bridge to 1B (CHEM 1B Readiness)"},{"id":"bondingtheories","title":"Orbital Overlap (Bonding Theories)"},{"id":"organic","title":"Functional Group Flashcards"},{"id":"functionalgroups","title":"Organic Origins (Hydrocarbons to Amides)"},{"id":"stereochemistry","title":"Mirror Match (Stereochemistry)"},{"id":"phcharge","title":"Proton Patrol (pH & Charge)"},{"id":"organicreactions","title":"Bond Voyage! Organic Reactions"},{"id":"carbohydrates","title":"Sweet Structures (Carbohydrates)"},{"id":"aminoacids","title":"Peptide Party (Amino Acids & Proteins)"},{"id":"enzymes","title":"Enzyme Engine (Enzymes & Vitamins)"},{"id":"lipids","title":"Lipid Lab (Lipids)"},{"id":"nucleicacids","title":"Helix Hustle (Nucleic Acids & Protein Synthesis)"},{"id":"metabolism","title":"Metabolic Marathon (Metabolism)"},{"id":"finalexam","title":"Final Exam Review"},{"id":"labpractical","title":"Lab Practical (Station Rotation)"}]};
/* Shared by the Chemistry Professor Hub (stats.html) and How topics are sorted (sorting.html):
   game names, repo aliases, and clean topic names (no HTML tags, no short codes). Load after data/hub.js. */
(function(root){
var NAMES={hub:'Study Hub · Daily 5',finalboss:'Final Boss',labpractical:'Lab Practical Prep',teas:'TEAS Study Hub (Scrub In)',mcat:'MCAT Prep',retakeprep:'CHEM 3A Retake Prep',retakeprep1a:'CHEM 1A Retake Prep',textbook:'CHEM 3B textbook (Try It)',textbook3a:'CHEM 3A textbook (Try It)',chem1bready:'Bridge to 1B',chem3blabs:'CHEM 3B Virtual Labs',chem3alabs:'CHEM 3A Virtual Labs',virtuallabs:'CHEM 1A Virtual Labs'};
var ALIAS={finalboss:'finalexam',phcharge:'pHcharge',imf:'IMF',mcat:'MCAT',retakeprep:'retakeprepCHEM3A',retakeprep1a:'retakeprepCHEM1A'};
try{(root.HUB_DATA&&HUB_DATA.games||[]).forEach(function(g){var id=String(g.id).toLowerCase();if(!NAMES[id])NAMES[id]=g.title;Object.keys(ALIAS).forEach(function(k){if(ALIAS[k]===g.id&&!NAMES[k])NAMES[k]=g.title})})}catch(e){}
/* some games send topic names with HTML (e.g. ΔH<sub>fus</sub>); show them as plain text */
var SUBS={'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉','+':'₊','-':'₋'},SUPS={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','+':'⁺','-':'⁻'};
function untag(t){if(!t||t.indexOf('<')<0&&t.indexOf('&')<0)return t;
 return t.replace(/<sub>(.*?)<\/sub>/gi,(m,x)=>/^[0-9+-]+$/.test(x)?x.replace(/./g,c=>SUBS[c]):x).replace(/<sup>(.*?)<\/sup>/gi,(m,x)=>/^[0-9+-]+$/.test(x)?x.replace(/./g,c=>SUPS[c]):x)
  .replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&nbsp;/g,' ')}
/* a few games report short codes as topics; show professors the words */
var TOPIC_NAMES={equilibrium:{kexpr:'Write the K expression',lecCat:'Le Châtelier: add a catalyst',lecT:'Le Châtelier: change the temperature',lecP:'Le Châtelier: change the pressure',lecRem:'Le Châtelier: remove a substance',lecC:'Le Châtelier: change a concentration',dyn:'Dynamic equilibrium',calc:'K calculations',basics:'Equilibrium basics',kmag:'What the size of K means',temp:'Temperature and K',press:'Pressure and equilibrium',conc:'Concentration and equilibrium',apply:'Apply Le Châtelier',practice:'Mixed practice'},
 acidbase:{conj:'Conjugate acid–base pairs',phc:'pH calculations'},moles:{check:'Check yourself (mixed)'}};
function cleanTopic(game,t){t=untag(t);var n=(TOPIC_NAMES[game]||{})[t];return n||t}
root.HUBNAMES={NAMES:NAMES,ALIAS:ALIAS,untag:untag,TOPIC_NAMES:TOPIC_NAMES,cleanTopic:cleanTopic,gname:function(g){return NAMES[g]||g}};
})(this);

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
    [/atom\/ion chart/, 2], [/particle diagram/, 4], [/naming molecular|molecular compound/, 4], [/ionization energy|photon energy|energy level|energy transition/, 3],
    [/vapor pressure/, 7], [/reading a balance|analytical balance|top-loading/, 1], [/density/, 1], [/configuration|orbital diagram|unpaired|valence, core|core and valence|shells, subshells/, 3],
    [/solid, liquid or gas/, 4], [/lone pair|lewis dot/, 6], [/oxidation state|oxidation number/, 10],
    [/temperature conversion|°c|kelvin|fahrenheit|health conversion|tablet|dosage/, 1],
    [/nuclear symbol|isotope|atomic mass|nature’s mix|fresnocitium/, 2],
    [/nuclear|radioact|half-?life|decay|fission|fusion|radiation dose/, 14],
    [/equilibri|le chatelier|k expression|shift it/, 13],
    [/naming acid|name the acid|acids?:? (name|formula)|naming: ionic|formulas: ionic/, 4],
    [/\bph\b|acid|base|buffer|titrat|indicator|cabbage|neutraliz|citric/, 12],
    [/stoichiometr|limiting|percent yield|theoretical yield|mole ratio|recipe ratio|\balum\b|grams → grams|moles → moles/, 11],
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
    [/alkene|alkyne|aromatic|arene|benzene|addition|hydrogenation|hydrohalogenation|\bhydration|cis or trans alkene/, 3],
    [/alkane|cycloalkane|haloalkane|alkyl halide|substitution|combustion|cis or trans ring|conformation/, 2],
    [/functional group|structure|bonding|imf|polarity|hydrogen bond|isomer|lewis|med molecule|spot the group/, 1]
  ];
  const KOS = [
    [/orbital shape|configuration|quantum number/, 6], [/unit conversion|scientific notation|precision|accuracy|sig fig/, 1], [/naming acid|acid name/, 2],
    [/reaction order|rate law|first-order|second-order|zero-order|integrated rate/, 12], [/half-reaction|redox half/, 17],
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
    [/atom|\bions?\b|isotope|naming|name|formula|polyatomic|acid name|hydrate|covalent molecule|element|symbol|group and period|nomenclature/, 2],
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
  // CHEM 1A make-up labs (virtuallabs, mode = the lab's folder) → OpenStax chapters
  const LAB1A = { techniques: 1, measurements: 1, densities: 1, observations: 4, formula: 3, citric: 4, vinegar: 4, volatile: 9, hess: 5, spectra: 6, firesalt: 6, icecream: 11 };
  // CHEM 3A lab practical: Virtual Lab and PhET benches by name (the Exp number is the chapter, Exp 0a is Chapter 1)
  const LAB3A = [[/salt solution|molarity/, 9], [/density|water density/, 1], [/fresnocitium|atomic mass/, 2], [/build a model|molecule shapes/, 6], [/hydrogen gas|gas properties/, 8],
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
    if (b === '3A' && g === 'imf') return /mixing|cells|tonic|like dissolves|solution/.test(lt) ? 9 : /heating curve|plateau|phase|boils|heat in|surface tension|viscos|freeze|vapor/.test(lt) ? 7 : 6;
    if (b === '3A' && g === 'chem3alabs') { const e = /Exp (\d+)/.exec(t); if (e) return ok(Math.max(1, +e[1])); }
    if (b === '3A' && g === 'labpractical') {
      const e = /^Exp (\d+)/.exec(t); if (e) return ok(Math.max(1, +e[1]));
      for (const [re, n] of LAB3A) if (re.test(lt)) return n;
    }
    if (b === '3B') {
      if (g === 'chem3blabs') { const e = /^Exp (\d+)/.exec(t); if (e) return LAB3B[+e[1]] || 0; }
      if (g === 'organicreactions') return /combustion|substitution/.test(lt) ? 2 : /dehydration|oxidation/.test(lt) ? 4 : /addition|hydrogenation|hydrohalogenation|hydration/.test(lt) ? 3
        : /reduction|hemiacetal|acetal/.test(lt) ? 5 : /ester|saponif|hydrolysis/.test(lt) ? 6 : /amide|amine/.test(lt) ? 7 : 0;
      if (g === 'aminoacids') return /codon/.test(lt) ? 12 : 10;
      if (g === 'stereochemistry') return /alkene/.test(lt) ? 3 : /ring/.test(lt) ? 2 : /amino/.test(lt) ? 10 : /fischer/.test(lt) ? 8 : 5;
      if (g === 'organic') return /alkane|haloalkane|alkyl halide/.test(lt) ? 2 : /alkene|alkyne|arom|arene/.test(lt) ? 3 : /alcohol|phenol|ether|thiol|sulfide|disulfide/.test(lt) ? 4
        : /aldehyde|ketone/.test(lt) ? 5 : /carboxylic|ester/.test(lt) ? 6 : /amine|amide/.test(lt) ? 7 : 1;
      if (g === 'phcharge') { const st = lt.split(' · ').slice(1).join(' ') || lt;   // the station after the mode title ("Acid, base or neither? · ester")
        return /amino acid|\bpi\b|aspartic|glutam|lysine|histidine|zwitter/.test(st) ? 10 : /amine|amide|cadaverine|diamino|ammonium|putrescine/.test(st) ? 7 : 6; }
      if (g === 'metabolism') return kw(K3B.slice(1, 4), lt) || 14;
      if (g === 'imf') return /protein|amino|side chain/.test(lt) ? 10 : /dna/.test(lt) ? 12 : /membrane|soap|colloid|cells/.test(lt) ? 9 : 1;
      if (g === 'functionalgroups' || g === 'lewisstructures') return kw(K3B.slice(-5), lt) || 1;
    }
    if (b === 'OS') {
      if (g === 'virtuallabs') return LAB1A[x.mode] || 0;
      if (g === 'bondingtheories') return /bond energ|δh|bond strength|shape|lone pair|flat lewis|angle|resonance/.test(lt) ? 7 : 8;
      if (g === 'imf') return /mixing|like dissolves|van.t hoff|tonicity|solution|freezing and boiling/.test(lt) ? 11 : 10;
    }
    return kw(b === '3A' ? K3A : b === '3B' ? K3B : KOS, lt.replace(/^exam \d+: /, ''));
  }
  /* ---------- Student Learning Outcomes ----------
     CHEM 3A and 3B: the SLOs in each Course Outline of Record (github/CHEM3Atextbook/tools/COR_outline.md, github/textbook/tools/COR_outline.md).
     CHEM 1A, 1B, 28A, 28B: the Learning Outcomes section of each Spring 2027 COR on fresno.curriqunet.com (course ids 12843, 12734, 12841, 12844).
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
    '1A': ['Apply appropriate theories and techniques to solve quantitative problems.',
      'Apply appropriate theories and techniques to solve qualitative problems.',
      'Collect, record, organize, and analyze experimental data, recognize the limitations of measurements, and identify sources of error.'],
    '1B': ['Apply appropriate theories and techniques to solve quantitative problems.',
      'Apply appropriate theories and techniques to solve qualitative problems.',
      'Collect, record, organize, and analyze experimental data to draw conclusions, make predictions, and identify unknowns.'],
    '28A': ['Apply concepts of reactivity to organic chemical compounds.',
      'Apply the principles of structural analysis and nomenclature for organic compounds.',
      'Apply the principles of various instrumental and/or chemical methods used in organic chemistry for the determination or verification of structures.'],
    '28B': ['Apply concepts of reactivity to organic chemical compounds.',
      'Apply the principles of structural analysis and nomenclature for organic compounds.',
      'Apply the principles of various instrumental and/or chemical methods used in organic chemistry for the determination or verification of structures.',
      'Apply principles of multistep synthesis to the formation of specific compounds.',
      'Apply the concepts of structural analysis to chemical reactivity and reaction mechanisms.']
  };
  const SLO_SOURCE = { '3A': 'CHEM 3A COR learning outcomes', '3B': 'CHEM 3B COR learning outcomes', '1A': 'CHEM 1A COR learning outcomes', '1B': 'CHEM 1B COR learning outcomes', '28A': 'CHEM 28A COR learning outcomes', '28B': 'CHEM 28B COR learning outcomes' };
  // a calculation: numbers in, number out
  const CALC = /\bcalc\b|calculat|convert|conversion|density|molar mass|moles|\bgrams?\b|\bmass\b|stoich|yield|limiting|molarity|dilution|concentrat|gas law|ideal gas|boyle|charles|avogadro|dalton|combined|pressure|q ?= ?|heat of|heat with|total-heat|calorim|specific heat|percent|empirical|molecular formula|ph →|ph of|poh|→ \[|\[oh|\[h|scientific notation|sig fig|significant|\bround|half-?life|wavelength|frequency|photon energy|rydberg|de broglie|metric|prefix|unit|temperature|experimental r|gas constant|titrat|\bratios?\b|recipe|counting sig|δh|hess|enthalpy|formation|abundance|atomic mass|dosage|tablet|c = λν|speed of light|standardiz|volume of naoh|naoh used|experimental r|percent difference|percent error/;
  const NOTCALC = /name|naming|name the law|which law|vapor pressure|kinetic molecular|accuracy|equipment|detective|behavior|predict|which|exact or measured|spot the|safety|technique|ideas|exo|endo|observation/;
  const CALC1 = { gaslaws: 1, stoichiometry: 1, thermochemistry: 1 };
  const CALC3A = { gaslaws: 1, stoichiometry: 1, moles: 1, metric: 1, sigfig: 1, thermochemistry: 1, dosage: 1 };
  const LABGAME = { labpractical: 1, chem3alabs: 1, chem3blabs: 1, virtuallabs: 1 };
  // OpenStax chapter → 1A/1B objective(s)
  // organic chemistry (28A/28B): spectra → structure determination, synthesis, mechanisms, naming/structure, else reactivity
  const ORG_SPEC = /nmr|\bir\b|infrared|mass spec|\bms\b|spectr|chemical shift|splitting|uv/, ORG_SYN = /synthes|multistep|retrosynth|route/, ORG_MECH = /mechanism|curved arrow|arrow push|intermediate|carbocation|sn1|sn2|e1|e2/,
    ORG_STRUCT = /nam(e|ing)|nomenclature|structure|isomer|stereo|chiral|conformation|newman|chair|resonance|hybrid|bonding|functional group|acid|base|pka/;
  function sloOf(x) {
    const c = String(x.course || ''); if (!SLOS[c]) return [];
    const g = x.game || '', lt = String(x.topic || '').toLowerCase(), lab = !!LABGAME[g] || /^exp \d|lab practical|lab:/.test(lt), ch = chapterOf(x), out = new Set();
    const st = lab ? (lt.split(' · ').slice(1).join(' ') || lt) : lt;   // labs: judge the station, not the experiment's name
    if (c === '3A') { out.add((CALC3A[g] || CALC.test(st)) && !NOTCALC.test(st) || [1, 5, 8, 11].includes(ch) && !lab && !NOTCALC.test(st) && !/classif|type|identify/.test(st) ? 1 : 2); if (lab || /measure|sig fig|significant|glassware|equipment|accuracy|precision|reading|digital/.test(lt)) out.add(3); }
    else if (c === '3B') {
      if (lab) out.add(5);
      if (ch >= 1 && ch <= 7) out.add(/name|naming|draw|structure|identify|spot|which group|functional group|classif|isomer|line|condensed|1° 2° 3°|med molecule|chiral|enantiomer|cis or trans|constitutional|identical/.test(lt) || g === 'organic' || g === 'functionalgroups' ? 1 : 2);
      // SLO 3 = recognize the groups / classify the molecule; SLO 4 = predict properties, reactions and behavior
      else if (ch >= 8) out.add(!/name the (product|reaction)|which coenzyme|which spoils|melting|kink|percent of each|chargaff|pair|interaction|atp|fat vs|decoder|codons and anticodons|rancid|hydrogenation|reaction|predict/.test(lt)
        && /classif|naming|name that|nomenclature|structure|recogni|identify|fischer|haworth|spot|label|family|shorthand|omega number|from the notation|find α|ribose or|nucleoside or|naming nucleotides|amino acids & r|types of|cis or trans|saturated or|hydrolyzable or|dna vs rna/.test(lt) ? 3 : 4);
    } else if (c === '1A' || c === '1B') {   // same three outcomes as 3A: quantitative, qualitative, lab data
      out.add((CALC1[g] || CALC.test(st)) && !NOTCALC.test(st) ? 1 : 2);
      if (lab) out.add(3);
    } else {   // 28A / 28B
      if (ORG_SPEC.test(lt)) out.add(3);
      if (c === '28B' && ORG_SYN.test(lt)) out.add(4);
      if (ORG_MECH.test(lt)) { out.add(1); if (c === '28B') out.add(5); }
      if (ORG_STRUCT.test(lt)) out.add(2);
      if (!out.size) out.add(1);
    }
    return [...out].filter(n => n >= 1 && n <= SLOS[c].length).sort((a, b) => a - b);
  }
  const api = { BOOKS, BOOK_NAME, bookOf, chapterOf, SLOS, SLO_SOURCE, sloOf, sloName: (course, n) => SLOS[course] && n ? 'SLO ' + n + ': ' + SLOS[course][n - 1] : '',
    chapterName: (course, n) => { const b = bookOf(course); return b && n ? 'Ch ' + n + ' ' + BOOKS[b][n - 1] : '(no chapter)'; } };
  if (typeof module !== 'undefined') module.exports = api; else root.CHAPTERS = api;
})(this);

/* ===== HubRules END ===== */
