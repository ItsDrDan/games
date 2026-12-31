/* Watch It Happen on the Study Hub: which of the textbooks' step-by-step animations belong to which chapter or unit.
   Shown on each chapter page (index.html) and on 3b.html, through ddWatch.mount (brand/watch.v1.js, where the ids and titles are).
   "condensation:2" opens that animation on its third version (0 is the first). A chapter with no line shows nothing.
   The animations are not games: never add them to data/hub.js. Run `node tools/check_hub.js` after editing,
   and change the data/watch.js?v= stamp in index.html and 3b.html. */
window.HUB_WATCH = {
 "3A": {
  "2": "ray drop foil neutron",
  "3": "lines",
  "4": "give",
  "7": "boil",
  "9": "dissolve",
  "10": "metal",
  "12": "kw",
  "13": "balance"
 },
 "1A": {
  "2": "ray drop foil neutron",
  "4": "metal",
  "6": "lines",
  "7": "give",
  "10": "boil",
  "11": "dissolve"
 },
 "1B": {
  "13": "balance",
  "14": "kw",
  "17": "metal"
 },
 "3B": {
  "2": "doors friends",
  "3": "benzene",
  "4": "hunt oxidation disulfide",
  "5": "oxidation reduction hemiacetal",
  "7": "condensation hydrolysis soap",
  "8": "amine condensation:1 hydrolysis:1",
  "9": "snake haworth condensation:2 hydrolysis:2",
  "10": "condensation hydrolysis soap doors:1",
  "11": "aaph condensation:1 disulfide denature",
  "12": "enzyme denature",
  "13": "protein",
  "14": "hydrolysis:2 glycolysis",
  "15": "cac etc",
  "16": "betaox",
  "17": "transamination"
 }
};
