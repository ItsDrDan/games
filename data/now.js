/* What each class is on right now. The hub's "This week" card and the Daily 5 read window.HUB_NOW.
   CHEM 3A follows the Spring 2027 calendar by itself: every Sunday the next row of PLAN_3A takes over.
   Rows mirror syllabus/chem3a/weeks.js (the one copy of the calendar). If a week moves there, move it here too,
   then run:  node tools/sync-3a-weeks.js   (it reports any difference and rebuilds the 3A part of data/syllabus.json).
   CHEM 1A, 1B and 3B have no class right now, so their Daily 5 starts over at the first chapter (START below).
     from  = the Sunday the row starts     week = class week (0 = no "This week" card)
     lec   = what's being taught; ch = its hub chapter      check = this week's Skill Check: number, topic, chapters
     next  = id of the next exam                            title / five = Daily 5 heading and its five questions
   five  = five picks, served in order. Each pick is one set, or a list of sets with one chosen at random each day.
           A set is a key of SETS: a hub chapter plus question-bank skills. */
(function () {
 var SETS = {
  /* CHEM 3A */
  sig: {ch: "1", skills: ["sigfig.count", "sigfig.round-sigfigs", "sigfig.round-decimals", "sigfig.multiply-divide", "sigfig.add-subtract"]},
  sci: {ch: "1", skills: ["sigfig.scientific-notation"]},
  conv: {ch: "1", skills: ["metric.tobase", "metric.frombase", "metric.twoprefix", "metric.cm3ml"]},
  prefix: {ch: "1", skills: ["metric.prefixtonumber", "metric.symboltonumber", "metric.prefixtosymbol", "metric.symboltoprefix"]},
  measure: {ch: "1", skills: ["finalexam.3a.measure"]},
  matter: {ch: "1", skills: ["finalexam.3a.matter"]},
  elements: {ch: "2", skills: ["elements.nametosymbol", "elements.symboltoname"]},
  atoms: {ch: "2", skills: ["nuclear.isotopes-nuclide-symbols", "finalexam.3a.atoms"]},
  config: {ch: "3", skills: ["quantum.config", "finalexam.3a.electrons"]},
  trends: {ch: "3", skills: ["quantum.trends", "finalexam.3a.electrons"]},
  ionic: {ch: "4", skills: ["ionicformula.binaryionic", "ionicformula.polyatomicionic"]},
  poly: {ch: "4", skills: ["polyatomic."]},
  naming: {ch: "4", skills: ["finalexam.3a.naming"]},
  moles: {ch: "5", skills: ["moles.sense", "moles.molar", "moles.road"]},
  formula: {ch: "5", skills: ["moles.percent", "moles.formula", "finalexam.3a.moles"]},
  valence: {ch: "6", skills: ["lewisstructures.valence-electrons", "lewisstructures.vsepr-electron-groups"]},
  shape: {ch: "6", skills: ["lewisstructures.vsepr-molecular-shape", "lewisstructures.vsepr-electron-geometry"]},
  polar: {ch: "6", skills: ["lewisstructures.molecular-polarity", "lewisstructures.polarity-trends"]},
  imf: {ch: "6", skills: ["IMF.forces", "IMF.strongest", "IMF.disp", "IMF.hbond", "IMF.polar"]},
  heat: {ch: "7", skills: ["thermochemistry.specific-heat", "thermochemistry.phase-change-heat", "thermochemistry.concepts", "finalexam.3a.energy"]},
  gas: {ch: "8", skills: ["gaslaws.boyle", "gaslaws.charles-gay-lussac", "gaslaws.avogadro", "gaslaws.combined", "gaslaws.kmt"]},
  ideal: {ch: "8", skills: ["gaslaws.ideal", "gaslaws.stp-molar-volume", "gaslaws.molar-mass", "finalexam.3a.gases"]},
  molarity: {ch: "9", gen: "molarity"},
  soln: {ch: "9", skills: ["finalexam.3a.solutions"]},
  rxtype: {ch: "10", skills: ["reactions."], rx: "type"},
  balance: {ch: "10", skills: ["reactions."], rx: "balance"},
  rxn: {ch: "10", skills: ["finalexam.3a.reactions"]},
  ratio: {ch: "11", skills: ["stoichiometry.learn-ratio", "stoichiometry.learn-molmol", "stoichiometry.learn-gmol"]},
  mass: {ch: "11", skills: ["stoichiometry.learn-gg", "stoichiometry.mass"]},
  limit: {ch: "11", skills: ["stoichiometry.learn-limit", "stoichiometry.limiting", "stoichiometry.learn-yield", "stoichiometry.yield"]},
  acid: {ch: "12", skills: ["acidbase.id", "acidbase.pairs"]},
  ph: {ch: "12", skills: ["acidbase.ph", "finalexam.3a.acids"]},
  kexp: {ch: "13", skills: ["equilibrium.k-expressions", "equilibrium.dynamic-equilibrium", "equilibrium.calculating-k"]},
  lechat: {ch: "13", skills: ["equilibrium.le-chatelier-concentration", "equilibrium.le-chatelier-temperature", "equilibrium.le-chatelier-pressure-catalyst"]},
  nuke: {ch: "14", skills: ["nuclear.identifying-decay-type", "nuclear.types-of-radiation", "finalexam.3a.nuclear"]},
  half: {ch: "14", skills: ["nuclear.half-life-calculations"]},
  /* first chapters of the other courses */
  a1meas: {ch: "1", skills: ["finalexam.1a.measure"]},
  bReact: {ch: "ready", skills: ["chem1bready.limiting-reactant", "chem1bready.reactions-in-water", "chem1bready.dissolution-ions"]},
  bAcid: {ch: "ready", skills: ["chem1bready.acid-base-stoichiometry"]},
  bPrep: {ch: "ready", skills: ["chem1bready.kinetics-equilibrium-prep"]},
  bHeat: {ch: "ready", skills: ["chem1bready.matter-energy"]},
  bMath: {ch: "ready", skills: ["chem1bready.math-gym", "chem1bready.core-toolkit"]},
  oGroup: {ch: "1", skills: ["functionalgroups.spot-group"]},
  oMol: {ch: "1", skills: ["organic.real-molecules", "functionalgroups.med-molecules"]},
  oShape: {ch: "1", skills: ["lewisstructures.organic-vsepr-molecular-shape"]},
  oPolar: {ch: "1", skills: ["lewisstructures.organic-polarity"]},
  oProp: {ch: "1", skills: ["functionalgroups.properties", "finalexam.3b.structure", "finalexam.3b.properties"]}
 };
 var CH1 = ["sig", "sci", ["prefix", "conv"], "matter", "measure"];
 var PLAN_3A = [
  {from: "2026-12-24", week: 0, title: "Chapter 1: Basics of Measurement", five: CH1},
  {from: "2027-01-10", week: 1, lec: "Sig figs, rounding and scientific notation", ch: "1", next: "1", title: "Sig figs and scientific notation", five: ["sig", "sig", "sig", "sci", "sci"]},
  {from: "2027-01-17", week: 2, lec: "Dimensional analysis and atoms", ch: "1", next: "1", check: {n: "1", topic: "Sig figs & measuring", ch: ["1"]}, title: "Sig figs and unit conversions", five: ["sig", "sig", "prefix", "conv", "elements"]},
  {from: "2027-01-24", week: 3, lec: "Matter, energy, and atoms", ch: "2", next: "1", check: {n: "2", topic: "Conversions & density", ch: ["1"]}, title: "Conversions, matter and atoms", five: ["conv", "measure", "matter", "atoms", "atoms"]},
  {from: "2027-01-31", week: 4, lec: "Electrons, bonding, compounds, and molecules", ch: "3", next: "1", check: {n: "3", topic: "Atoms, isotopes & types of matter", ch: ["1", "2"]}, title: "Atoms and electron configurations", five: ["atoms", "matter", "config", "config", "ionic"]},
  {from: "2027-02-07", week: 5, lec: "Moles and matter", ch: "5", next: "1", title: "Exam #1 review", note: "Exam #1 covers Chapters 1–4.", five: [["sig", "conv"], "measure", ["atoms", "matter"], "config", ["ionic", "poly", "naming"]]},
  {from: "2027-02-14", week: 6, lec: "Naming and molecular shape", ch: "6", next: "2", check: {n: "4", topic: "Electron configurations & ionic names", ch: ["3", "4"]}, title: "Electrons, ionic names and moles", five: ["config", "ionic", "poly", "moles", "valence"]},
  {from: "2027-02-21", week: 7, lec: "Electronegativity, polarity, and intermolecular forces", ch: "6", next: "2", check: {n: "5", topic: "Moles & empirical formulas", ch: ["5"]}, title: "Moles, shapes and polarity", five: ["moles", "formula", "valence", "shape", "polar"]},
  {from: "2027-02-28", week: 8, lec: "Balancing and predicting reactions", ch: "10", next: "2", title: "Mastery Skill Check #1 review and reactions", five: [["sig", "conv"], ["atoms", "config"], ["ionic", "formula"], "rxtype", "balance"]},
  {from: "2027-03-07", week: 9, lec: "Aqueous reactions and solubility", ch: "10", next: "2", check: {n: "6", topic: "Lewis structures, shape & polarity", ch: ["6"]}, title: "Shapes, polarity and reactions", five: ["valence", "shape", "polar", "rxtype", "balance"]},
  {from: "2027-03-14", week: 10, lec: "Gases", ch: "8", next: "2", check: {n: "7", topic: "Heat & intermolecular forces", ch: ["6", "7"]}, title: "Heat, forces and gases", five: ["heat", "heat", "imf", "gas", "gas"]},
  {from: "2027-03-21", week: 0, brk: 1, title: "Spring recess review", note: "Five quick ones keep it fresh over the break.", five: ["moles", ["shape", "polar"], "heat", ["rxtype", "balance"], "gas"]},
  {from: "2027-03-28", week: 11, lec: "Solutions and molarity", ch: "9", next: "2", check: {n: "8", topic: "Balancing & predicting reactions", ch: ["10"]}, title: "Reactions, gases and molarity", five: ["rxtype", "balance", "ideal", "molarity", "soln"]},
  {from: "2027-04-04", week: 12, lec: "Stoichiometry", ch: "11", next: "2", title: "Exam #2 review", note: "Exam #2 covers Chapters 5, 6, 7 and 10.", five: [["moles", "formula"], ["shape", "polar", "imf"], "heat", "balance", "rxn"]},
  {from: "2027-04-11", week: 13, lec: "Stoichiometry and limiting reactants", ch: "11", next: "final", check: {n: "9", topic: "Reaction types & net ionic equations", ch: ["10"]}, title: "Reaction types and stoichiometry", five: ["rxtype", "rxn", "ratio", "mass", "limit"]},
  {from: "2027-04-18", week: 14, lec: "Acids and bases", ch: "12", next: "final", check: {n: "10", topic: "Gases, molarity & stoichiometry", ch: ["8", "9", "11"]}, title: "Gases, molarity, stoichiometry and acids", five: [["gas", "ideal"], "molarity", "mass", "acid", "ph"]},
  {from: "2027-04-25", week: 15, lec: "Equilibrium", ch: "13", next: "final", title: "Acids and equilibrium", five: ["limit", "ph", "kexp", "lechat", "lechat"]},
  {from: "2027-05-02", week: 16, lec: "Equilibrium and nuclear chemistry", ch: "13", next: "final", title: "Equilibrium and nuclear chemistry", five: ["acid", "kexp", "lechat", "nuke", "half"]},
  {from: "2027-05-09", week: 17, lec: "Nuclear chemistry and Final Exam details", ch: "14", next: "final", title: "Mastery Skill Check #2 review and nuclear", five: [["shape", "polar", "imf"], ["heat", "gas"], ["rxtype", "rxn"], ["molarity", "mass"], ["nuke", "half"]]},
  {from: "2027-05-16", week: 18, lec: "Final Exam review: practice every chapter with Final Boss and the mock final", ch: "review", next: "final", title: "Final exam review", final: 1},
  /* after finals: back to Chapter 1 until the next calendar goes in */
  {from: "2027-05-23", week: 0, title: "Chapter 1: Basics of Measurement", five: CH1}
 ];
 var START = {
  "1A": {title: "Chapter 1: Essential Ideas", five: ["sig", "sci", "prefix", "conv", "a1meas"]},
  "1B": {title: "Getting Ready for CHEM 1B", five: ["bReact", "bAcid", "bHeat", "bPrep", "bMath"]},
  "3B": {title: "Chapter 1: Organic Compounds", five: ["oGroup", "oShape", "oPolar", "oMol", "oProp"]}
 };
 /* final review: Final Boss questions from every chapter, 2 easy, 2 medium, 1 hard */
 function finalMix() {
  return [["easy", 1, 1], ["easy", 1, 1], ["medium", 1, 2], ["medium", 1, 2], ["hard", 1, 3]].map(function (l) {
   var pool = []; for (var c = 1; c <= 14; c++) pool.push({ch: String(c), skills: ["finalexam.3a."], diff: [l[2]]});
   return {level: l[0], n: l[1], pool: pool};
  });
 }
 function mix(five) {
  return five.map(function (f) { return {n: 1, pool: [].concat(f).map(function (k) { if (!SETS[k]) throw new Error("now.js: no set called " + k); return SETS[k]; })}; });
 }
 function key(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
 /* HUB_NOW for any date (tools/sync-3a-weeks.js walks the whole semester with it) */
 function nowFor(date) {
  var t = key(date), out = {}, r = PLAN_3A[0];
  PLAN_3A.forEach(function (x) { if (x.from <= t) r = x; });
  out["3A"] = {updated: t, auto: true, reset: !r.week && !r.brk, week: r.week, next: r.next, check: r.check, lecture: r.lec ? {text: r.lec, ch: r.ch} : undefined,
   daily: {title: r.title, heading: r.week ? "" : r.title, note: r.note || "", mix: r.final ? finalMix() : mix(r.five)}};
  Object.keys(START).forEach(function (c) { out[c] = {updated: t, auto: true, reset: true, week: 0, daily: {title: START[c].title, heading: START[c].title, note: "", mix: mix(START[c].five)}}; });
  return out;
 }
 window.HUB_NOW = nowFor(new Date());
 window.HUB_NOW_FOR = nowFor; window.HUB_PLAN_3A = PLAN_3A;
})();
