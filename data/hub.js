/* Dr. Dan's Chemistry Study Hub — course map.
   Edit this file to add games, videos, or chapter links. Each course lists its chapters;
   each chapter lists the concepts (from the Course Outline of Record), the textbook
   reading, the games (by repo name), and the YouTube videos (by video ID).
   Each game may list "topics": the skills it practices, in the words students search for. Search uses them
   to send a topic straight to the right game. Each chapter may list "needs": earlier chapters in the same
   course that it builds on (shown as "Builds on" on the chapter page).
   "merged": games that now open as a mode inside another game ("into"). They have no tile, but their old hub links,
   saved progress and class-report rows still need a name and an address. Run `node tools/check_hub.js` after editing. */
window.HUB_DATA = {
 "updated": "2026-11-12",
 "channel": "https://www.youtube.com/@itsdrdan",
 "hide": [
  "games",
  "chemistry-hub",
  "ioniccompound",
  "electronstacker",
  "reactionrunner",
  "gaspinball",
  "limitingfactory",
  "sigfigslice",
  "metric",
  "organic"
 ],
 "merged": [
  {"id": "metric", "title": "Prefix Power-Up (SI Prefixes)", "logo": "assets/games/metric.webp", "url": "https://itsdrdan.github.io/metric/", "into": "dosage", "query": "?mode=prefix"},
  {"id": "organic", "title": "Functional Group Flashcards", "logo": "assets/games/organic.webp", "url": "https://itsdrdan.github.io/organic/", "into": "functionalgroups", "query": "?mode=cards"}
 ],
 "playlists": {
  "PLEaxsqCAZKoAvzESG5KwkzeNLHWl0ElL9": "CHEM 3A · Chapter 9: Aqueous Solutions",
  "PLEaxsqCAZKoD4Q8BHsKut1uikfyaucQL6": "CHEM 3A · Chapter 10: Chemical Reactions",
  "PLEaxsqCAZKoDelGLsI2fXQ6mD3t3MRmYB": "CHEM 3A · Chapter 11: Stoichiometry",
  "PLEaxsqCAZKoDQDKc3zSkPAocpU0Z_Q7HE": "CHEM 3A · Chapter 12: Acids & Bases",
  "PLEaxsqCAZKoCKsxdsJLMbZTqSuBQF2z2f": "CHEM 3B lessons",
  "PLPg4WVI9v3T0": "CHEM 3B: Intro to Organic & Alkanes",
  "PLB_ao9WCzngU": "CHEM 3B: Alkenes",
  "PLTXHJHUi44RA": "CHEM 3B: Alcohols & Ethers",
  "PLKQkUY4NWfyg": "CHEM 3B: Aldehydes & Ketones",
  "PLEgyNetRxDQQ": "CHEM 3B: Stereochemistry & Chirality",
  "PLAwGSAn_Me9U": "CHEM 3B: Acids, Esters & Amides",
  "PLRdcExlgOw6g": "CHEM 3B: Carbohydrates",
  "PLaaGAcANvhHw": "CHEM 3B: Lipids",
  "PLFRtXsYv2DZs": "CHEM 3B: Amino Acids & Proteins",
  "PLVEydLQvpp9w": "CHEM 1B playlist"
 },
 "games": [
  {
   "id": "sigfig",
   "title": "Significant Figures",
   "icon": "sigfig",
   "logo": "assets/games/sigfig.webp",
   "blurb": "Count, round and do math with sig figs, and read real lab glassware and balances.", "topics": ["counting significant figures", "rounding", "sig figs in addition and multiplication", "reading a graduated cylinder, buret, and balance", "measurement uncertainty", "scientific notation"],
   "courses": [
    "3A",
    "1A"
   ],
   "url": "https://itsdrdan.github.io/sigfig/"
  },
  {
   "id": "algebratrainer",
   "logo": "assets/games/algebratrainer.webp",
   "title": "Algebra for Chemistry",
   "icon": "scales",
   "blurb": "Rearrange chemistry equations one step at a time, then plug in the numbers with TI-36X Pro keystroke help.", "topics": ["rearranging equations", "solving for a variable", "calculator skills", "scientific notation on a calculator", "logarithms", "density, molarity, and ideal gas law algebra"],
   "courses": [
    "3A",
    "1A",
    "1B"
   ],
   "url": "https://itsdrdan.github.io/algebratrainer/"
  },
  {"id": "elements", "logo": "brand/badges/book.webp", "title": "Symbol Safari (Element Symbols)", "icon": "periodic", "blurb": "Names ↔ symbols, the tricky Latin symbols, and finding elements and families on the periodic table.", "topics": ["element names and symbols", "periodic table groups and families", "alkali metals, halogens, noble gases", "metals, nonmetals, metalloids"], "courses": ["3A", "1A"], "url": "https://itsdrdan.github.io/elements/"},
  {"id": "lablostfound", "arcade": true, "logo": "assets/games/lablostfound.webp", "title": "Lab Lost & Found! (Lab Equipment & Safety)", "icon": "flask", "blurb": "Search busy lab rooms for the right piece of equipment. Get ready for each week’s lab, build setups in order, spot what’s wrong at a bench, and sort the waste.", "topics": ["lab equipment names", "glassware", "graduated cylinder, buret, volumetric pipet", "reading a buret and graduated cylinder", "lab safety", "goggles, gloves, lab coat", "eyewash and safety shower", "waste disposal", "titration setup", "gravity and vacuum filtration", "crucible", "TLC plate", "getting ready for lab", "lab practical", "search and find game"], "courses": ["3A", "1A", "3B"], "url": "https://itsdrdan.github.io/lablostfound/", "links": {"3A": "?course=3A", "1A": "?course=1A", "3B": "?course=3B"}},
  {"id": "periodicpursuit", "arcade": true, "logo": "assets/games/periodicpursuit.webp", "title": "Periodic Pursuit! (Periodic Table Chase)", "icon": "periodic", "blurb": "Chase a thief across the periodic table. Witness clues point to the next element, and lab tests tell you who did it. CHEM 3B has its own lines on functional groups and the reactions of metabolism.", "topics": ["periodic table groups and periods", "valence electrons and Lewis dots", "protons, neutrons, electrons", "ion charges and ionic formulas", "metals, nonmetals, metalloids", "flame tests, litmus, electrolytes", "reaction types and Scheme 2", "functional groups", "oxidation, reduction, hydrolysis in metabolism", "detective mystery game"], "courses": ["3A", "1A", "3B"], "url": "https://itsdrdan.github.io/periodicpursuit/", "links": {"1A": "?course=1A", "3B": "?course=3B"}},
  {"id": "polyatomic", "logo": "assets/games/polyatomic.webp", "title": "Polyatomic Posse (Polyatomic Ions)", "icon": "ion", "blurb": "All 30 Green Sheet ions: name ↔ formula, charges, and the -ate/-ite family.", "topics": ["polyatomic ion names, formulas, and charges", "nitrate, sulfate, phosphate, carbonate, ammonium", "-ate and -ite endings", "memorizing polyatomic ions"], "courses": ["3A", "1A"], "url": "https://itsdrdan.github.io/polyatomic/"},
  {"id": "ionicformula", "logo": "assets/games/ionicformula.webp", "title": "Name That Compound! (Naming & Formulas)", "icon": "formula", "blurb": "Names ↔ formulas for ionic compounds, covalent molecules and acids, with step-by-step help.", "topics": ["naming ionic compounds", "writing ionic formulas", "criss-cross method", "transition metal Roman numerals", "naming covalent (molecular) compounds with prefixes", "naming acids", "nomenclature"], "courses": ["3A", "1A"], "url": "https://itsdrdan.github.io/ionicformula/"},
  {"id": "saltmine", "arcade": true, "title": "Salt Mine! (Formulas & Naming)", "icon": "formula", "logo": "assets/games/saltmine.webp", "blurb": "Link touching tiles into salts, molecules, acids and hydrates, then build their names. Crack a new 📅 vault puzzle every day, and take a 📝 Skill Check like the test: missed names come back until they stick.", "topics": ["writing ionic formulas", "charges add to zero", "swap-drop (criss-cross) method", "lowest whole-number ratio", "transition metal Roman numerals", "polyatomic ions", "naming ionic compounds", "formula from name", "naming covalent compounds (prefixes)", "naming acids", "naming hydrates", "ionic vs covalent", "skill check", "daily puzzle", "arcade game"], "courses": ["1A", "3A"], "url": "https://itsdrdan.github.io/saltmine/", "links": {"3A": "?course=3A"}},
  {
   "id": "quantumchemistry",
   "logo": "assets/games/quantumchemistry.webp",
   "title": "Quantum Quest",
   "icon": "orbital",
   "blurb": "Light, Bohr model, orbital diagrams, electron configurations, and periodic trends. Pick 3A or 1A.", "topics": ["wavelength, frequency, and energy of light", "electromagnetic spectrum", "Bohr model", "quantum numbers", "orbital diagrams", "electron configurations", "noble gas shorthand", "valence electrons", "periodic trends: atomic radius, ionization energy, electronegativity"],
   "courses": [
    "3A",
    "1A"
   ],
   "url": "https://itsdrdan.github.io/quantumchemistry/"
  },
  {
   "id": "lewisstructures",
   "logo": "assets/games/lewisstructures.webp",
   "title": "Lewis Structure Studio",
   "icon": "molecule",
   "blurb": "Build Lewis structures, then predict shape and polarity. 3B adds condensed and skeletal drawing.", "topics": ["drawing Lewis structures", "counting valence electrons", "octet rule and exceptions", "formal charge", "resonance", "VSEPR molecular geometry", "bond angles", "bond polarity and molecular polarity", "electronegativity difference", "condensed and skeletal (line-angle) structures"],
   "courses": [
    "3A",
    "1A",
    "3B"
   ],
   "url": "https://itsdrdan.github.io/lewisstructures/"
  },
  {"id": "shapeshifter", "arcade": true, "logo": "assets/games/shapeshifter.webp", "title": "Shape Shifter! (Lewis Structures & Shapes)", "icon": "molecule", "blurb": "Build each Lewis structure before it lands, then watch it snap into its 3-D shape. Name the shape, bond angle and polarity. Five new drops every day, and a 📝 Skill Check like the test.", "topics": ["drawing Lewis structures", "counting valence electrons", "central atom", "octet rule and exceptions", "resonance", "formal charge", "electron groups", "VSEPR molecular shape", "bond angles", "polar and nonpolar molecules", "hybridization"], "courses": ["3A", "1A"], "url": "https://itsdrdan.github.io/shapeshifter/", "links": {"1A": "?course=1A"}},
  {
   "id": "reactions",
   "logo": "assets/games/reactions.webp",
   "title": "Reaction Rumble (Chemical Reactions)",
   "icon": "reaction",
   "blurb": "Balance, predict products, write net ionic equations, and race the 60-second Blitz.", "topics": ["balancing chemical equations", "types of reactions: combination, decomposition, single and double displacement, combustion", "predicting products", "solubility rules", "precipitation reactions", "complete and net ionic equations", "spectator ions", "acid-base neutralization"],
   "courses": [
    "3A",
    "1A"
   ],
   "url": "https://itsdrdan.github.io/reactions/"
  },
  {
   "id": "redox",
   "logo": "assets/games/redox.webp",
   "title": "LEO Goes GER! (Redox)",
   "icon": "battery",
   "blurb": "Oxidation states, activity series, and balancing redox by half-reactions in acid and base.", "topics": ["oxidation numbers", "oxidation and reduction", "oxidizing agent and reducing agent", "activity series", "half-reactions", "balancing redox equations in acid and base", "electrochemistry"],
   "courses": [
    "3A",
    "1A",
    "1B"
   ],
   "url": "https://itsdrdan.github.io/redox/"
  },
  {
   "id": "moles",
   "logo": "assets/games/moles.webp",
   "title": "The Mole",
   "icon": "pile",
   "blurb": "Avogadro’s number, molar mass, the Mole Road Map, percent composition, and empirical and molecular formulas.", "topics": ["Avogadro's number", "molar mass", "grams to moles and moles to grams", "moles to particles, atoms, and molecules", "percent composition", "empirical formula", "molecular formula", "mole conversions"],
   "courses": [
    "3A",
    "1A"
   ],
   "url": "https://itsdrdan.github.io/moles/"
  },
  {
   "id": "stoichiometry",
   "logo": "assets/games/stoichiometry.webp",
   "title": "Stoichiometry",
   "icon": "scales",
   "blurb": "Mass, solution, and gas stoichiometry, limiting reactants, percent yield, and titrations.", "topics": ["mole ratio", "mole-to-mole", "mass-to-mass (gram to gram) stoichiometry", "limiting reactant (limiting reagent)", "excess reactant", "theoretical yield", "percent yield", "solution stoichiometry with molarity", "gas stoichiometry", "titration"],
   "courses": [
    "3A",
    "1A"
   ],
   "url": "https://itsdrdan.github.io/stoichiometry/"
  },
  {
   "id": "gaslaws",
   "logo": "assets/games/gaslaws.webp",
   "title": "Under Pressure (Gas Laws)",
   "icon": "gauge",
   "blurb": "Gas laws, ideal gas calculations, mixtures, wet gases, and mystery gases.", "topics": ["Boyle's law", "Charles's law", "Gay-Lussac's law", "combined gas law", "Avogadro's law", "ideal gas law PV = nRT", "STP and molar volume", "Dalton's law of partial pressures", "gas density and molar mass", "pressure unit conversions", "kelvin temperature"],
   "courses": [
    "3A",
    "1A"
   ],
   "url": "https://itsdrdan.github.io/gaslaws/"
  },
  {
   "id": "thermochemistry",
   "logo": "assets/games/thermochemistry.webp",
   "title": "Thermochemistry",
   "icon": "fire",
   "blurb": "Specific heat, phase changes, calorimetry, Hess's law, and enthalpies of formation.", "topics": ["specific heat q = mcΔT", "heat and temperature change", "heating curves", "heat of fusion and vaporization", "calorimetry", "enthalpy ΔH", "endothermic and exothermic", "Hess's law", "enthalpy of formation"],
   "courses": [
    "3A",
    "1A"
   ],
   "url": "https://itsdrdan.github.io/thermochemistry/"
  },
  {
   "id": "equilibrium",
   "logo": "assets/games/equilibrium.webp",
   "title": "Equilibrium Park!",
   "icon": "equilibrium",
   "blurb": "Watch reactions balance, stress them, and see Le Châtelier's principle happen in live particle labs. CHEM 1B adds Q vs K, ICE tables, Ksp and complex ions.", "topics": ["chemical equilibrium", "dynamic equilibrium", "forward and reverse reaction rates", "reversible reactions", "Le Chatelier's principle", "equilibrium shifts", "equilibrium constant K", "writing K expressions", "heterogeneous equilibrium", "effect of temperature on equilibrium", "effect of pressure and volume on equilibrium", "catalysts and equilibrium", "reaction quotient Q", "Kp and Kc", "ICE tables", "small-x approximation", "Ksp and molar solubility", "common ion effect", "predicting precipitation", "selective precipitation", "complex ions and Kf", "coupled equilibria"],
   "courses": [
    "3A",
    "1B"
   ],
   "url": "https://itsdrdan.github.io/equilibrium/",
   "links": {"3A": "?course=3A", "1B": "?course=1B", "1B/13": "?course=1B&mode=ice", "1B/15": "?course=1B&mode=ksp"}
  },
  {"id": "kinetics", "logo": "assets/games/kinetics.webp", "title": "Rate Race! (Chemical Kinetics)", "icon": "timer", "blurb": "Race molecules in a live collision sim, find rate laws from data, pick the straight-line plot, climb the activation-energy hill, and build mechanisms.", "topics": ["reaction rates", "collision theory", "activation energy", "effect of concentration on rate", "effect of temperature on rate", "catalysts", "method of initial rates", "rate laws and reaction order", "rate constant and its units", "integrated rate laws", "half-life", "zero, first and second order plots", "energy diagrams", "Arrhenius equation", "reaction mechanisms", "rate-determining step", "intermediates and catalysts in mechanisms"], "courses": ["1B", "3A"], "url": "https://itsdrdan.github.io/kinetics/", "links": {"3A": "?course=3A&mode=track", "3A/13": "?course=3A&mode=track"}},
  {"id": "solids", "logo": "assets/games/solids.webp", "title": "Cell Block Party! (Solids & Unit Cells)", "icon": "lattice", "blurb": "Sort the four kinds of solids, spin 3-D unit cells, do the cell math, build ionic crystals and bounce X-rays off them with Bragg's law.", "topics": ["types of solids", "ionic, metallic, network and molecular solids", "crystalline vs amorphous", "crystal defects", "simple cubic, BCC and FCC unit cells", "counting atoms per unit cell", "coordination number", "packing efficiency", "closest packing (hcp, ccp)", "edge length, radius and density", "ionic crystal structures", "tetrahedral and octahedral holes", "radius ratio rule", "X-ray diffraction and Bragg's law"], "courses": ["1A"], "url": "https://itsdrdan.github.io/solids/"},
  {"id": "coordination", "logo": "assets/games/coordination.webp", "title": "Crystal Field Day! (Transition Metals)", "icon": "complex", "blurb": "Name complex ions, count d electrons, build chelates and isomers, and split the d orbitals to explain spin, magnetism and color.", "topics": ["transition metals", "coordination compounds", "complex ions", "naming coordination compounds", "ligands and denticity", "chelates and the chelate effect", "coordination number", "oxidation state of the metal", "d-electron count", "geometric (cis/trans, fac/mer) isomers", "optical isomers", "crystal field theory", "high spin vs low spin", "spectrochemical series", "paramagnetic vs diamagnetic", "color wheel and complementary colors", "crystal field splitting energy"], "courses": ["1B"], "url": "https://itsdrdan.github.io/coordination/"},
  {
   "id": "acidbase",
   "logo": "assets/games/acidbase.webp",
   "title": "Proton Swap!",
   "icon": "ph",
   "blurb": "Spot acids and bases, run the pH numbers, titrate to faint pink, and watch a buffer hold its ground, with live pH, titration and buffer labs.", "topics": ["acids and bases", "strong and weak acids", "strong and weak bases", "Arrhenius acids and bases", "Brønsted–Lowry acids and bases", "conjugate acid-base pairs", "pH and pOH", "[H+] and [OH-] calculations", "Kw", "indicators", "litmus", "phenolphthalein", "neutralization", "titration", "buffers", "blood buffer"],
   "courses": [
    "3A"
   ],
   "url": "https://itsdrdan.github.io/acidbase/"
  },
  {"id": "buffertower", "logo": "assets/games/buffertower.webp", "arcade": true, "title": "Buffer Tower Defense (Acids, Bases & Buffers)", "icon": "ph", "blurb": "Build acid, base and buffer towers to keep the beaker’s pH in its band. Earn each tower with a card, then hold a patient’s blood pH or a real-world buffer.", "topics": ["strong and weak acids", "strong and weak bases", "conjugate acid-base pairs", "neutralization", "spectator ions", "pH and pOH", "[H3O+] from pH", "buffers", "buffer capacity", "Henderson–Hasselbalch", "pKa", "blood buffer", "titration curves", "blood gases (acidosis and alkalosis)", "real-world buffers (ocean, pool, cells)", "indicators", "arcade game"], "courses": ["3A", "1B"], "url": "https://itsdrdan.github.io/buffertower/", "links": {"1B": "?course=1B", "1B/14": "?course=1B"}},
  {
   "id": "nuclear",
   "logo": "assets/games/nuclear.webp",
   "title": "Nuclear Glow Up!",
   "icon": "radioactive",
   "blurb": "Fire alpha, beta and gamma decays at a real nucleus, balance nuclear equations box by box, block radiation with shields, watch half-lives tick, and start a chain reaction.", "topics": ["nuclear chemistry", "radioactivity", "alpha decay", "beta decay", "positron emission", "electron capture", "gamma radiation", "nuclear equations", "bombardment", "transmutation", "band of stability", "penetrating and ionizing power", "radiation shielding", "Geiger counter", "half-life", "radiocarbon dating", "fission", "fusion", "chain reaction", "medical isotopes", "PET scan"],
   "courses": [
    "3A"
   ],
   "url": "https://itsdrdan.github.io/nuclear/"
  },
  {
   "id": "dosage",
   "logo": "assets/games/dosage.webp",
   "title": "Convert It! (Unit Conversions + Dosage)",
   "icon": "flask",
   "blurb": "Tap conversion factors so the units cancel: metric, US units, squared and cubed units, density and rates, on a 6-stop Conversion Trail, with Prefix Power-Up to learn the metric prefixes. Then dosage math: syringes, weight-based orders, IV pumps and patient cases (made-up drugs and orders).", "topics": ["unit conversions", "metric prefixes", "SI prefixes", "kilo, centi, milli, micro, nano", "powers of ten", "conversion factors", "dimensional analysis", "drag the units", "metric to US", "inches to cm", "pounds to kg", "squared and cubed units", "density as a conversion factor", "rates", "km/h to m/s", "significant figures in conversions", "exact numbers", "dosage calculations", "dimensional analysis", "conversion factors", "lb to kg", "mg/kg", "weight-based dosing", "safe dose range", "syringe reading", "IV flow rate", "mL/h", "drip rate", "gtt/min", "infusion time", "percent solutions", "dilution", "M1V1 = M2V2", "nursing math"],
   "courses": [
    "3A",
    "1A"
   ],
   "url": "https://itsdrdan.github.io/dosage/"
  },
  {
   "id": "IMF",
   "logo": "assets/games/imf.webp",
   "title": "Sticky Molecules (Intermolecular Forces)",
   "icon": "molecule",
   "blurb": "Name the forces, win boiling point battles, and run nine predict-first labs on phase changes, osmosis, and more.", "topics": ["intermolecular forces", "London dispersion forces", "dipole-dipole forces", "hydrogen bonding", "ion-dipole forces", "boiling point and melting point", "vapor pressure", "surface tension and viscosity", "solubility: like dissolves like", "phase changes", "osmosis"],
   "courses": [
    "3A",
    "1A",
    "3B"
   ],
   "url": "https://itsdrdan.github.io/IMF/"
  },
  {
   "id": "chem1bready",
   "logo": "assets/games/chem1bready.webp",
   "title": "Bridge to 1B (CHEM 1B Readiness)",
   "icon": "bridge",
   "blurb": "A 1A review with a readiness check and a personal study plan before you start 1B.", "topics": ["CHEM 1A review", "readiness check", "stoichiometry, molarity, and gas law review", "Lewis structures and polarity review", "thermochemistry review"],
   "courses": [
    "1A",
    "1B"
   ],
   "url": "https://itsdrdan.github.io/chem1bready/"
  },
  {
   "id": "bondingtheories",
   "logo": "assets/games/bondingtheories.webp",
   "title": "Orbital Overlap (Bonding Theories)",
   "icon": "orbital",
   "blurb": "Valence bond theory, hybrid orbitals, sigma and pi bonds, and tap-to-fill MO diagrams, with a Theory Face-Off boss round.", "topics": ["valence bond theory", "hybridization: sp, sp2, sp3", "sigma and pi bonds", "molecular orbital (MO) theory", "MO diagrams", "bond order", "paramagnetic and diamagnetic", "bond energy"],
   "courses": [
    "1A",
    "1B"
   ],
   "url": "https://itsdrdan.github.io/bondingtheories/"
  },
  {
   "id": "functionalgroups",
   "logo": "assets/games/functionalgroups.webp",
   "title": "Organic Origins (Hydrocarbons to Amides)",
   "icon": "organic",
   "blurb": "Start here for 3B: learn the 17 functional groups with flashcards, then spot, classify, name, and draw organic compounds, then compare their properties.", "topics": ["functional groups", "functional group flashcards", "alcohol, aldehyde, ketone, carboxylic acid, ester, amine, amide, ether", "alkanes, alkenes, alkynes", "IUPAC naming of organic compounds", "drawing organic structures", "condensed and skeletal structures", "isomers", "boiling point and solubility of organic compounds"],
   "courses": [
    "3B",
    "1A"
   ],
   "url": "https://itsdrdan.github.io/functionalgroups/",
   "links": {
    "1A": "?mode=cards"
   }
  },
  {
   "id": "stereochemistry",
   "logo": "assets/games/stereochemistry.webp",
   "title": "Mirror Match (Stereochemistry)",
   "icon": "benzene",
   "blurb": "Spot chiral carbons, tell enantiomers from diastereomers on wedges and dashes, and read cis–trans and Fischer projections.", "topics": ["chirality", "chiral carbons (chiral centers)", "enantiomers and diastereomers", "wedge and dash structures", "cis-trans isomers", "Fischer projections", "D and L sugars"],
   "courses": [
    "3B"
   ],
   "url": "https://itsdrdan.github.io/stereochemistry/"
  },
  {"id": "chiralitypilot", "arcade": true, "logo": "assets/games/chiralitypilot.webp", "title": "Chirality Pilot! (3-D Chirality)", "icon": "game", "blurb": "Fly a ship around real 3-D molecules: star the chiral carbons, line up mirror images to call enantiomers or diastereomers, and dock in the Fischer view to read D or L.", "topics": ["chirality", "chiral carbons", "2^n stereoisomers", "enantiomers", "diastereomers", "constitutional isomers", "Fischer projections", "D and L sugars", "L amino acids", "chiral drugs", "wedge and dash drawings", "building isomers", "epimers", "Fischer projections", "Haworth projections", "3-D molecules", "R and S (beyond 3B)", "arcade game"], "courses": ["3B"], "alsoFor": ["CHEM 28/29"], "url": "https://itsdrdan.github.io/chiralitypilot/"},
  {
   "id": "phcharge",
   "logo": "assets/games/phcharge.webp",
   "title": "Proton Patrol (pH & Charge)",
   "icon": "ph",
   "blurb": "Decide what each group does at pH 7.4, find net charges of drugs and amino acids, and name and dissolve salts.", "topics": ["pH and charge", "physiological pH 7.4", "protonated and deprotonated groups", "carboxylic acids and amines at body pH", "zwitterions", "net charge of amino acids and drugs", "drug solubility and salts", "pKa"],
   "courses": [
    "3B"
   ],
   "url": "https://itsdrdan.github.io/pHcharge/"
  },
  {
   "id": "organicreactions",
   "logo": "assets/games/organicreactions.webp",
   "title": "Bond Voyage! Organic Reactions",
   "icon": "reaction",
   "blurb": "Watch step-by-step reaction animations, identify reactions, pick reagents and products, solve two-step roadmaps, and draw structures for the 3B organic chapters, plus real body-chemistry reactions.", "topics": ["organic reactions", "hydrogenation, hydration, and halogenation of alkenes", "oxidation and reduction of alcohols, aldehydes, and ketones", "dehydration", "esterification and ester hydrolysis", "amide formation and hydrolysis", "acetals and hemiacetals", "reagents and products"],
   "courses": [
    "3B"
   ],
   "url": "https://itsdrdan.github.io/organicreactions/"
  },
  {
   "id": "carbohydrates",
   "logo": "assets/games/carbohydrates.webp",
   "title": "Sweet Structures (Carbohydrates)",
   "icon": "sugar",
   "blurb": "Fischer and Haworth projections, D/L sugars, anomers, glycosidic links, and sugar reactions.", "topics": ["monosaccharides and disaccharides", "glucose, fructose, galactose", "Fischer and Haworth projections", "D and L sugars", "alpha and beta anomers", "glycosidic bonds", "reducing sugars", "starch, glycogen, and cellulose"],
   "courses": [
    "3B"
   ],
   "url": "https://itsdrdan.github.io/carbohydrates/"
  },
  {
   "id": "aminoacids",
   "logo": "assets/games/aminoacids.webp",
   "title": "Peptide Party (Amino Acids & Proteins)",
   "icon": "protein",
   "blurb": "Build peptides by removing water, decode codons, name peptides, and fold proteins from 1° to 4°.", "topics": ["amino acid structure and side chains", "peptide bonds", "naming peptides", "primary, secondary, tertiary, and quaternary protein structure", "denaturation", "genetic code and codons"],
   "courses": [
    "3B"
   ],
   "url": "https://itsdrdan.github.io/aminoacids/"
  },
  {
   "id": "enzymes",
   "logo": "assets/games/enzymes.webp",
   "title": "Enzyme Engine (Enzymes & Vitamins)",
   "icon": "enzyme",
   "blurb": "Classify enzymes, read activity graphs, spot the inhibitor, and match every vitamin to its coenzyme.", "topics": ["enzyme classes", "active site and substrate", "lock-and-key and induced fit", "effect of temperature and pH on enzyme activity", "competitive and noncompetitive inhibitors", "vitamins and coenzymes"],
   "courses": [
    "3B"
   ],
   "url": "https://itsdrdan.github.io/enzymes/"
  },
  {
   "id": "lipids",
   "logo": "assets/games/lipids.webp",
   "title": "Lipid Lab (Lipids)",
   "icon": "lipid",
   "blurb": "Read fatty acid chains, make and break fats, sort the lipid families, and see how membranes work.", "topics": ["fatty acids: saturated and unsaturated", "cis and trans fats", "triglycerides (triacylglycerols)", "hydrogenation and saponification", "phospholipids", "steroids and cholesterol", "cell membranes and the lipid bilayer"],
   "courses": [
    "3B"
   ],
   "url": "https://itsdrdan.github.io/lipids/"
  },
  {
   "id": "nucleicacids",
   "logo": "assets/games/nucleicacids.webp",
   "title": "Helix Hustle (Nucleic Acids & Protein Synthesis)",
   "icon": "dna",
   "blurb": "Read DNA and RNA, copy it, transcribe it, and crack the genetic code.", "topics": ["nucleotides", "DNA and RNA structure", "base pairing", "DNA replication", "transcription", "translation", "genetic code and codons", "mutations"],
   "courses": [
    "3B"
   ],
   "url": "https://itsdrdan.github.io/nucleicacids/"
  },
  {
   "id": "metabolism",
   "logo": "assets/games/metabolism.webp",
   "title": "Metabolic Marathon (Metabolism)",
   "icon": "lightning",
   "blurb": "Follow fuel to ATP: read pathway diagrams, count NADH and ATP, name reaction types, and see what your body does when fed or fasting.", "topics": ["ATP", "glycolysis", "citric acid cycle (Krebs cycle)", "electron transport chain", "NADH and FADH2", "beta oxidation of fatty acids", "ketone bodies", "amino acid catabolism and the urea cycle", "fed and fasting states"],
   "courses": [
    "3B"
   ],
   "url": "https://itsdrdan.github.io/metabolism/"
  },
  {
   "id": "finalexam",
   "logo": "assets/games/finalexam.webp",
   "title": "Final Exam Review",
   "icon": "exam",
   "blurb": "Final Boss! Timed practice finals, an exam-day mode, topic training, and weak-spot review.", "topics": ["final exam review", "timed practice final", "ACS-style exam practice", "mixed review of every chapter", "weak-spot review"],
   "courses": [
    "3A",
    "3B",
    "1A",
    "1B"
   ],
   "url": "https://itsdrdan.github.io/finalexam/",
   "links": {"3A": "?course=3A", "3B": "?course=3B", "1A": "?course=1A", "1B": "?course=1B"}
  },
  {
   "id": "molekyway",
   "arcade": true,
   "logo": "assets/games/molekyway.webp",
   "title": "CHEM Blast-Off: Mole-ky Way!",
   "icon": "game",
   "blurb": "Fly planet to planet, blast the alien carrying the right answer, and beat the final boss. One planet for each of the 14 chapters.", "topics": ["CHEM 3A review of every chapter", "arcade review game", "chapter review", "final exam review", "boss battle"],
   "courses": [
    "3A"
   ],
   "url": "https://itsdrdan.github.io/molekyway/"
  },
  {
   "id": "carboncosmos",
   "arcade": true,
   "logo": "assets/games/carboncosmos.webp",
   "title": "CHEM Blast-Off: Carbon Cosmos!",
   "icon": "game",
   "blurb": "Fly planet to planet, blast the alien carrying the right answer, and beat the final boss. One planet for each of the 17 units.", "topics": ["CHEM 3B review of every unit", "organic chemistry review", "biochemistry review", "arcade review game", "final exam review", "boss battle"],
   "courses": [
    "3B"
   ],
   "url": "https://itsdrdan.github.io/carboncosmos/"
  },
  {
   "id": "trailmixture",
   "arcade": true,
   "logo": "assets/games/trailmixture.webp",
   "title": "Trail Mixture! (Trail Review)",
   "icon": "game",
   "blurb": "Lead a lab cart down the trail. Every right answer moves you closer to the next stop. One stop per chapter, a short Daily Trail, and CHEM 1A and CHEM 3B trails too.", "topics": ["CHEM 3A review of every chapter", "CHEM 1A review of every chapter", "CHEM 3B review of every chapter", "journey review game", "chapter review", "daily practice", "final exam review"],
   "courses": [
    "3A",
    "1A",
    "3B"
   ],
   "url": "https://itsdrdan.github.io/trailmixture/",
   "links": {"1A": "?course=1A", "3B": "?course=3B"}
  },
  {"id": "beakersbeasts", "arcade": true, "logo": "assets/games/beakersbeasts.webp", "title": "Beakers & Beasts! (Dungeon Review)", "icon": "game", "blurb": "Explore a dungeon where every hit needs a right answer. Tame 28 beasts, each with its own chemistry trick, and beat five bosses. Quick runs take about 10 minutes. Pick any chapters.", "topics": ["CHEM 3A review of every chapter", "dungeon review game", "chapter review", "final exam review", "daily practice", "weakest chapters", "boss battle"], "courses": ["3A"], "url": "https://itsdrdan.github.io/beakersbeasts/"},
  {
   "id": "labpractical",
   "title": "Lab Practical (Station Rotation)",
   "icon": "timer",
   "logo": "assets/games/labpractical.webp",
   "blurb": "Timed mock lab practical stations, practice for every lab, and PhET simulations.", "topics": ["lab practical", "lab equipment and glassware", "measuring mass and volume", "density lab", "titration technique", "lab safety", "reading instruments"],
   "courses": [
    "3A"
   ],
   "url": "https://itsdrdan.github.io/labpractical/"
  }
 ],
 "videos": [
  {
   "id": "DPH8NZF_99I",
   "title": "Introduction to Chemical Reactions: Understanding Chemical Changes and Equations",
   "playlist": "PLEaxsqCAZKoD4Q8BHsKut1uikfyaucQL6",
   "duration": 852,
   "moments": [
    [
     0,
     "Chemical reactions in everyday life"
    ],
    [
     226,
     "Signs of a chemical change"
    ],
    [
     364,
     "Demos: color changes and flame colors"
    ],
    [
     454,
     "Why this matters in health science"
    ],
    [
     475,
     "Reading an equation: reactants → products"
    ],
    [
     548,
     "State symbols (s, l, g, aq)"
    ],
    [
     639,
     "Conservation of mass"
    ],
    [
     692,
     "Coefficients vs. subscripts"
    ],
    [
     742,
     "Practice: counting atoms on each side"
    ]
   ]
  },
  {
   "id": "t65x7RaFeFY",
   "title": "How to Balance Chemical Reactions",
   "playlist": "PLEaxsqCAZKoD4Q8BHsKut1uikfyaucQL6",
   "duration": 1241,
   "moments": [
    [
     0,
     "Introduction to Chemical Reactions"
    ],
    [
     146,
     "How to Guide: Balancing Chemical Reactions with Examples"
    ],
    [
     370,
     "Example of Balancing Single Replacement"
    ],
    [
     571,
     "Balancing Polyatomic Ions (Zig-Zag Method)"
    ],
    [
     825,
     "Balancing a Combustion Problem"
    ],
    [
     1087,
     "Final Tips"
    ]
   ]
  },
  {
   "id": "2MsgPQYwsjA",
   "title": "Types of Chemical Reactions",
   "playlist": "PLEaxsqCAZKoD4Q8BHsKut1uikfyaucQL6",
   "duration": 987,
   "moments": [
    [
     0,
     "Introduction to Reactions"
    ],
    [
     57,
     "Combination Reaction"
    ],
    [
     199,
     "Decomposition Reaction"
    ],
    [
     322,
     "Single Replacement Reaction"
    ],
    [
     493,
     "Double Replacement Reaction"
    ],
    [
     721,
     "Combustion Reaction"
    ],
    [
     826,
     "Oxidation and Reduction"
    ],
    [
     945,
     "Tips and Conclusions"
    ]
   ]
  },
  {
   "id": "YqZjFTpnHjc",
   "title": "Tips and Tricks on Predicting and Balancing Chemical Reactions",
   "playlist": "PLEaxsqCAZKoD4Q8BHsKut1uikfyaucQL6",
   "duration": 1666,
   "moments": [
    [
     0,
     "Practice Problem Video!"
    ],
    [
     58,
     "3 Easy Steps!"
    ],
    [
     175,
     "5 Chemical Recipes"
    ],
    [
     265,
     "Balancing and Predicting a Combination Reaction"
    ],
    [
     466,
     "Balancing and Predicting a Single Displacement"
    ],
    [
     664,
     "Balancing and Predicting a Double Displacement"
    ],
    [
     914,
     "Zig-Zag Method: Easy Polyatomic Balancing!"
    ],
    [
     1034,
     "Another Combination Reaction"
    ],
    [
     1215,
     "Combustion Reactions!"
    ],
    [
     1432,
     "Decomposition and Gas Evolution Products"
    ],
    [
     1595,
     "Keep Practicing! You Can Do it!"
    ]
   ]
  },
  {
   "id": "7Qf_7T3XDns",
   "title": "Gas Evolution Reactions",
   "playlist": "PLEaxsqCAZKoD4Q8BHsKut1uikfyaucQL6",
   "duration": 1188,
   "moments": [
    [
     0,
     "Introduction to Gas Evolution Reactions"
    ],
    [
     74,
     "Four Gas Evolution Products"
    ],
    [
     298,
     "Example Reactions of Gas Evolution"
    ],
    [
     509,
     "Second Example"
    ],
    [
     618,
     "Net Ionic Equation of Gas Evolution"
    ],
    [
     918,
     "Second Example of Net Ionic Equation"
    ],
    [
     1148,
     "When will you see this"
    ]
   ]
  },
  {
   "id": "RsPUbM1DivA",
   "title": "How to Write Net Ionic Equations: Precipitation Reactions",
   "playlist": "PLEaxsqCAZKoD4Q8BHsKut1uikfyaucQL6",
   "duration": 1280,
   "moments": [
    [
     0,
     "Precipitation Reactions"
    ],
    [
     154,
     "Step 1: Converting Names to Formulas"
    ],
    [
     313,
     "Step 2: Predict the Products"
    ],
    [
     407,
     "Step 3: Swap-Drop Products and Balance"
    ],
    [
     615,
     "Step 4: Complete Molecular Formula"
    ],
    [
     844,
     "Step 5: Complete Ionic Formula"
    ],
    [
     1011,
     "Step 6: Net Ionic Equation"
    ],
    [
     1129,
     "What If....No Reaction"
    ]
   ]
  },
  {
   "id": "IsypcIC7XqA",
   "title": "Introduction to Oxidation and Reduction Reactions: LEO Goes GER!",
   "playlist": "PLEaxsqCAZKoD4Q8BHsKut1uikfyaucQL6",
   "duration": 1210,
   "moments": [
    [
     0,
     "Redox reactions all around you"
    ],
    [
     74,
     "Electrons moving between species"
    ],
    [
     203,
     "What \"reduction\" really means"
    ],
    [
     252,
     "LEO goes GER"
    ],
    [
     325,
     "Oxidation states: electron bookkeeping"
    ],
    [
     435,
     "Which species is oxidized or reduced?"
    ],
    [
     543,
     "Writing half reactions with electrons"
    ],
    [
     644,
     "Rules for assigning oxidation states"
    ],
    [
     720,
     "Example: iron + chlorine"
    ],
    [
     901,
     "Practice: assigning oxidation states"
    ],
    [
     1152,
     "Summary"
    ]
   ]
  },
  {
   "id": "txENA0lLLg4",
   "title": "How to Balance REDOX Reactions in Acidic Solutions",
   "playlist": null,
   "duration": 1119,
   "moments": [
    [
     0,
     "Intro: redox in acidic solution"
    ],
    [
     74,
     "What these problems look like"
    ],
    [
     141,
     "The full list of steps"
    ],
    [
     189,
     "Step 1: Assign oxidation numbers"
    ],
    [
     375,
     "Oxidizing vs. reducing agents"
    ],
    [
     450,
     "Step 2: Write the half reactions"
    ],
    [
     502,
     "Step 3: Balance atoms other than O and H"
    ],
    [
     563,
     "Step 4: Balance O with H₂O, H with H⁺"
    ],
    [
     648,
     "Step 5: Balance charge with electrons"
    ],
    [
     714,
     "The second half reaction"
    ],
    [
     823,
     "Step 6: Multiply so electrons match"
    ],
    [
     907,
     "Step 7: Add and cancel"
    ],
    [
     1026,
     "Summary of the steps"
    ]
   ]
  },
  {
   "id": "zr0Y2hF_aOE",
   "title": "How to Balance REDOX Reactions in Basic Solutions",
   "playlist": null,
   "duration": 1299,
   "moments": [
    [
     0,
     "Intro: redox in basic solution"
    ],
    [
     86,
     "What these problems look like"
    ],
    [
     152,
     "Step 1: Assign oxidation numbers"
    ],
    [
     309,
     "Which species is oxidized or reduced?"
    ],
    [
     358,
     "Oxidizing vs. reducing agents"
    ],
    [
     413,
     "Step 2: Write the half reactions"
    ],
    [
     522,
     "Step 3: Balance atoms, then O and H"
    ],
    [
     634,
     "Balance charge with electrons"
    ],
    [
     675,
     "The second half reaction"
    ],
    [
     757,
     "Multiply so electrons match, then add"
    ],
    [
     980,
     "Basic step: neutralize H⁺ with OH⁻"
    ],
    [
     1152,
     "Summary of the steps"
    ]
   ]
  },
  {
   "id": "fFGZdJ6F-e4",
   "title": "What is Stoichiometry? Mole to Mole Ratios Explained",
   "playlist": "PLEaxsqCAZKoDelGLsI2fXQ6mD3t3MRmYB",
   "duration": 818,
   "moments": [
    [
     0,
     "Stoichiometry... its like Cooking!"
    ],
    [
     104,
     "Following a Recipe is like Following an Equation!"
    ],
    [
     237,
     "Stoichiometry = Dimensional Analysis + chemical equations"
    ],
    [
     444,
     "Putting Chemical Equations to Work"
    ],
    [
     506,
     "Mol to Mol Ratios (mole fractions)"
    ],
    [
     607,
     "Examples How many moles do we need?"
    ]
   ]
  },
  {
   "id": "x4VcJBZFGAY",
   "title": "Introduction to Stoichiometry: Mole to Mole and Mass to Mass",
   "playlist": "PLEaxsqCAZKoDelGLsI2fXQ6mD3t3MRmYB",
   "duration": 883,
   "moments": [
    [
     0,
     "Putting Chemical Equations to Work"
    ],
    [
     87,
     "The Goal is the Mole"
    ],
    [
     110,
     "Example of Mole to Mole"
    ],
    [
     185,
     "Why Coefficients are Important"
    ],
    [
     305,
     "Using Molar Mass"
    ],
    [
     427,
     "Step 1: Balance the Chemical Equation"
    ],
    [
     594,
     "Step 2: Mass to Moles of Reactants"
    ],
    [
     679,
     "Step 3: Mole to Mole"
    ],
    [
     721,
     "Step 4: Moles to Mass of Products"
    ],
    [
     812,
     "What you need to know to Pass Chemistry!"
    ]
   ]
  },
  {
   "id": "7FP2lehyuRU",
   "title": "Introduction to Limiting Reactants",
   "playlist": "PLEaxsqCAZKoDelGLsI2fXQ6mD3t3MRmYB",
   "duration": 1130,
   "moments": [
    [
     0,
     "Multiple Reactants"
    ],
    [
     65,
     "Limiting Ingredients?"
    ],
    [
     308,
     "Limiting and Excess Reactants"
    ],
    [
     424,
     "Back to Chemistry Example"
    ],
    [
     872,
     "TYPES OF LIMITING REACTANT PROBLEMS YOU NEED"
    ],
    [
     1047,
     "Relating to Stoichiometry \"The Goal is the Mole\""
    ]
   ]
  },
  {
   "id": "EcT5aqQzaYA",
   "title": "How to Calculate Theoretical and Percent Yield",
   "playlist": "PLEaxsqCAZKoDelGLsI2fXQ6mD3t3MRmYB",
   "duration": 993,
   "moments": [
    [
     0,
     "Welcome!"
    ],
    [
     48,
     "What is Theoretical and Actual Yield!"
    ],
    [
     229,
     "Reaction Diagram Example of Percent Yield"
    ],
    [
     397,
     "Stoichiometry Example of Theoretical and Percent Yield"
    ],
    [
     684,
     "Calculating Actual Yield from Percent Yield"
    ]
   ]
  },
  {
   "id": "VPY5E6j5ltM",
   "title": "Gas Stoichiometry, Part 1: Molar Volume and Liter-to-Liter",
   "playlist": "PLEaxsqCAZKoDelGLsI2fXQ6mD3t3MRmYB",
   "duration": 980,
   "moments": [
    [
     0,
     "Gas Stoichiometry! Part 1: STP"
    ],
    [
     47,
     "Two Types of Gas Stoichiometry Problems"
    ],
    [
     151,
     "Using molar volume to convert to moles"
    ],
    [
     264,
     "Molar volume to convert to liters"
    ],
    [
     314,
     "Liters to Liters at STP (Trick)"
    ],
    [
     712,
     "Using molar volume in Stoichiometry"
    ],
    [
     933,
     "Look out for Part 2 using PV=nRT"
    ]
   ]
  },
  {
   "id": "bfW4V1krrkY",
   "title": "Gas Stoichiometry, Part 2: Ideal Gas Law and Limiting Reactants",
   "playlist": "PLEaxsqCAZKoDelGLsI2fXQ6mD3t3MRmYB",
   "duration": 1603,
   "moments": [
    [
     0,
     "Gas Law Stoichiometry: Part 1: Pv=NRT"
    ],
    [
     68,
     "Ideal Gas Law Conditions"
    ],
    [
     112,
     "Calculate Volume: Glucose Reaction"
    ],
    [
     453,
     "Partial Pressure Stoichiometry Step by Step"
    ],
    [
     548,
     "Step 1: Predict and Balance the Reaction"
    ],
    [
     737,
     "Step 2: Write down your givens... convert to units of R"
    ],
    [
     897,
     "Goal is the mole n=PV/RT"
    ],
    [
     1132,
     "Limiting Reactant Stoichiometry Step by Step"
    ],
    [
     1190,
     "Step 1: Predict and Balance the Reaction"
    ],
    [
     1284,
     "Step 2: TIP ON HOW TO MAKE THIS EASIER"
    ],
    [
     1492,
     "Step 3: Find the Volume of Gas"
    ]
   ]
  },
  {
   "id": "auELinUz1R4",
   "title": "Solution Stoichiometry: Finding Molarity, Volume, and Mass",
   "playlist": "PLEaxsqCAZKoDelGLsI2fXQ6mD3t3MRmYB",
   "duration": 1688,
   "moments": [
    [
     0,
     "What is Solution Stoichiometry?"
    ],
    [
     60,
     "Step by Step Guide"
    ],
    [
     153,
     "Acid- Base Neutralization Example"
    ],
    [
     384,
     "Stoichiometry behind Acid-Base"
    ],
    [
     707,
     "How to Calculate Ion Concentration"
    ],
    [
     921,
     "Limiting Reactant Problem: Making a Precipitate"
    ],
    [
     1274,
     "Finding Molarity of a Solution (M=mol/L)"
    ]
   ]
  },
  {
   "id": "Ca7o0AjwhcY",
   "title": "Acid-Base Titration Stoichiometry: Finding Molarity",
   "playlist": "PLEaxsqCAZKoDelGLsI2fXQ6mD3t3MRmYB",
   "duration": 1240,
   "moments": [
    [
     0,
     "What is a Titration?"
    ],
    [
     178,
     "When do you do a titration in lab?"
    ],
    [
     361,
     "Find an Unknown Concentration of an Acid"
    ],
    [
     441,
     "Step to Step Guide"
    ],
    [
     788,
     "Balancing a Neutralization Reaction and another example"
    ],
    [
     1098,
     "Find concentration of [H+] ion in solution"
    ]
   ]
  },
  {
   "id": "tbcxL9K3KBU",
   "title": "Practice Problems for Acid-Base Stoichiometry",
   "playlist": "PLEaxsqCAZKoDelGLsI2fXQ6mD3t3MRmYB",
   "duration": 1088,
   "moments": [
    [
     0,
     "Introduction to Acid/Base/Solution Stoichiometry"
    ],
    [
     60,
     "Acid Base Neutralization Problem"
    ],
    [
     462,
     "Solution Stoichiometry"
    ],
    [
     689,
     "Mass to pH of a Base"
    ],
    [
     1055,
     "Conclusion"
    ]
   ]
  },
  {
   "id": "yXV7aNPvkWA",
   "title": "Let’s Practice Stoichiometry: Mass, Volume, and Gases",
   "playlist": "PLEaxsqCAZKoDelGLsI2fXQ6mD3t3MRmYB",
   "duration": 2274,
   "moments": [
    [
     0,
     "\"Goal is the Mole\""
    ],
    [
     91,
     "Types of Stoichiometry Problems"
    ],
    [
     155,
     "Mole Maps"
    ],
    [
     292,
     "Example 1: Volume of Ideal Gas to Mass of Solid"
    ],
    [
     700,
     "Summary of Mole Map for Example 1"
    ],
    [
     727,
     "Example 2: Volume to Volume using Molarity"
    ],
    [
     1226,
     "Summary of Mole Map for Example 2"
    ],
    [
     1267,
     "Example 3: Limiting Reactant: Solution to Mass"
    ],
    [
     1668,
     "Percent Yield Problem"
    ],
    [
     1730,
     "Summary of Mole Map of Example 3"
    ],
    [
     1797,
     "Example 4: Acid-Base Neutralization. Finding Volume from Mass"
    ],
    [
     2026,
     "Example 5: Heat of Reaction (Enthalpy) of Acid-Base"
    ],
    [
     2180,
     "Final Conclusions"
    ]
   ]
  },
  {
   "id": "-G1zjTVpkgU",
   "title": "Solution Concentrations: Percent, Molarity, and Molality",
   "playlist": "PLEaxsqCAZKoAvzESG5KwkzeNLHWl0ElL9",
   "duration": 1764,
   "moments": [
    [
     0,
     "Concentrated vs Dilute!"
    ],
    [
     104,
     "Types of Concentration (#Percent, #Molality, and #Molarity)"
    ],
    [
     203,
     "Percent Solutions (m/m, m/v, and v/v)"
    ],
    [
     315,
     "Example of Solving for Mass Percent"
    ],
    [
     452,
     "Find the Mass Percent Example 2"
    ],
    [
     555,
     "Use Mass Percent as a Conversion Factor"
    ],
    [
     711,
     "Molality (mol solute/kg solvent)"
    ],
    [
     839,
     "Example using Molality"
    ],
    [
     1016,
     "Total molality"
    ],
    [
     1145,
     "Molarity (mol of solute/L of solution)"
    ],
    [
     1198,
     "Example of Molarity"
    ],
    [
     1362,
     "Millimolar (mM)"
    ],
    [
     1404,
     "Converting between Concentrations (% to Molarity)"
    ],
    [
     1625,
     "Final Thoughts"
    ]
   ]
  },
  {
   "id": "dtdiKtrVQ5Y",
   "title": "Electrolytes: Strong, Weak, and Nonelectrolytes",
   "playlist": null,
   "duration": 896,
   "moments": [
    [
     0,
     "What are Electrolytes?"
    ],
    [
     110,
     "Basics of Solution Chemistry"
    ],
    [
     172,
     "Strong Electrolytes (Types of Electrolytes)"
    ],
    [
     306,
     "Weak Electrolytes (Types of Electrolytes)"
    ],
    [
     427,
     "Nonelectrolytes (Types of Electrolytes)"
    ],
    [
     524,
     "Practice: Identify Electrolytes"
    ],
    [
     734,
     "Pick the Best Diagram for Solubility"
    ]
   ]
  },
  {
   "id": "drIkMSVAE0A",
   "title": "Solubility",
   "playlist": null,
   "duration": 1136,
   "moments": [
    [
     0,
     "Introduction to Solubility"
    ],
    [
     46,
     "Ionic Compound Solubility"
    ],
    [
     329,
     "Covalent Molecule Solubility \"Like Dissolves Like\""
    ],
    [
     496,
     "Solubility Rules"
    ],
    [
     558,
     "Examples using Solubility Rules"
    ],
    [
     930,
     "Example when Insoluble"
    ],
    [
     1045,
     "Medical Example and Final Tips"
    ]
   ]
  },
  {
   "id": "efD7e2XiNsM",
   "title": "Understanding Colligative Properties",
   "playlist": null,
   "duration": 1361,
   "moments": [
    [
     0,
     "What are Colligative Properties?"
    ],
    [
     139,
     "Boiling Point Elevation (property 1)"
    ],
    [
     235,
     "Effected by Molality and Ions"
    ],
    [
     390,
     "Solutions will have Higher Bp"
    ],
    [
     475,
     "MOST IMPORTANT PART"
    ],
    [
     514,
     "Ionization Factor (van't Hoft Factor)"
    ],
    [
     698,
     "Freezing Point Depression (property 2)"
    ],
    [
     807,
     "Osmosis (property 3)"
    ],
    [
     1068,
     "Blood Cells (Isotonic, Hypotonic, Hypertonic Solutions)"
    ],
    [
     1248,
     "Summary"
    ]
   ]
  },
  {
   "id": "T0fOuTmNY6g",
   "title": "Introduction to the Ideal Gas Law",
   "playlist": null,
   "duration": 1208,
   "moments": [
    [
     0,
     "Introduction to the Ideal Gas Law"
    ],
    [
     95,
     "Ideal Gas Law Constant"
    ],
    [
     220,
     "Easy to Rearrange the Formula"
    ],
    [
     290,
     "Molar Volume"
    ],
    [
     520,
     "Example Using Molar Volume"
    ],
    [
     703,
     "Finding Molar Mass from the Ideal Gas Law"
    ],
    [
     995,
     "Mystery Gas Part 2"
    ],
    [
     1164,
     "You Did it! and Final Thoughts"
    ]
   ]
  },
  {
   "id": "efgNeWjlsGY",
   "title": "Tips and Tricks on Solving Gas Laws",
   "playlist": null,
   "moments": [
    [
     0,
     "3 Simple Steps"
    ],
    [
     120,
     "All of the Gas Laws Shown!"
    ],
    [
     180,
     "Change or No Change!"
    ],
    [
     317,
     "Be Organized! Combined Gas Law"
    ],
    [
     645,
     "Constant Volume/Pressure: Combined Gas Law Cancels"
    ],
    [
     995,
     "Finding Molar Mass of an Unknown Gas (ON MOST EXAMS)"
    ],
    [
     1294,
     "Partial Pressure Example"
    ],
    [
     1485,
     "Mol Fractions"
    ],
    [
     1570,
     "Mol Fraction to Find Partial Pressure"
    ],
    [
     1653,
     "Final Thoughts"
    ]
   ],
   "duration": 1731
  },
  {
   "id": "b__bU7D6YIM",
   "title": "What Are the Seven Diatomic Elements?",
   "playlist": null,
   "duration": 583,
   "moments": [
    [
     0,
     "What are the Diatomic Elements?"
    ],
    [
     74,
     "\"Have No Fear of Ice Cold Beer\""
    ],
    [
     147,
     "Why do they Bond? Hydrogen"
    ],
    [
     253,
     "Halogen Gases (F, Cl, Br, I)"
    ],
    [
     359,
     "Oxygen Lewis Structure"
    ],
    [
     447,
     "Nitrogen Lewis Structure"
    ],
    [
     550,
     "Summary, Cheers!"
    ]
   ]
  },
  {
   "id": "_3MEHX5yvzQ",
   "title": "Properties of Acids and Bases: Arrhenius, Brønsted–Lowry, and Lewis",
   "playlist": "PLEaxsqCAZKoDQDKc3zSkPAocpU0Z_Q7HE",
   "duration": 1176,
   "moments": [
    [
     0,
     "Arrhenius Acids and Bases"
    ],
    [
     248,
     "Neutralization Reactions"
    ],
    [
     362,
     "Bronsted-Lowry Acids and Bases"
    ],
    [
     518,
     "Examples of Labeling Bronsted-Lowry Acids and Bases"
    ],
    [
     790,
     "Properties of Acids"
    ],
    [
     956,
     "Properties of Bases"
    ],
    [
     1031,
     "Summary of Definitions and Lewis Briefly Explained"
    ]
   ]
  },
  {
   "id": "udPzY15vH1w",
   "title": "Phase Changes and How to Solve Heat of Fusion and Heat of Vaporization",
   "playlist": null,
   "duration": 1095,
   "moments": [
    [
     0,
     "What is Heat of Vaporization and Fusion?"
    ],
    [
     143,
     "The phase changes explained as exothermic and endothermic processes."
    ],
    [
     370,
     "Formulas you need!"
    ],
    [
     394,
     "First example calculating heat of fusion for melting water"
    ],
    [
     591,
     "Relating first example to Freezing (Flip the Sign)"
    ],
    [
     618,
     "Example of Combining Phase Changes with Specific Heat Diagram"
    ],
    [
     720,
     "Mapping it out and solving it!"
    ]
   ]
  },
  {
   "id": "KqKvWr6Y2zs",
   "title": "Energy and the First Law of Thermodynamics",
   "playlist": null,
   "duration": 851,
   "moments": [
    [
     0,
     "What is Thermochemistry"
    ],
    [
     140,
     "Conservation of Energy (1st Law of Thermodynamics)"
    ],
    [
     223,
     "What is Energy?"
    ],
    [
     250,
     "Types of Energy"
    ],
    [
     425,
     "What is Heat (Energy is in almost all reactions)"
    ],
    [
     553,
     "Exothermic and Endothermic Reactions"
    ],
    [
     630,
     "Enthalpy"
    ],
    [
     697,
     "Summary of Topics"
    ]
   ]
  },
  {
   "id": "wB01PrQBxVw",
   "title": "What Is a Mole? Three Essential Conversions",
   "playlist": null,
   "duration": 1099,
   "moments": [
    [
     0,
     "What is a Mole?"
    ],
    [
     94,
     "Avogadro's number"
    ],
    [
     150,
     "Molar Mass"
    ],
    [
     340,
     "3 Things You Need to Know"
    ],
    [
     520,
     "Example Mass of Single Atom"
    ],
    [
     680,
     "Molar Mass of Water"
    ],
    [
     756,
     "Molar Mass of Sugar"
    ],
    [
     895,
     "Example Mass of Oxygen in Glucose"
    ]
   ]
  },
  {
   "id": "r3IGajq0hD8",
   "title": "MO Theory Part 2",
   "playlist": null,
   "duration": 1280,
   "moments": [
    [
     0,
     "How to fill an MO diagram"
    ],
    [
     63,
     "Bond order formula"
    ],
    [
     156,
     "How two s orbitals combine"
    ],
    [
     231,
     "H₂: filling, bond order, magnetism"
    ],
    [
     319,
     "Molecular electron configurations"
    ],
    [
     365,
     "He₂: bond order of zero"
    ],
    [
     452,
     "Li₂"
    ],
    [
     567,
     "Be₂"
    ],
    [
     701,
     "p-block diatomics: B₂, C₂, N₂"
    ],
    [
     973,
     "O₂ and the switched orbital order"
    ],
    [
     1116,
     "Demo: liquid oxygen between magnets"
    ],
    [
     1138,
     "O₂ bond order and configuration"
    ],
    [
     1237,
     "Practice question"
    ]
   ]
  },
  {
   "id": "-WH0D2cWcJc",
   "title": "Formal Charge and Resonance Structures",
   "playlist": null,
   "duration": 1603,
   "moments": [
    [
     0,
     "What is Formal Charge (Another Tool to use)"
    ],
    [
     100,
     "Important Details about Formal Charge"
    ],
    [
     191,
     "NH3 (ammonia) example"
    ],
    [
     361,
     "CH3F Explained"
    ],
    [
     496,
     "HONO Explained"
    ],
    [
     726,
     "SO42- (Sulfate Ion) Octet Rule Violated"
    ],
    [
     1088,
     "Resonance Structures"
    ],
    [
     1240,
     "Cyanate Ion Resonance Explained"
    ],
    [
     1500,
     "Electronegativity used with Formal Charge"
    ]
   ]
  },
  {
   "id": "Nb4z-SSwmb4",
   "title": "Hybridization: Basics to Advanced Concepts",
   "playlist": null,
   "duration": 2973,
   "moments": [
    [
     0,
     "Introduction to Hybridization"
    ],
    [
     43,
     "Basics of Covalent Bonding"
    ],
    [
     256,
     "Sigma and Pi Bonds Explained"
    ],
    [
     513,
     "Hybridization Theory and Quantum Mechanics"
    ],
    [
     1094,
     "How to Assign Hybrid Orbitals"
    ],
    [
     1303,
     "Example: Beryllium Hydride"
    ],
    [
     1569,
     "Understanding SP Hybrid Orbitals"
    ],
    [
     1585,
     "Exploring SP2 with BH3 and Hybrid Orbitals"
    ],
    [
     1766,
     "Carbon and Hybrid Orbitals (SP3)"
    ],
    [
     1869,
     "Octet Rule Violations and PCl5 (sp3d)"
    ],
    [
     2031,
     "Noble Gases and Hybridization (sp3d2)"
    ],
    [
     2198,
     "Double and Triple Bonds Explained"
    ],
    [
     2803,
     "Common Hybridization Problems"
    ],
    [
     2942,
     "Conclusion and Final Thoughts"
    ]
   ]
  },
  {
   "id": "RNQKJ1hnHes",
   "title": "Basic Concepts Behind Intermolecular Forces",
   "playlist": null,
   "duration": 1001,
   "moments": [
    [
     0,
     "Introduction to Intermolecular Forces"
    ],
    [
     147,
     "Four Major Types of Intermolecular Forces"
    ],
    [
     205,
     "Dispersion Forces"
    ],
    [
     416,
     "Dipole-Dipole Forces"
    ],
    [
     559,
     "Hydrogen Bonding"
    ],
    [
     770,
     "Ion-Dipole Interactions"
    ],
    [
     930,
     "\"Like Dissolves Like\""
    ],
    [
     966,
     "Tips and Conclusions"
    ]
   ]
  },
  {
   "id": "CGmbd2YwflY",
   "title": "How to Draw Lewis Structures",
   "playlist": null,
   "duration": 1345,
   "moments": [
    [
     0,
     "Illustrating Covalently Bound Molecules"
    ],
    [
     120,
     "First Example with Water (H2O)"
    ],
    [
     135,
     "First Step: Counting Valence Electrons"
    ],
    [
     240,
     "Second Step: Choosing the \"Center of Attention\""
    ],
    [
     300,
     "Third Step: Draw Skeletal Structure using single bonds"
    ],
    [
     315,
     "4th Step: Assign all remaining valence electrons (Octet Rule)"
    ],
    [
     340,
     "IMPORTANT: Duet Rule for Hydrogen and Helium"
    ],
    [
     435,
     "2nd Example of Oxygen Gas"
    ],
    [
     510,
     "Uses 5th step (if needed): use double and triple bonds"
    ],
    [
     600,
     "3rd Example of Nitrogen Gas"
    ],
    [
     740,
     "HUGE TIP: Bonding Trends"
    ],
    [
     810,
     "4th Example of CO2"
    ],
    [
     940,
     "5th Example of NH3"
    ],
    [
     1016,
     "6th Example of CHOCl"
    ],
    [
     1168,
     "7th Example with a Negative Charge"
    ]
   ]
  },
  {
   "id": "0fzuzHnkPAc",
   "title": "Electronegativity and Polarity: Polar Molecules",
   "playlist": null,
   "duration": 1082,
   "moments": [
    [
     0,
     "Polar Bonds vs Polar Molecules"
    ],
    [
     370,
     "NonPolar Molecules are from only certain Geometries"
    ],
    [
     450,
     "Example using CO2"
    ],
    [
     570,
     "2nd Example using CF4"
    ],
    [
     694,
     "3rd Example"
    ],
    [
     853,
     "Organic Example using Ethanol"
    ],
    [
     1010,
     "Helpful Polar and NonPolar Bonds to Remember"
    ]
   ]
  },
  {
   "id": "T6j9Gw1EyPU",
   "title": "Periodic Table Trends",
   "playlist": null,
   "duration": 1512,
   "moments": [
    [
     0,
     "What are Periodic Trends?"
    ],
    [
     123,
     "Why does the Periodic Table Look like this?"
    ],
    [
     277,
     "Properties: Metals, NonMetals, Metalloids"
    ],
    [
     401,
     "Groups, Periods, Main Group and Transition Metals"
    ],
    [
     685,
     "Predictable Ions"
    ],
    [
     885,
     "Atomic Radius (Size)"
    ],
    [
     1087,
     "Ionic Radius (Cations and Anions with multiple charges)"
    ],
    [
     1278,
     "Ionization Energy, Electron Affinity, and Electronegativity"
    ],
    [
     1394,
     "Metallic Character and Summary of All"
    ]
   ]
  },
  {
   "id": "wD3b-7J0Xy0",
   "title": "Introduction to VSEPR Theory",
   "playlist": null,
   "duration": 1220,
   "moments": [
    [
     0,
     "Bringing Lewis Structure into the 3D World!"
    ],
    [
     60,
     "Focusing on Electron Groups"
    ],
    [
     130,
     "Counting Electron Groups (Bonds or Lone Pairs)"
    ],
    [
     290,
     "Think of Each Group as a Big Balloon"
    ],
    [
     470,
     "Wedges and Dashes"
    ],
    [
     530,
     "Lone Pairs are REPULSIVE!"
    ],
    [
     630,
     "How to Read a VSEPR Chart"
    ],
    [
     745,
     "1st Example using Chart for CO2"
    ],
    [
     825,
     "2nd Example for CH2O"
    ],
    [
     900,
     "3rd Example of Water"
    ],
    [
     1015,
     "4th Example of CH4"
    ],
    [
     1080,
     "Octet Rule Violation Example SF6"
    ]
   ]
  },
  {
   "id": "gVI0NWuv9VU",
   "title": "Dimensional Analysis",
   "playlist": null,
   "duration": 1791,
   "moments": [
    [
     0,
     "What is Dimensional Analysis?"
    ],
    [
     206,
     "How to Decipher Word Problems"
    ],
    [
     396,
     "Give away Phrases for conversion factors"
    ],
    [
     594,
     "Example of Distance and miles per hour"
    ],
    [
     888,
     "Medical Dosage Example"
    ],
    [
     1478,
     "Calculating volume examples"
    ],
    [
     1637,
     "Final Takeaways"
    ]
   ]
  },
  {
   "id": "s7Dr7FSQ4R8",
   "title": "How to Convert Units in Chem! (Math Skills to Ace Chemistry)",
   "playlist": null,
   "duration": 1498,
   "moments": [
    [
     0,
     "Unit Conversion and Dimensional Analysis"
    ],
    [
     195,
     "Analogy of Unit Conversion"
    ],
    [
     328,
     "Example of Unit Conversion"
    ],
    [
     537,
     "What are SI Units?"
    ],
    [
     607,
     "What are prefixes in the metric system?"
    ],
    [
     735,
     "Examples of Prefix Conversions"
    ],
    [
     917,
     "Volume Conversion using prefixes"
    ],
    [
     1050,
     "2-Step Mass Conversion using prefixes"
    ],
    [
     1350,
     "US to Metric Conversions"
    ]
   ]
  },
  {
   "id": "ilqm5Quaggc",
   "title": "Practice Problem Series for Unit Conversions",
   "playlist": null,
   "duration": 1076,
   "moments": [
    [
     0,
     "Introduction to Practice Problems"
    ],
    [
     58,
     "(See Correction Bio) Example of Converting Metric to US Volume Units"
    ],
    [
     384,
     "Cubed Volume Conversion Problem"
    ],
    [
     665,
     "Multi-Step Unit Conversion Problem"
    ]
   ]
  },
  {
   "id": "c3m2L5Ni3wk",
   "title": "Significant Figures (Math Skills to Ace Chemistry)",
   "playlist": null,
   "duration": 996,
   "moments": [
    [
     0,
     "Introduction to Significant Figures"
    ],
    [
     65,
     "Related to Measurements"
    ],
    [
     155,
     "Tick Marks represent Certainty and Estimation"
    ],
    [
     360,
     "Rule 1 for Counting Significant Figure w/ examples"
    ],
    [
     520,
     "Rule 2 Trailing Zeroes are significant with decimal"
    ],
    [
     630,
     "Rule 3 Leading Zeroes are never Significant"
    ],
    [
     758,
     "Review of Zeroes"
    ],
    [
     875,
     "Counting Exact Number"
    ]
   ]
  },
  {
   "id": "SsLd_YRnLtw",
   "title": "Rounding Significant Figures (Math Skills to Ace Chemistry)",
   "playlist": null,
   "duration": 632,
   "moments": [
    [
     0,
     "Introduction to Rounding Measurements"
    ],
    [
     92,
     "Rounding Rules Example"
    ],
    [
     326,
     "4 Examples of Rounding to Underlined Digit"
    ]
   ]
  },
  {
   "id": "UCQq22qA-vo",
   "title": "Scientific Notation (Math Skills to Ace Chemistry)",
   "playlist": null,
   "duration": 960,
   "moments": [
    [
     0,
     "Introduction to Scientific Notation"
    ],
    [
     55,
     "Standard Notation (overwhelming!)"
    ],
    [
     114,
     "Key to Scientific Notation"
    ],
    [
     427,
     "Example Problems"
    ],
    [
     580,
     "Key Note for BIG numbers"
    ],
    [
     630,
     "Scientific notation for Tiny Numbers"
    ],
    [
     685,
     "Examples"
    ],
    [
     725,
     "Final Summary"
    ]
   ]
  },
  {
   "id": "ewjg7JtM_cA",
   "title": "Order of Operations and Rounding (Math Skills to Ace Chemistry)",
   "playlist": null,
   "duration": 1268,
   "moments": [
    [
     0,
     "PEMDAS in Chemistry"
    ],
    [
     132,
     "Tips Using PEMDAS example"
    ],
    [
     270,
     "Rounding Rule: Multiplication"
    ],
    [
     419,
     "Example with Division (Density)"
    ],
    [
     562,
     "Rounding Rule: Add/Subtract"
    ],
    [
     779,
     "Combined Operations Rounding"
    ],
    [
     977,
     "Hard Example of Combined Operations"
    ],
    [
     1203,
     "Summary of thoughts"
    ]
   ]
  },
  {
   "id": "FEl475fUSqY",
   "title": "Percents That You Will See in Chemistry (Math Skills to Ace Chemistry)",
   "playlist": null,
   "duration": 1042,
   "moments": [
    [
     0,
     "Percentages in Chemistry"
    ],
    [
     97,
     "Multiply or Divide by 100"
    ],
    [
     163,
     "Percent Composition by Mass"
    ],
    [
     228,
     "Example of Percent as Fraction"
    ],
    [
     333,
     "Example of Mass Composition"
    ],
    [
     537,
     "Percent Yield"
    ],
    [
     596,
     "Example using Percent Yield"
    ],
    [
     675,
     "Solving for Actual Yield"
    ],
    [
     795,
     "Density and Percent Solutions"
    ]
   ]
  },
  {
   "id": "QsFEWZz-Uj0",
   "title": "Math Skills to Ace Chemistry",
   "playlist": null,
   "duration": 107
  },
  {
   "id": "USaNyE1y6gE",
   "title": "What is Density: Understanding Matter with Easy Chemistry Unit Conversions",
   "playlist": null,
   "duration": 1410,
   "moments": [
    [
     0,
     "What is Matter?"
    ],
    [
     68,
     "Physical and Chemical Properties"
    ],
    [
     120,
     "Extensive and Intensive Properties"
    ],
    [
     284,
     "What is Density?"
    ],
    [
     442,
     "mass/volume with Example"
    ],
    [
     547,
     "Science Demonstration"
    ],
    [
     744,
     "Density Example Problem"
    ],
    [
     845,
     "Example Problem Calculate Mass"
    ],
    [
     863,
     "TIP: DENSITY IS A FORMULA"
    ],
    [
     938,
     "Solution of Example"
    ],
    [
     1043,
     "TIP: DENSITY can be a CONVERSION FACTOR"
    ],
    [
     1195,
     "Final Example Problem"
    ]
   ]
  },
  {
   "id": "p1vMT2wxsBc",
   "title": "How to Calculate Density using the Displacement Method",
   "playlist": null,
   "duration": 448,
   "moments": [
    [
     0,
     "Density is an intensive/intrinsic property"
    ],
    [
     76,
     "How do we use the Displacement Method!"
    ],
    [
     196,
     "HW Example Problem"
    ],
    [
     290,
     "Solution to HW problem"
    ],
    [
     394,
     "What is our object made of?"
    ]
   ]
  },
  {
   "id": "W1fKRtt0CZc",
   "title": "Temperature Conversions: Kelvin, Fahrenheit, and Celsius Made Simple",
   "playlist": null,
   "duration": 828,
   "moments": [
    [
     0,
     "Introduction and Temperature Scales"
    ],
    [
     226,
     "What is Temperature?"
    ],
    [
     334,
     "Converting Kelvin to Celsius"
    ],
    [
     404,
     "Example Problem"
    ],
    [
     525,
     "Fahrenheit to Celsius Conversion"
    ],
    [
     634,
     "HW Style Problem and Solution"
    ]
   ]
  },
  {
   "id": "sCmUQWVB90Q",
   "title": "How does the Scientific Method Work? How Observations lead to a Hypothesis and Findings!",
   "playlist": null,
   "duration": 1117,
   "moments": [
    [
     0,
     "Scientific Method"
    ],
    [
     103,
     "Qualitative and Quantitative"
    ],
    [
     200,
     "Hypothesis"
    ],
    [
     254,
     "Experiment"
    ],
    [
     325,
     "What makes a good experiment?"
    ],
    [
     480,
     "Scientific Laws (What?)"
    ],
    [
     602,
     "Theories (Why?)"
    ],
    [
     812,
     "Observations require detail and UNITS"
    ],
    [
     885,
     "SI and metric Units (Quantitative)"
    ]
   ]
  },
  {
   "id": "ARE5_CgcxW4",
   "title": "Why Learn Chemistry? To Observe Nature as a Scientist!",
   "playlist": null,
   "duration": 823,
   "moments": [
    [
     0,
     "Chemistry is the Central Science"
    ],
    [
     116,
     "What is Chemistry"
    ],
    [
     219,
     "How and Why Matter Changes"
    ],
    [
     260,
     "Chemistry is EVERYWHERE!"
    ],
    [
     410,
     "Matter Takes Many Forms"
    ],
    [
     525,
     "The Chemists Alphabet"
    ],
    [
     573,
     "Periodic Table is Organized by Properties"
    ],
    [
     603,
     "Scientific Demonstration"
    ],
    [
     663,
     "More Periodic Properties"
    ]
   ]
  },
  {
   "id": "Gl6OxNmAc7M",
   "title": "Introductory Nuclear Atomic Theory: The Anatomy of the Atom",
   "playlist": null,
   "duration": 1212,
   "moments": [
    [
     0,
     "The Atom"
    ],
    [
     25,
     "Dalton's Atomic Theory"
    ],
    [
     271,
     "Law of Definite Proportions"
    ],
    [
     322,
     "SubAtomic Particles"
    ],
    [
     361,
     "Physics of Charges"
    ],
    [
     479,
     "Nuclear Atomic Theory: Plum Pudding Model"
    ],
    [
     629,
     "Rutherford Discovery of Nucleus"
    ],
    [
     766,
     "Anatomy of the Atom"
    ],
    [
     901,
     "Charges and Masses of Subatomic particles"
    ],
    [
     1023,
     "Why Protons Matter"
    ],
    [
     1109,
     "Example: Of How we Show Atoms as Neutral"
    ]
   ]
  },
  {
   "id": "JmyWmu3RA6Q",
   "title": "How to Use the Periodic Table",
   "playlist": null,
   "duration": 1206,
   "moments": [
    [
     0,
     "How to Use Your Periodic Table"
    ],
    [
     95,
     "Determining Protons, Neutrons, and Electrons"
    ],
    [
     249,
     "How to Use the Bohr Model"
    ],
    [
     562,
     "Cations and Anions"
    ],
    [
     694,
     "Bohr Model of Ions"
    ],
    [
     1008,
     "Exam Problem That Everyone Sees on Exam 1"
    ]
   ]
  },
  {
   "id": "Ia26SFitnIE",
   "title": "Isotopes: Percent Abundances and Atomic Masses",
   "playlist": null,
   "duration": 1237,
   "moments": [
    [
     0,
     "Isotopes and Pie?"
    ],
    [
     174,
     "What is an Isotope?"
    ],
    [
     260,
     "How to Write Isotope Notation"
    ],
    [
     340,
     "Example of Writing Isotopes of Carbon"
    ],
    [
     510,
     "Example of Writing Isotope of Oxygen Ion"
    ],
    [
     618,
     "Three Isotopes of Hydrogen"
    ],
    [
     714,
     "Natural Abundance or Percent Abundance"
    ],
    [
     821,
     "Example of Natural Abundance of Magnesium"
    ],
    [
     1067,
     "Finding Percent Abundance of Bromine"
    ]
   ]
  },
  {
   "id": "jNh0S62GrHg",
   "title": "What are Cations and Anions? Finding Predictable Charges of Ions!",
   "playlist": null,
   "duration": 1041,
   "moments": [
    [
     0,
     "What is an ion?"
    ],
    [
     96,
     "Cations are Positive (pawsitive)"
    ],
    [
     376,
     "Anions are Negative (onions)"
    ],
    [
     485,
     "Exam and HW Examples"
    ],
    [
     667,
     "Predictable Ions Explained"
    ]
   ]
  },
  {
   "id": "AgKAXoYLRBA",
   "title": "Introduction to Electromagnetic Radiation for Chemistry: (Part 1) Wavelength, Frequency, and Energy!",
   "playlist": null,
   "duration": 1027,
   "moments": [
    [
     0,
     "Introduction"
    ],
    [
     55,
     "Light and Matter and Connected!"
    ],
    [
     145,
     "The Nature of Light: EMR"
    ],
    [
     239,
     "Anatomy of the Wave: Wavelength and Amplitude"
    ],
    [
     300,
     "Mechanical Waves vs Light Waves"
    ],
    [
     370,
     "Frequency (Hz or s^-1)"
    ],
    [
     431,
     "Amplitude: How bright or dim"
    ],
    [
     496,
     "wavelength frequency relationship"
    ],
    [
     645,
     "Electromagnetic Spectrum"
    ],
    [
     711,
     "Wavelength decreases and Energy/frequency increase"
    ],
    [
     807,
     "Different wavelengths (colors) of light have different energy"
    ],
    [
     922,
     "Summary"
    ]
   ]
  },
  {
   "id": "2QWO4oGxvfA",
   "title": "Introduction to Electromagnetic Radiation for Chemistry: (Part 2) Quantum and Atomic Spectroscopy",
   "playlist": null,
   "duration": 827,
   "moments": [
    [
     0,
     "Part 2: Quantum Mechanics"
    ],
    [
     79,
     "Photons and Quantization"
    ],
    [
     125,
     "Atomic Emission Spectra"
    ],
    [
     219,
     "Bohr Model: Excitation and Relaxation using H atoms"
    ],
    [
     360,
     "Excitation and Relaxation"
    ],
    [
     415,
     "Emission Spectra Shows Relaxation Energy"
    ],
    [
     515,
     "How to Quantify an Energy Gap? Analogy"
    ],
    [
     674,
     "Summary of the Bohr Model and what else do we need?"
    ]
   ]
  },
  {
   "id": "a73T36_j0Xg",
   "title": "How to write Electron Configuration by Reading Your Periodic Table",
   "playlist": null,
   "duration": 1275,
   "moments": [
    [
     0,
     "Complete Electron Configuration"
    ],
    [
     109,
     "Types of Orbitals"
    ],
    [
     199,
     "How to use your periodic table"
    ],
    [
     414,
     "S orbital example of Lithium"
    ],
    [
     566,
     "p orbital example of Silicon"
    ],
    [
     779,
     "d orbital example of Vanadium"
    ],
    [
     986,
     "f orbital example of Neodymium"
    ]
   ]
  },
  {
   "id": "84sL9kEAVmQ",
   "title": "Orbital Diagrams: Diagonal Method, Aufbau, Pauli-Exclusion, and Hund's Rule Explained!",
   "playlist": null,
   "duration": 1276,
   "moments": [
    [
     0,
     "Intro to Orbital Diagrams"
    ],
    [
     41,
     "Aufbau Principle"
    ],
    [
     65,
     "Pauli-Exclusion Principle"
    ],
    [
     147,
     "Hund's Rule"
    ],
    [
     243,
     "Energy Diagram and Diagonal Method"
    ],
    [
     428,
     "Nitrogen Orbital Diagram"
    ],
    [
     567,
     "Sodium Orbital Diagram"
    ],
    [
     658,
     "Phosphorous Orbital Diagram"
    ],
    [
     743,
     "Chlorine and Chlorine Anion"
    ],
    [
     931,
     "Scandium (transition metal cation)"
    ],
    [
     1080,
     "Exception Rule for Electron Configuration"
    ]
   ]
  },
  {
   "id": "YFd6XTQpI08",
   "title": "Understanding the States of Matter: A Look into Particulate Theory",
   "playlist": null,
   "duration": 1252,
   "moments": [
    [
     0,
     "Particulate Theory of Matter"
    ],
    [
     95,
     "Chemical Particles: atoms and molecules"
    ],
    [
     151,
     "Phases of Matter: Solids"
    ],
    [
     258,
     "Liquids"
    ],
    [
     317,
     "Gases"
    ],
    [
     399,
     "Classifying Matter: Pure vs Mixture"
    ],
    [
     479,
     "Pure Substances: Element"
    ],
    [
     563,
     "Diatomic Elements: MEMORIZE"
    ],
    [
     665,
     "Pure Substance: Compound"
    ],
    [
     740,
     "Science Demonstration"
    ],
    [
     848,
     "Homogenous Mixture"
    ],
    [
     951,
     "Heterogeneous Mixture"
    ],
    [
     1021,
     "Properties of Matter: Physical vs. Chemical"
    ],
    [
     1148,
     "Chemical Changes"
    ],
    [
     1197,
     "Physical Changes"
    ]
   ]
  },
  {
   "id": "oy7dm7qZiXY",
   "title": "The Law of Conservation of Mass - Chemistry - Exam and HW Examples Explained!",
   "playlist": null,
   "duration": 471,
   "moments": [
    [
     0,
     "What is Scientific Theory vs Law?"
    ],
    [
     65,
     "Law of Conservation of Mass"
    ],
    [
     121,
     "Conserve Mass During Chemical Changes or Reactions"
    ],
    [
     193,
     "Mass of Reactants = Mass of Products"
    ],
    [
     219,
     "Exam Style Problem: Conserve Mass via Combustion"
    ],
    [
     408,
     "Summary"
    ]
   ]
  },
  {
   "id": "u_Y1sC58C7M",
   "title": "Chemical Bonding: Introduction to Covalent, Ionic, and Metallic Bonds! Examples!",
   "playlist": null,
   "duration": 864,
   "moments": [
    [
     0,
     "What is a Bond?"
    ],
    [
     133,
     "Molecules vs Compounds"
    ],
    [
     246,
     "Ionic Bonding: Transfer of Electrons"
    ],
    [
     342,
     "Ionic exist as Crystalline Lattices"
    ],
    [
     415,
     "Lewis Dot Structure Example of NaCl"
    ],
    [
     532,
     "Lewis Dot Structure Example of CaCl2"
    ],
    [
     634,
     "Covalent Bonding: Sharing"
    ],
    [
     752,
     "Metallic Bonds"
    ]
   ]
  },
  {
   "id": "7fWGLGY_6Wo",
   "title": "How to Read Chemical Formulas! Counting Atoms from Compounds Explained!",
   "playlist": null,
   "duration": 690,
   "moments": [
    [
     0,
     "Counting Atoms from Compounds"
    ],
    [
     87,
     "Chemical Formula Contain THESE"
    ],
    [
     128,
     "Subscripts: # of atoms"
    ],
    [
     260,
     "Example of Mg(OH)2 using parenthesis"
    ],
    [
     347,
     "General Rule of Parenthesis"
    ],
    [
     380,
     "Hypothetical Example counting with parenthesis"
    ],
    [
     473,
     "Exam and HW Style: Fe(NO3)2"
    ],
    [
     595,
     "Exam and HW Style: Ca(AsO4)2"
    ]
   ]
  },
  {
   "id": "2ZT9T8M2CWM",
   "title": "Writing Ionic Formulas with the Swap-Drop Method",
   "playlist": null,
   "duration": 870,
   "moments": [
    [
     0,
     "4 Simple Steps"
    ],
    [
     95,
     "Step 1: Determine Predictable Charges"
    ],
    [
     150,
     "Step 2 and 3: Swap-Drop Method (IMPORTANT)"
    ],
    [
     280,
     "Second Example of Lithium and Oxygen"
    ],
    [
     393,
     "Third Example of Al and N"
    ],
    [
     441,
     "\"The Steps\" Predictable Charges"
    ],
    [
     615,
     "Example of Type II Ionic Compounds"
    ]
   ]
  },
  {
   "id": "A1-PS3fGOw8",
   "title": "Writing Ionic Formulas with Polyatomic Ions (Part II)",
   "playlist": null,
   "duration": 679,
   "moments": [
    [
     0,
     "Part II: Introduction to Polyatomic Ions"
    ],
    [
     160,
     "First Example of Sodium and Chlorate"
    ],
    [
     280,
     "Second Example of Cobalt (III) and bisulfite"
    ],
    [
     458,
     "Third Example of Calcium and Phosphate"
    ],
    [
     582,
     "Real World Example of Polyatomic in art"
    ]
   ]
  },
  {
   "id": "REdYqnSIjCg",
   "title": "How to Memorize the Polyatomic Ions for Chemistry ! T43 Method Explained! Formulas, Naming, Charges",
   "playlist": null,
   "duration": 387,
   "moments": [
    [
     0,
     "What are Polyatomics or Oxyanions?"
    ],
    [
     95,
     "Using the T43 Method with the Periodic Table"
    ],
    [
     218,
     "T, 4, and 3 represent the oxygens"
    ],
    [
     281,
     "Charges go off Periodic Table Trends"
    ]
   ]
  },
  {
   "id": "wCVdwxuh__U",
   "title": "How to Use the Polyatomic Naming Green Sheet for FCC Chemistry Students!",
   "playlist": null,
   "duration": 370,
   "moments": [
    [
     0,
     "What is the Green Sheet?"
    ],
    [
     56,
     "Start with the -ates (T43 Method!)"
    ],
    [
     125,
     "Use the Modifiers when Needed"
    ],
    [
     160,
     "Check your Oxygen Count"
    ],
    [
     193,
     "Check your Hydrogens/Charges if Needed"
    ],
    [
     307,
     "The \"Weird\" Polyatomics"
    ]
   ]
  },
  {
   "id": "CTvvJRGMdxY",
   "title": "How to Name Ionic Compounds! Binary Compounds Explained!",
   "playlist": null,
   "duration": 712,
   "moments": [
    [
     0,
     "Introduction to Naming Binary Ionic Compounds"
    ],
    [
     40,
     "Cats are \"Paws\"itive and Anions are Negative"
    ],
    [
     106,
     "1st Example of KCl"
    ],
    [
     174,
     "2nd Example of CaS"
    ],
    [
     226,
     "3rd Example of RbF"
    ],
    [
     284,
     "4th Example of AlN"
    ],
    [
     303,
     "Going from Names to Formulas"
    ],
    [
     383,
     "Ionic Type (II) Variable Charge Name"
    ],
    [
     480,
     "Ionic Compounds are naturally neutral (Math)"
    ],
    [
     590,
     "2nd Example Calculating and Balancing Charges"
    ],
    [
     620,
     "Last Example Lead and Sulfur"
    ]
   ]
  },
  {
   "id": "VjF8XYfvkLI",
   "title": "Naming Covalent Molecules",
   "playlist": null,
   "duration": 371,
   "moments": [
    [
     0,
     "Introduction to Naming Binary Covalent Molecules"
    ],
    [
     54,
     "First Example of Naming N2O5"
    ],
    [
     154,
     "Second Example of Naming CO2"
    ],
    [
     200,
     "Third Example of Naming CCl4"
    ],
    [
     268,
     "Fourth Example of B2F6"
    ],
    [
     330,
     "Fifth Example of N2O"
    ]
   ]
  },
  {
   "id": "hLxGdWoM7Fk",
   "title": "Naming Acids and Bases",
   "playlist": null,
   "duration": 822,
   "moments": [
    [
     0,
     "What is a Binary Acid?"
    ],
    [
     40,
     "Always starts with a Hydrogen (or a proton H+)"
    ],
    [
     150,
     "Example Naming HBr"
    ],
    [
     190,
     "Going from Name to Formula"
    ],
    [
     254,
     "What are Oxyacids?"
    ],
    [
     380,
     "Summary of Naming Acids"
    ],
    [
     630,
     "Bases have Hydroxides (OH-)"
    ],
    [
     700,
     "Example of Naming NaOH"
    ],
    [
     745,
     "2nd Example Writing formula for Barium hydroxide"
    ],
    [
     780,
     "Final Summary of Acids and Base Identification"
    ]
   ]
  },
  {
   "id": "W_AHDPMBqrA",
   "title": "How to Name Hydrates: Exam and HW Examples of Nomenclature of Hydrated Salts!",
   "playlist": null,
   "duration": 534,
   "moments": [
    [
     0,
     "What are Hydrates?"
    ],
    [
     87,
     "Naming Rules"
    ],
    [
     153,
     "MgSO4*7H2O"
    ],
    [
     202,
     "Example of Calcium Chloride dihydrate"
    ],
    [
     260,
     "Copper Sulfate pentahydrate"
    ],
    [
     324,
     "Efflorescence Demonstration"
    ],
    [
     417,
     "Hydrate Name to Formula"
    ]
   ]
  },
  {
   "id": "mvdjSfWFdaU",
   "title": "How to Calculate Molar Mass for Atoms, Molecules, Compounds, and Hydrates with Examples!",
   "playlist": null,
   "duration": 1066,
   "moments": [
    [
     0,
     "What is Molar Mass?"
    ],
    [
     98,
     "Finding Molar Mass on Periodic Table for Atomic Nitrogen"
    ],
    [
     192,
     "Molar Mass of Diatomic Oxygen Gas"
    ],
    [
     313,
     "Molar Mass of Ozone (O3)"
    ],
    [
     366,
     "Example of Molar Mass of Molecule of Propane"
    ],
    [
     464,
     "Ionic Compound with Polyatomic and Parenthesis"
    ],
    [
     692,
     "Molar Mass of Hydrates"
    ],
    [
     933,
     "Molar Mass of Serotonin (Molecule)"
    ]
   ]
  },
  {
   "id": "Uk5EulrSWeI",
   "title": "Practicing Conversion Factors found in Chemical Formulas: Mole to Mole, Mass to Moles, Avogadro!",
   "playlist": null,
   "duration": 1684,
   "moments": [
    [
     0,
     "What is a Practice Problem Video?"
    ],
    [
     43,
     "Goal is the Mole!"
    ],
    [
     270,
     "moles to mass of Calcium nitrate"
    ],
    [
     472,
     "mass to atoms (Avogadro's)"
    ],
    [
     584,
     "What is a reciprocal?"
    ],
    [
     743,
     "mole to mole"
    ],
    [
     866,
     "atoms to kilograms"
    ],
    [
     1165,
     "Grams to atoms (diatomic gas)"
    ],
    [
     1342,
     "grams of molecule to grams of atom"
    ],
    [
     1474,
     "volume to moles using density"
    ],
    [
     1646,
     "Take home message"
    ]
   ]
  },
  {
   "id": "ZtWHJci1vgc",
   "title": "How to Find Percent Composition by Mass in 3 Simple Steps! Exam and HW Style Examples!",
   "playlist": null,
   "duration": 1013,
   "moments": [
    [
     0,
     "Why do we care?"
    ],
    [
     87,
     "How to Solve in 3 Simple Steps!"
    ],
    [
     136,
     "1st Example of percent composition of CO2"
    ],
    [
     360,
     "Common Exam Question for NH4NO3"
    ],
    [
     682,
     "Ways to use Percent Composition to Find Mass of an Element"
    ]
   ]
  },
  {
   "id": "r5ciwMWV8Ns",
   "title": "Introduction to Finding the Empirical and Molecular Formula! Exam Style Examples!",
   "playlist": null,
   "duration": 1004,
   "moments": [
    [
     0,
     "What is an Empirical Formula"
    ],
    [
     56,
     "How to Find Molecular and Empirical Formulas"
    ],
    [
     264,
     "Another example, but can they be the same?"
    ],
    [
     370,
     "Exam Style Problem: Empirical formula from Percent Composition"
    ],
    [
     431,
     "Step 1: Percent to Grams"
    ],
    [
     517,
     "Step 2: The Goal is the Mole"
    ],
    [
     700,
     "Step 3: Find the Smallest Ratio"
    ],
    [
     815,
     "Step 4: Molar Mass/ Empirical Mass = Ratio"
    ],
    [
     930,
     "Step 5: Ratio x Empirical Formula = Molecular Formula (Final Answer)"
    ]
   ]
  },
  {
   "id": "oxbd7aS8ROg",
   "title": "How to Count Valence Electrons and Draw Lewis Structures for Atoms, Cations, and Anions",
   "playlist": null,
   "duration": 1271,
   "moments": [
    [
     0,
     "What are Valence Electrons?"
    ],
    [
     156,
     "Trick on how to use your periodic table to count valence electrons"
    ],
    [
     306,
     "How to draw lewis dot structures for atoms"
    ],
    [
     465,
     "Lithium Dot Structure Example"
    ],
    [
     492,
     "We only count s + p electrons!"
    ],
    [
     558,
     "More Examples of Neutral Atoms"
    ],
    [
     806,
     "Cations and Anions and Lewis Structures"
    ],
    [
     920,
     "More Examples of Cations and Anions"
    ]
   ]
  },
  {
   "id": "H_waFW9LG_Y",
   "title": "Exceptions to the Octet Rule: Incomplete Octets, Odd Electrons, and Expanded Octets Explained!",
   "playlist": null,
   "duration": 1379,
   "moments": [
    [
     0,
     "What do you mean Exceptions!"
    ],
    [
     50,
     "3 Different Types You will See"
    ],
    [
     154,
     "Incomplete Octets (Too Few Electrons)"
    ],
    [
     308,
     "Duet Rule (Hydrogen)"
    ],
    [
     388,
     "Odd Number of Electrons (Free Radicals)"
    ],
    [
     649,
     "Expanded Octet (Too Many Valence Electrons)"
    ],
    [
     710,
     "Most Common Reason Explained"
    ],
    [
     935,
     "SF6 Explained (Sulfur hexafluoride)"
    ],
    [
     1378,
     "ICl4- (Tetrachloroiodide)"
    ]
   ]
  },
  {
   "id": "Wz23sE4KUBE",
   "title": "Electronegativity and Polarity (Part 1: Polar Bonds)",
   "playlist": null,
   "duration": 750,
   "moments": [
    [
     0,
     "Introduction to Sharing of Electrons"
    ],
    [
     60,
     "Periodic Trend (increases towards fluorine)"
    ],
    [
     150,
     "Polar Bonds: Like Tug of War or SeeSaw"
    ],
    [
     190,
     "Difference between Electronegativity Values"
    ],
    [
     215,
     "Non Polar Covalent Bond Example"
    ],
    [
     273,
     "Polar Covalent Bond Example"
    ],
    [
     525,
     "Illustrating Partial Charges with deltas"
    ],
    [
     600,
     "Illustrating Partial Charges with DIPOLE ARROWS"
    ],
    [
     630,
     "Summary of Electronegativity and POLARITY"
    ]
   ]
  },
  {
   "id": "--NtKZsyS4I",
   "title": "Understanding Properties of Intermolecular Forces (Part 1): Polarity, Dipoles, and Phases",
   "playlist": null,
   "duration": 755,
   "moments": [
    [
     0,
     "Polar vs. nonpolar bonds"
    ],
    [
     99,
     "Polar vs. nonpolar molecules (symmetry)"
    ],
    [
     229,
     "Dipoles and \"like dissolves like\""
    ],
    [
     302,
     "Bonds vs. IMFs: family vs. friends"
    ],
    [
     348,
     "IMFs and phases of matter"
    ],
    [
     471,
     "The four types of IMF"
    ],
    [
     498,
     "Ion–dipole"
    ],
    [
     546,
     "Hydrogen bonding"
    ],
    [
     595,
     "Dipole–dipole"
    ],
    [
     621,
     "Dispersion forces"
    ],
    [
     671,
     "Ranking IMF strength"
    ]
   ]
  },
  {
   "id": "vf1I8M32OXQ",
   "title": "Dispersion Forces and Polarizability: Properties of Intermolecular Forces (Part 2)",
   "playlist": null,
   "duration": 841,
   "moments": [
    [
     0,
     "What dispersion forces are"
    ],
    [
     48,
     "Instantaneous dipoles"
    ],
    [
     149,
     "Size and boiling point"
    ],
    [
     346,
     "Why bigger means stronger: the coin-flip model"
    ],
    [
     486,
     "Polarizability"
    ],
    [
     561,
     "Larger molecules: gas → liquid → solid"
    ],
    [
     603,
     "Practice: which has stronger dispersion?"
    ],
    [
     755,
     "Summary"
    ]
   ]
  },
  {
   "id": "CdA3Ov94lw0",
   "title": "Dipole-Dipole, Hydrogen Bonding, and Ion-Dipole: Properties of Intermolecular Forces (Part 3)",
   "playlist": null,
   "duration": 1034,
   "moments": [
    [
     0,
     "Review and overview"
    ],
    [
     76,
     "Dipole–dipole forces"
    ],
    [
     186,
     "Hydrogen bonding: H bonded to F, O, or N"
    ],
    [
     343,
     "Practice: can it hydrogen bond?"
    ],
    [
     445,
     "Why hydrogen bonds matter (DNA)"
    ],
    [
     520,
     "Ion–dipole forces"
    ],
    [
     569,
     "Ranking IMFs for similar-size molecules"
    ],
    [
     649,
     "The \"subscription plan\" analogy"
    ],
    [
     746,
     "Practice: find the strongest IMF"
    ],
    [
     903,
     "Solubility: like dissolves like"
    ]
   ]
  },
  {
   "id": "lAcgVwEmjM8",
   "title": "Properties of Intermolecular Forces (Part 4): Boiling Point Melting Point Viscosity Surface Tension",
   "playlist": null,
   "duration": 889,
   "moments": [
    [
     0,
     "Potential energy and IMF strength"
    ],
    [
     122,
     "Bulk properties"
    ],
    [
     165,
     "Surface tension"
    ],
    [
     371,
     "Viscosity"
    ],
    [
     485,
     "Practice: which has the highest viscosity?"
    ],
    [
     581,
     "Evaporation and volatility"
    ],
    [
     735,
     "Vapor pressure and dynamic equilibrium"
    ],
    [
     781,
     "What speeds up evaporation"
    ],
    [
     848,
     "Boiling point and vapor pressure"
    ]
   ]
  },
  {
   "id": "r7isVoOlWyU",
   "title": "Specific Heat Capacity and the Two Types of Problems You Will See!",
   "playlist": null,
   "duration": 984,
   "moments": [
    [
     0,
     "What is specific heat and when will we see it?"
    ],
    [
     202,
     "What is q=mcT or the mcAT equation"
    ],
    [
     333,
     "2 most common exam and hw problems"
    ],
    [
     394,
     "Solving for Heat (q) using specific heat"
    ],
    [
     704,
     "Finding the identify of an unknown metal"
    ]
   ]
  },
  {
   "id": "1xjSCl5hsug",
   "title": "Introduction to Calorimetry: Lab-based Examples of Heat Transfer and Specific Heat Calculations !",
   "playlist": null,
   "duration": 1186,
   "moments": [
    [
     0,
     "What is Calorimetry"
    ],
    [
     60,
     "Nutrition and Calories"
    ],
    [
     184,
     "Specific Heat Summary (q=mcT)"
    ],
    [
     254,
     "Energy must be conserved!"
    ],
    [
     394,
     "Lab Example of -q rxn=q solution"
    ],
    [
     743,
     "Lab Example of Heat Transfer between Metal and Water"
    ],
    [
     1060,
     "Identify Specific Heat to Find the Metal!"
    ]
   ]
  },
  {
   "id": "-fyDACk_Zx0",
   "title": "Illustrating Heating and Cooling Curves in Thermochemistry: Example of Ice to Steam Solved!",
   "playlist": null,
   "duration": 1120,
   "moments": [
    [
     0,
     "Heating/Cooling (Slopes) and Phase Changes (Plateaus)"
    ],
    [
     182,
     "Putting it All Together"
    ],
    [
     397,
     "Simulation of Solids, Liquids and Gas Form of Neon"
    ],
    [
     518,
     "Simulation of Solid, Liquid, and Gases of Water"
    ],
    [
     651,
     "Example of Total Heat/Energy for Ice to Steam (Common HW Problem)"
    ]
   ]
  },
  {
   "id": "qcuMu3m77Yw",
   "title": "Introduction to Gases and Kinetic Molecular Theory (KMT)",
   "playlist": null,
   "duration": 922,
   "moments": [
    [
     0,
     "Introduction to Gases"
    ],
    [
     89,
     "Common Gases (Noble Gases, Diatomics, Molecular Gases)"
    ],
    [
     219,
     "Units of Measurement for Gases"
    ],
    [
     280,
     "Atmospheric Pressure"
    ],
    [
     376,
     "Standard Temperature and Pressure (STP)"
    ],
    [
     394,
     "Barometers and Measuring Pressure"
    ],
    [
     470,
     "Two Examples of Pressure Conversions"
    ],
    [
     651,
     "Kinetic Molecular Theory"
    ],
    [
     767,
     "Collisions and Demonstration"
    ]
   ]
  },
  {
   "id": "uexlvfNkuhs",
   "title": "Gas Laws (Part 1) Boyles, Charles, and Gay Lussac's Law",
   "playlist": null,
   "duration": 1214,
   "moments": [
    [
     0,
     "Introduction to Gas Laws"
    ],
    [
     70,
     "Boyles' Law"
    ],
    [
     190,
     "Example using Boyles' Law"
    ],
    [
     430,
     "Charles' Law"
    ],
    [
     559,
     "Example using Charles' Law"
    ],
    [
     791,
     "Gay-Lussac's Law"
    ],
    [
     896,
     "Example using Gay-Lussac's Law"
    ],
    [
     1140,
     "Preview of Gas Laws Part iI (Combined Gas Law)"
    ]
   ]
  },
  {
   "id": "_8sGFdLBhRk",
   "title": "Gas Laws (Part II) Combined Gas Law and Avogadro's Law",
   "playlist": null,
   "duration": 1015,
   "moments": [
    [
     0,
     "Introduction to Combined Gas Law"
    ],
    [
     45,
     "Derivation of Combined Gas Law"
    ],
    [
     224,
     "Example 1 using Combined Gas Law"
    ],
    [
     488,
     "Example 2 using Combined Gas Law"
    ],
    [
     762,
     "Avogadro's Law"
    ],
    [
     817,
     "Example of Avogadro's Law"
    ],
    [
     987,
     "Conclusions and Preview of Future Videos to Come"
    ]
   ]
  },
  {
   "id": "gpjC3C_zkoE",
   "title": "Dalton's Law of Partial Pressure",
   "playlist": null,
   "duration": 1463,
   "moments": [
    [
     0,
     "Introduction to Partial Pressures"
    ],
    [
     81,
     "Example using Dalton's law"
    ],
    [
     346,
     "Defining Partial Moles"
    ],
    [
     640,
     "Partial Pressures from Moles"
    ],
    [
     950,
     "Collecting a Gas over Water Example"
    ],
    [
     1411,
     "Final Conclusions"
    ]
   ]
  },
  {
   "id": "UteEh5Vgvv8",
   "title": "Using Molar Volume and Gas Laws to Solve for Empirical and Molecular Formulas! Step by Step Guide!",
   "playlist": null,
   "duration": 725,
   "moments": [
    [
     0,
     "Molar Volume and Empirical Formula Example"
    ],
    [
     94,
     "How to Guide Steps!"
    ],
    [
     390,
     "Step 1: Find Moles using molar volume (22.4L=1mol)"
    ],
    [
     435,
     "Step 2: Find the molar mass for molecular formula(g/mol)"
    ],
    [
     535,
     "Step 3: Use percents to find mols of empirical formula"
    ],
    [
     566,
     "Step 4: divide by smallest mol ratio to find formula"
    ],
    [
     615,
     "Step 5: Molecular mass divided by empirical mass"
    ],
    [
     648,
     "Final Answer Solved!"
    ]
   ]
  },
  {
   "id": "oLCLggs3Zmw",
   "title": "What is Molarity? Why Do You Need it to Pass Chemistry!",
   "playlist": null,
   "duration": 1118,
   "moments": [
    [
     0,
     "What is Concentration?"
    ],
    [
     111,
     "What is Molarity?"
    ],
    [
     240,
     "Example of Calculating Molarity"
    ],
    [
     536,
     "Molarity of Ion in Solution"
    ],
    [
     821,
     "How to Make a Molar Solution"
    ],
    [
     997,
     "Molarity as a Conversion Factor"
    ]
   ]
  },
  {
   "id": "qwkB_gLdg6s",
   "title": "Solution Dilutions: How to Make and Calculate Dilutions using M1V1=M2V2 with Examples!",
   "playlist": null,
   "duration": 789,
   "moments": [
    [
     0,
     "Why Dilutions are So Important!"
    ],
    [
     124,
     "M1V1=M2V2 Relationships!"
    ],
    [
     211,
     "Example of Dilutions of Molarity"
    ],
    [
     370,
     "How to make a Dilution Example (Exp 9)"
    ],
    [
     614,
     "Dilution with Percents (choosing the right solution)"
    ]
   ]
  },
  {
   "id": "sadO3B7s_UY",
   "title": "Introduction to Solubility Curves: Saturated, Unsaturated, Supersaturated Solutions!",
   "playlist": null,
   "duration": 1123,
   "moments": [
    [
     0,
     "How Concentrated is your Solution? \"Goldilocks Issue\""
    ],
    [
     93,
     "Saturated, Unsaturated, Supersaturated"
    ],
    [
     244,
     "How much Solute can you add?"
    ],
    [
     306,
     "Demonstration of Super Saturated Solutions"
    ],
    [
     388,
     "How to read Solubility Curves/Tables"
    ],
    [
     486,
     "Saturation Limit of Glucose Example"
    ],
    [
     573,
     "Examples of Labeling Solutes on Curves"
    ],
    [
     761,
     "How can you supersaturate a solution?"
    ],
    [
     860,
     "Can we dissolve a Gas? (temperature and solubility)"
    ],
    [
     990,
     "Henry's Law (pressure and solubility)"
    ]
   ]
  },
  {
   "id": "-PeAGG6s6nY",
   "title": "How to Read a Solubility Table! Using the FCC Green Sheet!",
   "playlist": null,
   "duration": 875,
   "moments": [
    [
     0,
     "When do you Need this Table?"
    ],
    [
     90,
     "Aqueous Reactions!"
    ],
    [
     186,
     "Solubility of Salts"
    ],
    [
     255,
     "Using the table for Sodium Chloride (NaCl)"
    ],
    [
     390,
     "Precipitate Silver Chloride (AgCl)"
    ],
    [
     500,
     "Example of Ammonium hydroxide (NH4OH)"
    ],
    [
     610,
     "Water is a Liquid, Diatomics are Gases"
    ],
    [
     700,
     "Neutral Metals are Solids"
    ],
    [
     800,
     "Strong Acids/Bases are Soluble Strong Electrolytes"
    ]
   ]
  },
  {
   "id": "XMlP-sRigPM",
   "title": "Enthalpy (∆H) Stoichiometry: How to Find Heat Released and Mass Used in Thermochemical Equations!",
   "playlist": null,
   "duration": 1333,
   "moments": [
    [
     0,
     "Energy and Heat Transfer (Enthalpy)"
    ],
    [
     104,
     "Exothermic Reactions (∆H=-)"
    ],
    [
     263,
     "Endothermic Reactions (∆H=+)"
    ],
    [
     360,
     "Enthalpy of Reaction (∆H rxn) as a Conversion Term"
    ],
    [
     620,
     "Example of Calculating Heat Released"
    ],
    [
     919,
     "Example of Calculating Mass from Heat"
    ],
    [
     1086,
     "Stoichiometry behind last Example"
    ]
   ]
  },
  {
   "id": "M5gCzKjb0kA",
   "title": "Introduction to the pH scale |pH, pOH, H+, and OH-",
   "playlist": null,
   "duration": 1153,
   "moments": [
    [
     0,
     "Introduction to the pH Scale"
    ],
    [
     236,
     "Strong Acids and Bases Definition"
    ],
    [
     370,
     "pH Equation and LOG's"
    ],
    [
     516,
     "Example using pH"
    ],
    [
     678,
     "Inverse logs to find H+"
    ],
    [
     760,
     "pOH and OH-"
    ],
    [
     872,
     "pH + pOH = 14.0"
    ],
    [
     956,
     "Putting it All Together"
    ]
   ]
  },
  {
   "id": "AAOXGkcrUMg",
   "title": "Logarithms and Antilogs: Math Skills to Ace Chemistry",
   "playlist": null,
   "duration": 845,
   "moments": [
    [
     0,
     "What are logarithms"
    ],
    [
     105,
     "When do we use them in Chemistry?"
    ],
    [
     187,
     "Calculator Ti-36x pro demonstration"
    ],
    [
     213,
     "Find the -log of concentrations to find pH"
    ],
    [
     335,
     "Significant Figures explained in Examples"
    ],
    [
     485,
     "AntiLog (10 ^ -x) to find concentration (M)"
    ],
    [
     603,
     "Examples of Finding Concentrations"
    ]
   ]
  },
  {
   "id": "tGqiUbBxqec",
   "title": "Acid-Base Equilibria (Ka):  Strength of Acids and Bases",
   "playlist": null,
   "duration": 1581,
   "moments": [
    [
     0,
     "Strong and Weak Electrolytes!"
    ],
    [
     140,
     "Acid-Base Equilibria (Ka)"
    ],
    [
     272,
     "How to write a Ka Expression"
    ],
    [
     466,
     "Example of Ka Expression with HCl and HF"
    ],
    [
     640,
     "di- and tri-protic acids (Ka1, Ka2, Ka3)"
    ],
    [
     805,
     "Autoionization of Water (Kw)"
    ],
    [
     976,
     "Amphoteric Molecules"
    ],
    [
     1051,
     "Kw= 1.0x10^-14"
    ],
    [
     1184,
     "Neutral Solutions Derived"
    ],
    [
     1293,
     "Acidic, Basic, and Neutral Solutions"
    ],
    [
     1360,
     "Example of Finding characteristic of solution"
    ],
    [
     1471,
     "Memorize Strong Acids and Bases"
    ]
   ]
  },
  {
   "id": "-UrwKIGAj08",
   "title": "Introduction to Buffers! Resist the pH! What are they? How do they work? Buffer capacity Explained!",
   "playlist": null,
   "duration": 1433,
   "moments": [
    [
     0,
     "What is an Acid-Base Buffer?"
    ],
    [
     152,
     "How do they work?"
    ],
    [
     350,
     "What are they made of?"
    ],
    [
     481,
     "Example: Choosing the Right components of a Buffer"
    ],
    [
     660,
     "Example 2: Choosing a Weak acid and salt of conjugate base"
    ],
    [
     774,
     "Buffer Capacity! Maintain pH within 1"
    ],
    [
     1020,
     "Using the Henderson-Hasselbalch Equation Example"
    ],
    [
     1303,
     "Final Overview of the topic for Biology"
    ]
   ]
  },
  {
   "id": "qatdA_ALnx8",
   "title": "Exploring Chemical Equilibrium: Understanding the Basics behind Reaction Rates and Collision Theory",
   "playlist": null,
   "duration": 1171,
   "moments": [
    [
     0,
     "What is Equilibrium"
    ],
    [
     130,
     "Basics behind Collision Theory"
    ],
    [
     256,
     "What is a Potential Energy Surface (Activation Energy)"
    ],
    [
     402,
     "Real World Application: Electric Cars"
    ],
    [
     490,
     "Example of Writing K Expression (Product over Reactant)"
    ],
    [
     683,
     "IMPORTANT: RATES MUST BE EQUAL for EQUILIBRIUM"
    ],
    [
     854,
     "Science Demonstration"
    ]
   ]
  },
  {
   "id": "-ie15qDdHjE",
   "title": "Chemical Equilibrium: How to Write Equilibrium Expressions (Kc and Keq)",
   "playlist": null,
   "duration": 905,
   "moments": [
    [
     0,
     "Introduction to Chemical Equilibria"
    ],
    [
     112,
     "Chemical Demonstration"
    ],
    [
     236,
     "The Equilibrium Constant, K"
    ],
    [
     472,
     "Rules Behind K"
    ],
    [
     505,
     "Tricky Question 1"
    ],
    [
     596,
     "Tricky Question 2"
    ],
    [
     725,
     "Tricky Question 3 and Summary"
    ]
   ]
  },
  {
   "id": "JMRz9TRVUQg",
   "title": "Understanding Le Chatelier's Principle: Predicting Chemical Equilibrium Shifts",
   "playlist": null,
   "duration": 1847,
   "moments": [
    [
     0,
     "Le Chateliers Principle: Stress!"
    ],
    [
     82,
     "Real World Examples"
    ],
    [
     246,
     "5 Factors: concentration, temperature, pressure, volume, catalysts"
    ],
    [
     304,
     "Adding Concentration = Move Away"
    ],
    [
     427,
     "Taking Concentration = Move Towards"
    ],
    [
     497,
     "Example 3 Concentration"
    ],
    [
     560,
     "Adding a Common Ion to Solution"
    ],
    [
     719,
     "Temperature! Exothermic and Endothermic"
    ],
    [
     922,
     "Example of Temperature with real reaction"
    ],
    [
     992,
     "Pressure Change"
    ],
    [
     1278,
     "Explanation behind Pressure and Volume Changes"
    ],
    [
     1409,
     "Volume Changes briefly Explained"
    ],
    [
     1495,
     "Catalysts and Biological Enzymes"
    ],
    [
     1635,
     "Real world explanation and Summary"
    ]
   ]
  },
  {
   "id": "ZojNOgXleJA",
   "title": "Let's Practice Equilibrium Together! Le Chatelier, Equilibrium Expressions  and Shifts!",
   "playlist": null,
   "duration": 1809,
   "moments": [
    [
     0,
     "Putting it All Together"
    ],
    [
     145,
     "K=Products over Reactants"
    ],
    [
     248,
     "Subscripts of K"
    ],
    [
     380,
     "Le Chatelier's principle"
    ],
    [
     510,
     "Practice Problem 1: Write the Keq Expression, and 4 in one"
    ],
    [
     731,
     "Practice Problem 2: Expressions for Heterogenous Equilibrium"
    ],
    [
     986,
     "Practice Problem 3: Le Chatelier's Predicting Shifts"
    ],
    [
     1238,
     "Practice Problem 4: Finding Concentration"
    ],
    [
     1449,
     "Practice Problem 5: Write the Solubility Product Ksp"
    ],
    [
     1629,
     "Practice Problem 6: Write Acid Dissociation Consent, Ka"
    ]
   ]
  },
  {
   "id": "WDBiyaeivFY",
   "title": "Introduction to Nuclear Chemistry: Alpha particles, Beta particles, positrons, and gamma rays",
   "playlist": null,
   "duration": 1061,
   "moments": [
    [
     0,
     "Introduction to Nuclear Chemistry"
    ],
    [
     84,
     "What is Radioactivity"
    ],
    [
     184,
     "Types of Radiation"
    ],
    [
     345,
     "How to Balance Nuclear Equations"
    ],
    [
     553,
     "Alpha Decay of Am-241"
    ],
    [
     655,
     "Beta Decay of K-42"
    ],
    [
     742,
     "Electron Capture of K-42"
    ],
    [
     795,
     "Gamma Radiation Explained"
    ],
    [
     855,
     "Positron Emission Example"
    ],
    [
     936,
     "Proton Decaying into Neutron"
    ]
   ]
  },
  {
   "id": "tjAebD_t8PA",
   "title": "Introductory Half Life Nuclear Chemistry with Step by Step Examples! Quick Tutorial!",
   "playlist": null,
   "duration": 748,
   "moments": [
    [
     0,
     "Introduction to Half-Life and RadioActive Decay"
    ],
    [
     136,
     "Examples of Half Life Time Frame and Radioisotopes"
    ],
    [
     201,
     "Step--by-Step: How Long does it Take to Decay"
    ],
    [
     340,
     "Example: How much Sample is Left?"
    ],
    [
     454,
     "Using Only Percents to Find Half-Life"
    ],
    [
     554,
     "Find the Half-Life"
    ],
    [
     672,
     "Final Thoughts about Half-Life"
    ]
   ]
  },
  {
   "id": "g--JowvBqM8",
   "title": "Radiant Realms: Navigating Nuclear Chemistry's X-Rays, Gamma Rays, Alpha, Beta, Positron Particles!",
   "playlist": null,
   "duration": 2075,
   "moments": [
    [
     0,
     "Radiation in health science"
    ],
    [
     45,
     "History: X-rays and Marie Curie"
    ],
    [
     219,
     "Radioactive decay and unstable nuclei"
    ],
    [
     332,
     "Band of stability: neutron-to-proton ratio"
    ],
    [
     450,
     "Chemical vs. nuclear reactions"
    ],
    [
     552,
     "Balancing nuclear equations"
    ],
    [
     647,
     "Alpha decay"
    ],
    [
     724,
     "Beta decay"
    ],
    [
     795,
     "Electron capture"
    ],
    [
     863,
     "Positron emission"
    ],
    [
     958,
     "Gamma emission"
    ],
    [
     1007,
     "Penetrating vs. ionizing ability"
    ],
    [
     1212,
     "Radiation safety: the radium girls"
    ],
    [
     1383,
     "Detecting radiation"
    ],
    [
     1523,
     "Background radiation"
    ],
    [
     1657,
     "Uses: carbon dating and nuclear power"
    ],
    [
     1809,
     "Medical uses: radiation therapy and CT scans"
    ]
   ]
  },
  {
   "id": "bZHo3kHvGi0",
   "title": "Let's Practice Balancing Nuclear Decay Equations, Half Life, Fission, and Fusion",
   "playlist": null,
   "duration": 1895,
   "moments": [
    [
     0,
     "Practice Problem Series!"
    ],
    [
     60,
     "Balancing Nuclear Equations: Positrons"
    ],
    [
     200,
     "Balancing Nuclear Equations: Beta Decay"
    ],
    [
     268,
     "Write the Nuclear Equation: Alpha Decay"
    ],
    [
     440,
     "Multiple Decay Processes at Once"
    ],
    [
     655,
     "Bombardment Example"
    ],
    [
     778,
     "Bombardment Example Creating multiple products"
    ],
    [
     918,
     "part 1 of 2. Ga-68 Beta Decay"
    ],
    [
     1040,
     "part 2 of 2 Half-Life of Ga-68"
    ],
    [
     1222,
     "Using Curies (Ci) Tc-99 Count the Half-Life"
    ],
    [
     1431,
     "Nuclear Fission and Chain Reactions"
    ],
    [
     1649,
     "Nuclear Fusion: Power of the Sun"
    ],
    [
     1774,
     "Example of Fission vs Fusion"
    ]
   ]
  },
  {
   "id": "NYbTp0OEHCM",
   "title": "Let's Practice Chemistry Together! A Kahoot Review for the 1st Introductory Chemistry Exam!",
   "playlist": null,
   "duration": 7717,
   "moments": [
    [
     0,
     "Welcome!"
    ],
    [
     75,
     "Exam Details and Study Module"
    ],
    [
     180,
     "Scantron 95677 and Study Guide"
    ],
    [
     450,
     "What to Expect and Practice Exams"
    ],
    [
     1590,
     "Q1 Scientific Notation"
    ],
    [
     1770,
     "Q2: Measurement (Tick Marks)"
    ],
    [
     1943,
     "Q3: Exact vs Measured Numbers"
    ],
    [
     2049,
     "Q4: Dimensional Analysis with Explanation"
    ],
    [
     2530,
     "Q5: Periodic Properties"
    ],
    [
     2682,
     "Q6: Cubed Conversion with Explanation"
    ],
    [
     2901,
     "Q7: Cation vs Anion"
    ],
    [
     2937,
     "Q8 homo vs heterogenous mixture"
    ],
    [
     3162,
     "How to use Yellow Conversion Sheet"
    ],
    [
     3530,
     "Q9 Predictable Charges"
    ],
    [
     3745,
     "Q10 Periodic Table: Unknown Elements"
    ],
    [
     4013,
     "When to use Scientific Notation?"
    ],
    [
     4266,
     "HW4 Help: Name to Charges"
    ],
    [
     4684,
     "Q11 Pure Substance"
    ],
    [
     4833,
     "HW4 Help on Pure Substance vs mixture"
    ],
    [
     5067,
     "Q12 Swap-Drop Formula"
    ],
    [
     5210,
     "Q13 Proton Counting"
    ],
    [
     5229,
     "Q14 Family/Group Naming"
    ],
    [
     5267,
     "Q15 Valence and Lewis Dots"
    ],
    [
     5449,
     "Q16 proton, electron, neutron def"
    ],
    [
     5551,
     "Q17 Electron Configuration"
    ],
    [
     5653,
     "Q18 Valence Electrons"
    ],
    [
     5735,
     "Q19 Lewis Dot Structure of Carbon"
    ],
    [
     5860,
     "Q20 Density Conversion with Explanation"
    ],
    [
     6090,
     "Q21 Average Mass of Isotopes with Explanation"
    ],
    [
     6359,
     "Q22 Charge from Formula"
    ],
    [
     6452,
     "Q23 Displacement Method"
    ],
    [
     6804,
     "Q24 Ionic (Type I) Naming"
    ],
    [
     6865,
     "Q25 Ionic (Type II) formula"
    ],
    [
     7005,
     "Q26 Lewis Dot of Ions"
    ],
    [
     7243,
     "Q27 Memorizing Polyatomic"
    ],
    [
     7275,
     "Q28 Covalent Lewis Structure"
    ]
   ]
  },
  {
   "id": "PslRg4W-QDY",
   "title": "Lets Practice Chemistry Together! A Kahoot! Review for CHEM 3A Exam #2",
   "playlist": null,
   "duration": 6199,
   "moments": [
    [
     0,
     "Welcome!"
    ],
    [
     137,
     "Navigating Canvas"
    ],
    [
     215,
     "Exam Format"
    ],
    [
     474,
     "Handouts You Have and Will Need"
    ],
    [
     608,
     "VSEPR Theory"
    ],
    [
     714,
     "Know T43 Method"
    ],
    [
     905,
     "What to Study in Chapter 4"
    ],
    [
     1165,
     "What to Study in Chapter 5: Moles"
    ],
    [
     1383,
     "What to Study in Chapter 6: Lewis/IMF/Polarity"
    ],
    [
     1509,
     "What to Study in Chapter 7: Thermochemistry"
    ],
    [
     1699,
     "HOW DR. DAN WOULD STUDY!!!"
    ],
    [
     1884,
     "MyOpenMath Can be FOR PRACTICE"
    ],
    [
     2212,
     "Q1: Ionic Formulas"
    ],
    [
     2350,
     "Q2: Lewis Structures"
    ],
    [
     2420,
     "Q3: VSEPR and Resonance of CO3^2-"
    ],
    [
     2640,
     "Q4: Hydrogen Bonding"
    ],
    [
     2719,
     "Q5: Polarity"
    ],
    [
     2905,
     "Q6: VSEPR"
    ],
    [
     2995,
     "Q7: Dispersion"
    ],
    [
     3113,
     "Q8: Polar: Attractive Forces"
    ],
    [
     3281,
     "Q9: Nonpolar"
    ],
    [
     3441,
     "Q10: Counting Lone Pairs"
    ],
    [
     3586,
     "Q11: Predicting Polar Geometries"
    ],
    [
     3796,
     "Q12 Incorrect Lewis Structures"
    ],
    [
     3941,
     "Q13 Avogadros Number"
    ],
    [
     4084,
     "Q14 What is Molar Mass of P4O10"
    ],
    [
     4224,
     "Q15 Empirical Formula (Easy)"
    ],
    [
     4241,
     "Q16 Mass Percentage"
    ],
    [
     4419,
     "Q17 Empirical Formula from Percent"
    ],
    [
     4719,
     "Q18 Most Metal Atoms from Same Mass"
    ],
    [
     4850,
     "Q19 What is the phase"
    ],
    [
     4888,
     "Q20 Phase Changes"
    ],
    [
     4939,
     "Q21 Predicting Melting Point"
    ],
    [
     5001,
     "Q22 Using Molar Mass"
    ],
    [
     5117,
     "Q23 Phase Change"
    ],
    [
     5129,
     "Q24 q=mcdeltaT"
    ],
    [
     5278,
     "Q25 Ionic Binary Naming"
    ],
    [
     5392,
     "Q26: What is Specific Heat?"
    ],
    [
     5424,
     "Q27: Ionic Ternary: Polyatomics"
    ],
    [
     5431,
     "What Naming do You need on the Exam"
    ],
    [
     5502,
     "Q28: Formulas for IOnic Type II"
    ],
    [
     5571,
     "Q29: Naming Ionic Type II"
    ],
    [
     5672,
     "Q30 NCl3 Bonding"
    ],
    [
     5751,
     "Q31 Intermolecular Forces"
    ],
    [
     5758,
     "Q32 Molecular Shape of CCl4"
    ],
    [
     5788,
     "Q33 The bond in a diatomic molecule"
    ],
    [
     5845,
     "Q34 Choose the best Lewis Structure for OCl2"
    ],
    [
     5935,
     "Q35 Calculate Specific Heat"
    ],
    [
     6000,
     "Final Thoughts and Conclusions"
    ]
   ]
  },
  {
   "id": "6GcGBVTu3c8",
   "title": "Lets Practice Chemistry Together! A Kahoot! Review for CHEM 3A Exam #3",
   "playlist": null,
   "duration": 5694,
   "moments": [
    [
     0,
     "Welcome!"
    ],
    [
     100,
     "What to Study on this Exam and Format!"
    ],
    [
     1728,
     "Q1: Gases"
    ],
    [
     1800,
     "Q2: Pressure Conversion"
    ],
    [
     1931,
     "Q3: Combined Gas Law"
    ],
    [
     2125,
     "Q4: Molar Volume at STP"
    ],
    [
     2299,
     "Q5: Ideal Gas Law"
    ],
    [
     2567,
     "Q6: Partial Pressure"
    ],
    [
     2697,
     "Q7: Solution Chemistry"
    ],
    [
     2774,
     "Q8: Solubility Rules"
    ],
    [
     2934,
     "Q9: Dissociation of Ionic Compounds"
    ],
    [
     3000,
     "Q10: Intermolecular Forces"
    ],
    [
     3096,
     "Q11: Colligative Properties"
    ],
    [
     3311,
     "Q12 Molality"
    ],
    [
     3433,
     "Q13 Molarity"
    ],
    [
     3545,
     "Q14 Dilution C1V1=C2V2"
    ],
    [
     3750,
     "Q15 Chemical Reactions"
    ],
    [
     3768,
     "Q16 Reacting Chemical Equation"
    ],
    [
     3999,
     "Q17 Balancing Chemical Equation"
    ],
    [
     4106,
     "Q18 Balancing Chemical Equation 2"
    ],
    [
     4211,
     "Q19 Types of Reactions"
    ],
    [
     4327,
     "Q20 Oxidation Reduction"
    ],
    [
     4556,
     "Q21 Oxidation numbers"
    ],
    [
     4615,
     "Q22 Net ionic equations"
    ],
    [
     4816,
     "Q23 Stoichiometry: Mol to Mol Ratios"
    ],
    [
     4964,
     "Q24 Stoichiometry: Mass to Mass"
    ],
    [
     5235,
     "Q25 Limiting Reactant Problem"
    ],
    [
     5394,
     "Q26: Percent Yield"
    ],
    [
     5424,
     "Q27: Enthalpy of Reaction (Heat)"
    ],
    [
     5580,
     "Final Thoughts and Conclusions"
    ]
   ]
  },
  {
   "id": "e8MKqfkXo4k",
   "title": "CHEM 3A Final Exam Review: Part 1: What to Expect?",
   "playlist": null,
   "duration": 1339,
   "moments": [
    [
     0,
     "What is the ACS Standardized Exam?"
    ],
    [
     120,
     "Exam Format"
    ],
    [
     231,
     "60 Questions in 55 minutes!"
    ],
    [
     494,
     "What is Provided to you! Not much!?"
    ],
    [
     752,
     "FORMULAS YOU NEED TO MEMORIZE!"
    ],
    [
     957,
     "Recommended Polyatomics to Memorize"
    ],
    [
     1011,
     "How is it Graded?"
    ],
    [
     1255,
     "YOU CAN DO THIS!"
    ]
   ]
  },
  {
   "id": "EnO_abUy44Q",
   "title": "CHEM 3A Final Exam ACS Review: Part 2: What You NEED TO Study! Chapter by Chapter Analysis!",
   "playlist": null,
   "duration": 1839,
   "moments": [
    [
     0,
     "Part 2! What to Study in each Chapter!"
    ],
    [
     97,
     "Chapter 1: The Fundamentals"
    ],
    [
     230,
     "Chapter 2: Atomic Structure"
    ],
    [
     311,
     "Chapter 3: Light, Electrons, and the Periodic Table"
    ],
    [
     444,
     "Chapter 4: Compounds and Bonds"
    ],
    [
     515,
     "Chapter 5: Moles and Chemical Formulas"
    ],
    [
     596,
     "Chapter 6: Lewis Structures, Molecular Shapes, and Intermolecular Forces"
    ],
    [
     804,
     "Chapter 7: Solids, Liquids, and Phase Changes"
    ],
    [
     917,
     "Chapter 8: Gases"
    ],
    [
     1141,
     "Chapter 9: Solutions"
    ],
    [
     1379,
     "Chapter 10: Chemical Reactions"
    ],
    [
     1485,
     "Chapter 11: Stoichiometry"
    ],
    [
     1555,
     "Chapter 12: Acids and Bases"
    ],
    [
     1673,
     "Chapter 13: Equilibrium"
    ],
    [
     1746,
     "Chapter 14: Nuclear Chemistry"
    ]
   ]
  },
  {
   "id": "oV83y0awOow",
   "title": "CHEM 3A Final Exam Prep: Part 3: ACS General-Organic-Biochemistry Mock Test & Expert Strategies!",
   "playlist": null,
   "duration": 2808,
   "moments": [
    [
     0,
     "ACS Final Review Series Part 3"
    ],
    [
     135,
     "Mock ACS Exam Resources"
    ],
    [
     176,
     "Question 1-2 Sig Figs/Density"
    ],
    [
     314,
     "Question 3-4 States of Matter"
    ],
    [
     448,
     "Question 5-8 Periodic Table and Electrons"
    ],
    [
     808,
     "Question 9 Naming"
    ],
    [
     867,
     "Question 10-12 Geometry and Forces"
    ],
    [
     1150,
     "Question 13 Gases"
    ],
    [
     1208,
     "Question 14 Balancing Reactions"
    ],
    [
     1261,
     "Question 15: Net Ionic Equations"
    ],
    [
     1337,
     "Question 16-18 Stoichiometry, Moles Molar Mass"
    ],
    [
     1592,
     "Question 19-20: Equilibrium"
    ],
    [
     1736,
     "Question 21: Specific Heat (q=mcT)"
    ],
    [
     1823,
     "Question 22: Partial Pressures"
    ],
    [
     2027,
     "Question 23-24: Solutions and Molarity"
    ],
    [
     2259,
     "Question 25-26: pH, acids and bases"
    ],
    [
     2364,
     "Question 27: (w/v) % solutions"
    ],
    [
     2432,
     "Question 28: Nuclear Reactions"
    ],
    [
     2504,
     "Question 29: Half Life"
    ],
    [
     2564,
     "Last one: Limiting Reactants"
    ],
    [
     2754,
     "Final Thoughts"
    ]
   ]
  },
  {
   "id": "8kCMJML2hrg",
   "title": "Acing Your CHEM 3A Laboratory Practical: Part 1 of Dr. Dans' Guide to Success!",
   "playlist": null,
   "duration": 1057,
   "moments": [
    [
     0,
     "How to Prepare for the Lab Practical"
    ],
    [
     75,
     "What to Expect when you walk in"
    ],
    [
     160,
     "Wear your PPE!!!!!"
    ],
    [
     245,
     "Assigned a Station!"
    ],
    [
     400,
     "How the Practical Works"
    ],
    [
     619,
     "What do we test on during the Practical?"
    ],
    [
     1020,
     "Check out Part 2 Goes through Each Lab."
    ]
   ]
  },
  {
   "id": "bizYea5i82k",
   "title": "Acing Your CHEM 3A Laboratory Practical: Part 2 In-Depth Review & Key Concepts of Each Experiment!",
   "playlist": null,
   "duration": 2625,
   "moments": [
    [
     0,
     "Introduction to Part 2:"
    ],
    [
     116,
     "Exp 4a: Making Measurements"
    ],
    [
     370,
     "Example of Displacement Method"
    ],
    [
     540,
     "Exp 2a: Electrons in Atoms"
    ],
    [
     671,
     "Exp 5a: Empirical Formulas"
    ],
    [
     894,
     "Exp 6a: Molecular Modeling with Examples"
    ],
    [
     1114,
     "Exp 7a: Calorimetry"
    ],
    [
     1270,
     "Specific Heat Example"
    ],
    [
     1379,
     "Exp 11b: Determination of the Gas Constant, R"
    ],
    [
     1582,
     "Exp 9a Standard Curve Solution Scheme"
    ],
    [
     1731,
     "Using a Graph to Determine Molarity"
    ],
    [
     1862,
     "Exp 10a: Types of Reactions"
    ],
    [
     1965,
     "How to Write a Net Ionic Equation Example"
    ],
    [
     2186,
     "Exp 12a: pH of Household Items"
    ],
    [
     2308,
     "Exp 12b: Determination of Citric Acid in Soda"
    ]
   ]
  },
  {
   "id": "NoEGwwWuNmg",
   "title": "Molecular Orbital Theory Basics! Part 1 What is MO Theory? (Lecture)",
   "playlist": null,
   "duration": 1178,
   "moments": [
    [
     0,
     "What MO theory is"
    ],
    [
     73,
     "Why we need it: liquid O₂ is magnetic"
    ],
    [
     276,
     "Review: hybridization and localized electrons"
    ],
    [
     370,
     "Delocalized electrons and molecular orbitals"
    ],
    [
     579,
     "Combining orbitals in and out of phase"
    ],
    [
     693,
     "Bonding vs. antibonding orbitals"
    ],
    [
     826,
     "Sigma and pi from p orbitals"
    ],
    [
     929,
     "Practice: sigma or pi?"
    ],
    [
     1132,
     "Next up: filling MO diagrams"
    ]
   ]
  },
  {
   "id": "gSKpPWYVnTU",
   "title": "Organic Chemistry: An Introduction (Part 1)",
   "playlist": null,
   "duration": 1001,
   "moments": [
    [
     0,
     "Chemistry of Carbon"
    ],
    [
     83,
     "Bonding Trends of C, N, O, F"
    ],
    [
     167,
     "4 Ways you Will See Molecules (propane)"
    ],
    [
     435,
     "Example of 4 Ways to See Butane"
    ],
    [
     600,
     "3 Types of Hydrocarbons"
    ],
    [
     717,
     "The Parent Chain (Longest Carbon Chain)"
    ],
    [
     827,
     "Branches or Substituents"
    ]
   ]
  },
  {
   "id": "xbsGe976lZ4",
   "title": "Organic Chemistry: An Introduction (Part 2)",
   "playlist": null,
   "duration": 1195,
   "moments": [
    [
     0,
     "What is a Functional Group?"
    ],
    [
     61,
     "What is R and X?"
    ],
    [
     133,
     "Alkenes"
    ],
    [
     185,
     "Alkynes"
    ],
    [
     235,
     "Alkyl-halides"
    ],
    [
     278,
     "Alcohols"
    ],
    [
     319,
     "Ethers"
    ],
    [
     383,
     "Thiols"
    ],
    [
     422,
     "Ketones"
    ],
    [
     480,
     "Aldehydes"
    ],
    [
     539,
     "Carboxylic Acids"
    ],
    [
     600,
     "Esters"
    ],
    [
     643,
     "Amines and Amides"
    ],
    [
     780,
     "Phenyl Groups"
    ],
    [
     835,
     "Common Exam or HW Problem 1"
    ],
    [
     943,
     "Common Exam or HW Problem 2"
    ],
    [
     1051,
     "Common Exam or HW Problem 3"
    ]
   ]
  },
  {
   "id": "9lxWINhQtUc",
   "title": "Naming Alkanes with Branches",
   "playlist": null,
   "duration": 916,
   "moments": [
    [
     0,
     "Common Alkane Branches"
    ],
    [
     146,
     "How To Guide to Naming Branched Alkanes"
    ],
    [
     213,
     "Identifying the Longest Carbon Chain for Molecules"
    ],
    [
     364,
     "di, tri, tetra prefixes (multiple of the same branch)"
    ],
    [
     541,
     "Alphabetize Different Substituents"
    ],
    [
     733,
     "Check Every Angle for Longest Chains"
    ],
    [
     866,
     "Final Conclusions"
    ]
   ]
  },
  {
   "id": "JbkiO-RLx6A",
   "title": "Practice Problem Series for Equilibrium (Keq, Ka)",
   "playlist": null,
   "duration": 1170,
   "moments": [
    [
     0,
     "Introduction to Types of Equilibrium Problems"
    ],
    [
     44,
     "Types of Problems we will Cover"
    ],
    [
     141,
     "1st Practice Problem: Calculate Keq"
    ],
    [
     392,
     "2nd Practice Problem: Solubility Products (Ksp)"
    ],
    [
     652,
     "General Chemistry II Example of Ksp"
    ],
    [
     825,
     "Last Practice Problem: Finding Concentration of [H3O+] using Ka"
    ],
    [
     1075,
     "Last Practice Problem Continued: Finding pH"
    ]
   ]
  },
  {
   "id": "OxLTA0CZrd4",
   "title": "Naming Alkanes with Propyl & Butyl Isomers",
   "playlist": null,
   "duration": 742,
   "moments": [
    [
     0,
     "Introduction"
    ],
    [
     30,
     "Structure of Propyl Isomers"
    ],
    [
     140,
     "Example of Naming Iso-propyl Alkane"
    ],
    [
     202,
     "Structure of Butyl Isomers"
    ],
    [
     281,
     "Iso, Sec, tert butyl substituents"
    ],
    [
     390,
     "Example of Naming Branched Straight Chain Alkanes"
    ],
    [
     500,
     "Example of Cyclic Alkane Naming"
    ],
    [
     571,
     "Naming Multiple Different Branches"
    ],
    [
     705,
     "Final Thoughts"
    ]
   ]
  },
  {
   "id": "kEkvxf6e-Ro",
   "title": "Tips and Tricks on Drawing Isomers: Finding the 18 Isomers of Octane (C8H18)",
   "playlist": null,
   "duration": 831,
   "moments": [
    [
     0,
     "Introduction to Constitutional Isomers"
    ],
    [
     40,
     "Understanding the Importance of Isomers"
    ],
    [
     78,
     "Step-by-Step Guide to Drawing Isomers"
    ],
    [
     161,
     "Creating Methyl Branches"
    ],
    [
     264,
     "Avoiding Duplicates and Common Mistakes"
    ],
    [
     334,
     "Exploring More Complex Isomers"
    ],
    [
     467,
     "Listing All Possible Isomers"
    ],
    [
     808,
     "Final Thoughts and Conclusion"
    ]
   ]
  },
  {
   "id": "JutTTWvB2wQ",
   "title": "Identifying and Naming Cis and Trans Alkenes",
   "playlist": null,
   "duration": 768,
   "moments": [
    [
     0,
     "What makes alkenes special?"
    ],
    [
     35,
     "Draw your train tracks!"
    ],
    [
     226,
     "Name and Identify the following alkenes"
    ],
    [
     320,
     "Practicing cis/trans halo alkenes"
    ],
    [
     390,
     "When are there NO Cis/Trans alkenes"
    ],
    [
     440,
     "Skeletal formulas: COUNT YOUR HYDROGENS"
    ],
    [
     515,
     "Cis/Trans is not designed for all structures (E/Z) is sometimes better"
    ],
    [
     645,
     "What do Cis/Trans skeletal structures look like"
    ]
   ]
  },
  {
   "id": "b4DBut72xEI",
   "title": "Drawing Cis and Trans Alkenes",
   "playlist": null,
   "duration": 1054,
   "moments": [
    [
     0,
     "Alkenes are Rigid and Don't Rotate"
    ],
    [
     40,
     "Important to show Bond Connectivity"
    ],
    [
     71,
     "Draw trans-3-hexene as complete structure"
    ],
    [
     308,
     "Draw trans-3-hexene as condensed formula"
    ],
    [
     389,
     "Draw trans-3-hexene as skeletal formula"
    ],
    [
     443,
     "Draw cis-5-t-butyl-2-octene as an expanded structure"
    ],
    [
     623,
     "Draw cis-5-t-butyl-2-octene as a condensed formula"
    ],
    [
     709,
     "drawn as cis geometric structure"
    ],
    [
     784,
     "Cis Cyclic Example for condensed structure"
    ],
    [
     942,
     "Skeletal structure of cyclic alkene"
    ]
   ]
  },
  {
   "id": "Dcun-l5jM9w",
   "title": "Addition Reactions of Alkenes and Markovnikov's Rule",
   "playlist": null,
   "duration": 1239,
   "moments": [
    [
     0,
     "Addition Reactions: Open the Cabinet Door"
    ],
    [
     125,
     "4 Examples of Hydrogenation Reactions"
    ],
    [
     317,
     "4 Examples of Halogenation Reactions"
    ],
    [
     528,
     "Issue with Hydrohalogenation"
    ],
    [
     613,
     "Markovnikov Rule Explained"
    ],
    [
     793,
     "Another Example of Hydrohalogenation"
    ],
    [
     923,
     "Hydration Reactions: Making Alcohols"
    ],
    [
     1068,
     "Staying Hydrated: Last two examples"
    ]
   ]
  },
  {
   "id": "nN-RMEEbjLI",
   "title": "How to Name Ethers in 3 Easy Steps! Using IUPAC and Common Naming",
   "playlist": null,
   "duration": 707,
   "moments": [
    [
     0,
     "Introduction to Naming Ethers"
    ],
    [
     13,
     "Understanding Ethers: Structure and Geometry"
    ],
    [
     67,
     "IUPAC Naming System for Ethers"
    ],
    [
     226,
     "Practice Problems: IUPAC Naming"
    ],
    [
     404,
     "Common Naming System for Ethers"
    ],
    [
     510,
     "Practice Problems: Common Naming"
    ],
    [
     618,
     "Comparing IUPAC and Common Naming"
    ],
    [
     678,
     "Conclusion and Study Tips"
    ]
   ]
  },
  {
   "id": "l3Sb_GWBano",
   "title": "Dehydration Reactions of Alcohols and Zaitsev's Rule",
   "playlist": null,
   "duration": 626,
   "moments": [
    [
     0,
     "What is a Dehydration Reaction?"
    ],
    [
     112,
     "Example of a Dehydration Reaction"
    ],
    [
     243,
     "Zaitsev Rule: Predator vs Prey"
    ],
    [
     285,
     "Example Revisited: Picking Major Product"
    ],
    [
     351,
     "Second Example of Dehydration"
    ]
   ]
  },
  {
   "id": "veiUgkx_Dlc",
   "title": "Oxidation of Alcohols",
   "playlist": null,
   "duration": 567,
   "moments": [
    [
     0,
     "Oxidation and Oxidizing Agents"
    ],
    [
     87,
     "Classifying our Alcohols"
    ],
    [
     197,
     "Primary Alcohol to an Aldehyde"
    ],
    [
     300,
     "It keeps going...Aldehyde to Carboxylic Acid Oxidation"
    ],
    [
     352,
     "Secondary Alcohol to Ketone"
    ],
    [
     394,
     "Tertiary Alcohol is No Reaction"
    ],
    [
     431,
     "Patterns, Tips, and Tricks for Oxidation"
    ]
   ]
  },
  {
   "id": "K0oEXP7JBZU",
   "title": "Reduction Reactions of Aldehydes and Ketones",
   "playlist": null,
   "duration": 681,
   "moments": [
    [
     0,
     "What is Reduction?"
    ],
    [
     77,
     "Basic Mechanism of the Reaction"
    ],
    [
     185,
     "Ketone and Aldehyde Reduction"
    ],
    [
     298,
     "Predict the Products (exam style)"
    ],
    [
     463,
     "Third Example, does it react?"
    ],
    [
     510,
     "Combining Concepts from Oxidation"
    ],
    [
     570,
     "Final Thoughts about the Reaction"
    ]
   ]
  },
  {
   "id": "1KPqZ2pp9bg",
   "title": "Formation of Hemiacetals and acetals (Introductory Organic Chemistry)",
   "playlist": null,
   "duration": 713,
   "moments": [
    [
     0,
     "Introduction to the Reaction"
    ],
    [
     32,
     "Step 1: Starts with Carbonyl and Alcohol"
    ],
    [
     180,
     "Step 2: Break 2 Bonds Form 2 Bonds"
    ],
    [
     260,
     "Step 3: Creates Hemiacetal"
    ],
    [
     335,
     "Step 4: Condensation Reaction to Acetal"
    ],
    [
     480,
     "Review and Conclusion"
    ],
    [
     650,
     "Final tips (Acetal or Ketal)"
    ]
   ]
  },
  {
   "id": "whVLjQhx3FI",
   "title": "Cyclic Acetals and Ketals: Step by Step Reaction for Introductory Organic Chemistry",
   "playlist": null,
   "duration": 980,
   "moments": [
    [
     0,
     "introduction to hemiacetals and hemiketals"
    ],
    [
     100,
     "1st Step: Counting The members of your Heterocyclic Ring"
    ],
    [
     172,
     "2nd Step: Line up your C=O and O-H functional Groups"
    ],
    [
     330,
     "3rd Step: Break 2 Bonds, Form 2 Bonds Creating Hemiacetal"
    ],
    [
     549,
     "4th Step: Add another alcohol through Condensation Creating Acetal"
    ],
    [
     721,
     "Example of Creation of a Hemiketal Cyclic Structure"
    ]
   ]
  },
  {
   "id": "4Z7_TvNmeR4",
   "title": "Chirality: Tips and Tricks to Finding Chiral Carbons for Organic Chemistry",
   "playlist": null,
   "duration": 1374,
   "moments": [
    [
     0,
     "How to Find a Chiral Carbon?"
    ],
    [
     115,
     "Example of Finding Four Unique Groups"
    ],
    [
     346,
     "Five Examples starting with Achiral Example"
    ],
    [
     498,
     "Second Question: Identify Chiral Carbons"
    ],
    [
     597,
     "Third Example of Cyclohexene Ring"
    ],
    [
     781,
     "Fourth Example of Symmetric Ring"
    ],
    [
     858,
     "Fifth Example of Biochemical"
    ],
    [
     978,
     "Tips and Tricks for Quick Chirality Help"
    ],
    [
     1121,
     "Pharmaceutical Chemicals"
    ]
   ]
  },
  {
   "id": "RudBXy5lTuU",
   "title": "Introduction to Chirality, Enantiomers, and Diastereomers in Organic Chemistry",
   "playlist": null,
   "duration": 1264,
   "moments": [
    [
     0,
     "What is Chirality?"
    ],
    [
     179,
     "How to Find Chiral Carbons"
    ],
    [
     340,
     "Achiral Definition"
    ],
    [
     412,
     "Looking at Examples with Models"
    ],
    [
     658,
     "Example #1 #Enantiomers or Identical"
    ],
    [
     837,
     "Example 2: Enantiomers or Identical"
    ],
    [
     967,
     "What are #Diastereomers?"
    ],
    [
     1066,
     "The Trick to identifying Diastereomers"
    ]
   ]
  },
  {
   "id": "2pwJ5G0uOtA",
   "title": "How to Make Esters through Esterification",
   "playlist": null,
   "duration": 689,
   "moments": [
    [
     0,
     "Condensation or Removing Water!"
    ],
    [
     52,
     "First example of Esterification"
    ],
    [
     193,
     "Esterification Example Carboxylic Acid plus Alcohol"
    ],
    [
     354,
     "Exam Style Question: Predict the Products"
    ],
    [
     458,
     "Making Aspirin Example"
    ],
    [
     578,
     "Last Example and Summary"
    ]
   ]
  },
  {
   "id": "vfSSUIcgzTY",
   "title": "Hydrolysis of Esters",
   "playlist": null,
   "duration": 1068,
   "moments": [
    [
     0,
     "Hydrolysis \"to cut with water\""
    ],
    [
     101,
     "1st Type Acid Hydrolysis"
    ],
    [
     250,
     "Two examples of Acid Hydrolysis"
    ],
    [
     430,
     "2nd Type Base Hydrolysis (Saponification)"
    ],
    [
     520,
     "Look at it like \"trading positives\""
    ],
    [
     721,
     "1st Example of Saponification"
    ],
    [
     891,
     "2nd Example of Saponification"
    ],
    [
     988,
     "Summary of Ideas"
    ]
   ]
  },
  {
   "id": "HU4KHyptdVA",
   "title": "Hydrolysis Reactions of Amides with Acids and Bases! Explained in 2 Steps!",
   "playlist": null,
   "duration": 1145,
   "moments": [
    [
     0,
     "Introduction to Hydrolysis in 2 Steps"
    ],
    [
     55,
     "Step 1: Break the Amide into Carboxylic Acid and Amide"
    ],
    [
     210,
     "Step 2: Acid Base Neutralization Explained"
    ],
    [
     475,
     "Base Hydrolysis Example 1"
    ],
    [
     690,
     "Acid Hydrolysis Example 1"
    ],
    [
     770,
     "2nd example of Acid Hydrolysis"
    ],
    [
     906,
     "2nd Example of Base Hydrolysis"
    ],
    [
     991,
     "Summary and others ways to look at it"
    ]
   ]
  },
  {
   "id": "417CUTR3H1E",
   "title": "Carbohydrate Basics: Classifying Aldoses and Ketoses for Beginners",
   "playlist": null,
   "duration": 467,
   "moments": [
    [
     0,
     "What is an Aldose and a Ketose?"
    ],
    [
     64,
     "Carbohydrates, specifically MonoSaccharides Explained."
    ],
    [
     108,
     "Step 1: Identify the Functional Group (Aldose or Ketose)"
    ],
    [
     172,
     "Step 2: Count your Carbons (Give the Carbonyl the lowest number)"
    ],
    [
     207,
     "Step 1+2: Putting it All Together"
    ],
    [
     224,
     "Example of using Steps"
    ],
    [
     283,
     "Practice Problems Identifying 4 Carbohydrates"
    ]
   ]
  },
  {
   "id": "5L0AmyTCyi4",
   "title": "How to Draw Haworth Projections of L and D Glucose from Fischer Projections",
   "playlist": null,
   "duration": 1049,
   "moments": [
    [
     0,
     "Introduction to Carbohydrates"
    ],
    [
     36,
     "Step 1: Draw the Enantiomer of your Fischer Projection"
    ],
    [
     172,
     "Step 2: Rotation Structure Clockwise 90 degrees for Top/Bottom"
    ],
    [
     274,
     "Step 3: Determine Ring Size (5 or 6 Carbons)"
    ],
    [
     447,
     "Step 4: Build your projection, place top and bottom, and CH2OH (L or D)"
    ],
    [
     741,
     "Step 5: Alpha or Beta? Anomers Explained!"
    ],
    [
     878,
     "Final Haworth Projections labeled and shown"
    ]
   ]
  },
  {
   "id": "xMjXa2mliZA",
   "title": "How to Draw a Haworth Projection (Ketose Edition)",
   "playlist": null,
   "duration": 459,
   "moments": [
    [
     0,
     "How to Guide for Drawing Fructose as Haworth Projections"
    ],
    [
     60,
     "Step 1: Determine Size of Ring (5 or 6?)"
    ],
    [
     115,
     "Step 2: Rotate 90 degrees to Label Top and Bottom"
    ],
    [
     175,
     "Step 3: Determine if CH2OH is up or down"
    ],
    [
     200,
     "Step 4: Draw your five member or six member ring"
    ],
    [
     280,
     "Step 5: Fill in your remaining pieces"
    ],
    [
     360,
     "Drawing both alpha and beta anomeric versions of ketose"
    ]
   ]
  },
  {
   "id": "fBVx-i_Ehmc",
   "title": "Tips and Tricks for Converting Haworth to Fischer Projections",
   "playlist": null,
   "duration": 941,
   "moments": [
    [
     0,
     "Opening the Ring: Haworth to Fischer (Glucose Example)"
    ],
    [
     82,
     "Step 1: Number the Carbon (Anomeric is the higest priority)"
    ],
    [
     245,
     "Step 2: Draw the Fischer Projection Backbone"
    ],
    [
     377,
     "Step 3: PRO TIP: Draw a line down the bolded part of the Ring"
    ],
    [
     508,
     "Step 4: Name the Monosaccharide!"
    ],
    [
     608,
     "Example: Draw the Fischer Projection"
    ],
    [
     856,
     "Draw the Enantiomer and its Fructose!"
    ]
   ]
  },
  {
   "id": "ckrRl0L3sr4",
   "title": "Carbohydrates: How to Draw Fischer to Haworth Projections using Mannose",
   "playlist": null,
   "duration": 1033,
   "moments": [
    [
     0,
     "Fischer Projections show Chirality"
    ],
    [
     70,
     "Step 1: Rotate Structure 90 degrees clockwise"
    ],
    [
     170,
     "Step 2: Aldehyde bonds to last chiral OH"
    ],
    [
     375,
     "EASY WAY: GOAL is to create 6 or 5 member Ring! STABLE"
    ],
    [
     505,
     "Mutarotation"
    ],
    [
     620,
     "Anomeric Carbon"
    ],
    [
     740,
     "Two types of Anomeric Carbons (Alpha and Beta)"
    ],
    [
     852,
     "Ultimate Summary and How to Guide"
    ]
   ]
  },
  {
   "id": "pwyW-X99GI8",
   "title": "Oxidation and Reduction of Carbohydrates",
   "playlist": null,
   "duration": 644,
   "moments": [
    [
     0,
     "A look into simple sugars."
    ],
    [
     42,
     "Isomerization: All Monosaccharides can be oxidized!"
    ],
    [
     111,
     "Reduction of a Galactose (Sugar Alcohol)"
    ],
    [
     266,
     "Weak oxidation of Galactose (Sugar Acid)"
    ],
    [
     369,
     "Strong Oxidation of Carbohydrate"
    ],
    [
     494,
     "Enzyme Oxidation of Carbohydrate (Metabolism)"
    ]
   ]
  },
  {
   "id": "BQwU9Z7myeg",
   "title": "Lipids: Formation of Triacylglycerides (Condensation)",
   "playlist": null,
   "duration": 314,
   "moments": [
    [
     0,
     "Introduction to Lipids"
    ],
    [
     24,
     "Condensation Reaction"
    ],
    [
     156,
     "Practice Problem Drawing the Reaction of glyceryl triplemitoleate"
    ]
   ]
  },
  {
   "id": "Heg74N-mZms",
   "title": "Lipids: Hydrolysis of Triacylglycerides",
   "playlist": null,
   "duration": 290,
   "moments": [
    [
     0,
     "Introduction to Breaking Down Fats"
    ],
    [
     98,
     "Basics of a Hydrolysis Reaction (Acidic)"
    ],
    [
     129,
     "Example of Hydrolysis of Glyceryl tripalmitate"
    ]
   ]
  },
  {
   "id": "M7VkdbGkPXY",
   "title": "Lipids: Hydrogenation of Unsaturated Fats",
   "playlist": null,
   "duration": 372,
   "moments": [
    [
     0,
     "What is Hydrogenation of Unsaturated Fats?"
    ],
    [
     98,
     "Addition Reaction! \"Open the Doors\""
    ],
    [
     128,
     "Example of Hydrogenation Reaction"
    ],
    [
     228,
     "Condensing the Structure (Simplifying it)"
    ]
   ]
  },
  {
   "id": "gO3YPk_2lTE",
   "title": "Lipids: Saponification of Triacylglycerides",
   "playlist": null,
   "duration": 325,
   "moments": [
    [
     0,
     "Introduction to Soap Making and the Reaction"
    ],
    [
     141,
     "Example of Saponification"
    ],
    [
     220,
     "Creating Salts of Fatty Acids"
    ]
   ]
  },
  {
   "id": "Y_bXmJDoANI",
   "title": "Drawing Zwitterions and Amino Acids Made Simple: Tips & Tricks",
   "playlist": null,
   "duration": 874,
   "moments": [
    [
     0,
     "What is a Zwitterion and How to draw it!"
    ],
    [
     216,
     "Tips and Tricks behind Acidic and Basic pH's"
    ],
    [
     323,
     "Example of a hydrophobic/hydrophilic Amino Acid at Various pH's"
    ],
    [
     523,
     "Basic Amino Acid (Lysine) at Various pH"
    ],
    [
     772,
     "Acidic Amino Acid (Aspartic Acid) at various pH"
    ]
   ]
  },
  {
   "id": "ec1npXqFdDM",
   "title": "Understanding Protein Structure: Primary, Secondary, Tertiary, and Quaternary",
   "playlist": null,
   "duration": 1419,
   "moments": [
    [
     0,
     "Protein Structure"
    ],
    [
     55,
     "Primary: Amino Acid Sequence"
    ],
    [
     225,
     "Types of Amino Acids"
    ],
    [
     377,
     "Secondary: Intramolecular H-Bonding"
    ],
    [
     500,
     "Alpha Helix and Beta Sheets"
    ],
    [
     611,
     "Tertiary Structure: Spatial Structure"
    ],
    [
     730,
     "Hydrophobic/Hydrophilic Interaction"
    ],
    [
     851,
     "H-Bonding between R group"
    ],
    [
     951,
     "Salt Bridges/Ionic Interactions"
    ],
    [
     1120,
     "Disulfide Linkage between Cysteine"
    ],
    [
     1199,
     "Hydrophilic Interaction with Water Residue"
    ],
    [
     1275,
     "Quaternary Structures"
    ]
   ]
  },
  {
   "id": "T8Uxtqoi1-8",
   "title": "Conjugate Acid-Base Pairs Examples Explained",
   "playlist": null,
   "duration": 1035,
   "moments": [
    [
     0,
     "Introduction to Acid-Base Equilibrium"
    ],
    [
     210,
     "Intro to Conjugate Acid Base Pairs"
    ],
    [
     343,
     "Example Explained"
    ],
    [
     434,
     "Differs by a Single Proton"
    ],
    [
     467,
     "Example Ammonia (NH3) and Water"
    ],
    [
     588,
     "H2PO4- and NH3 Example"
    ],
    [
     670,
     "HClO and CH3NH2 Example"
    ],
    [
     765,
     "Determine the Conjugate Acid or Base from the following"
    ],
    [
     976,
     "Summary of Everything"
    ]
   ]
  },
  {
   "id": "qPM-C3V0l80",
   "title": "Introduction to Heat and Energy (Mini Lecture)",
   "duration": 1734,
   "moments": [
    [
     8,
     "Heating and cooling curves"
    ],
    [
     82,
     "q = mcΔT"
    ],
    [
     135,
     "Specific heat"
    ],
    [
     209,
     "Plateaus mean phase changes"
    ],
    [
     263,
     "Melting and freezing: q = nΔH_fus"
    ],
    [
     325,
     "Boiling and condensing: q = nΔH_vap"
    ],
    [
     424,
     "Example: q = mcΔT with water"
    ],
    [
     690,
     "Converting joules to calories"
    ],
    [
     767,
     "Example: identify a metal by its specific heat"
    ],
    [
     928,
     "Challenge: ice at −100 °C to steam at 250 °C"
    ],
    [
     1624,
     "Adding up the total heat"
    ]
   ]
  }
 ],
 "courses": [
  {
   "id": "3A",
   "name": "CHEM 3A",
   "title": "Introductory Chemistry",
   "who": "For nursing, dental hygiene, radiologic technology, respiratory therapy, and other Allied Health and Science majors.",
   "book": {
    "title": "Introductory Chemistry, Atoms First for FCC",
    "publisher": "LibreTexts",
    "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC"
   },
   "chapters": [
    {
     "id": "1",
     "label": "Ch 1",
     "title": "Basics of Measurement",
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/01%3A__Basics_of_Measurement",
      "sections": [
       [
        "1.1",
        "Taking Measurements: Numbers and Units",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/01%3A__Basics_of_Measurement/1.01%3A_Taking_Measurements-_Numbers_and_Units"
       ],
       [
        "1.1.1",
        "Scientific Notation: Writing Large and Small Numbers",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/01%3A__Basics_of_Measurement/1.01%3A_Taking_Measurements-_Numbers_and_Units/1.1.01%3A_Scientific_Notation_-_Writing_Large_and_Small_Numbers"
       ],
       [
        "1.1.2",
        "The Basic Units of Measurement",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/01%3A__Basics_of_Measurement/1.01%3A_Taking_Measurements-_Numbers_and_Units/1.1.02%3A_The_Basic_Units_of_Measurement"
       ],
       [
        "1.2",
        "Significant Figures",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/01%3A__Basics_of_Measurement/1.02%3A_Significant_Figures"
       ],
       [
        "1.2.1",
        "Significant Figures: Writing Numbers to Reflect Precision",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/01%3A__Basics_of_Measurement/1.02%3A_Significant_Figures/1.2.01%3A_Significant_Figures_-_Writing_Numbers_to_Reflect_Precision"
       ],
       [
        "1.2.2",
        "Significant Figures in Calculations",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/01%3A__Basics_of_Measurement/1.02%3A_Significant_Figures/1.2.02%3A_Significant_Figures_in_Calculations"
       ],
       [
        "1.3",
        "Conversions",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/01%3A__Basics_of_Measurement/1.03%3A_Conversions"
       ],
       [
        "1.3.1",
        "Problem Solving and Unit Conversions",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/01%3A__Basics_of_Measurement/1.03%3A_Conversions/1.3.01%3A_Problem_Solving_and_Unit_Conversions"
       ],
       [
        "1.3.2",
        "Solving Multi-step Conversion Problems",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/01%3A__Basics_of_Measurement/1.03%3A_Conversions/1.3.02%3A_Solving_Multi-step_Conversion_Problems"
       ],
       [
        "1.3.3",
        "Units Raised to a Power",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/01%3A__Basics_of_Measurement/1.03%3A_Conversions/1.3.03%3A_Units_Raised_to_a_Power"
       ],
       [
        "1.4",
        "Density",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/01%3A__Basics_of_Measurement/1.04%3A_Density"
       ],
       [
        "1.5",
        "Temperature: Random Motion of Molecules and Atoms",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/01%3A__Basics_of_Measurement/1.5%3A_Temperature_-_Random_Motion_of_Molecules_and_Atoms"
       ]
      ]
     },
     "concepts": [
      "scientific notation",
      "significant figures",
      "counting sig figs",
      "rounding",
      "sig figs in calculations",
      "accuracy and precision",
      "SI units",
      "metric prefixes",
      "unit conversions",
      "dimensional analysis",
      "density",
      "temperature conversions (°F, °C, K)"
     ],
     "games": [
      "sigfig",
      "lablostfound",
      "dosage",
      "algebratrainer"
     ],
     "videos": [
      "gVI0NWuv9VU",
      "s7Dr7FSQ4R8",
      "ilqm5Quaggc",
      "c3m2L5Ni3wk",
      "SsLd_YRnLtw",
      "UCQq22qA-vo",
      "ewjg7JtM_cA",
      "FEl475fUSqY",
      "QsFEWZz-Uj0",
      "USaNyE1y6gE",
      "p1vMT2wxsBc",
      "W1fKRtt0CZc"
     ],
     "playlists": [],
     "icon": "measure",
     "keys": "sig figs, unit conversions, density"
    },
    {
     "id": "2",
     "label": "Ch 2",
     "title": "Atomic Structure",
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/02%3A_Atomic_Structure",
      "sections": [
       [
        "2.1",
        "The Scientific Method",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/02%3A_Atomic_Structure/2.1%3A_The_Scientific_Method"
       ],
       [
        "2.2",
        "Indivisible: The Atomic Theory",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/02%3A_Atomic_Structure/2.2%3A_Indivisible_-_The_Atomic_Theory"
       ],
       [
        "2.3",
        "The Properties of Protons, Neutrons, and Electrons",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/02%3A_Atomic_Structure/2.3%3A_The_Properties_of_Protons_Neutrons_and_Electrons"
       ],
       [
        "2.4",
        "Keeping Track of Subatomic Particles",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/02%3A_Atomic_Structure/2.4%3A_Keeping_Track_of_Subatomic_Particles"
       ],
       [
        "2.5",
        "Looking for Patterns: The Periodic Table",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/02%3A_Atomic_Structure/2.5%3A_Looking_for_Patterns_-_The_Periodic_Table"
       ],
       [
        "2.6",
        "Ions: Losing and Gaining Electrons",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/02%3A_Atomic_Structure/2.6%3A_Ions_-_Losing_and_Gaining_Electrons"
       ],
       [
        "2.7",
        "Isotopes: When the Number of Neutrons Varies",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/02%3A_Atomic_Structure/2.7%3A_Isotopes_-_When_the_Number_of_Neutrons_Varies"
       ],
       [
        "2.8",
        "Atomic Mass: The Average Mass of an Element’s Atoms",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/02%3A_Atomic_Structure/2.8%3A_Atomic_Mass_-_The_Average_Mass_of_an_Elements_Atoms"
       ],
       [
        "2.9",
        "Summary of Atomic Theory and the Construction of Atoms",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/02%3A_Atomic_Structure/2.9%3A_Summary_of_Atomic_Theory_and_the_Construction_of_Atoms"
       ]
      ]
     },
     "concepts": [
      "scientific method",
      "atomic theory",
      "protons, neutrons, electrons",
      "nuclear model of the atom",
      "atomic number and mass number",
      "ions",
      "isotopes",
      "average atomic mass",
      "periodic table groups",
      "element names and symbols"
     ],
     "games": [
      "elements",
      "periodicpursuit"
     ],
     "videos": [
      "sCmUQWVB90Q",
      "ARE5_CgcxW4",
      "Gl6OxNmAc7M",
      "JmyWmu3RA6Q",
      "Ia26SFitnIE",
      "jNh0S62GrHg"
     ],
     "playlists": [],
     "icon": "atom"
    },
    {
     "id": "3",
     "label": "Ch 3",
     "title": "Light, Electrons, and the Periodic Table", "needs": ["2"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/03%3A_Light_Electrons_and_the_Periodic_Table",
      "sections": [
       [
        "3.1",
        "Light is Visible Electromagnetic Radiation",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/03%3A_Light_Electrons_and_the_Periodic_Table/3.01%3A_Light_is_Visible_Electromagnetic_Radiation"
       ],
       [
        "3.1.1",
        "The Electromagnetic Spectrum",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/03%3A_Light_Electrons_and_the_Periodic_Table/3.01%3A_Light_is_Visible_Electromagnetic_Radiation/3.1.01%3A_The_Electromagnetic_Spectrum"
       ],
       [
        "3.2",
        "Models of Electron Behavior",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/03%3A_Light_Electrons_and_the_Periodic_Table/3.02%3A_Models_of_Electron_Behavior"
       ],
       [
        "3.2.1",
        "The Bohr Model: Atoms with Orbits",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/03%3A_Light_Electrons_and_the_Periodic_Table/3.02%3A_Models_of_Electron_Behavior/3.2.01%3A_The_Bohr_Model_-_Atoms_with_Orbits"
       ],
       [
        "3.2.2",
        "The Quantum-Mechanical Model: Atoms with Orbitals",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/03%3A_Light_Electrons_and_the_Periodic_Table/3.02%3A_Models_of_Electron_Behavior/3.2.02%3A_The_Quantum-Mechanical_Model-_Atoms_with_Orbitals"
       ],
       [
        "3.3",
        "Quantum-Mechanical Orbitals and Electron Configurations",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/03%3A_Light_Electrons_and_the_Periodic_Table/3.3%3A_Quantum-Mechanical_Orbitals_and_Electron_Configurations"
       ],
       [
        "3.4",
        "Core and Valence Electrons",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/03%3A_Light_Electrons_and_the_Periodic_Table/3.4%3A_Core_and_Valence_Electrons"
       ],
       [
        "3.5",
        "Electron Configurations and the Periodic Table",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/03%3A_Light_Electrons_and_the_Periodic_Table/3.5%3A_Electron_Configurations_and_the_Periodic_Table"
       ],
       [
        "3.5.1",
        "The Explanatory Power of the Quantum-Mechanical Model",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/03%3A_Light_Electrons_and_the_Periodic_Table/3.5%3A_Electron_Configurations_and_the_Periodic_Table/3.5.01%3A_The_Explanatory_Power_of_the_Quantum-Mechanical_Model"
       ],
       [
        "3.6",
        "Periodic Trends: Atomic Size, Ionization Energy, and Metallic Character",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/03%3A_Light_Electrons_and_the_Periodic_Table/3.6%3A_Periodic_Trends_-_Atomic_Size_Ionization_Energy_and_Metallic_Character"
       ]
      ]
     },
     "concepts": [
      "electromagnetic spectrum",
      "wavelength, frequency, and energy of light",
      "atomic emission spectra",
      "Bohr model",
      "shells, subshells, and orbitals",
      "Aufbau fill order",
      "Pauli exclusion principle",
      "orbital diagrams",
      "electron configurations (full and noble-gas)",
      "valence electrons",
      "periodic trends: atomic radius, ionization energy, metallic character",
      "octet rule and ion formation"
     ],
     "games": [
      "quantumchemistry",
      "algebratrainer"
     ],
     "videos": [
      "T6j9Gw1EyPU",
      "AgKAXoYLRBA",
      "2QWO4oGxvfA",
      "a73T36_j0Xg",
      "84sL9kEAVmQ"
     ],
     "playlists": [],
     "icon": "periodic"
    },
    {
     "id": "4",
     "label": "Ch 4",
     "title": "Compounds and Chemical Bonds", "needs": ["2", "3"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/04%3A_Compounds_and_Chemical_Bonds",
      "sections": [
       [
        "4.1",
        "Properties and Changes of Matter",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/04%3A_Compounds_and_Chemical_Bonds/4.01%3A_Properties_and_Changes_of_Matter"
       ],
       [
        "4.1.1",
        "Physical and Chemical Properties",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/04%3A_Compounds_and_Chemical_Bonds/4.01%3A_Properties_and_Changes_of_Matter/4.1.01%3A_Differences_in_Matter-_Physical_and_Chemical_Properties"
       ],
       [
        "4.1.2",
        "Physical and Chemical Changes",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/04%3A_Compounds_and_Chemical_Bonds/4.01%3A_Properties_and_Changes_of_Matter/4.1.02%3A_Changes_in_Matter_-_Physical_and_Chemical_Changes"
       ],
       [
        "4.1.3",
        "Conservation of Mass: There is No New Matter",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/04%3A_Compounds_and_Chemical_Bonds/4.01%3A_Properties_and_Changes_of_Matter/4.1.03%3A_Conservation_of_Mass_-_There_is_No_New_Matter"
       ],
       [
        "4.2",
        "Summary of Matter and Changes",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/04%3A_Compounds_and_Chemical_Bonds/4.02%3A_Summary_of_Matter_and_Changes"
       ],
       [
        "4.3",
        "Compounds",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/04%3A_Compounds_and_Chemical_Bonds/4.03%3A_Compounds"
       ],
       [
        "4.3.1",
        "Chemical Formulas: How to Represent Compounds",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/04%3A_Compounds_and_Chemical_Bonds/4.03%3A_Compounds/4.3.01%3A_Chemical_Formulas_-_How_to_Represent_Compounds"
       ],
       [
        "4.4",
        "A Molecular View of Elements and Compounds",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/04%3A_Compounds_and_Chemical_Bonds/4.04%3A_A_Molecular_View_of_Elements_and_Compounds"
       ],
       [
        "4.5",
        "Ionic Compounds",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/04%3A_Compounds_and_Chemical_Bonds/4.05%3A_Ionic_Compounds"
       ],
       [
        "4.5.1",
        "Ions: Monatomic and Polyatomic",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/04%3A_Compounds_and_Chemical_Bonds/4.05%3A_Ionic_Compounds/4.5.01%3A_Ions_-_Monatomic_and_Polyatomic"
       ],
       [
        "4.5.2",
        "Writing Formulas for Ionic Compounds",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/04%3A_Compounds_and_Chemical_Bonds/4.05%3A_Ionic_Compounds/4.5.02%3A_Writing_Formulas_for_Ionic_Compounds"
       ],
       [
        "4.6",
        "How to Name Compounds",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/04%3A_Compounds_and_Chemical_Bonds/4.06%3A_How_to_Name_Compounds"
       ],
       [
        "4.6.1",
        "Naming Ionic Compounds",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/04%3A_Compounds_and_Chemical_Bonds/4.06%3A_How_to_Name_Compounds/4.6.01%3A_Naming_Ionic_Compounds"
       ],
       [
        "4.6.2",
        "Naming Molecular Compounds",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/04%3A_Compounds_and_Chemical_Bonds/4.06%3A_How_to_Name_Compounds/4.6.02%3A_Naming_Molecular_Compounds"
       ],
       [
        "4.6.3",
        "Naming Acids",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/04%3A_Compounds_and_Chemical_Bonds/4.06%3A_How_to_Name_Compounds/4.6.03%3A_Naming_Acids"
       ],
       [
        "4.6.4",
        "Nomenclature Summary",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/04%3A_Compounds_and_Chemical_Bonds/4.06%3A_How_to_Name_Compounds/4.6.04%3A_Nomenclature_Summary"
       ]
      ]
     },
     "concepts": [
      "pure substances vs mixtures",
      "physical and chemical properties",
      "physical and chemical changes",
      "conservation of mass",
      "chemical formulas",
      "ionic compounds",
      "monatomic and polyatomic ions",
      "writing ionic formulas",
      "Type I and Type II (Roman numeral) metals",
      "naming ionic compounds",
      "naming molecular (covalent) compounds",
      "naming acids (binary and oxyacids)",
      "diatomic elements"
     ],
     "games": [
      "ionicformula",
      "saltmine",
      "polyatomic",
      "elements"
     ],
     "videos": [
      "b__bU7D6YIM",
      "YFd6XTQpI08",
      "oy7dm7qZiXY",
      "u_Y1sC58C7M",
      "7fWGLGY_6Wo",
      "jNh0S62GrHg",
      "2ZT9T8M2CWM",
      "A1-PS3fGOw8",
      "REdYqnSIjCg",
      "wCVdwxuh__U",
      "CTvvJRGMdxY",
      "VjF8XYfvkLI",
      "hLxGdWoM7Fk",
      "W_AHDPMBqrA"
     ],
     "playlists": [],
     "icon": "lattice",
     "keys": "naming ionic and covalent compounds"
    },
    {
     "id": "5",
     "label": "Ch 5",
     "title": "The Mole and Chemical Formulas", "needs": ["1", "4"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/05%3A_The_Mole_and_Chemical_Formulas",
      "sections": [
       [
        "5.1",
        "Avogadro's Number",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/05%3A_The_Mole_and_Chemical_Formulas/5.01%3A_Avogadro's_Number"
       ],
       [
        "5.2",
        "Conversions Between Moles and Atoms",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/05%3A_The_Mole_and_Chemical_Formulas/5.02%3A_Conversions_Between_Moles_and_Atoms"
       ],
       [
        "5.3",
        "Molar Mass",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/05%3A_The_Mole_and_Chemical_Formulas/5.03%3A_Molar_Mass"
       ],
       [
        "5.4",
        "Conversions Between Moles and Mass",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/05%3A_The_Mole_and_Chemical_Formulas/5.04%3A_Conversions_Between_Moles_and_Mass"
       ],
       [
        "5.5",
        "Conversions Between Mass and Number of Particles",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/05%3A_The_Mole_and_Chemical_Formulas/5.05%3A_Conversions_Between_Mass_and_Number_of_Particles"
       ],
       [
        "5.6",
        "Percent Composition",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/05%3A_The_Mole_and_Chemical_Formulas/5.06%3A_Percent_Composition"
       ],
       [
        "5.7",
        "Determining Empirical Formulas",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/05%3A_The_Mole_and_Chemical_Formulas/5.07%3A_Determining_Empirical_Formulas"
       ],
       [
        "5.8",
        "Percent of Water in a Hydrate",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/05%3A_The_Mole_and_Chemical_Formulas/5.08%3A_Percent_of_Water_in_a_Hydrate"
       ],
       [
        "5.9",
        "Determining Molecular Formulas",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/05%3A_The_Mole_and_Chemical_Formulas/5.09%3A_Determining_Molecular_Formulas"
       ],
       [
        "5.10",
        "Mole Road Map",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/05%3A_The_Mole_and_Chemical_Formulas/5.10%3A_Mole_Road_Map"
       ]
      ]
     },
     "concepts": [
      "the mole",
      "Avogadro's number",
      "molar mass",
      "grams ↔ moles ↔ particles",
      "formula mass and molecular mass",
      "percent composition (percent by mass)",
      "empirical formula",
      "molecular formula"
     ],
     "games": [
      "moles",
      "stoichiometry"
     ],
     "videos": [
      "wB01PrQBxVw",
      "mvdjSfWFdaU",
      "Uk5EulrSWeI",
      "ZtWHJci1vgc",
      "r5ciwMWV8Ns"
     ],
     "playlists": [],
     "icon": "pile"
    },
    {
     "id": "6",
     "label": "Ch 6",
     "title": "Lewis Structures, Shapes, and Intermolecular Forces", "needs": ["3", "4"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/06%3A_Lewis_Structures_Shapes_and_Intermolecular_Forces",
      "sections": [
       [
        "6.1",
        "The Octet Rule",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/06%3A_Lewis_Structures_Shapes_and_Intermolecular_Forces/6.01%3A_The_Octet_Rule"
       ],
       [
        "6.1.1",
        "Representing Valence Electrons with Dots",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/06%3A_Lewis_Structures_Shapes_and_Intermolecular_Forces/6.01%3A_The_Octet_Rule/6.1.01%3A_Representing_Valence_Electrons_with_Dots"
       ],
       [
        "6.1.2",
        "Lewis Structures of Ionic Compounds: Electrons Transferred",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/06%3A_Lewis_Structures_Shapes_and_Intermolecular_Forces/6.01%3A_The_Octet_Rule/6.1.02%3A_Lewis_Structures_of_Ionic_Compounds-_Electrons_Transferred"
       ],
       [
        "6.1.3",
        "Covalent Lewis Structures: Electrons Shared",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/06%3A_Lewis_Structures_Shapes_and_Intermolecular_Forces/6.01%3A_The_Octet_Rule/6.1.03%3A_Covalent_Lewis_Structures-_Electrons_Shared"
       ],
       [
        "6.2",
        "Writing Lewis Structures for Covalent Compounds",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/06%3A_Lewis_Structures_Shapes_and_Intermolecular_Forces/6.02%3A_Writing_Lewis_Structures_for_Covalent_Compounds"
       ],
       [
        "6.2.1",
        "Resonance: Equivalent Lewis Structures",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/06%3A_Lewis_Structures_Shapes_and_Intermolecular_Forces/6.02%3A_Writing_Lewis_Structures_for_Covalent_Compounds/6.2.01%3A_Resonance_-_Equivalent_Lewis_Structures_for_the_Same_Molecule"
       ],
       [
        "6.2.2",
        "Exceptions to the Octet Rule",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/06%3A_Lewis_Structures_Shapes_and_Intermolecular_Forces/6.02%3A_Writing_Lewis_Structures_for_Covalent_Compounds/6.2.02%3A_Exceptions_to_the_Octet_Rule"
       ],
       [
        "6.3",
        "Predicting the Shapes of Molecules",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/06%3A_Lewis_Structures_Shapes_and_Intermolecular_Forces/6.03%3A_Predicting_the_Shapes_of_Molecules"
       ],
       [
        "6.4",
        "Electronegativity and Polarity",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/06%3A_Lewis_Structures_Shapes_and_Intermolecular_Forces/6.04%3A_Electronegativity_and_Polarity"
       ],
       [
        "6.5",
        "Intermolecular Forces: Dispersion, Dipole–Dipole, Hydrogen Bonding",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/06%3A_Lewis_Structures_Shapes_and_Intermolecular_Forces/6.05%3A_Intermolecular_Forces-_Dispersion_DipoleDipole_Hydrogen_Bonding"
       ]
      ]
     },
     "concepts": [
      "octet rule",
      "Lewis dot symbols",
      "Lewis structures of covalent compounds",
      "single, double, and triple bonds",
      "resonance",
      "octet exceptions",
      "VSEPR and molecular shape (up to four electron groups)",
      "electronegativity",
      "bond polarity",
      "molecular polarity",
      "intermolecular forces: dispersion, dipole–dipole, hydrogen bonding"
     ],
     "games": [
      "lewisstructures",
      "shapeshifter",
      "IMF"
     ],
     "videos": [
      "CGmbd2YwflY",
      "wD3b-7J0Xy0",
      "0fzuzHnkPAc",
      "RNQKJ1hnHes",
      "oxbd7aS8ROg",
      "H_waFW9LG_Y",
      "-WH0D2cWcJc",
      "Wz23sE4KUBE"
     ],
     "playlists": [],
     "icon": "molecule"
    },
    {
     "id": "7",
     "label": "Ch 7",
     "title": "Solids, Liquids, and Phase Changes", "needs": ["6"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/07%3A_Solids_Liquids_and_Phase_Changes",
      "sections": [
       [
        "7.1",
        "Properties of Liquids and Solids",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/07%3A_Solids_Liquids_and_Phase_Changes/7.01%3A_Properties_of_Liquids_and_Solids"
       ],
       [
        "7.2",
        "Surface Tension, Viscosity, and Capillary Action",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/07%3A_Solids_Liquids_and_Phase_Changes/7.2%3A_Intermolecular_Forces_in_Action-_Surface_Tension_Viscosity_and_Capillary_Action"
       ],
       [
        "7.3",
        "Types of Crystalline Solids",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/07%3A_Solids_Liquids_and_Phase_Changes/7.3%3A_Types_of_Crystalline_Solids"
       ],
       [
        "7.4",
        "Temperature, Heat, and Energy",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/07%3A_Solids_Liquids_and_Phase_Changes/7.4%3A_Temperature_Heat_and_Energy"
       ],
       [
        "7.4.1",
        "Energy and Chemical and Physical Change",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/07%3A_Solids_Liquids_and_Phase_Changes/7.4%3A_Temperature_Heat_and_Energy/7.4.01%3A_Energy_and_Chemical_and_Physical_Change"
       ],
       [
        "7.4.3",
        "Energy",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/07%3A_Solids_Liquids_and_Phase_Changes/7.4%3A_Temperature_Heat_and_Energy/7.4.03%3A_Energy"
       ],
       [
        "7.5",
        "Heat Capacity",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/07%3A_Solids_Liquids_and_Phase_Changes/7.5%3A_Heat_Capacity"
       ],
       [
        "7.5.1",
        "Energy and Heat Capacity Calculations",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/07%3A_Solids_Liquids_and_Phase_Changes/7.5%3A_Heat_Capacity/7.5.01%3A_Energy_and_Heat_Capacity_Calculations"
       ],
       [
        "7.5.2",
        "Temperature Changes: Heat Capacity",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/07%3A_Solids_Liquids_and_Phase_Changes/7.5%3A_Heat_Capacity/7.5.02%3A_Temperature_Changes_-_Heat_Capacity"
       ],
       [
        "7.6",
        "Phase Transitions",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/07%3A_Solids_Liquids_and_Phase_Changes/7.6%3A_Phase_Transitions"
       ],
       [
        "7.6.1",
        "Melting, Freezing, and Sublimation",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/07%3A_Solids_Liquids_and_Phase_Changes/7.6%3A_Phase_Transitions/7.6.01%3A_Melting_Freezing_and_Sublimation"
       ],
       [
        "7.6.2",
        "Boiling, Evaporation and Condensation",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/07%3A_Solids_Liquids_and_Phase_Changes/7.6%3A_Phase_Transitions/7.6.02%3A_Boiling_Evaporation_and_Condensation"
       ],
       [
        "7.6.3",
        "Calculations for Phase Changes",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/07%3A_Solids_Liquids_and_Phase_Changes/7.6%3A_Phase_Transitions/7.6.03%3A_Calculations_for_Phase_Changes"
       ],
       [
        "7.6.4",
        "Heating Curve for Water",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/07%3A_Solids_Liquids_and_Phase_Changes/7.6%3A_Phase_Transitions/7.6.04%3A_Heating_Curve_for_Water"
       ]
      ]
     },
     "concepts": [
      "properties of solids and liquids",
      "surface tension, viscosity, capillary action",
      "crystalline solids (ionic, covalent, molecular)",
      "vapor pressure and boiling point",
      "ranking melting and boiling points",
      "energy, heat, and temperature",
      "calories and joules",
      "specific heat capacity (q = mcΔT)",
      "phase changes and heat of fusion/vaporization",
      "heating curve of water",
      "sublimation"
     ],
     "games": [
      "thermochemistry",
      "algebratrainer",
      "IMF"
     ],
     "videos": [
      "qPM-C3V0l80",
      "udPzY15vH1w",
      "KqKvWr6Y2zs",
      "--NtKZsyS4I",
      "vf1I8M32OXQ",
      "CdA3Ov94lw0",
      "lAcgVwEmjM8",
      "r7isVoOlWyU",
      "1xjSCl5hsug",
      "-fyDACk_Zx0"
     ],
     "playlists": [],
     "icon": "phases",
     "keys": "heat (q = mcΔT), vapor pressure"
    },
    {
     "id": "8",
     "label": "Ch 8",
     "title": "Gases", "needs": ["1", "5"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/08%3A_Gases",
      "sections": [
       [
        "8.1",
        "Solids, Liquids, and Gases: A Molecular Comparison",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/08%3A_Gases/8.01%3A_Solids_Liquids_and_Gases-_A_Molecular_Comparison"
       ],
       [
        "8.2",
        "Pressure: The Result of Constant Molecular Collisions",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/08%3A_Gases/8.02%3A_Pressure_-_The_Result_of_Constant_Molecular_Collisions"
       ],
       [
        "8.3",
        "Kinetic Molecular Theory: A Model for Gases",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/08%3A_Gases/8.03%3A_Kinetic_Molecular_Theory-_A_Model_for_Gases"
       ],
       [
        "8.4",
        "Simple Gas Laws",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/08%3A_Gases/8.04%3A_Simple_Gas_Laws"
       ],
       [
        "8.4.1",
        "Boyle's Law: Pressure and Volume",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/08%3A_Gases/8.04%3A_Simple_Gas_Laws/8.4.01%3A_Boyles_Law_-_Pressure_and_Volume"
       ],
       [
        "8.4.2",
        "Charles's Law: Volume and Temperature",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/08%3A_Gases/8.04%3A_Simple_Gas_Laws/8.4.02%3A_Charless_Law-_Volume_and_Temperature"
       ],
       [
        "8.4.3",
        "Gay-Lussac's Law: Temperature and Pressure",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/08%3A_Gases/8.04%3A_Simple_Gas_Laws/8.4.03%3A_Gay-Lussac's_Law-_Temperature_and_Pressure"
       ],
       [
        "8.4.4",
        "Avogadro's Law: Volume and Moles",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/08%3A_Gases/8.04%3A_Simple_Gas_Laws/8.4.04%3A_Avogadros_Law-_Volume_and_Moles"
       ],
       [
        "8.5",
        "The Ideal Gas Law and Some Applications",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/08%3A_Gases/8.5%3A_The_Ideal_Gas_Law_and_Some_Applications"
       ],
       [
        "8.6",
        "Mixtures of Gases",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/08%3A_Gases/8.6%3A_Mixtures_of_Gases"
       ]
      ]
     },
     "concepts": [
      "kinetic molecular theory",
      "pressure units (atm, mmHg, torr)",
      "Boyle's law",
      "Charles's law",
      "Gay-Lussac's law",
      "Avogadro's law",
      "combined gas law",
      "ideal gas law (PV = nRT)",
      "gas density and molar mass",
      "Dalton's law of partial pressures",
      "gases collected over water"
     ],
     "games": [
      "gaslaws",
      "algebratrainer"
     ],
     "videos": [
      "efgNeWjlsGY",
      "T0fOuTmNY6g",
      "qcuMu3m77Yw",
      "uexlvfNkuhs",
      "_8sGFdLBhRk",
      "gpjC3C_zkoE",
      "UteEh5Vgvv8"
     ],
     "playlists": [],
     "icon": "gauge"
    },
    {
     "id": "9",
     "label": "Ch 9",
     "title": "Aqueous Solutions", "needs": ["5", "6"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/09%3A_Aqueous_Solutions",
      "sections": [
       [
        "9.1",
        "Solutions: Homogeneous Mixtures",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/09%3A_Aqueous_Solutions/9.01%3A_Solutions_-_Homogeneous_Mixtures"
       ],
       [
        "9.1.1",
        "How Solutions Form",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/09%3A_Aqueous_Solutions/9.01%3A_Solutions_-_Homogeneous_Mixtures/9.1.01%3A_How_Solutions_Form"
       ],
       [
        "9.1.2",
        "Electrolytes and Nonelectrolytes",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/09%3A_Aqueous_Solutions/9.01%3A_Solutions_-_Homogeneous_Mixtures/9.1.02%3A_Electrolytes_and_Nonelectrolytes"
       ],
       [
        "9.1.3",
        "Aqueous Solutions and Solubility",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/09%3A_Aqueous_Solutions/9.01%3A_Solutions_-_Homogeneous_Mixtures/9.1.03%3A_Aqueous_Solutions_and_Solubility_-_Compounds_Dissolved_in_Water"
       ],
       [
        "9.2",
        "Solubility Trends",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/09%3A_Aqueous_Solutions/9.02%3A_Solubility_Trends"
       ],
       [
        "9.2.1",
        "Solutions of Solids Dissolved in Water",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/09%3A_Aqueous_Solutions/9.02%3A_Solubility_Trends/9.2.01%3A_Solutions_of_Solids_Dissolved_in_Water"
       ],
       [
        "9.2.2",
        "Solutions of Gases in Water",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/09%3A_Aqueous_Solutions/9.02%3A_Solubility_Trends/9.2.02%3A_Solutions_of_Gases_in_Water"
       ],
       [
        "9.3",
        "Measures of Concentration",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/09%3A_Aqueous_Solutions/9.03%3A_Measures_of_Concentration"
       ],
       [
        "9.3.1",
        "Percent Solutions",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/09%3A_Aqueous_Solutions/9.03%3A_Measures_of_Concentration/9.3.01%3A_Percent_Solutions"
       ],
       [
        "9.3.2",
        "Solution Concentration: Molarity",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/09%3A_Aqueous_Solutions/9.03%3A_Measures_of_Concentration/9.3.02%3A_Solution_Concentration-_Molarity"
       ],
       [
        "9.4",
        "Concentration Calculations",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/09%3A_Aqueous_Solutions/9.04%3A_Concentration_Calculations"
       ],
       [
        "9.4.1",
        "A Mole Map for Concentration",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/09%3A_Aqueous_Solutions/9.04%3A_Concentration_Calculations/9.4.01%3A_A_Mole_Map_for_Concentration"
       ],
       [
        "9.4.2",
        "Solution Dilution",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/09%3A_Aqueous_Solutions/9.04%3A_Concentration_Calculations/9.4.02%3A_Solution_Dilution"
       ],
       [
        "9.5",
        "Colligative Properties and Molality",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/09%3A_Aqueous_Solutions/9.05%3A_Colligative_Properties_and_Molality"
       ],
       [
        "9.5.1",
        "Freezing Point Depression and Boiling Point Elevation",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/09%3A_Aqueous_Solutions/9.05%3A_Colligative_Properties_and_Molality/9.5.01%3A_Freezing_Point_Depression_and_Boiling_Point_Elevation"
       ],
       [
        "9.5.2",
        "Osmosis",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/09%3A_Aqueous_Solutions/9.05%3A_Colligative_Properties_and_Molality/9.5.02%3A_Osmosis"
       ]
      ]
     },
     "concepts": [
      "solutions and solubility",
      "electrolytes and nonelectrolytes",
      "effect of temperature and pressure on solubility (Henry's law)",
      "like dissolves like",
      "percent concentration (m/m, m/v)",
      "molarity",
      "dilution (M1V1 = M2V2)",
      "molality",
      "colligative properties: freezing point depression, boiling point elevation",
      "osmosis and osmotic pressure"
     ],
     "games": [
      "dosage",
      "stoichiometry",
      "algebratrainer"
     ],
     "videos": [
      "-G1zjTVpkgU",
      "dtdiKtrVQ5Y",
      "drIkMSVAE0A",
      "efD7e2XiNsM",
      "oLCLggs3Zmw",
      "qwkB_gLdg6s",
      "sadO3B7s_UY"
     ],
     "playlists": [
      "PLEaxsqCAZKoAvzESG5KwkzeNLHWl0ElL9"
     ],
     "icon": "solution",
     "keys": "molarity, dilution, solubility"
    },
    {
     "id": "10",
     "label": "Ch 10",
     "title": "Chemical Reactions", "needs": ["4", "9"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions",
      "sections": [
       [
        "10.1",
        "Word Equations",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions/10.01%3A_Word_Equations"
       ],
       [
        "10.2",
        "Chemical Equations",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions/10.02%3A_Chemical_Equations"
       ],
       [
        "10.3",
        "Balancing Equations",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions/10.03%3A_Balancing_Equations"
       ],
       [
        "10.4",
        "Types of Reactions",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions/10.04%3A_Types_of_Reactions"
       ],
       [
        "10.4.1",
        "Combination Reactions",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions/10.04%3A_Types_of_Reactions/10.4.01%3A_Combination_Reactions"
       ],
       [
        "10.4.2",
        "Decomposition Reactions",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions/10.04%3A_Types_of_Reactions/10.4.02%3A_Decomposition_Reactions"
       ],
       [
        "10.4.3",
        "Combustion Reactions",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions/10.04%3A_Types_of_Reactions/10.4.03%3A_Combustion_Reactions"
       ],
       [
        "10.4.4",
        "Single Displacement Reactions",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions/10.04%3A_Types_of_Reactions/10.4.04%3A_Single_Displacement_Replacement_Reactions"
       ],
       [
        "10.4.5",
        "Double Displacement Reactions",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions/10.04%3A_Types_of_Reactions/10.4.05%3A_Double_Displacement_Replacement_Reactions"
       ],
       [
        "10.5",
        "Predicting Reactions: Single and Double Displacement",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions/10.05%3A_Predicting_Reactions_-_Single_and_Double_Displacement_Reactions"
       ],
       [
        "10.5.1",
        "Precipitation Reactions",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions/10.05%3A_Predicting_Reactions_-_Single_and_Double_Displacement_Reactions/10.5.1%3A_Precipitation_Reactions"
       ],
       [
        "10.5.2",
        "Acid–Base and Gas Evolution Reactions",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions/10.05%3A_Predicting_Reactions_-_Single_and_Double_Displacement_Reactions/10.5.2%3A_AcidBase_and_Gas_Evolution_Reactions"
       ],
       [
        "10.6",
        "Complete, Complete Ionic, and Net Ionic Equations",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions/10.6%3A_Writing_Chemical_Equations_for_Reactions_in_Solution-_Complete_Chemical_Complete_Ionic_and_Net_Ionic_Equations"
       ],
       [
        "10.7",
        "Oxidation and Reduction: Some Definitions",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions/10.7%3A_Oxidation_and_Reduction-_Some_Definitions"
       ],
       [
        "10.8",
        "Keeping Track of Redox Reactions",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions/10.8%3A_Keeping_Track_of_Redox_Reactions"
       ],
       [
        "10.8.1",
        "Oxidation States: Electron Bookkeeping",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions/10.8%3A_Keeping_Track_of_Redox_Reactions/10.8.01%3A_Oxidation_States_-_Electron_Bookkeeping"
       ],
       [
        "10.8.2",
        "Determining Redox Reactions from Oxidation States",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions/10.8%3A_Keeping_Track_of_Redox_Reactions/10.8.02%3A_Determining_Redox_Reactions_from_Oxidation_States"
       ],
       [
        "10.8.3",
        "Balancing Redox Equations",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions/10.8%3A_Keeping_Track_of_Redox_Reactions/10.8.03%3A_Balancing_Redox_Equations"
       ],
       [
        "10.9",
        "Applications of Redox Reactions",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions/10.9%3A_Applications_of_Redox_Reactions"
       ],
       [
        "10.9.1",
        "The Activity Series: Predicting Spontaneous Redox Reactions",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions/10.9%3A_Applications_of_Redox_Reactions/10.9.01%3A_The_Activity_Series-_Predicting_Spontaneous_Redox_Reactions"
       ],
       [
        "10.9.2",
        "Batteries: Using Chemistry to Generate Electricity",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions/10.9%3A_Applications_of_Redox_Reactions/10.9.02%3A_Batteries-_Using_Chemistry_to_Generate_Electricity"
       ],
       [
        "10.9.3",
        "Corrosion: Undesirable Redox Reactions",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/10%3A_Chemical_Reactions/10.9%3A_Applications_of_Redox_Reactions/10.9.03%3A_Corrosion_-_Undesirable_Redox_Reactions"
       ]
      ]
     },
     "concepts": [
      "chemical equations",
      "balancing equations",
      "combination, decomposition, combustion",
      "single and double displacement",
      "activity series",
      "solubility rules",
      "precipitation reactions",
      "acid–base neutralization",
      "gas evolution reactions",
      "complete ionic and net ionic equations",
      "spectator ions",
      "oxidation numbers",
      "oxidized vs reduced species",
      "oxidizing and reducing agents"
     ],
     "games": [
      "reactions",
      "redox"
     ],
     "videos": [
      "DPH8NZF_99I",
      "t65x7RaFeFY",
      "2MsgPQYwsjA",
      "YqZjFTpnHjc",
      "7Qf_7T3XDns",
      "RsPUbM1DivA",
      "IsypcIC7XqA",
      "-PeAGG6s6nY"
     ],
     "playlists": [
      "PLEaxsqCAZKoD4Q8BHsKut1uikfyaucQL6"
     ],
     "icon": "reaction"
    },
    {
     "id": "11",
     "label": "Ch 11",
     "title": "Stoichiometry: Quantities in Chemical Reactions", "needs": ["5", "10"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/11%3A_Stoichiometry-_Quantities_in_Chemical_Reactions",
      "sections": [
       [
        "11.1",
        "General Stoichiometry",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/11%3A_Stoichiometry-_Quantities_in_Chemical_Reactions/11.01%3A_General_Stoichiometry"
       ],
       [
        "11.1.1",
        "Mass Stoichiometry",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/11%3A_Stoichiometry-_Quantities_in_Chemical_Reactions/11.01%3A_General_Stoichiometry/11.1.01%3A_Mass_Stoichiometry"
       ],
       [
        "11.1.2",
        "Solution Stoichiometry",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/11%3A_Stoichiometry-_Quantities_in_Chemical_Reactions/11.01%3A_General_Stoichiometry/11.1.02%3A_Solution_Stoichiometry"
       ],
       [
        "11.1.3",
        "Stoichiometry and the Ideal Gas Law",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/11%3A_Stoichiometry-_Quantities_in_Chemical_Reactions/11.01%3A_General_Stoichiometry/11.1.03%3A_Stoichiometry_and_the_Ideal_Gas_Law"
       ],
       [
        "11.1.4",
        "Gas Stoichiometry at STP",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/11%3A_Stoichiometry-_Quantities_in_Chemical_Reactions/11.01%3A_General_Stoichiometry/11.1.4%3A_Gas_Stoichiometry_at_STP"
       ],
       [
        "11.1.5",
        "Acid–Base Titration",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/11%3A_Stoichiometry-_Quantities_in_Chemical_Reactions/11.01%3A_General_Stoichiometry/11.1.5%3A_AcidBase_Titration"
       ],
       [
        "11.2",
        "Limiting Reactant",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/11%3A_Stoichiometry-_Quantities_in_Chemical_Reactions/11.02%3A_Limiting_Reactant"
       ],
       [
        "11.3",
        "Theoretical Yield and Percent Yield",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/11%3A_Stoichiometry-_Quantities_in_Chemical_Reactions/11.03%3A_Theoretical_Yield_and_Percent_Yield"
       ],
       [
        "11.4",
        "Enthalpy Change: Heat Evolved or Absorbed",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/11%3A_Stoichiometry-_Quantities_in_Chemical_Reactions/11.04%3A_Enthalpy_Change_is_a_Measure_of_the_Heat_Evolved_or_Absorbed"
       ]
      ]
     },
     "concepts": [
      "mole ratios",
      "mass-to-mass stoichiometry",
      "solution stoichiometry",
      "gas stoichiometry (STP and ideal gas law)",
      "acid–base titration",
      "limiting reactant",
      "excess reactant left over",
      "theoretical yield",
      "percent yield",
      "enthalpy and heat of reaction"
     ],
     "games": [
      "stoichiometry",
      "thermochemistry"
     ],
     "videos": [
      "fFGZdJ6F-e4",
      "x4VcJBZFGAY",
      "7FP2lehyuRU",
      "EcT5aqQzaYA",
      "VPY5E6j5ltM",
      "bfW4V1krrkY",
      "auELinUz1R4",
      "Ca7o0AjwhcY",
      "tbcxL9K3KBU",
      "yXV7aNPvkWA",
      "XMlP-sRigPM"
     ],
     "playlists": [
      "PLEaxsqCAZKoDelGLsI2fXQ6mD3t3MRmYB"
     ],
     "icon": "scales",
     "keys": "mole ratios, limiting reactant, % yield"
    },
    {
     "id": "12",
     "label": "Ch 12",
     "title": "Acids and Bases", "needs": ["9", "10"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/12%3A_Acids_and_Bases",
      "sections": [
       [
        "12.1",
        "Properties of Acids and Bases",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/12%3A_Acids_and_Bases/12.01%3A_Properties_of_Acids_and_Bases"
       ],
       [
        "12.1.1",
        "Acids: Properties and Examples",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/12%3A_Acids_and_Bases/12.01%3A_Properties_of_Acids_and_Bases/12.1.01%3A_Acids-_Properties_and_Examples"
       ],
       [
        "12.1.2",
        "Bases: Properties and Examples",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/12%3A_Acids_and_Bases/12.01%3A_Properties_of_Acids_and_Bases/12.1.02%3A_Bases-_Properties_and_Examples"
       ],
       [
        "12.2",
        "Chemistry of Acids and Bases",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/12%3A_Acids_and_Bases/12.02%3A_Chemistry_of_Acids_and_Bases"
       ],
       [
        "12.2.1",
        "Molecular Definitions of Acids and Bases",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/12%3A_Acids_and_Bases/12.02%3A_Chemistry_of_Acids_and_Bases/12.2.01%3A_Molecular_Definitions_of_Acids_and_Bases"
       ],
       [
        "12.2.2",
        "Reactions of Acids and Bases",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/12%3A_Acids_and_Bases/12.02%3A_Chemistry_of_Acids_and_Bases/12.2.02%3A_Reactions_of_Acids_and_Bases"
       ],
       [
        "12.2.3",
        "Strong and Weak Acids and Bases",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/12%3A_Acids_and_Bases/12.02%3A_Chemistry_of_Acids_and_Bases/12.2.03%3A_Strong_and_Weak_Acids_and_Bases"
       ],
       [
        "12.3",
        "Acid-Base Equilibria",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/12%3A_Acids_and_Bases/12.03%3A_Acid-Base_Equilibria"
       ],
       [
        "12.3.1",
        "Water: Acid and Base in One",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/12%3A_Acids_and_Bases/12.03%3A_Acid-Base_Equilibria/12.3.01%3A_Water_-_Acid_and_Base_in_One"
       ],
       [
        "12.3.2",
        "The pH and pOH Scales",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/12%3A_Acids_and_Bases/12.03%3A_Acid-Base_Equilibria/12.3.02%3A_The_pH_and_pOH_Scales_-_Ways_to_Express_Acidity_and_Basicity"
       ],
       [
        "12.4",
        "Buffers are Solutions that Resist pH Change",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/12%3A_Acids_and_Bases/12.04%3A_Buffers_are_Solutions_that_Resist_pH_Change"
       ]
      ]
     },
     "concepts": [
      "properties of acids and bases",
      "Arrhenius acids and bases",
      "Brønsted–Lowry acids and bases",
      "identifying acids, bases, and salts",
      "strong vs weak acids and bases",
      "self-ionization of water (Kw)",
      "[H3O+] and [OH−]",
      "pH and pOH",
      "buffers",
      "titration"
     ],
     "games": [
      "acidbase",
      "buffertower",
      "stoichiometry",
      "algebratrainer"
     ],
     "videos": [
      "_3MEHX5yvzQ",
      "Ca7o0AjwhcY",
      "T8Uxtqoi1-8",
      "tbcxL9K3KBU",
      "M5gCzKjb0kA",
      "AAOXGkcrUMg",
      "tGqiUbBxqec",
      "-UrwKIGAj08"
     ],
     "playlists": [
      "PLEaxsqCAZKoDQDKc3zSkPAocpU0Z_Q7HE"
     ],
     "icon": "ph"
    },
    {
     "id": "13",
     "label": "Ch 13",
     "title": "Chemical Equilibrium", "needs": ["10"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/13%3A_Chemical_Equilibrium",
      "sections": [
       [
        "13.1",
        "Collision Theory and Reaction Rates",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/13%3A_Chemical_Equilibrium/13.1%3A_Collision_Theory_and_Reaction_Rates"
       ],
       [
        "13.1.1",
        "Effects of Temperature, Concentration, and Catalysts on Rates",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/13%3A_Chemical_Equilibrium/13.1%3A_Collision_Theory_and_Reaction_Rates/13.1.1%3A_Effects_of_Temperature_Concentration_and_Catalysts_on_Reaction_Rates"
       ],
       [
        "13.2",
        "Dynamic Equilibrium",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/13%3A_Chemical_Equilibrium/13.2%3A_Dynamic_Equilibrium"
       ],
       [
        "13.3",
        "The Equilibrium Constant Expression",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/13%3A_Chemical_Equilibrium/13.3%3A_The_Equilibrium_Constant_Expression"
       ],
       [
        "13.4",
        "Le Chatelier's Principle",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/13%3A_Chemical_Equilibrium/13.4%3A_Le_Chatelier's_Principle"
       ],
       [
        "13.5",
        "Some Special Types of Equilibria",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/13%3A_Chemical_Equilibrium/13.5%3A_Some_Special_Types_of_Equilibria"
       ]
      ]
     },
     "concepts": [
      "collision theory",
      "effect of concentration and temperature on rate",
      "catalysts",
      "dynamic equilibrium",
      "equilibrium constant expression",
      "interpreting K",
      "Le Chatelier's principle"
     ],
     "games": ["equilibrium", "kinetics"],
     "videos": [
      "qatdA_ALnx8",
      "-ie15qDdHjE",
      "JMRz9TRVUQg",
      "ZojNOgXleJA",
      "JbkiO-RLx6A"
     ],
     "playlists": [],
     "icon": "equilibrium",
     "keys": "reaction rates, K, Le Chatelier"
    },
    {
     "id": "14",
     "label": "Ch 14",
     "title": "Radioactivity and Nuclear Chemistry", "needs": ["2"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/14%3A_Radioactivity_and_Nuclear_Chemistry",
      "sections": [
       [
        "14.1",
        "The Discovery of Radioactivity",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/14%3A_Radioactivity_and_Nuclear_Chemistry/14.01%3A_The_Discovery_of_Radioactivity"
       ],
       [
        "14.2",
        "Types of Radioactivity: Alpha, Beta, and Gamma Decay",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/14%3A_Radioactivity_and_Nuclear_Chemistry/14.02%3A_Types_of_Radioactivity-_Alpha_Beta_and_Gamma_Decay"
       ],
       [
        "14.3",
        "Radioactivity and Half-Life",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/14%3A_Radioactivity_and_Nuclear_Chemistry/14.3%3A_Radioactivity_and_Half-Life"
       ],
       [
        "14.4",
        "Applications of Nuclear Chemistry",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/14%3A_Radioactivity_and_Nuclear_Chemistry/14.4%3A_Applications_of_Nuclear_Chemistry"
       ],
       [
        "14.4.2",
        "Radiocarbon Dating",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/14%3A_Radioactivity_and_Nuclear_Chemistry/14.4%3A_Applications_of_Nuclear_Chemistry/14.4.02%3A_Radiocarbon_Dating-_Using_Radioactivity_to_Measure_the_Age_of_Fossils_and_Other_Artifacts"
       ],
       [
        "14.4.3",
        "Fission and the Atomic Bomb",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/14%3A_Radioactivity_and_Nuclear_Chemistry/14.4%3A_Applications_of_Nuclear_Chemistry/14.4.03%3A_The_Discovery_of_Fission_and_the_Atomic_Bomb"
       ],
       [
        "14.4.4",
        "Nuclear Power: Using Fission to Generate Electricity",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/14%3A_Radioactivity_and_Nuclear_Chemistry/14.4%3A_Applications_of_Nuclear_Chemistry/14.4.04%3A_Nuclear_Power-_Using_Fission_to_Generate_Electricity"
       ],
       [
        "14.4.5",
        "Nuclear Fusion: The Power of the Sun",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/14%3A_Radioactivity_and_Nuclear_Chemistry/14.4%3A_Applications_of_Nuclear_Chemistry/14.4.05%3A_Nuclear_Fusion-_The_Power_of_the_Sun"
       ],
       [
        "14.4.6",
        "The Effects of Radiation on Life",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/14%3A_Radioactivity_and_Nuclear_Chemistry/14.4%3A_Applications_of_Nuclear_Chemistry/14.4.06%3A_The_Effects_of_Radiation_on_Life"
       ],
       [
        "14.4.7",
        "Radioactivity in Medicine",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC/14%3A_Radioactivity_and_Nuclear_Chemistry/14.4%3A_Applications_of_Nuclear_Chemistry/14.4.07%3A_Radioactivity_in_Medicine"
       ]
      ]
     },
     "concepts": [
      "alpha, beta, and gamma decay",
      "penetrating and ionizing power",
      "half-life calculations",
      "radiocarbon dating",
      "nuclear fission and nuclear power",
      "nuclear fusion",
      "radioactivity in medicine"
     ],
     "games": ["nuclear"],
     "videos": [
      "WDBiyaeivFY",
      "tjAebD_t8PA",
      "g--JowvBqM8",
      "bZHo3kHvGi0"
     ],
     "playlists": [],
     "icon": "radioactive"
    },
    {
     "id": "review",
     "label": "Review",
     "title": "Exam & Lab Practical Review",
     "read": null,
     "concepts": [
      "exam review",
      "Kahoot review",
      "ACS final exam",
      "lab practical"
     ],
     "games": [
      "finalexam",
      "molekyway",
      "trailmixture",
      "beakersbeasts",
      "labpractical",
      "lablostfound"
     ],
     "videos": [
      "NYbTp0OEHCM",
      "PslRg4W-QDY",
      "6GcGBVTu3c8",
      "e8MKqfkXo4k",
      "EnO_abUy44Q",
      "oV83y0awOow",
      "8kCMJML2hrg",
      "bizYea5i82k"
     ],
     "playlists": [],
     "icon": "exam"
    }
   ]
  },
  {
   "id": "1A",
   "name": "CHEM 1A",
   "title": "General Chemistry I",
   "who": "For chemistry, biology, engineering, and other science majors.",
   "book": {
    "title": "Chemistry 2e",
    "publisher": "OpenStax",
    "url": "https://openstax.org/details/books/chemistry-2e"
   },
   "chapters": [
    {
     "id": "1",
     "label": "Ch 1",
     "title": "Essential Ideas",
     "read": {
      "url": "https://openstax.org/books/chemistry-2e/pages/1-introduction",
      "sections": [
       [
        "1.1",
        "Chemistry in Context",
        "https://openstax.org/books/chemistry-2e/pages/1-1-chemistry-in-context"
       ],
       [
        "1.2",
        "Phases and Classification of Matter",
        "https://openstax.org/books/chemistry-2e/pages/1-2-phases-and-classification-of-matter"
       ],
       [
        "1.3",
        "Physical and Chemical Properties",
        "https://openstax.org/books/chemistry-2e/pages/1-3-physical-and-chemical-properties"
       ],
       [
        "1.4",
        "Measurements",
        "https://openstax.org/books/chemistry-2e/pages/1-4-measurements"
       ],
       [
        "1.5",
        "Measurement Uncertainty, Accuracy, and Precision",
        "https://openstax.org/books/chemistry-2e/pages/1-5-measurement-uncertainty-accuracy-and-precision"
       ],
       [
        "1.6",
        "Mathematical Treatment of Measurement Results",
        "https://openstax.org/books/chemistry-2e/pages/1-6-mathematical-treatment-of-measurement-results"
       ]
      ]
     },
     "concepts": [
      "states and classification of matter",
      "physical and chemical properties and changes",
      "scientific method",
      "SI units and derived units",
      "density",
      "temperature scales",
      "dimensional analysis",
      "accuracy and precision",
      "significant figures and error",
      "standard deviation and relative error"
     ],
     "games": [
      "sigfig",
      "lablostfound",
      "dosage",
      "algebratrainer"
     ],
     "videos": [
      "gVI0NWuv9VU",
      "s7Dr7FSQ4R8",
      "ilqm5Quaggc",
      "c3m2L5Ni3wk",
      "SsLd_YRnLtw",
      "UCQq22qA-vo",
      "USaNyE1y6gE",
      "W1fKRtt0CZc",
      "YFd6XTQpI08",
      "sCmUQWVB90Q"
     ],
     "playlists": [],
     "icon": "measure",
     "keys": "sig figs, units, dimensional analysis"
    },
    {
     "id": "2",
     "label": "Ch 2",
     "title": "Atoms, Molecules, and Ions", "needs": ["1"],
     "read": {
      "url": "https://openstax.org/books/chemistry-2e/pages/2-introduction",
      "sections": [
       [
        "2.1",
        "Early Ideas in Atomic Theory",
        "https://openstax.org/books/chemistry-2e/pages/2-1-early-ideas-in-atomic-theory"
       ],
       [
        "2.2",
        "Evolution of Atomic Theory",
        "https://openstax.org/books/chemistry-2e/pages/2-2-evolution-of-atomic-theory"
       ],
       [
        "2.3",
        "Atomic Structure and Symbolism",
        "https://openstax.org/books/chemistry-2e/pages/2-3-atomic-structure-and-symbolism"
       ],
       [
        "2.4",
        "Chemical Formulas",
        "https://openstax.org/books/chemistry-2e/pages/2-4-chemical-formulas"
       ],
       [
        "2.5",
        "The Periodic Table",
        "https://openstax.org/books/chemistry-2e/pages/2-5-the-periodic-table"
       ],
       [
        "2.6",
        "Ionic and Molecular Compounds",
        "https://openstax.org/books/chemistry-2e/pages/2-6-ionic-and-molecular-compounds"
       ],
       [
        "2.7",
        "Chemical Nomenclature",
        "https://openstax.org/books/chemistry-2e/pages/2-7-chemical-nomenclature"
       ]
      ]
     },
     "concepts": [
      "laws of conservation of mass, definite and multiple proportions",
      "modern atomic theory",
      "protons, neutrons, electrons",
      "isotopes and isotopic abundance",
      "atomic mass",
      "metals, nonmetals, metalloids",
      "periodic table groups",
      "chemical formulas",
      "ionic and molecular compounds",
      "nomenclature of ionic and molecular compounds",
      "acid nomenclature"
     ],
     "games": [
      "elements",
      "periodicpursuit",
      "ionicformula",
      "saltmine",
      "polyatomic"
     ],
     "videos": [
      "b__bU7D6YIM",
      "Gl6OxNmAc7M",
      "JmyWmu3RA6Q",
      "Ia26SFitnIE",
      "jNh0S62GrHg",
      "oy7dm7qZiXY",
      "7fWGLGY_6Wo",
      "CTvvJRGMdxY",
      "2ZT9T8M2CWM",
      "A1-PS3fGOw8",
      "REdYqnSIjCg",
      "VjF8XYfvkLI",
      "hLxGdWoM7Fk",
      "W_AHDPMBqrA"
     ],
     "playlists": [],
     "icon": "atom"
    },
    {
     "id": "3",
     "label": "Ch 3",
     "title": "Composition of Substances and Solutions", "needs": ["1", "2"],
     "read": {
      "url": "https://openstax.org/books/chemistry-2e/pages/3-introduction",
      "sections": [
       [
        "3.1",
        "Formula Mass and the Mole Concept",
        "https://openstax.org/books/chemistry-2e/pages/3-1-formula-mass-and-the-mole-concept"
       ],
       [
        "3.2",
        "Determining Empirical and Molecular Formulas",
        "https://openstax.org/books/chemistry-2e/pages/3-2-determining-empirical-and-molecular-formulas"
       ],
       [
        "3.3",
        "Molarity",
        "https://openstax.org/books/chemistry-2e/pages/3-3-molarity"
       ],
       [
        "3.4",
        "Other Units for Solution Concentrations",
        "https://openstax.org/books/chemistry-2e/pages/3-4-other-units-for-solution-concentrations"
       ]
      ]
     },
     "concepts": [
      "the mole and Avogadro's number",
      "molar mass",
      "formula and molecular mass",
      "percent composition",
      "empirical and molecular formulas",
      "combustion analysis",
      "molarity",
      "making solutions and dilution",
      "mass percent, ppm, ppb"
     ],
     "games": [
      "moles",
      "stoichiometry",
      "algebratrainer"
     ],
     "videos": [
      "wB01PrQBxVw",
      "-G1zjTVpkgU",
      "mvdjSfWFdaU",
      "Uk5EulrSWeI",
      "ZtWHJci1vgc",
      "r5ciwMWV8Ns",
      "oLCLggs3Zmw",
      "qwkB_gLdg6s"
     ],
     "playlists": [],
     "icon": "pile",
     "keys": "moles, empirical formulas, molarity"
    },
    {
     "id": "4",
     "label": "Ch 4",
     "title": "Stoichiometry of Chemical Reactions", "needs": ["2", "3"],
     "read": {
      "url": "https://openstax.org/books/chemistry-2e/pages/4-introduction",
      "sections": [
       [
        "4.1",
        "Writing and Balancing Chemical Equations",
        "https://openstax.org/books/chemistry-2e/pages/4-1-writing-and-balancing-chemical-equations"
       ],
       [
        "4.2",
        "Classifying Chemical Reactions",
        "https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions"
       ],
       [
        "4.3",
        "Reaction Stoichiometry",
        "https://openstax.org/books/chemistry-2e/pages/4-3-reaction-stoichiometry"
       ],
       [
        "4.4",
        "Reaction Yields",
        "https://openstax.org/books/chemistry-2e/pages/4-4-reaction-yields"
       ],
       [
        "4.5",
        "Quantitative Chemical Analysis",
        "https://openstax.org/books/chemistry-2e/pages/4-5-quantitative-chemical-analysis"
       ]
      ]
     },
     "concepts": [
      "writing and balancing equations",
      "synthesis, decomposition, single and double displacement",
      "precipitation reactions and solubility rules",
      "molecular, complete ionic, and net ionic equations",
      "strong, weak, and nonelectrolytes",
      "acid–base reactions",
      "gas-forming reactions",
      "oxidation numbers",
      "redox reactions, oxidant and reductant",
      "balancing redox by half-reactions (acidic and basic)",
      "reaction stoichiometry",
      "limiting reactant",
      "theoretical, actual, and percent yield",
      "solution stoichiometry",
      "acid–base and redox titrations"
     ],
     "games": [
      "reactions",
      "stoichiometry",
      "redox"
     ],
     "videos": [
      "t65x7RaFeFY",
      "2MsgPQYwsjA",
      "YqZjFTpnHjc",
      "RsPUbM1DivA",
      "7Qf_7T3XDns",
      "dtdiKtrVQ5Y",
      "IsypcIC7XqA",
      "txENA0lLLg4",
      "zr0Y2hF_aOE",
      "x4VcJBZFGAY",
      "7FP2lehyuRU",
      "EcT5aqQzaYA",
      "auELinUz1R4",
      "Ca7o0AjwhcY",
      "DPH8NZF_99I",
      "fFGZdJ6F-e4",
      "tbcxL9K3KBU",
      "yXV7aNPvkWA",
      "-PeAGG6s6nY"
     ],
     "playlists": [],
     "icon": "scales",
     "keys": "reaction types, net ionic, redox"
    },
    {
     "id": "5",
     "label": "Ch 5",
     "title": "Thermochemistry", "needs": ["3", "4"],
     "read": {
      "url": "https://openstax.org/books/chemistry-2e/pages/5-introduction",
      "sections": [
       [
        "5.1",
        "Energy Basics",
        "https://openstax.org/books/chemistry-2e/pages/5-1-energy-basics"
       ],
       [
        "5.2",
        "Calorimetry",
        "https://openstax.org/books/chemistry-2e/pages/5-2-calorimetry"
       ],
       [
        "5.3",
        "Enthalpy",
        "https://openstax.org/books/chemistry-2e/pages/5-3-enthalpy"
       ]
      ]
     },
     "concepts": [
      "kinetic, potential, thermal, and chemical energy",
      "system and surroundings",
      "first law of thermodynamics",
      "heat and work (ΔU = q + w)",
      "pressure–volume work",
      "enthalpy, exothermic and endothermic",
      "specific heat and calorimetry",
      "coffee-cup and bomb calorimetry",
      "Hess's law",
      "standard enthalpies of formation",
      "enthalpy stoichiometry"
     ],
     "games": [
      "thermochemistry",
      "algebratrainer"
     ],
     "videos": [
      "qPM-C3V0l80",
      "KqKvWr6Y2zs",
      "udPzY15vH1w",
      "r7isVoOlWyU",
      "1xjSCl5hsug",
      "XMlP-sRigPM",
      "-fyDACk_Zx0"
     ],
     "playlists": [],
     "icon": "fire",
     "keys": "calorimetry, Hess’s law, ΔH"
    },
    {
     "id": "6",
     "label": "Ch 6",
     "title": "Electronic Structure and Periodic Properties of Elements", "needs": ["2"],
     "read": {
      "url": "https://openstax.org/books/chemistry-2e/pages/6-introduction",
      "sections": [
       [
        "6.1",
        "Electromagnetic Energy",
        "https://openstax.org/books/chemistry-2e/pages/6-1-electromagnetic-energy"
       ],
       [
        "6.2",
        "The Bohr Model",
        "https://openstax.org/books/chemistry-2e/pages/6-2-the-bohr-model"
       ],
       [
        "6.3",
        "Development of Quantum Theory",
        "https://openstax.org/books/chemistry-2e/pages/6-3-development-of-quantum-theory"
       ],
       [
        "6.4",
        "Electronic Structure of Atoms (Electron Configurations)",
        "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations"
       ],
       [
        "6.5",
        "Periodic Variations in Element Properties",
        "https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties"
       ]
      ]
     },
     "concepts": [
      "wave nature of light",
      "electromagnetic spectrum",
      "blackbody radiation and Planck's equation",
      "photoelectric effect and photons",
      "Bohr model and atomic spectra",
      "de Broglie wavelength",
      "Heisenberg uncertainty principle",
      "quantum numbers",
      "orbital shapes and nodes",
      "electron configurations (Aufbau, Pauli, Hund)",
      "effective nuclear charge and shielding",
      "periodic trends: size, ionization energy, electron affinity, electronegativity",
      "successive ionization energies",
      "magnetism (para- and diamagnetic)"
     ],
     "games": [
      "quantumchemistry",
      "algebratrainer"
     ],
     "videos": [
      "T6j9Gw1EyPU",
      "AgKAXoYLRBA",
      "2QWO4oGxvfA",
      "a73T36_j0Xg",
      "84sL9kEAVmQ"
     ],
     "playlists": [],
     "icon": "periodic",
     "keys": "quantum numbers, electron configurations, trends"
    },
    {
     "id": "7",
     "label": "Ch 7",
     "title": "Chemical Bonding and Molecular Geometry", "needs": ["2", "6"],
     "read": {
      "url": "https://openstax.org/books/chemistry-2e/pages/7-introduction",
      "sections": [
       [
        "7.1",
        "Ionic Bonding",
        "https://openstax.org/books/chemistry-2e/pages/7-1-ionic-bonding"
       ],
       [
        "7.2",
        "Covalent Bonding",
        "https://openstax.org/books/chemistry-2e/pages/7-2-covalent-bonding"
       ],
       [
        "7.3",
        "Lewis Symbols and Structures",
        "https://openstax.org/books/chemistry-2e/pages/7-3-lewis-symbols-and-structures"
       ],
       [
        "7.4",
        "Formal Charges and Resonance",
        "https://openstax.org/books/chemistry-2e/pages/7-4-formal-charges-and-resonance"
       ],
       [
        "7.5",
        "Strengths of Ionic and Covalent Bonds",
        "https://openstax.org/books/chemistry-2e/pages/7-5-strengths-of-ionic-and-covalent-bonds"
       ],
       [
        "7.6",
        "Molecular Structure and Polarity",
        "https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity"
       ]
      ]
     },
     "concepts": [
      "ionic, covalent, and metallic bonding",
      "Lewis structures",
      "formal charge",
      "resonance",
      "octet exceptions (odd-electron, incomplete, expanded)",
      "VSEPR electron-group and molecular geometry",
      "cis and trans isomers",
      "electronegativity and bond polarity",
      "molecular polarity",
      "bond order, energy, and length",
      "lattice energy"
     ],
     "games": [
      "lewisstructures",
      "shapeshifter"
     ],
     "videos": [
      "CGmbd2YwflY",
      "-WH0D2cWcJc",
      "wD3b-7J0Xy0",
      "0fzuzHnkPAc",
      "u_Y1sC58C7M",
      "oxbd7aS8ROg",
      "H_waFW9LG_Y",
      "Wz23sE4KUBE"
     ],
     "playlists": [],
     "icon": "molecule",
     "keys": "Lewis structures, VSEPR, polarity"
    },
    {
     "id": "8",
     "label": "Ch 8",
     "title": "Advanced Theories of Covalent Bonding", "needs": ["7"],
     "read": {
      "url": "https://openstax.org/books/chemistry-2e/pages/8-introduction",
      "sections": [
       [
        "8.1",
        "Valence Bond Theory",
        "https://openstax.org/books/chemistry-2e/pages/8-1-valence-bond-theory"
       ],
       [
        "8.2",
        "Hybrid Atomic Orbitals",
        "https://openstax.org/books/chemistry-2e/pages/8-2-hybrid-atomic-orbitals"
       ],
       [
        "8.3",
        "Multiple Bonds",
        "https://openstax.org/books/chemistry-2e/pages/8-3-multiple-bonds"
       ],
       [
        "8.4",
        "Molecular Orbital Theory",
        "https://openstax.org/books/chemistry-2e/pages/8-4-molecular-orbital-theory"
       ]
      ]
     },
     "concepts": [
      "valence bond theory and orbital overlap",
      "hybridization (sp, sp², sp³)",
      "sigma and pi bonds",
      "molecular orbital theory",
      "MO diagrams and bond order",
      "homonuclear and heteronuclear diatomics"
     ],
     "games": [
      "bondingtheories",
      "chem1bready"
     ],
     "videos": [
      "Nb4z-SSwmb4",
      "r3IGajq0hD8",
      "NoEGwwWuNmg"
     ],
     "playlists": [],
     "icon": "orbital",
     "keys": "hybridization, sigma & pi bonds, MO theory"
    },
    {
     "id": "9",
     "label": "Ch 9",
     "title": "Gases", "needs": ["3", "4"],
     "read": {
      "url": "https://openstax.org/books/chemistry-2e/pages/9-introduction",
      "sections": [
       [
        "9.1",
        "Gas Pressure",
        "https://openstax.org/books/chemistry-2e/pages/9-1-gas-pressure"
       ],
       [
        "9.2",
        "Relating Pressure, Volume, Amount, and Temperature: The Ideal Gas Law",
        "https://openstax.org/books/chemistry-2e/pages/9-2-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law"
       ],
       [
        "9.3",
        "Stoichiometry of Gaseous Substances, Mixtures, and Reactions",
        "https://openstax.org/books/chemistry-2e/pages/9-3-stoichiometry-of-gaseous-substances-mixtures-and-reactions"
       ],
       [
        "9.4",
        "Effusion and Diffusion of Gases",
        "https://openstax.org/books/chemistry-2e/pages/9-4-effusion-and-diffusion-of-gases"
       ],
       [
        "9.5",
        "The Kinetic-Molecular Theory",
        "https://openstax.org/books/chemistry-2e/pages/9-5-the-kinetic-molecular-theory"
       ],
       [
        "9.6",
        "Non-Ideal Gas Behavior",
        "https://openstax.org/books/chemistry-2e/pages/9-6-non-ideal-gas-behavior"
       ]
      ]
     },
     "concepts": [
      "gas pressure",
      "Boyle's, Charles's, Avogadro's, and Gay-Lussac's laws",
      "combined gas law",
      "ideal gas law",
      "STP and molar volume",
      "gas density and molar mass",
      "gas stoichiometry",
      "Dalton's law and mole fractions",
      "collecting gases over water",
      "kinetic molecular theory",
      "effusion and Graham's law",
      "real gases and van der Waals equation"
     ],
     "games": [
      "gaslaws",
      "stoichiometry",
      "algebratrainer"
     ],
     "videos": [
      "efgNeWjlsGY",
      "T0fOuTmNY6g",
      "VPY5E6j5ltM",
      "bfW4V1krrkY",
      "qcuMu3m77Yw",
      "uexlvfNkuhs",
      "_8sGFdLBhRk",
      "gpjC3C_zkoE",
      "UteEh5Vgvv8"
     ],
     "playlists": [],
     "icon": "gauge"
    },
    {
     "id": "10",
     "label": "Ch 10",
     "title": "Liquids and Solids", "needs": ["7"],
     "read": {
      "url": "https://openstax.org/books/chemistry-2e/pages/10-introduction",
      "sections": [
       [
        "10.1",
        "Intermolecular Forces",
        "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces"
       ],
       [
        "10.2",
        "Properties of Liquids",
        "https://openstax.org/books/chemistry-2e/pages/10-2-properties-of-liquids"
       ],
       [
        "10.3",
        "Phase Transitions",
        "https://openstax.org/books/chemistry-2e/pages/10-3-phase-transitions"
       ],
       [
        "10.4",
        "Phase Diagrams",
        "https://openstax.org/books/chemistry-2e/pages/10-4-phase-diagrams"
       ],
       [
        "10.5",
        "The Solid State of Matter",
        "https://openstax.org/books/chemistry-2e/pages/10-5-the-solid-state-of-matter"
       ],
       [
        "10.6",
        "Lattice Structures in Crystalline Solids",
        "https://openstax.org/books/chemistry-2e/pages/10-6-lattice-structures-in-crystalline-solids"
       ]
      ]
     },
     "concepts": [
      "intermolecular forces",
      "hydrogen bonding",
      "phase changes and heating curves",
      "vapor pressure",
      "phase diagrams, critical point",
      "viscosity, surface tension, capillarity",
      "cubic crystal structures",
      "molecular, network, ionic, and amorphous solids"
     ],
     "games": [
      "thermochemistry",
      "IMF",
      "solids"
     ],
     "videos": [
      "RNQKJ1hnHes",
      "udPzY15vH1w",
      "--NtKZsyS4I",
      "vf1I8M32OXQ",
      "CdA3Ov94lw0",
      "lAcgVwEmjM8",
      "-fyDACk_Zx0"
     ],
     "playlists": [],
     "icon": "phases",
     "keys": "IMFs, phase diagrams, crystal solids"
    },
    {
     "id": "11",
     "label": "Ch 11",
     "title": "Solutions and Colloids", "needs": ["3", "10"],
     "read": {
      "url": "https://openstax.org/books/chemistry-2e/pages/11-introduction",
      "sections": [
       [
        "11.1",
        "The Dissolution Process",
        "https://openstax.org/books/chemistry-2e/pages/11-1-the-dissolution-process"
       ],
       [
        "11.2",
        "Electrolytes",
        "https://openstax.org/books/chemistry-2e/pages/11-2-electrolytes"
       ],
       [
        "11.3",
        "Solubility",
        "https://openstax.org/books/chemistry-2e/pages/11-3-solubility"
       ],
       [
        "11.4",
        "Colligative Properties",
        "https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties"
       ],
       [
        "11.5",
        "Colloids",
        "https://openstax.org/books/chemistry-2e/pages/11-5-colloids"
       ]
      ]
     },
     "concepts": [
      "dissolution and heat of solution",
      "intermolecular forces and solubility",
      "saturated, unsaturated, supersaturated",
      "temperature and pressure effects on solubility",
      "molality and mole fraction",
      "colligative properties",
      "vapor pressure lowering",
      "boiling point elevation and freezing point depression",
      "osmotic pressure",
      "van 't Hoff factor",
      "colloids and the Tyndall effect"
     ],
     "games": [
      "algebratrainer",
      "IMF"
     ],
     "videos": [
      "drIkMSVAE0A",
      "dtdiKtrVQ5Y",
      "efD7e2XiNsM",
      "-G1zjTVpkgU",
      "sadO3B7s_UY"
     ],
     "playlists": [],
     "icon": "solution",
     "keys": "colligative properties, molality"
    },
    {
     "id": "20",
     "label": "Ch 20",
     "title": "Organic Chemistry", "needs": ["7"],
     "read": {
      "url": "https://openstax.org/books/chemistry-2e/pages/20-introduction",
      "sections": [
       [
        "20.1",
        "Hydrocarbons",
        "https://openstax.org/books/chemistry-2e/pages/20-1-hydrocarbons"
       ],
       [
        "20.2",
        "Alcohols and Ethers",
        "https://openstax.org/books/chemistry-2e/pages/20-2-alcohols-and-ethers"
       ],
       [
        "20.3",
        "Aldehydes, Ketones, Carboxylic Acids, and Esters",
        "https://openstax.org/books/chemistry-2e/pages/20-3-aldehydes-ketones-carboxylic-acids-and-esters"
       ],
       [
        "20.4",
        "Amines and Amides",
        "https://openstax.org/books/chemistry-2e/pages/20-4-amines-and-amides"
       ]
      ]
     },
     "concepts": [
      "recognizing alkanes, alkenes, alkynes, alcohols, carboxylic acids, amines",
      "straight-chain organic nomenclature",
      "Lewis structures of organic molecules",
      "degrees of unsaturation"
     ],
     "games": [
      "lewisstructures",
      "functionalgroups"
     ],
     "videos": [
      "gSKpPWYVnTU",
      "xbsGe976lZ4",
      "9lxWINhQtUc"
     ],
     "playlists": [],
     "icon": "organic"
    },
    {
     "id": "review",
     "label": "Review",
     "title": "Exam & Final Review",
     "read": null,
     "concepts": [
      "exam review",
      "final exam review",
      "ACS final exam",
      "review of every chapter"
     ],
     "games": [
      "finalexam",
      "trailmixture",
      "chem1bready"
     ],
     "videos": [],
     "playlists": [],
     "icon": "exam"
    }
   ]
  },
  {
   "id": "1B",
   "name": "CHEM 1B",
   "title": "General Chemistry II",
   "who": "Equilibrium, acids and bases, kinetics, thermodynamics, electrochemistry, and more.",
   "book": {
    "title": "Chemistry 2e",
    "publisher": "OpenStax",
    "url": "https://openstax.org/details/books/chemistry-2e"
   },
   "chapters": [
    {
     "id": "ready",
     "label": "Start",
     "title": "Getting Ready for CHEM 1B",
     "read": null,
     "concepts": [
      "CHEM 1A review",
      "stoichiometry and titrations",
      "net ionic equations",
      "Lewis structures, VSEPR, polarity",
      "hybridization and MO theory",
      "redox refresh"
     ],
     "games": [
      "chem1bready",
      "bondingtheories",
      "redox",
      "algebratrainer"
     ],
     "videos": [
      "Ca7o0AjwhcY",
      "RsPUbM1DivA",
      "Nb4z-SSwmb4"
     ],
     "playlists": [],
     "icon": "bridge"
    },
    {
     "id": "13",
     "label": "Ch 13",
     "title": "Fundamental Equilibrium Concepts", "needs": ["ready"],
     "read": {
      "url": "https://openstax.org/books/chemistry-2e/pages/13-introduction",
      "sections": [
       [
        "13.1",
        "Chemical Equilibria",
        "https://openstax.org/books/chemistry-2e/pages/13-1-chemical-equilibria"
       ],
       [
        "13.2",
        "Equilibrium Constants",
        "https://openstax.org/books/chemistry-2e/pages/13-2-equilibrium-constants"
       ],
       [
        "13.3",
        "Shifting Equilibria: Le Châtelier’s Principle",
        "https://openstax.org/books/chemistry-2e/pages/13-3-shifting-equilibria-le-chateliers-principle"
       ],
       [
        "13.4",
        "Equilibrium Calculations",
        "https://openstax.org/books/chemistry-2e/pages/13-4-equilibrium-calculations"
       ]
      ]
     },
     "concepts": [
      "dynamic equilibrium",
      "Kc and Kp",
      "heterogeneous equilibria",
      "manipulating K (reverse, multiply, add)",
      "reaction quotient Q",
      "ICE tables",
      "quadratic and small-x approximation",
      "Le Châtelier's principle",
      "effect of concentration, pressure, volume, temperature, and catalysts"
     ],
     "games": ["equilibrium"],
     "videos": [
      "qatdA_ALnx8",
      "-ie15qDdHjE",
      "JMRz9TRVUQg",
      "ZojNOgXleJA",
      "JbkiO-RLx6A"
     ],
     "playlists": [],
     "icon": "equilibrium",
     "keys": "K, Q, ICE tables, Le Châtelier"
    },
    {
     "id": "14",
     "label": "Ch 14",
     "title": "Acid-Base Equilibria", "needs": ["13"],
     "read": {
      "url": "https://openstax.org/books/chemistry-2e/pages/14-introduction",
      "sections": [
       [
        "14.1",
        "Brønsted-Lowry Acids and Bases",
        "https://openstax.org/books/chemistry-2e/pages/14-1-bronsted-lowry-acids-and-bases"
       ],
       [
        "14.2",
        "pH and pOH",
        "https://openstax.org/books/chemistry-2e/pages/14-2-ph-and-poh"
       ],
       [
        "14.3",
        "Relative Strengths of Acids and Bases",
        "https://openstax.org/books/chemistry-2e/pages/14-3-relative-strengths-of-acids-and-bases"
       ],
       [
        "14.4",
        "Hydrolysis of Salts",
        "https://openstax.org/books/chemistry-2e/pages/14-4-hydrolysis-of-salts"
       ],
       [
        "14.5",
        "Polyprotic Acids",
        "https://openstax.org/books/chemistry-2e/pages/14-5-polyprotic-acids"
       ],
       [
        "14.6",
        "Buffers",
        "https://openstax.org/books/chemistry-2e/pages/14-6-buffers"
       ],
       [
        "14.7",
        "Acid-Base Titrations",
        "https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations"
       ]
      ]
     },
     "concepts": [
      "Arrhenius, Brønsted–Lowry, and Lewis acids and bases",
      "conjugate acid–base pairs",
      "amphoteric species",
      "Ka and Kb",
      "acid strength and molecular structure",
      "autoionization of water and Kw",
      "pH, pOH, pKa, pKb",
      "strong and weak acid/base pH",
      "percent ionization",
      "polyprotic acids",
      "acidic, basic, and neutral salts",
      "common ion effect",
      "buffers and Henderson–Hasselbalch",
      "titration curves and equivalence point",
      "acid–base indicators"
     ],
     "games": [
      "buffertower",
      "algebratrainer"
     ],
     "videos": [
      "_3MEHX5yvzQ",
      "T8Uxtqoi1-8",
      "Ca7o0AjwhcY",
      "M5gCzKjb0kA",
      "AAOXGkcrUMg",
      "tGqiUbBxqec",
      "-UrwKIGAj08"
     ],
     "playlists": [],
     "icon": "ph",
     "keys": "Ka & Kb, pH, buffers"
    },
    {
     "id": "15",
     "label": "Ch 15",
     "title": "Equilibria of Other Reaction Classes", "needs": ["13", "14"],
     "read": {
      "url": "https://openstax.org/books/chemistry-2e/pages/15-introduction",
      "sections": [
       [
        "15.1",
        "Precipitation and Dissolution",
        "https://openstax.org/books/chemistry-2e/pages/15-1-precipitation-and-dissolution"
       ],
       [
        "15.2",
        "Lewis Acids and Bases",
        "https://openstax.org/books/chemistry-2e/pages/15-2-lewis-acids-and-bases"
       ],
       [
        "15.3",
        "Coupled Equilibria",
        "https://openstax.org/books/chemistry-2e/pages/15-3-coupled-equilibria"
       ]
      ]
     },
     "concepts": [
      "solubility and molar solubility",
      "Ksp",
      "common ion effect on solubility",
      "effect of pH on solubility",
      "predicting precipitation (Q vs Ksp)",
      "selective precipitation",
      "complex ions and Kf",
      "amphoteric hydroxides",
      "qualitative analysis"
     ],
     "games": ["equilibrium"],
     "videos": [
      "drIkMSVAE0A",
      "JbkiO-RLx6A"
     ],
     "playlists": [],
     "icon": "lattice",
     "keys": "Ksp, solubility, complex ions"
    },
    {
     "id": "12",
     "label": "Ch 12",
     "title": "Kinetics", "needs": ["ready"],
     "read": {
      "url": "https://openstax.org/books/chemistry-2e/pages/12-introduction",
      "sections": [
       [
        "12.1",
        "Chemical Reaction Rates",
        "https://openstax.org/books/chemistry-2e/pages/12-1-chemical-reaction-rates"
       ],
       [
        "12.2",
        "Factors Affecting Reaction Rates",
        "https://openstax.org/books/chemistry-2e/pages/12-2-factors-affecting-reaction-rates"
       ],
       [
        "12.3",
        "Rate Laws",
        "https://openstax.org/books/chemistry-2e/pages/12-3-rate-laws"
       ],
       [
        "12.4",
        "Integrated Rate Laws",
        "https://openstax.org/books/chemistry-2e/pages/12-4-integrated-rate-laws"
       ],
       [
        "12.5",
        "Collision Theory",
        "https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory"
       ],
       [
        "12.6",
        "Reaction Mechanisms",
        "https://openstax.org/books/chemistry-2e/pages/12-6-reaction-mechanisms"
       ],
       [
        "12.7",
        "Catalysis",
        "https://openstax.org/books/chemistry-2e/pages/12-7-catalysis"
       ]
      ]
     },
     "concepts": [
      "reaction rates (average, instantaneous, initial)",
      "rate laws and reaction order",
      "rate constant units",
      "integrated rate laws",
      "half-life",
      "method of initial rates",
      "collision theory and activation energy",
      "Arrhenius equation",
      "reaction mechanisms and rate-determining step",
      "catalysis"
     ],
     "games": [
      "kinetics",
      "algebratrainer"
     ],
     "videos": [
      "qatdA_ALnx8"
     ],
     "playlists": [],
     "icon": "timer",
     "keys": "rate laws, half-life, activation energy"
    },
    {
     "id": "16",
     "label": "Ch 16",
     "title": "Thermodynamics", "needs": ["13"],
     "read": {
      "url": "https://openstax.org/books/chemistry-2e/pages/16-introduction",
      "sections": [
       [
        "16.1",
        "Spontaneity",
        "https://openstax.org/books/chemistry-2e/pages/16-1-spontaneity"
       ],
       [
        "16.2",
        "Entropy",
        "https://openstax.org/books/chemistry-2e/pages/16-2-entropy"
       ],
       [
        "16.3",
        "The Second and Third Laws of Thermodynamics",
        "https://openstax.org/books/chemistry-2e/pages/16-3-the-second-and-third-laws-of-thermodynamics"
       ],
       [
        "16.4",
        "Free Energy",
        "https://openstax.org/books/chemistry-2e/pages/16-4-free-energy"
       ]
      ]
     },
     "concepts": [
      "spontaneous processes",
      "entropy and microstates",
      "second and third laws of thermodynamics",
      "standard entropies and ΔS°rxn",
      "ΔSuniv, ΔSsys, ΔSsurr",
      "Gibbs free energy",
      "ΔG°f and ΔG°rxn",
      "temperature and spontaneity",
      "ΔG under nonstandard conditions",
      "ΔG° and K"
     ],
     "games": [
      "algebratrainer"
     ],
     "videos": [
      "KqKvWr6Y2zs"
     ],
     "playlists": [],
     "icon": "thermometer",
     "keys": "entropy, Gibbs free energy"
    },
    {
     "id": "17",
     "label": "Ch 17",
     "title": "Electrochemistry", "needs": ["16"],
     "read": {
      "url": "https://openstax.org/books/chemistry-2e/pages/17-introduction",
      "sections": [
       [
        "17.1",
        "Review of Redox Chemistry",
        "https://openstax.org/books/chemistry-2e/pages/17-1-review-of-redox-chemistry"
       ],
       [
        "17.2",
        "Galvanic Cells",
        "https://openstax.org/books/chemistry-2e/pages/17-2-galvanic-cells"
       ],
       [
        "17.3",
        "Electrode and Cell Potentials",
        "https://openstax.org/books/chemistry-2e/pages/17-3-electrode-and-cell-potentials"
       ],
       [
        "17.4",
        "Potential, Free Energy, and Equilibrium",
        "https://openstax.org/books/chemistry-2e/pages/17-4-potential-free-energy-and-equilibrium"
       ],
       [
        "17.5",
        "Batteries and Fuel Cells",
        "https://openstax.org/books/chemistry-2e/pages/17-5-batteries-and-fuel-cells"
       ],
       [
        "17.6",
        "Corrosion",
        "https://openstax.org/books/chemistry-2e/pages/17-6-corrosion"
       ],
       [
        "17.7",
        "Electrolysis",
        "https://openstax.org/books/chemistry-2e/pages/17-7-electrolysis"
       ]
      ]
     },
     "concepts": [
      "galvanic (voltaic) cells",
      "anode, cathode, salt bridge",
      "cell notation",
      "standard reduction potentials",
      "cell voltage and spontaneity",
      "E°cell, ΔG°, and K",
      "Nernst equation",
      "concentration cells",
      "electrolysis and electrolytic cells",
      "stoichiometry of electrolysis",
      "batteries and fuel cells",
      "corrosion and galvanizing",
      "balancing redox by half-reactions"
     ],
     "games": [
      "redox",
      "algebratrainer"
     ],
     "videos": [
      "IsypcIC7XqA",
      "txENA0lLLg4",
      "zr0Y2hF_aOE"
     ],
     "playlists": [],
     "icon": "battery",
     "keys": "galvanic cells, E°cell, Nernst equation"
    },
    {
     "id": "19",
     "label": "Ch 19",
     "title": "Transition Metals and Coordination Chemistry", "needs": ["15"],
     "read": {
      "url": "https://openstax.org/books/chemistry-2e/pages/19-introduction",
      "sections": [
       [
        "19.1",
        "Occurrence, Preparation, and Properties of Transition Metals and Their Compounds",
        "https://openstax.org/books/chemistry-2e/pages/19-1-occurrence-preparation-and-properties-of-transition-metals-and-their-compounds"
       ],
       [
        "19.2",
        "Coordination Chemistry of Transition Metals",
        "https://openstax.org/books/chemistry-2e/pages/19-2-coordination-chemistry-of-transition-metals"
       ],
       [
        "19.3",
        "Spectroscopic and Magnetic Properties of Coordination Compounds",
        "https://openstax.org/books/chemistry-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds"
       ]
      ]
     },
     "concepts": [
      "transition metal electron configurations",
      "coordination compounds and complex ions",
      "ligands, denticity, chelate effect",
      "coordination number and geometry",
      "naming coordination compounds",
      "isomers of complexes",
      "crystal field theory",
      "high-spin vs low-spin",
      "magnetism and color"
     ],
     "games": [
      "coordination"
     ],
     "videos": [],
     "playlists": [],
     "icon": "complex",
     "keys": "complex ions, ligands, crystal field"
    },
    {
     "id": "21",
     "label": "Ch 21",
     "title": "Nuclear Chemistry", "needs": ["12"],
     "read": {
      "url": "https://openstax.org/books/chemistry-2e/pages/21-introduction",
      "sections": [
       [
        "21.1",
        "Nuclear Structure and Stability",
        "https://openstax.org/books/chemistry-2e/pages/21-1-nuclear-structure-and-stability"
       ],
       [
        "21.2",
        "Nuclear Equations",
        "https://openstax.org/books/chemistry-2e/pages/21-2-nuclear-equations"
       ],
       [
        "21.3",
        "Radioactive Decay",
        "https://openstax.org/books/chemistry-2e/pages/21-3-radioactive-decay"
       ],
       [
        "21.4",
        "Transmutation and Nuclear Energy",
        "https://openstax.org/books/chemistry-2e/pages/21-4-transmutation-and-nuclear-energy"
       ],
       [
        "21.5",
        "Uses of Radioisotopes",
        "https://openstax.org/books/chemistry-2e/pages/21-5-uses-of-radioisotopes"
       ],
       [
        "21.6",
        "Biological Effects of Radiation",
        "https://openstax.org/books/chemistry-2e/pages/21-6-biological-effects-of-radiation"
       ]
      ]
     },
     "concepts": [
      "balancing nuclear equations",
      "types of radioactive decay",
      "nuclear stability",
      "half-life and radioactive dating",
      "fission and fusion",
      "uses and biological effects of radiation"
     ],
     "games": [
      "algebratrainer"
     ],
     "videos": [
      "WDBiyaeivFY",
      "tjAebD_t8PA",
      "g--JowvBqM8",
      "bZHo3kHvGi0"
     ],
     "playlists": [],
     "icon": "radioactive"
    }
   ]
  },
  {
   "id": "3B",
   "name": "CHEM 3B",
   "title": "Organic & Biological Chemistry",
   "who": "Organic and biochemistry for health-science majors; builds on CHEM 3A.",
   "book": {
    "title": "Introductory Organic and Biological Chemistry for FCC",
    "publisher": "LibreTexts",
    "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC"
   },
   "chapters": [
    {
     "id": "1",
     "label": "Unit 1",
     "title": "Organic Compounds: Structure & Functional Groups",
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/01%3A_Bonding_Review_-_Lewis_Structures_and_Intermolecular_Forces",
      "sections": [
       [
        "1.1",
        "Covalent Bonds",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/01%3A_Bonding_Review_-_Lewis_Structures_and_Intermolecular_Forces/1.01%3A_Covalent_Bonds"
       ],
       [
        "1.2",
        "Covalent Compounds - Formulas and Names",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/01%3A_Bonding_Review_-_Lewis_Structures_and_Intermolecular_Forces/1.02%3A_Covalent_Compounds_-_Formulas_and_Names"
       ],
       [
        "1.3",
        "Drawing Lewis Structures",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/01%3A_Bonding_Review_-_Lewis_Structures_and_Intermolecular_Forces/1.03%3A_Drawing_Lewis_Structures"
       ],
       [
        "1.4",
        "Characteristics of Covalent Bonds",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/01%3A_Bonding_Review_-_Lewis_Structures_and_Intermolecular_Forces/1.04%3A_Characteristics_of_Covalent_Bonds"
       ],
       [
        "1.5",
        "Characteristics of Molecules",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/01%3A_Bonding_Review_-_Lewis_Structures_and_Intermolecular_Forces/1.05%3A_Characteristics_of_Molecules"
       ],
       [
        "1.6",
        "Introduction to Organic Chemistry",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/01%3A_Bonding_Review_-_Lewis_Structures_and_Intermolecular_Forces/1.06%3A_Introduction_to_Organic_Chemistry"
       ],
       [
        "1.7",
        "Representing organic compounds",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/01%3A_Bonding_Review_-_Lewis_Structures_and_Intermolecular_Forces/1.07%3A_Representing_organic_compounds"
       ],
       [
        "1.8",
        "Intermolecular Interactions",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/01%3A_Bonding_Review_-_Lewis_Structures_and_Intermolecular_Forces/1.08%3A_Intermolecular_Interactions"
       ],
       [
        "4.1",
        "Organic Compounds with Functional Groups",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/04%3A_Alcohols_Phenols_Ethers_and_Thiols/4.01%3A_Organic_Compounds_with_Functional_Groups"
       ]
      ]
     },
     "concepts": [
      "Lewis structures",
      "condensed, expanded, and line (skeletal) structures",
      "shape of simple molecules",
      "bond angles",
      "bond and molecular polarity",
      "functional groups"
     ],
     "games": [
      "lewisstructures",
      "functionalgroups"
     ],
     "videos": [
      "gSKpPWYVnTU",
      "xbsGe976lZ4",
      "CGmbd2YwflY",
      "wD3b-7J0Xy0",
      "Wz23sE4KUBE",
      "0fzuzHnkPAc",
      "RNQKJ1hnHes"
     ],
     "playlists": [
      "PLPg4WVI9v3T0"
     ],
     "icon": "organic",
     "keys": "line structures, functional groups"
    },
    {
     "id": "2",
     "label": "Unit 2",
     "title": "Alkanes, Alkenes, and Alkynes", "needs": ["1"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/02%3A_Alkanes_and_Cycloalkanes",
      "sections": [
       [
        "2.1",
        "Organic versus Inorganic Compounds",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/02%3A_Alkanes_and_Cycloalkanes/2.01%3A_Organic_versus_Inorganic_Compounds"
       ],
       [
        "2.2",
        "Structures and Names of Alkanes",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/02%3A_Alkanes_and_Cycloalkanes/2.02%3A_Structures_and_Names_of_Alkanes"
       ],
       [
        "2.3",
        "Branched-Chain Alkanes",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/02%3A_Alkanes_and_Cycloalkanes/2.03%3A_Branched-Chain_Alkanes"
       ],
       [
        "2.4",
        "Condensed Structural and Line-Angle Formulas",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/02%3A_Alkanes_and_Cycloalkanes/2.04%3A_Condensed_Structural_and_Line-Angle_Formulas"
       ],
       [
        "2.5",
        "IUPAC Nomenclature",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/02%3A_Alkanes_and_Cycloalkanes/2.05%3A_IUPAC_Nomenclature"
       ],
       [
        "2.6",
        "Physical Properties of Alkanes",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/02%3A_Alkanes_and_Cycloalkanes/2.06%3A_Physical_Properties_of_Alkanes"
       ],
       [
        "2.7",
        "Chemical Properties of Alkanes",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/02%3A_Alkanes_and_Cycloalkanes/2.07%3A_Chemical_Properties_of_Alkanes"
       ],
       [
        "2.8",
        "Halogenated Hydrocarbons",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/02%3A_Alkanes_and_Cycloalkanes/2.08%3A_Halogenated_Hydrocarbons"
       ],
       [
        "2.9",
        "Cycloalkanes",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/02%3A_Alkanes_and_Cycloalkanes/2.09%3A_Cycloalkanes"
       ],
       [
        "3.1",
        "Alkenes- Structures and Names",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/03%3A_Alkenes_Alkynes_and_Aromatic_Compounds/3.01%3A_Alkenes-_Structures_and_Names"
       ],
       [
        "3.2",
        "Cis-Trans Isomers (Geometric Isomers)",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/03%3A_Alkenes_Alkynes_and_Aromatic_Compounds/3.02%3A_Cis-Trans_Isomers_(Geometric_Isomers)"
       ],
       [
        "3.3",
        "Physical Properties of Alkenes",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/03%3A_Alkenes_Alkynes_and_Aromatic_Compounds/3.03%3A_Physical_Properties_of_Alkenes"
       ],
       [
        "3.4",
        "Chemical Properties of Alkenes",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/03%3A_Alkenes_Alkynes_and_Aromatic_Compounds/3.04%3A_Chemical_Properties_of_Alkenes"
       ],
       [
        "3.5",
        "Polymers",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/03%3A_Alkenes_Alkynes_and_Aromatic_Compounds/3.05%3A_Polymers"
       ],
       [
        "3.6",
        "Alkynes",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/03%3A_Alkenes_Alkynes_and_Aromatic_Compounds/3.06%3A_Alkynes"
       ]
      ]
     },
     "concepts": [
      "classifying carbons (1°, 2°, 3°, 4°)",
      "saturated vs unsaturated hydrocarbons",
      "constitutional (structural) isomers",
      "cis–trans isomers",
      "conformations",
      "IUPAC naming (-ane, -ene, -yne)",
      "cycloalkanes",
      "intermolecular forces, boiling and melting points, solubility",
      "addition, substitution, elimination",
      "combustion and halogenation of alkanes",
      "hydrogenation, halogenation, hydrohalogenation, hydration",
      "Markovnikov's rule",
      "polymers"
     ],
     "games": [
      "functionalgroups",
      "organicreactions",
      "lewisstructures",
      "stereochemistry",
      "IMF"
     ],
     "videos": [
      "9lxWINhQtUc",
      "OxLTA0CZrd4",
      "kEkvxf6e-Ro",
      "JutTTWvB2wQ",
      "b4DBut72xEI",
      "Dcun-l5jM9w"
     ],
     "playlists": [
      "PLPg4WVI9v3T0",
      "PLB_ao9WCzngU"
     ],
     "icon": "fuel"
    },
    {
     "id": "3",
     "label": "Unit 3",
     "title": "Aromatic Compounds", "needs": ["2"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/03%3A_Alkenes_Alkynes_and_Aromatic_Compounds/3.07%3A_Aromatic_Compounds-_Benzene",
      "sections": [
       [
        "3.7",
        "Aromatic Compounds- Benzene",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/03%3A_Alkenes_Alkynes_and_Aromatic_Compounds/3.07%3A_Aromatic_Compounds-_Benzene"
       ],
       [
        "3.8",
        "Structure and Nomenclature of Aromatic Compounds",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/03%3A_Alkenes_Alkynes_and_Aromatic_Compounds/3.08%3A_Structure_and_Nomenclature_of_Aromatic_Compounds"
       ]
      ]
     },
     "concepts": [
      "structure of benzene",
      "naming substituted benzenes",
      "ortho, meta, para",
      "phenyl group",
      "polynuclear aromatic hydrocarbons",
      "electrophilic aromatic substitution: halogenation, nitration, sulfonation"
     ],
     "games": [
      "functionalgroups"
     ],
     "videos": [],
     "playlists": [],
     "icon": "benzene",
     "keys": "benzene rings, ortho/meta/para"
    },
    {
     "id": "4",
     "label": "Unit 4",
     "title": "Alcohols, Phenols, Thiols, and Ethers", "needs": ["1", "2"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/04%3A_Alcohols_Phenols_Ethers_and_Thiols",
      "sections": [
       [
        "4.1",
        "Organic Compounds with Functional Groups",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/04%3A_Alcohols_Phenols_Ethers_and_Thiols/4.01%3A_Organic_Compounds_with_Functional_Groups"
       ],
       [
        "4.2",
        "Alcohols - Nomenclature and Classification",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/04%3A_Alcohols_Phenols_Ethers_and_Thiols/4.02%3A_Alcohols_-_Nomenclature_and_Classification"
       ],
       [
        "4.3",
        "Physical Properties of Alcohols",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/04%3A_Alcohols_Phenols_Ethers_and_Thiols/4.03%3A_Physical_Properties_of_Alcohols"
       ],
       [
        "4.4",
        "Reactions that Form Alcohols",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/04%3A_Alcohols_Phenols_Ethers_and_Thiols/4.04%3A_Reactions_that_Form_Alcohols"
       ],
       [
        "4.5",
        "Reactions of Alcohols",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/04%3A_Alcohols_Phenols_Ethers_and_Thiols/4.05%3A_Reactions_of_Alcohols"
       ],
       [
        "4.6",
        "Glycols and Glycerol",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/04%3A_Alcohols_Phenols_Ethers_and_Thiols/4.06%3A_Glycols_and_Glycerol"
       ],
       [
        "4.7",
        "Phenols",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/04%3A_Alcohols_Phenols_Ethers_and_Thiols/4.07%3A_Phenols"
       ],
       [
        "4.8",
        "Ethers",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/04%3A_Alcohols_Phenols_Ethers_and_Thiols/4.08%3A_Ethers"
       ],
       [
        "4.9",
        "Organic Sulfur Compounds",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/04%3A_Alcohols_Phenols_Ethers_and_Thiols/4.09%3A_Organic_Sulfur_Compounds"
       ],
       [
        "4.10",
        "Acidity of Alcohols and Phenols",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/04%3A_Alcohols_Phenols_Ethers_and_Thiols/4.10%3A_Acidity_of_Alcohols_and_Phenols"
       ]
      ]
     },
     "concepts": [
      "classifying alcohols (1°, 2°, 3°)",
      "functional and positional isomers",
      "naming alcohols, phenols, ethers, thiols",
      "hydrogen bonding and physical properties",
      "acidity of alcohols vs phenols",
      "dehydration of alcohols",
      "Zaitsev's rule",
      "oxidation of alcohols and thiols"
     ],
     "games": [
      "functionalgroups",
      "organicreactions"
     ],
     "videos": [
      "nN-RMEEbjLI",
      "l3Sb_GWBano",
      "veiUgkx_Dlc"
     ],
     "playlists": [
      "PLTXHJHUi44RA"
     ],
     "icon": "wine"
    },
    {
     "id": "5",
     "label": "Unit 5",
     "title": "Aldehydes and Ketones", "needs": ["4"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/05%3A_Aldehydes_and_Ketones",
      "sections": [
       [
        "5.1",
        "Aldehydes and Ketones- Structure and Names",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/05%3A_Aldehydes_and_Ketones/5.01%3A_Aldehydes_and_Ketones-_Structure_and_Names"
       ],
       [
        "5.2",
        "Properties of Aldehydes and Ketones",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/05%3A_Aldehydes_and_Ketones/5.02%3A_Properties_of_Aldehydes_and_Ketones"
       ],
       [
        "5.3",
        "Adding Alcohols to Aldehydes and Ketones- Hemiacetals and Acetals",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/05%3A_Aldehydes_and_Ketones/5.03%3A_Adding_Alcohols_to_Aldehydes_and_Ketones-_Hemiacetals_and_Acetals"
       ],
       [
        "5.4",
        "Reduction and Oxidation (Redox) Reactions",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/05%3A_Aldehydes_and_Ketones/5.04%3A_Reduction_and_oxidation_(redox)_reactions"
       ]
      ]
     },
     "concepts": [
      "carbonyl group",
      "naming aldehydes and ketones",
      "functional group priority",
      "physical properties",
      "oxidation and reduction",
      "Tollens' and Benedict's tests",
      "hemiacetals and acetals",
      "hydrolysis of acetals"
     ],
     "games": [
      "functionalgroups",
      "organicreactions"
     ],
     "videos": [
      "K0oEXP7JBZU",
      "1KPqZ2pp9bg",
      "whVLjQhx3FI"
     ],
     "playlists": [
      "PLKQkUY4NWfyg"
     ],
     "icon": "carbonyl",
     "keys": "carbonyl group, acetals"
    },
    {
     "id": "6",
     "label": "Unit 6",
     "title": "Chirality", "needs": ["1"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/05%3A_Aldehydes_and_Ketones/5.05%3A_Introduction_to_stereochemistry",
      "sections": [
       [
        "5.5",
        "Introduction to Stereochemistry",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/05%3A_Aldehydes_and_Ketones/5.05%3A_Introduction_to_stereochemistry"
       ],
       [
        "3.2",
        "Cis-Trans Isomers (Geometric Isomers)",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/03%3A_Alkenes_Alkynes_and_Aromatic_Compounds/3.02%3A_Cis-Trans_Isomers_(Geometric_Isomers)"
       ],
       [
        "8.2",
        "Classes of Monosaccharides",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/08%3A_Carbohydrates/8.02%3A_Classes_of_Monosaccharides"
       ]
      ]
     },
     "concepts": [
      "handedness",
      "identifying chiral centers",
      "enantiomers",
      "diastereomers",
      "Fischer projections",
      "D and L notation"
     ],
     "games": [
      "stereochemistry",
      "chiralitypilot",
      "carbohydrates"
     ],
     "videos": [
      "4Z7_TvNmeR4",
      "RudBXy5lTuU"
     ],
     "playlists": [
      "PLEgyNetRxDQQ"
     ],
     "icon": "hands",
     "keys": "mirror images, chiral carbons"
    },
    {
     "id": "7",
     "label": "Unit 7",
     "title": "Carboxylic Acids and Esters", "needs": ["4", "5"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/06%3A_Carboxylic_Acids_and_Esters",
      "sections": [
       [
        "6.1",
        "Carboxylic Acids - Structures and Names",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/06%3A_Carboxylic_Acids_and_Esters/6.01%3A_Carboxylic_Acids_-_Structures_and_Names"
       ],
       [
        "6.2",
        "The Formation of Carboxylic Acids",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/06%3A_Carboxylic_Acids_and_Esters/6.02%3A_The_Formation_of_Carboxylic_Acids"
       ],
       [
        "6.3",
        "Physical Properties of Carboxylic Acids",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/06%3A_Carboxylic_Acids_and_Esters/6.03%3A_Physical_Properties_of_Carboxylic_Acids"
       ],
       [
        "6.4",
        "Chemical Properties of Carboxylic Acids- Ionization and Neutralization",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/06%3A_Carboxylic_Acids_and_Esters/6.04%3A_Chemical_Properties_of_Carboxylic_Acids-_Ionization_and_Neutralization"
       ],
       [
        "6.5",
        "Esters - Structures and Names",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/06%3A_Carboxylic_Acids_and_Esters/6.05%3A_Esters_-_Structures_and_Names"
       ],
       [
        "6.6",
        "Physical Properties of Esters",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/06%3A_Carboxylic_Acids_and_Esters/6.06%3A_Physical_Properties_of_Esters"
       ],
       [
        "6.7",
        "Preparation of Esters",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/06%3A_Carboxylic_Acids_and_Esters/6.07%3A_Preparation_of_Esters"
       ],
       [
        "6.8",
        "Hydrolysis of Esters",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/06%3A_Carboxylic_Acids_and_Esters/6.08%3A_Hydrolysis_of_Esters"
       ],
       [
        "6.9",
        "Esters of Phosphoric Acid",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/06%3A_Carboxylic_Acids_and_Esters/6.09%3A_Esters_of_Phosphoric_Acid"
       ],
       [
        "6.10",
        "Acid-base reactions",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/06%3A_Carboxylic_Acids_and_Esters/6.10%3A_Acid-base_reactions"
       ]
      ]
     },
     "concepts": [
      "acyl functional groups",
      "naming carboxylic acids and esters",
      "benzoic acid derivatives",
      "acidity of carboxylic acids",
      "carboxylate salts",
      "neutralization",
      "Fischer esterification",
      "acid hydrolysis of esters",
      "saponification"
     ],
     "games": [
      "phcharge",
      "functionalgroups",
      "organicreactions"
     ],
     "videos": [
      "2pwJ5G0uOtA",
      "vfSSUIcgzTY"
     ],
     "playlists": [
      "PLAwGSAn_Me9U"
     ],
     "icon": "acid",
     "keys": "esterification, saponification"
    },
    {
     "id": "8",
     "label": "Unit 8",
     "title": "Amines and Amides", "needs": ["7"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/07%3A_Amines_and_Amides",
      "sections": [
       [
        "7.1",
        "Amines - Structures and Names",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/07%3A_Amines_and_Amides/7.01%3A_Amines_-_Structures_and_Names"
       ],
       [
        "7.2",
        "Physical Properties of Amines",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/07%3A_Amines_and_Amides/7.02%3A_Physical_Properties_of_Amines"
       ],
       [
        "7.3",
        "Amines as Bases",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/07%3A_Amines_and_Amides/7.03%3A_Amines_as_Bases"
       ],
       [
        "7.4",
        "Amides- Structures and Names",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/07%3A_Amines_and_Amides/7.04%3A_Amides-_Structures_and_Names"
       ],
       [
        "7.5",
        "Physical Properties of Amides",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/07%3A_Amines_and_Amides/7.05%3A_Physical_Properties_of_Amides"
       ],
       [
        "7.6",
        "Formation of Amides",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/07%3A_Amines_and_Amides/7.06%3A_Formation_of_Amides"
       ],
       [
        "7.7",
        "Chemical Properties of Amides- Hydrolysis",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/07%3A_Amines_and_Amides/7.07%3A_Chemical_Properties_of_Amides-_Hydrolysis"
       ],
       [
        "7.8",
        "Heterocyclic Nitrogen Compounds",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/07%3A_Amines_and_Amides/7.08%3A_Heterocyclic_Nitrogen_Compounds"
       ],
       [
        "7.9",
        "Amines in Plants- Alkaloids",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/07%3A_Amines_and_Amides/7.09%3A_Amines_in_Plants-_Alkaloids"
       ],
       [
        "7.10",
        "Polyamides and Polyesters",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/07%3A_Amines_and_Amides/7.10%3A_Polyamides_and_Polyesters"
       ],
       [
        "7.11",
        "Neurotransmitters",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/07%3A_Amines_and_Amides/7.11%3A_Neurotransmitters"
       ]
      ]
     },
     "concepts": [
      "classifying amines and amides",
      "heterocyclic amines",
      "naming amines (aniline) and amides",
      "basicity of amines",
      "ammonium salts",
      "amidation",
      "hydrolysis of amides",
      "neurotransmitters",
      "polyesters, polyamides, peptides"
     ],
     "games": [
      "functionalgroups",
      "organicreactions",
      "phcharge"
     ],
     "videos": [
      "HU4KHyptdVA"
     ],
     "playlists": [
      "PLAwGSAn_Me9U"
     ],
     "icon": "amine",
     "keys": "basicity, peptide bonds"
    },
    {
     "id": "9",
     "label": "Unit 9",
     "title": "Carbohydrates", "needs": ["5", "6"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/08%3A_Carbohydrates",
      "sections": [
       [
        "8.1",
        "Carbohydrates",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/08%3A_Carbohydrates/8.01%3A_Carbohydrates"
       ],
       [
        "8.2",
        "Classes of Monosaccharides",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/08%3A_Carbohydrates/8.02%3A_Classes_of_Monosaccharides"
       ],
       [
        "8.3",
        "Important Hexoses",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/08%3A_Carbohydrates/8.03%3A_Important_Hexoses"
       ],
       [
        "8.4",
        "Cyclic Structures of Monosaccharides",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/08%3A_Carbohydrates/8.04%3A_Cyclic_Structures_of_Monosaccharides"
       ],
       [
        "8.5",
        "Properties of Monosaccharides",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/08%3A_Carbohydrates/8.05%3A_Properties_of_Monosaccharides"
       ],
       [
        "8.6",
        "Disaccharides",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/08%3A_Carbohydrates/8.06%3A_Disaccharides"
       ],
       [
        "8.7",
        "Polysaccharides",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/08%3A_Carbohydrates/8.07%3A_Polysaccharides"
       ]
      ]
     },
     "concepts": [
      "aldoses and ketoses",
      "Fischer projections",
      "D and L sugars",
      "epimers",
      "Haworth projections",
      "alpha and beta anomers",
      "mutarotation",
      "glucose, galactose, fructose",
      "reducing sugars",
      "sugar alcohols",
      "maltose, lactose, sucrose",
      "starch, glycogen, cellulose",
      "glycosidic linkages"
     ],
     "games": [
      "carbohydrates",
      "stereochemistry"
     ],
     "videos": [
      "417CUTR3H1E",
      "5L0AmyTCyi4",
      "xMjXa2mliZA",
      "fBVx-i_Ehmc",
      "ckrRl0L3sr4",
      "pwyW-X99GI8"
     ],
     "playlists": [
      "PLRdcExlgOw6g"
     ],
     "icon": "sugar",
     "keys": "sugars, Fischer & Haworth projections"
    },
    {
     "id": "10",
     "label": "Unit 10",
     "title": "Lipids", "needs": ["7"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/09%3A_Lipids",
      "sections": [
       [
        "9.1",
        "Fatty Acids",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/09%3A_Lipids/9.01%3A_Fatty_Acids"
       ],
       [
        "9.2",
        "Fats and Oils",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/09%3A_Lipids/9.02%3A_Fats_and_Oils"
       ],
       [
        "9.3",
        "Glycerophospholipids",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/09%3A_Lipids/9.03%3A_Glycerophospholipids"
       ],
       [
        "9.4",
        "Sphingolipids",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/09%3A_Lipids/9.04%3A_Sphingolipids"
       ],
       [
        "9.5",
        "Membranes and Membrane Lipids",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/09%3A_Lipids/9.05%3A_Membranes_and_Membrane_Lipids"
       ],
       [
        "9.6",
        "Steroids",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/09%3A_Lipids/9.06%3A_Steroids"
       ]
      ]
     },
     "concepts": [
      "steroids and cholesterol",
      "bile salts",
      "steroid hormones",
      "fat-soluble vitamins",
      "eicosanoids (prostaglandins, leukotrienes)",
      "fatty acids, saturation, omega",
      "waxes",
      "triacylglycerols: fats and oils",
      "hydrogenation and saponification",
      "phospholipids and sphingolipids",
      "cell membranes and transport"
     ],
     "games": [
      "lipids",
      "IMF"
     ],
     "videos": [
      "BQwU9Z7myeg",
      "Heg74N-mZms",
      "M7VkdbGkPXY",
      "gO3YPk_2lTE"
     ],
     "playlists": [
      "PLaaGAcANvhHw"
     ],
     "icon": "lipid",
     "keys": "fats, steroids, cell membranes"
    },
    {
     "id": "11",
     "label": "Unit 11",
     "title": "Amino Acids and Proteins", "needs": ["6", "7", "8"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/10%3A_Amino_Acids_and_Proteins",
      "sections": [
       [
        "10.1",
        "Properties of Amino Acids",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/10%3A_Amino_Acids_and_Proteins/10.01%3A_Properties_of_Amino_Acids"
       ],
       [
        "10.2",
        "Acid-Base Properties of Amino Acids",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/10%3A_Amino_Acids_and_Proteins/10.02%3A_Acid-Base_Properties_of_Amino_Acids"
       ],
       [
        "10.3",
        "Reactions of Amino Acids",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/10%3A_Amino_Acids_and_Proteins/10.03%3A_Reactions_of_Amino_Acids"
       ],
       [
        "10.4",
        "Peptides",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/10%3A_Amino_Acids_and_Proteins/10.04%3A_Peptides"
       ],
       [
        "10.5",
        "Proteins",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/10%3A_Amino_Acids_and_Proteins/10.05%3A_Proteins"
       ],
       [
        "10.6",
        "Primary structure of proteins",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/10%3A_Amino_Acids_and_Proteins/10.06%3A_Primary_structure_of_proteins"
       ],
       [
        "10.7",
        "Secondary structure of proteins",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/10%3A_Amino_Acids_and_Proteins/10.07%3A_Secondary_structure_of_proteins"
       ],
       [
        "10.8",
        "Tertiary structure of proteins",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/10%3A_Amino_Acids_and_Proteins/10.08%3A_Tertiary_structure_of_proteins"
       ],
       [
        "10.9",
        "Quaternary structure of proteins",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/10%3A_Amino_Acids_and_Proteins/10.09%3A_Quaternary_structure_of_proteins"
       ],
       [
        "10.10",
        "Protein misfolding and denaturation",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/10%3A_Amino_Acids_and_Proteins/10.10%3A_Protein_misfolding_and_denaturation"
       ]
      ]
     },
     "concepts": [
      "amino acid R-group classification",
      "1- and 3-letter abbreviations",
      "zwitterions",
      "isoelectric point",
      "peptide bonds",
      "naming peptides",
      "primary, secondary, tertiary, quaternary structure",
      "protein hydrolysis and denaturation"
     ],
     "games": [
      "aminoacids",
      "phcharge",
      "IMF"
     ],
     "videos": [
      "Y_bXmJDoANI",
      "ec1npXqFdDM"
     ],
     "playlists": [
      "PLFRtXsYv2DZs"
     ],
     "icon": "protein"
    },
    {
     "id": "12",
     "label": "Unit 12",
     "title": "Enzymes and Vitamins", "needs": ["11"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/11%3A_Enzymes_and_Vitamins",
      "sections": [
       [
        "11.1",
        "Enzymes",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/11%3A_Enzymes_and_Vitamins/11.01%3A_Enzymes"
       ],
       [
        "11.2",
        "Enzyme Action",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/11%3A_Enzymes_and_Vitamins/11.02%3A_Enzyme_Action"
       ],
       [
        "11.3",
        "Enzyme Activity",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/11%3A_Enzymes_and_Vitamins/11.03%3A_Enzyme_Activity"
       ],
       [
        "11.4",
        "Enzyme Inhibition",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/11%3A_Enzymes_and_Vitamins/11.04%3A_Enzyme_Inhibition"
       ],
       [
        "11.5",
        "Enzyme Cofactors and Vitamins",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/11%3A_Enzymes_and_Vitamins/11.05%3A_Enzyme_Cofactors_and_Vitamins"
       ],
       [
        "11.6",
        "Enzyme Regulation- Allosteric Control and Feedback Inhibition",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/11%3A_Enzymes_and_Vitamins/11.06%3A_Enzyme_Regulation-_Allosteric_Control_and_Feedback_Inhibition"
       ],
       [
        "11.7",
        "Enzyme Regulation - Covalent Modification and Genetic Control",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/11%3A_Enzymes_and_Vitamins/11.07%3A_Enzyme_Regulation_-_Covalent_Modification_and_Genetic_Control"
       ]
      ]
     },
     "concepts": [
      "catalysts and enzyme specificity",
      "lock-and-key and induced fit",
      "six enzyme classes",
      "effect of pH, temperature, concentration",
      "allosteric and feedback control",
      "enzyme inhibition",
      "cofactors and vitamins"
     ],
     "games": [
      "enzymes"
     ],
     "videos": [],
     "playlists": [],
     "icon": "enzyme",
     "keys": "lock-and-key, inhibitors, cofactors"
    },
    {
     "id": "13",
     "label": "Unit 13",
     "title": "Nucleic Acids and Protein Synthesis", "needs": ["9", "11"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/12%3A_Nucleic_Acids_and_Protein_Synthesis",
      "sections": [
       [
        "12.1",
        "Nucleotides",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/12%3A_Nucleic_Acids_and_Protein_Synthesis/12.01%3A_Nucleotides"
       ],
       [
        "12.2",
        "Nucleic Acid Structure",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/12%3A_Nucleic_Acids_and_Protein_Synthesis/12.02%3A_Nucleic_Acid_Structure"
       ],
       [
        "12.3",
        "DNA Replication",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/12%3A_Nucleic_Acids_and_Protein_Synthesis/12.03%3A_DNA_Replication"
       ],
       [
        "12.4",
        "Ribonucleic acid (RNA) and transcription",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/12%3A_Nucleic_Acids_and_Protein_Synthesis/12.04%3A_Ribonucleic_acid_(RNA)_and_transcription"
       ],
       [
        "12.5",
        "Structure and Function of RNA",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/12%3A_Nucleic_Acids_and_Protein_Synthesis/12.05%3A_Structure_and_Function_of_RNA"
       ],
       [
        "12.6",
        "Protein Synthesis and the Genetic Code",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/12%3A_Nucleic_Acids_and_Protein_Synthesis/12.06%3A_Protein_Synthesis_and_the_Genetic_Code"
       ],
       [
        "12.7",
        "Mutations and Genetic Diseases",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/12%3A_Nucleic_Acids_and_Protein_Synthesis/12.07%3A_Mutations_and_Genetic_Diseases"
       ],
       [
        "12.8",
        "Viruses",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/12%3A_Nucleic_Acids_and_Protein_Synthesis/12.08%3A_Viruses"
       ],
       [
        "12.9",
        "Genetic engineering",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/12%3A_Nucleic_Acids_and_Protein_Synthesis/12.09%3A_Genetic_engineering"
       ]
      ]
     },
     "concepts": [
      "nucleotides",
      "DNA and RNA structure",
      "types of RNA",
      "DNA replication",
      "transcription and translation",
      "genetic code",
      "mutations",
      "recombinant DNA",
      "viruses"
     ],
     "games": [
      "nucleicacids",
      "aminoacids"
     ],
     "videos": [],
     "playlists": [],
     "icon": "dna",
     "keys": "replication, transcription, translation"
    },
    {
     "id": "14",
     "label": "Unit 14",
     "title": "Carbohydrate Metabolism", "needs": ["9", "12"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/13%3A_Carbohydrate_Metabolism",
      "sections": [
       [
        "13.1",
        "Basics of metabolism",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/13%3A_Carbohydrate_Metabolism/13.01%3A_Basics_of_metabolism"
       ],
       [
        "13.2",
        "ATP- the Universal Energy Currency",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/13%3A_Carbohydrate_Metabolism/13.02%3A_ATP-_the_Universal_Energy_Currency"
       ],
       [
        "13.3",
        "Digestion (Stage I of Catabolism)",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/13%3A_Carbohydrate_Metabolism/13.03%3A_Digestion_(Stage_I_of_Catabolism)"
       ],
       [
        "13.4",
        "Stage II of Carbohydrate Catabolism",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/13%3A_Carbohydrate_Metabolism/13.04%3A_Stage_II_of_Carbohydrate_Catabolism"
       ],
       [
        "13.5",
        "Oxidation of glucose -the glycolysis",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/13%3A_Carbohydrate_Metabolism/13.05%3A_Oxidation_of_glucose_-the_glycolysis"
       ],
       [
        "13.6",
        "Other Sugars and the Pentose Phosphate Pathway",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/13%3A_Carbohydrate_Metabolism/13.06%3A_Other_Sugars_and_the_Pentose_Phosphate_Pathway"
       ],
       [
        "13.7",
        "Glycogen Metabolism- Glycogenesis and Glycogenolysis",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/13%3A_Carbohydrate_Metabolism/13.07%3A_Glycogen_Metabolism-_Glycogenesis_and_Glycogenolysis"
       ],
       [
        "13.8",
        "Gluconeogenesis- Glucose Synthesis from Noncarbohydrates",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/13%3A_Carbohydrate_Metabolism/13.08%3A_Gluconeogenesis-_Glucose_Synthesis_from_Noncarbohydrates"
       ],
       [
        "13.9",
        "Regulation of Glucose Metabolism and Metabolism During Stress",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/13%3A_Carbohydrate_Metabolism/13.09%3A_Regulation_of_Glucose_Metabolism_and_Metabolism_During_Stress"
       ]
      ]
     },
     "concepts": [
      "catabolism and anabolism",
      "coenzymes in metabolism",
      "digestion of carbohydrates",
      "glycolysis",
      "pyruvate: aerobic and anaerobic",
      "pentose phosphate pathway",
      "glycogenesis and glycogenolysis",
      "gluconeogenesis",
      "Cori cycle"
     ],
     "games": [
      "metabolism"
     ],
     "videos": [],
     "playlists": [],
     "icon": "bread",
     "keys": "glycolysis, gluconeogenesis"
    },
    {
     "id": "15",
     "label": "Unit 15",
     "title": "Metabolism and Energy", "needs": ["12"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/14%3A_Metabolism_and_Energy_Production",
      "sections": [
       [
        "14.1",
        "Overview of Stage II of Catabolism",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/14%3A_Metabolism_and_Energy_Production/14.01%3A_Overview_of_Stage_II_of_Catabolism"
       ],
       [
        "14.2",
        "Stage III of Catabolism",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/14%3A_Metabolism_and_Energy_Production/14.02%3A_Stage_III_of_Catabolism"
       ],
       [
        "14.3",
        "Citric acid cycle",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/14%3A_Metabolism_and_Energy_Production/14.03%3A_Citric_acid_cycle"
       ],
       [
        "14.4",
        "Oxidative Phosphorylation",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/14%3A_Metabolism_and_Energy_Production/14.04%3A_Oxidative_Phosphorylation"
       ],
       [
        "14.5",
        "Energy Output in Complete Glucose Catabolism",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/14%3A_Metabolism_and_Energy_Production/14.05%3A_Energy_Output_in_Complete_Glucose_Catabolism"
       ]
      ]
     },
     "concepts": [
      "citric acid cycle",
      "electron transport chain",
      "oxidative phosphorylation",
      "ATP yield from glucose",
      "malate–aspartate shuttle"
     ],
     "games": [
      "metabolism"
     ],
     "videos": [],
     "playlists": [],
     "icon": "lightning",
     "keys": "ATP, citric acid cycle"
    },
    {
     "id": "16",
     "label": "Unit 16",
     "title": "Lipid Metabolism", "needs": ["10", "15"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/15%3A_Metabolism_of_Lipids_and_Proteins",
      "sections": [
       [
        "15.1",
        "Digestion of Lipids and Lipoprotein Transport",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/15%3A_Metabolism_of_Lipids_and_Proteins/15.01%3A_Digestion_of_Lipids_and_Lipoprotein_Transport"
       ],
       [
        "15.2",
        "Storage and Mobilization of Triacylglycerols",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/15%3A_Metabolism_of_Lipids_and_Proteins/15.02%3A_Storage_and_Mobilization_of_Triacylglycerols"
       ],
       [
        "15.3",
        "Fatty Acid Activation and Transport",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/15%3A_Metabolism_of_Lipids_and_Proteins/15.03%3A_Fatty_Acid_Activation_and_Transport"
       ],
       [
        "15.4",
        "Oxidation of fatty acids",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/15%3A_Metabolism_of_Lipids_and_Proteins/15.04%3A_Oxidation_of_fatty_acids"
       ],
       [
        "15.5",
        "Ketone Bodies and Ketoacidosis",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/15%3A_Metabolism_of_Lipids_and_Proteins/15.05%3A_Ketone_Bodies_and_Ketoacidosis"
       ],
       [
        "15.6",
        "Biosynthesis of Fatty Acids",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/15%3A_Metabolism_of_Lipids_and_Proteins/15.06%3A_Biosynthesis_of_Fatty_Acids"
       ]
      ]
     },
     "concepts": [
      "digestion of triacylglycerols",
      "fat mobilization",
      "glycerol metabolism",
      "fatty acid activation and carnitine shuttle",
      "beta-oxidation",
      "ATP from fatty acids",
      "ketone bodies",
      "lipogenesis"
     ],
     "games": [
      "metabolism"
     ],
     "videos": [],
     "playlists": [],
     "icon": "avocado",
     "keys": "beta-oxidation, ketone bodies"
    },
    {
     "id": "17",
     "label": "Unit 17",
     "title": "Amino Acid Metabolism", "needs": ["11", "15"],
     "read": {
      "url": "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/15%3A_Metabolism_of_Lipids_and_Proteins/15.07%3A_Digestion_of_Proteins",
      "sections": [
       [
        "15.7",
        "Digestion of Proteins",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/15%3A_Metabolism_of_Lipids_and_Proteins/15.07%3A_Digestion_of_Proteins"
       ],
       [
        "15.8",
        "Removing the Nitrogen - Transamination and Oxidative Deamination",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/15%3A_Metabolism_of_Lipids_and_Proteins/15.08%3A_Removing_the_Nitrogen_-_Transamination_and_Oxidative_Deamination"
       ],
       [
        "15.9",
        "The Urea Cycle",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/15%3A_Metabolism_of_Lipids_and_Proteins/15.09%3A_The_Urea_Cycle"
       ],
       [
        "15.10",
        "Fates of the Amino Acid Carbon Skeletons",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/15%3A_Metabolism_of_Lipids_and_Proteins/15.10%3A_Fates_of_the_Amino_Acid_Carbon_Skeletons"
       ],
       [
        "15.11",
        "Biosynthesis of Nonessential Amino Acids",
        "https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Organic_and_Biological_Chemistry_for_FCC/15%3A_Metabolism_of_Lipids_and_Proteins/15.11%3A_Biosynthesis_of_Nonessential_Amino_Acids"
       ]
      ]
     },
     "concepts": [
      "protein digestion",
      "nitrogen balance",
      "transamination",
      "oxidative deamination",
      "urea cycle",
      "essential vs non-essential amino acids"
     ],
     "games": [
      "metabolism"
     ],
     "videos": [],
     "playlists": [],
     "icon": "egg",
     "keys": "transamination, urea cycle"
    },
    {
     "id": "review",
     "label": "Review",
     "title": "Exam & Final Review",
     "read": null,
     "concepts": [
      "exam review",
      "final exam review",
      "review of every unit"
     ],
     "games": [
      "finalexam",
      "carboncosmos",
      "trailmixture"
     ],
     "videos": [],
     "playlists": [],
     "icon": "exam"
    }
   ]
  }
 ]
};
