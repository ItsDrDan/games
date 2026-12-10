/* methods.v1.js: "How we solve it in class" method cards, in Dr. Dan's own words, shown next to a game's worked answer.

   One copy of each method lives here, so a game, the Final Boss bank or the textbook can all show the same class steps.
   Every card names where its wording comes from (his slides, keys or YouTube lessons).

   Load:  <script src="https://itsdrdan.github.io/games/brand/methods.v1.js" defer></script>
   Use:   ddMethod.html('stoich.mass')              HTML for one card (a closed <details>; '' if the id is unknown)
          ddMethod.html('stoich.mass', {open:true})  same, opened
          ddMethod.has('stoich.mass')                true if that card exists
          ddMethod.list()                            every card id
          ddMethod.cards                             the card data: {id: {title, map, steps, tip, from}}
          ddMethod.add({id: card, ...})              add or replace cards (for testing a new set before it is merged here)

   Card fields: title (what it solves), map (the solution map, optional), steps (array, his order), tip (optional),
   from (source line shown small at the bottom). Text is HTML: use <sub>/<sup>, never a raw "<" in text. */
(function () {
  if (window.ddMethod) return;
  var C = {
    /* ---------- Stoichiometry (CHEM 3A Ch 11; Lecture 23, Lectures 24–25, Ch 11 KEY, Skill Check #10 KEY) ---------- */
    'stoich.recipe': {
      title: 'Recipe ratios',
      steps: [
        'Read the equation like a recipe: 1 frame + 2 wheels → 1 bicycle.',
        'Write the number relationship as a conversion factor: <b>2 wheels per bicycle</b>.',
        'Multiply what you have by that factor, with what you want on top.'
      ],
      tip: 'Moles work the same way as dozens: 2 dozen wheels make 1 dozen bicycles.',
      from: 'Lecture 23 (Ch 11), the bicycle recipe'
    },
    'stoich.moleRatio': {
      title: 'Mole ratio from a balanced equation',
      steps: [
        '<b>First step: BALANCE!</b>',
        'Read the coefficients: in N<sub>2</sub> + 3 H<sub>2</sub> → 2 NH<sub>3</sub>, 1 N<sub>2</sub> is needed to make 2 NH<sub>3</sub>.',
        'Build the mole ratio: <b>desired on top, given on the bottom</b>.',
        'Multiply the given moles by the ratio.'
      ],
      tip: 'Coefficients are only used in the mole ratio. They aren’t considered when converting grams to moles.',
      from: 'Lecture 23 (Ch 11), slides 8–9; Lectures 24–25'
    },
    'stoich.mass': {
      title: 'Mass to mass (grams → grams)',
      map: 'grams given → moles given → moles desired → grams desired',
      steps: [
        '<b>First step: BALANCE!</b>',
        'Write the solution map.',
        'Problem gives grams → start by converting to moles (÷ molar mass of the given).',
        'Mole ratio from the coefficients: desired on top, given on the bottom.',
        'Convert moles desired to grams (× molar mass of the desired).'
      ],
      tip: 'Be specific with your units: don’t write “mol,” write “mol Li”; don’t write “g,” write “g LiF.”',
      from: 'Lecture 23 (Ch 11), slides 4 and 9; Lectures 24–25, summary slide'
    },
    'stoich.solution': {
      title: 'Solution stoichiometry (mL and molarity)',
      map: 'volume given → moles given → moles desired → volume (or grams) desired',
      steps: [
        '<b>Balance the equation first.</b>',
        'mL → L: × (1 L / 1000 mL).',
        'L × molarity → moles. Write molarity as a factor, for example 0.100 mol NaOH / 1 L NaOH.',
        'Mole ratio: desired on top, given on the bottom.',
        'Convert out: ÷ molarity (mol per L) for a volume, or × molar mass for grams.'
      ],
      tip: 'Molarity means mol per liter, so liters × molarity = moles.',
      from: 'Ch 11 KEY (Ba(OH)<sub>2</sub> + H<sub>3</sub>PO<sub>4</sub>); Lectures 21–22, Solution Concentrations'
    },
    'stoich.gasSTP': {
      title: 'Gas stoichiometry at STP',
      map: 'mass given → mol given → mol gas → volume gas',
      steps: [
        '<b>Balance the equation first!</b>',
        'Write the solution map.',
        'Grams → moles (÷ molar mass), then the mole ratio to the gas.',
        'At STP, <b>1 mol gas = 22.4 L</b>: × (22.4 L / 1 mol).'
      ],
      tip: '22.4 L per mol only works at STP (1.00 atm and 273.15 K). Anywhere else, use PV = nRT. Liters of one gas to liters of another gas at the same conditions? The 22.4 L factors cancel, so the mole ratio works as a liter ratio.',
      from: 'Ch 11 KEY, Q7; YouTube: Gas Law Stoichiometry Part 1'
    },
    'stoich.gasVolVol': {
      title: 'Gas volume to gas volume (at STP)',
      map: 'liters given → liters desired (coefficients as a liter ratio)',
      steps: [
        'First step: <b>BALANCE!</b>',
        'Both gases at STP? “You can use the coefficients to define a liter to liter ratio.” N<sub>2</sub> + 3 H<sub>2</sub> → 2 NH<sub>3</sub> means 2 L NH<sub>3</sub> = 3 L H<sub>2</sub>.',
        'Set it up like a mole ratio, desired on top and given on the bottom: 5.5 L H<sub>2</sub> × (2 L NH<sub>3</sub> / 3 L H<sub>2</sub>) = 3.7 L NH<sub>3</sub>.',
        'The long way gives the same answer: L given → mol given (1 mol / 22.4 L) → mol desired (mole ratio) → L desired (22.4 L / 1 mol). The 22.4 L factors cancel.'
      ],
      tip: 'Why it works: gases are “indiscriminate particles that you can’t tell the difference between” (kinetic molecular theory), so at the same conditions equal volumes hold equal moles.',
      from: 'YouTube: Gas Law Stoichiometry Part 1 (STP, Ideal Gas Law PV = nRT); Ch 11 KEY'
    },
    'stoich.gasIdeal': {
      title: 'Gas stoichiometry not at STP (PV = nRT)',
      map: 'mass given → mol given → mol gas → PV = nRT → volume gas',
      steps: [
        '<b>Balance the equation first!</b>',
        'Use the stoichiometry chain to get moles of the gas.',
        'Get the units ready: T in K (°C + 273.15), P in atm (mmHg ÷ 760), V in L (mL ÷ 1000).',
        'Use PV = nRT with R = 0.08206 L·atm/(mol·K), and solve for what you need.',
        'Gas collected over water: P<sub>gas</sub> = P<sub>total</sub> − P<sub>water</sub>.'
      ],
      tip: 'Going the other way (a gas volume given)? Use PV = nRT first to get moles, then the mole ratio.',
      from: 'Ch 11 KEY, Q6 (gas over water) and Q10 (glucose at 37 °C)'
    },
    'stoich.limiting': {
      title: 'Limiting reactant and leftovers',
      map: 'grams given → moles given → moles desired → grams desired (once for each reactant)',
      steps: [
        '<b>First step: BALANCE!</b>',
        'Assume each reactant is limiting: take each one all the way to the same product.',
        '<b>The reactant that produces the least amount of product is our limiting reactant.</b>',
        'That smaller amount is the most product you can make (the theoretical yield).',
        'Leftovers: ask how much of the excess reactant is used up by the limiting reactant, then start − used = left over.'
      ],
      tip: 'Limiting reactants are used up before the excess reactant. A bigger mass does not mean more product.',
      from: 'Lectures 24–25 (Ch 11), slides 10–18; Ch 11 KEY (“Assuming C<sub>3</sub>H<sub>8</sub> is limiting”)'
    },
    'stoich.yield': {
      title: 'Theoretical and percent yield',
      steps: [
        'Theoretical yield = the stoichiometry answer (use the limiting reactant if you are given two amounts).',
        'Actual yield = how much you obtain in lab (the experimental yield).',
        '<b>Percent yield = actual yield ÷ theoretical yield × 100%</b>.'
      ],
      tip: 'Both yields must be in the same unit (both grams or both moles).',
      from: 'YouTube: How to Calculate Theoretical and Percent Yield; Ch 11 KEY'
    },
    /* ---------- Measurement (CHEM 3A Ch 1) ---------- */
    /* ---------- Measurement, sig figs, conversions, algebra (CHEM 3A Ch 1; Lectures 1–2, Saturday Lecture 3, Ch 1 KEY, YouTube Math Skills) ---------- */
    'meas.sfCount': {
    title: 'Counting significant figures',
    steps: [
      'Rule 1: <b>All nonzero digits, and zeros sandwiched by nonzero digits, are significant</b> (1,009 has four).',
      'Rule 2: <b>Trailing zeros are significant if the number has a decimal point</b> (400 has one; 12,080. has five).',
      'Rule 3: in a number smaller than 1 (“0.____”), <b>leading zeros are placeholders and are NOT significant</b>, but trailing zeros are (0.02000 has four).',
      'Scientific notation: count the digits in the “A” part. The × 10<sup>B</sup> part only holds placeholder zeros.'
    ],
    tip: 'Label every zero: sandwiched, trailing or leading. A zero between two nonzero digits is a “sandwiched zero,” so it always counts.',
    from: 'Lecture 1–2, slides 23–26 and 32; Ch 1 KEY, Q5; YouTube: Significant Figures (Math Skills to Ace Chemistry)'
    },
    'meas.exact': {
    title: 'Exact or measured?',
    steps: [
      'Ask: was this number read from an instrument, or is it exact?',
      'Exact numbers are <b>counting numbers</b> (12 ducks, 6 pies), <b>formula numbers</b> and <b>definitions</b> (“There are 12 inches in a foot”).',
      '<b>Exact numbers have INFINITE sig figs</b>, so they never limit a calculation.',
      'A measured value shows its precision: the digits you are sure of plus one estimated digit.'
    ],
    from: 'Lecture 1–2, slide 28; Ch 1 KEY, page 2 and Q5d–e (“Exact - infinite”)'
    },
    'meas.round': {
    title: 'Rounding',
    steps: [
      'Find the last digit you keep (the last sig fig, or the place you are asked for) and <b>underline</b> it.',
      'Look to the digit to its right.',
      '<b>0 – 4: round down. 5 – 9: round up.</b>',
      'Keep placeholder zeros so the number stays the same size. If those zeros would look significant, use scientific notation.'
    ],
    tip: 'A common error: rounding 8,823 to two sig figs and writing 88 or 880. Rounding never changes how big the number is: it is 8,800. (If someone owed you $8,800, you would not accept $880.)',
    from: 'Lecture 1–2, slides 44–45; Ch 1 KEY, Q1 and Q6; YouTube: Rounding Significant Figures'
    },
    'meas.sci': {
    title: 'Scientific notation',
    steps: [
      'Write the number as <b>A × 10<sup>B</sup></b>. “A” records all the sig figs and is between 1 and 10.',
      'Move the decimal point until the number is between 1 and 10. Count how many places you moved it: that is B.',
      '<b>Moved LEFT → positive exponent. Moved RIGHT → negative exponent.</b>',
      'Back to standard form: move the decimal point the opposite way. A positive exponent moves it RIGHT; a negative exponent moves it LEFT.'
    ],
    tip: 'Check your work: 3 × 10<sup>2</sup> is “3 with 100,” which is 300, our original number.',
    from: 'Lecture 1–2, slides 31–37; Ch 1 KEY, Q2–3; YouTube: Scientific Notation'
    },
    'meas.mulDiv': {
    title: 'Sig figs when you multiply or divide',
    steps: [
      'Count the sig figs in each measured number. Exact numbers don’t count.',
      '<b>When multiplying or dividing, round the answer to the same number of sig figs as the number with the fewest sig figs.</b>',
      'The units multiply or divide too: in × in = in<sup>2</sup>.'
    ],
    tip: 'Your calculator does not follow sig fig rules. You may need to round, or add back significant trailing zeros.',
    from: 'Lecture 1–2, slide 43; Ch 1 KEY, page 4 and Q7c'
    },
    'meas.addSub': {
    title: 'Sig figs when you add or subtract',
    steps: [
      'Stack the numbers so the decimal points line up.',
      '<b>When adding or subtracting, the answer has the same number of decimal places as the number with the fewest decimal places.</b>',
      'No decimal point? Find the place of the last sig fig in each number (25430 km − 3500 km + 200 km: the hundreds place).',
      'You can only combine quantities that have identical units.',
      'A difference (Δ, mass by difference, volume delivered) is always <b>final − initial</b>, and it follows this same rule.'
    ],
    from: 'Lecture 1–2, slide 48; Ch 1 KEY, Q7a–b; YouTube: How to Prepare for the CHEM 3A Lab Practical, Part 2'
    },
    'meas.multi': {
    title: 'Several operations in one problem',
    steps: [
      '<b>Follow order of operations</b> (PEMDAS): parentheses, then exponents, then × and ÷, then + and −. Treat the top and the bottom of a fraction as if each is in parentheses.',
      'Work one operation at a time and write down each calculator number (don’t round it).',
      'Trace through the order of operations. At each step use that step’s rule (+ −: decimal places; × ÷: sig figs) and <b>underline the least significant figure</b>.',
      '<b>Wait until the end to round (ALWAYS!)</b>. Then round to the digit you underlined last.'
    ],
    tip: '“Use a line to bookkeep your final significant digit.”',
    from: 'Lecture 1–2, slides 49–51; Ch 1 KEY, page 4 example; YouTube: Order of Operations and Rounding'
    },
    'meas.reading': {
    title: 'Reading tick marks (ruler, cylinder, buret, thermometer)',
    steps: [
      'Find the size of the smallest tick marks.',
      'Write every digit you are certain of.',
      '<b>We are always allowed to estimate one more digit beyond the size of the tick mark.</b>',
      'Liquids: always read from the “tip” of the meniscus (the bottom of the curve).',
      'Write the unit.'
    ],
    tip: 'A ruler with 0.1 cm marks always gives two decimal places. If the edge sits right on the 3 cm line, record 3.00 cm.',
    from: 'Lecture 1–2, slides 20–22; Ch 1 KEY, page 3 and Q4; YouTube: How to Prepare for the CHEM 3A Lab Practical, Part 2'
    },
    'meas.digital': {
    title: 'Digital readings (balance, thermometer, stopwatch)',
    steps: [
      '<b>When you write anything down from the balance, include all the digits.</b>',
      'The last digit shown is the estimated digit, so write it even when it is a zero.',
      'Then count the sig figs with the usual rules.'
    ],
    from: 'YouTube: How to Prepare for the CHEM 3A Lab Practical, Part 2; Ch 1 KEY, page 2 (“one estimated (uncertain) digit is reported”)'
    },
    'meas.density': {
    title: 'Density (a formula or a conversion factor)',
    steps: [
      'Way 1, as a formula: <b>d = m / V</b>.',
      'Way 2, as a conversion factor: <b>a density is a conversion factor between mass and volume</b>. 1.00 g/mL means 1.00 g water = 1 mL water.',
      'Mass → volume: start with the mass and put grams on the bottom: 243.12 g × (1 cm<sup>3</sup> / 10.3 g).',
      'Volume → mass: start with the volume and put grams on top: 35.2 mL × (1.12 g / 1 cm<sup>3</sup>).',
      'Round to the fewest sig figs (× ÷ rule). Reminder: 1 cm<sup>3</sup> = 1 mL.'
    ],
    tip: 'Density is an <b>intensive</b> property: it doesn’t change if more matter is added. A drop of ethanol and a gallon of ethanol have the same density.',
    from: 'Saturday Lecture 3, slides 37–46; Ch 1 KEY, Q12–13; YouTube: Density and Properties of Matter'
    },
    'meas.displacement': {
    title: 'Volume (and density) by displacement',
    steps: [
      'Read the water level before (initial) and after the object goes in (final), one estimated digit past the tick marks.',
      '<b>Volume of the object = final − initial.</b>',
      'Subtraction: the volume keeps the fewest decimal places.',
      'Density: d = m / V, rounded to the fewest sig figs.'
    ],
    tip: 'Forgetting to subtract the two volumes is “one of the most common mistakes students make.”',
    from: 'YouTube: Finding Density using the Displacement Method; Quiz #2, Q3'
    },
    'meas.prefixes': {
    title: 'Metric prefixes',
    steps: [
      'A prefix is a letter in front of a unit that changes the size of the unit.',
      'Know the green sheet table: tera (T) 10<sup>12</sup>, giga (G) 10<sup>9</sup>, mega (M) 10<sup>6</sup>, kilo (k) 10<sup>3</sup>, deci (d) 10<sup>−1</sup>, centi (c) 10<sup>−2</sup>, milli (m) 10<sup>−3</sup>, micro (µ) 10<sup>−6</sup>, nano (n) 10<sup>−9</sup>, pico (p) 10<sup>−12</sup>, femto (f) 10<sup>−15</sup>.',
      'Read each one as a relationship: <b>1 T[unit] = 10<sup>12</sup> [unit]</b>, so 1 km = 10<sup>3</sup> m and 1 mg = 10<sup>−3</sup> g.',
      'Prefixes above the base unit are big (positive exponents). Prefixes below it are tiny (negative exponents).'
    ],
    tip: 'Mnemonic: “The great Mighty King Henry died by drinking chocolate milk Monday night” (giga, mega, kilo, hecto, deca, base unit, deci, centi, milli, micro, nano).',
    from: 'Lecture 1–2, slides 53–54 and 59; green sheet; YouTube: Unit Conversions (Math Skills to Ace Chemistry)'
    },
    'meas.prefix': {
    title: 'One-step metric conversion',
    steps: [
      '<b>Given unit × (conversion factor) = desired unit.</b> Start with the given number by itself.',
      'Write the relationship. Both ways are right: 1 g = 1000 mg (1 mg = 10<sup>−3</sup> g).',
      'Turn it into a conversion factor with the given unit on the <b>bottom</b>, so it cancels (“opposites cancel”). For km → m: 10<sup>3</sup> m / 1 km or 1 m / 10<sup>−3</sup> km.',
      'Multiply everything on top, then divide by everything on the bottom.',
      'Pure unit conversions use definitions, so <b>the number of sig figs doesn’t change</b>.'
    ],
    tip: 'The smaller unit has more of it, and the bigger unit is always 1: 1 L = 1000 mL.',
    from: 'Lecture 1–2, slides 56–59; YouTube: Unit Conversions; Unit Conversion Practice Problems'
    },
    'meas.chain': {
    title: 'Prefix to prefix (go through the base unit)',
    map: 'mg → g → kg',
    steps: [
      'Plan the route through the base unit: first do one conversion to the base unit, then a second conversion out to the unit you want.',
      'Factor 1, given prefix → base unit: 3.6 mg × (10<sup>−3</sup> g / 1 mg).',
      'Factor 2, base unit → desired prefix: × (1 kg / 10<sup>3</sup> g).',
      'Check each factor: the unit you want gone is on the bottom, so it cancels.',
      'Multiply the tops, divide by the bottoms. The sig figs stay the same (definitions are exact).'
    ],
    from: 'Saturday Lecture 3, slides 21–22 (Convert 3.6 mg to kg); YouTube: Unit Conversions'
    },
    'meas.cubed': {
    title: 'Squared and cubed units (cm³, mL, L)',
    map: 'cm<sup>3</sup> → mL → L',
    steps: [
      'Write the solution map.',
      '<b>1 mL = 1 cm<sup>3</sup></b> exactly, and 1 L = 1000 cm<sup>3</sup>.',
      'For a squared or cubed unit, square or cube the <b>whole</b> conversion factor, number and unit: (100 cm / 1 m)<sup>3</sup>.',
      'Multiply through as one string of conversion factors. Exact factors don’t change the sig figs.'
    ],
    from: 'Saturday Lecture 3, slides 23 and 27–28; Ch 1 KEY, Q9 and Q11'
    },
    'meas.rearrange': {
    title: 'Rearranging an equation (get the unknown by itself)',
    steps: [
      'Find the unknown you are solving for.',
      'Get it <b>by itself</b>: do the same thing to <b>both sides</b>. Undo × by dividing both sides, ÷ by multiplying both sides, + or − by subtracting or adding on both sides.',
      'What you did to both sides cancels on one side: divide both sides of P<sub>1</sub>V<sub>1</sub> = P<sub>2</sub>V<sub>2</sub> by P<sub>2</sub>, and the P<sub>2</sub>s cancel.',
      'Write the rearranged formula (V<sub>2</sub> = P<sub>1</sub>V<sub>1</sub> / P<sub>2</sub>), then plug in your numbers.'
    ],
    tip: 'Rearrange first, plug in second. Most mistakes come from rearranging incorrectly, so check each move.',
    from: 'YouTube: Gas Laws Part 1 (Boyle’s, Charles’s); Exam Review #3 (2024)'
    },
    'meas.plugin': {
    title: 'Plugging numbers into a formula',
    steps: [
      '<b>Rearrange first</b> to get the unknown by itself.',
      'Check the units. Quantities that must cancel need the same units, so convert first (°C → K, mL → L).',
      'Plug in every value with its unit.',
      'On the calculator, put parentheses around the top and the bottom, or use the fraction button.',
      'Round at the end: × ÷ to the fewest sig figs, + − to the fewest decimal places.'
    ],
    from: 'YouTube: Gas Laws Part 1; Exam Review #3 (2024); Order of Operations and Rounding'
    },
    'meas.kelvin': {
    title: 'Celsius and kelvin',
    steps: [
      '<b>K = °C + 273.15</b> (green sheet).',
      'To find Celsius, solve for it: °C = K − 273.15. You are just adding and subtracting.',
      'Kelvin has no degree sign and never goes negative.'
    ],
    from: 'Green sheet; YouTube: temperature'
    },
    'meas.tempF': {
    title: 'Fahrenheit and Celsius',
    steps: [
      'Green sheet: <b>°C = (°F − 32) / 1.8</b> and <b>°F = 1.8 × °C + 32</b>.',
      'To find °C: subtract 32 first (it is in parentheses), then divide by 1.8. (155 − 32) / 1.8 = 68.3 °C.',
      'To find °F: multiply by 1.8 first, then add 32.'
    ],
    tip: 'Some books use 5/9 and 9/5. Both work, but the 1.8 form is the one on the green sheet and the one Dr. Dan uses.',
    from: 'Green sheet; Lecture 18 (Gas Laws Part I), “C = (F – 32)/1.8”; YouTube: temperature'
    },
    /* ---------- Dosage (CHEM 3A Ch 1 dimensional analysis; Ch 1 KEY Q15–17, Saturday Lecture 3, YouTube Dimensional Analysis / Percentages / Dilutions) ---------- */
    'dose.chain': {
    title: 'A dosage problem as one conversion-factor chain',
    map: 'the term by itself → … → the unit asked for',
    steps: [
      'Write out what you know (<b>Givens</b>) and what you need (<b>Desired</b>).',
      '<b>Start with the term by itself</b> (the order, the bag volume, the patient’s weight), not with a conversion factor.',
      'Every “per,” “in each,” “has,” or slash is a conversion factor: 160 mg acetaminophen per 5.0 mL elixir.',
      'Put the unit you want to cancel on the <b>bottom</b>: “opposites cancel.” Be specific with units: “mg drug,” “kg body,” “mL elixir.”',
      'Keep adding factors until only the unit asked for is left. Multiply the tops, divide by the bottoms.',
      'Round to the fewest sig figs in the data.'
    ],
    tip: 'Set up the whole problem as one string of conversion factors multiplied together. “Let the units guide your thinking.”',
    from: 'Ch 1 KEY, page 6 and Q15–17; Saturday Lecture 3, slides 26 and 50; YouTube: Dimensional Analysis (Math Skills to Ace Chemistry)'
    },
    'dose.weight': {
    title: 'Weight-based doses (mg per kg)',
    map: 'lb body → kg body → mg drug → mL',
    steps: [
      'Start with the patient’s weight, the term by itself.',
      'Weight in pounds? Convert first: × (<b>1 kg / 2.205 lb</b>), so pounds cancel pounds.',
      'Use the order as a factor with kg on the bottom: 5.0 mg drug / 1 kg body.',
      'Need a volume? Use the label strength with mg on the bottom: 5.0 mL elixir / 160 mg drug.',
      'Given a number of times per day? Fold it in: 5 mg/kg two times per day is 10 mg per kg per day.',
      'The weight and the medicine information set the sig figs: 6.3 kg × (5.0 mg / 1 kg) × (5.0 mL / 160 mg) = 0.98 mL.'
    ],
    tip: 'Don’t mix mg of drug with lb or kg of body weight. They are all masses, but not of the same thing.',
    from: 'Ch 1 KEY, Q17 (acetaminophen for a 6.3 kg baby); YouTube: Dimensional Analysis (naproxen, “2.205 pounds is one kilogram”)'
    },
    'dose.supply': {
    title: 'How many doses, or how many days a bottle lasts',
    map: 'mL in the bottle → tsp → doses → days',
    steps: [
      'Start with what is in the bottle (500. mL).',
      'Convert to the dose unit: 1 tsp = 5 mL, and 3 tsp = 1 TBS.',
      'Use the dose as a factor: 1 dose / 2.0 tsp.',
      'Use the schedule: 1 day / 4 doses.',
      'Report by sig figs (2.0 tsp gives two). The KEY also accepts the whole number of complete doses or days, because the bottle runs out before the last one.'
    ],
    from: 'Ch 1 KEY, Q15–16 (cough syrup bottle); YouTube: Dimensional Analysis (naproxen, “how many days will the bottle last?”)'
    },
    'dose.percent': {
    title: 'A percent as a conversion factor',
    steps: [
      '<b>Percent means “out of one hundred”</b> (/100).',
      'Write the percent as part over total: 0.90% (m/v) NaCl means 0.90 g NaCl / 100 mL solution.',
      'Start with the term by itself (the volume, or the grams you need), then use the percent factor with the old unit on the bottom.'
    ],
    tip: 'Ask which is the part and which is the total: the part goes on top, the total on the bottom.',
    from: 'Saturday Lecture 3, slides 54–59; YouTube: Percentages (Math Skills to Ace Chemistry); Solution Concentrations'
    },
    'dose.dilution': {
    title: 'Dilutions (M₁V₁ = M₂V₂)',
    steps: [
      'Write out M<sub>1</sub>, V<sub>1</sub>, M<sub>2</sub> and V<sub>2</sub> separately, and put a question mark by the one you need. The stock solution (the most concentrated one) is M<sub>1</sub>.',
      '<b>M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub></b>. It works for percents too: C<sub>1</sub>V<sub>1</sub> = C<sub>2</sub>V<sub>2</sub>.',
      'Rearrange to get the unknown by itself (divide both sides), then plug in. V<sub>1</sub> and V<sub>2</sub> must be in the same unit.',
      'The rest of the final volume is water: final volume − volume of stock.'
    ],
    tip: 'As the volume goes up, the concentration goes down. A stock has to be more concentrated than the solution you want to make.',
    from: 'YouTube: Dilutions; Exam Review #3 (2024)'
    },

    /* ---------- Atoms, electrons, nuclear (Ch 2–3, 14) ---------- */
    /* ---------- Atoms and the periodic table (CHEM 3A Ch 2; Lecture 5, Lecture 9, Chapter 2 KEY) ---------- */
    'atom.symbols': {
    title: 'Element symbols',
    steps: [
      'Each element is abbreviated with a chemical symbol of <b>one or two letters</b>: Hydrogen – H, Helium – He, Carbon – C, Neon – Ne.',
      'Most symbols come from the English name.',
      '<b>Others are not so obvious</b>: they come from the Latin name. Sodium – Na (natrium), Potassium – K (kalium), Iron – Fe (ferrum), Copper – Cu (cuprum), Gold – Au (aurum).',
      'One comes from German: Tungsten – W (wolfram).'
    ],
    tip: 'The atomic number on top of each box is the number of protons. The whole table is in order of it, so you can count to find an element.',
    from: 'Lecture 5 (Atomic Theory), slides 41 and 44–45; YT: How to Use the Periodic Table'
    },
    'atom.groupPeriod': {
    title: 'Groups and periods',
    steps: [
      '<b>Columns = groups or families. Rows = periods.</b>',
      'Main groups are labeled with “A” and a Roman numeral I–VIII. Transition groups are labeled with “B”.',
      'Some tables number every column across, 1 to 18. Both labels are fine: “18 or VIIIA”, “16 or VIA”.',
      'Period = the row number, counting down from the top (row 1 is H and He).',
      'Class example: astatine (At) is in the halogens (Group VIIA), Period 6.'
    ],
    from: 'Lecture 5, slides 51–52; Chapter 2 KEY, Q5; YT: Periodic Trends'
    },
    'atom.families': {
    title: 'Family names',
    steps: [
      'Columns = groups or families. <b>Elements in the same group have similar properties!</b>',
      'Group IA = alkali metals. Group IIA = alkaline-earth metals.',
      'Group VA = pnictogens. Group VIA = chalcogens.',
      'Group VIIA = halogens. Group VIIIA = noble gases.',
      'The B groups in the middle are the transition metals (their properties are less predictable).'
    ],
    tip: 'Class example: astatine is a halogen (Group VIIA), Period 6.',
    from: 'Lecture 5, slides 46 and 50–52'
    },
    'atom.metalType': {
    title: 'Metal, nonmetal or metalloid?',
    steps: [
      'Find the zig-zag line: <b>“Zig-Zag Starting with B.”</b>',
      'Left side of the table: <b>metals</b>. Good conductors of heat and electricity, shiny, lose electrons easily.',
      'Right side of the table: <b>nonmetals</b>. Poor conductors, tend to gain electrons.',
      'On the zig-zag: <b>metalloids</b>. Intermediate properties; they make semiconductors.'
    ],
    tip: 'From the Swap-Drop video: a metal “has to be on the left side of the zigzag.”',
    from: 'Lecture 5, slides 47–49; YT: Swap-Drop'
    },
    'atom.ions': {
    title: 'Predictable ions (cations and anions)',
    steps: [
      'Atoms gain or lose valence electrons to get a noble gas configuration (the octet rule).',
      'Metals lose electrons and become positive <b>cations</b>. <b>The positive charge is equal to how many electrons are lost.</b>',
      'Nonmetals gain electrons and become negative <b>anions</b>. <b>The negative charge is equal to how many electrons are gained.</b>',
      'Read the charge from the column: the whole group 1 (IA) column is 1+, the whole group 2 (IIA) column is 2+. Noble gases are “a big fat zero”; step back one column at a time: VIIA 1−, VIA 2−, VA 3−. “Critical that you memorize this!”',
      'Al, Zn and Ag have one charge too: “the steps.” Start at aluminum and walk down: Al 3+, Zn 2+, Ag 1+ (“one step, two step, three step”).',
      'Write the charge after the symbol, number first, then the sign: Ca<sup>2+</sup>, O<sup>2−</sup>.'
    ],
    tip: 'Cat-ions have paws, so they are “pawsitive.” An-ions are like onions: negative (they make you cry).',
    from: 'Lecture 5, slides 54–58; Lecture 9, slides 10–11 and 32; YT: Cations and Anions; YT: Swap-Drop'
    },
    'atom.isotopes': {
    title: 'Isotopes and nuclide symbols',
    steps: [
      'Z = atomic number = # protons. “The number of protons controls the identity of the atom.”',
      'A = mass number = # protons + # neutrons.',
      '# neutrons = A − Z.',
      'Two ways to identify isotopes: <sup>A</sup><sub>Z</sub>X, or X-A (Ne-20).',
      'Neutral atom: # electrons = # protons. Ion: charge = # protons − # electrons.'
    ],
    tip: 'Isotopes are atoms of the same element with a different number of neutrons.',
    from: 'Lecture 5, slides 41 and 59–62; Isotopes lecture; YT: How to Use the Periodic Table'
    },
    
    /* ---------- Light and the Bohr model (CHEM 3A Ch 3; Lecture 7, Chapter 3 Electrons KEY) ---------- */
    'atom.light': {
    title: 'Light calculations (c = λν, E = hν)',
    steps: [
      'Write down the three equations: c = λν, E = hν, E = hc/λ. “It’s just a plug and play equation.”',
      'Constants: c = 2.998 × 10<sup>8</sup> m/s and h = 6.626 × 10<sup>−34</sup> J·s.',
      'Get the units ready: λ in m (1 nm = 10<sup>−9</sup> m), ν in s<sup>−1</sup> = Hz (1 MHz = 10<sup>6</sup> Hz), E in J.',
      'Rearrange for what you want (ν = c/λ, λ = c/ν), plug in, and solve.',
      'Class example: 104.1 MHz → λ = c/ν = 2.880 m.'
    ],
    tip: 'Smaller wavelength, higher frequency = higher energy.',
    from: 'Lecture 7, slides 5–12; Chapter 3 Electrons KEY, Q12; YT: ElectroMagnetic Radiation Chemistry'
    },
    'atom.spectrum': {
    title: 'The electromagnetic spectrum',
    steps: [
      'Long wavelength to short: radio waves, microwaves, infrared, visible, ultraviolet, X-rays, gamma rays.',
      'Visible light is a slim region between <b>400 nm and 750 nm</b>.',
      '<b>Smaller wavelength, higher frequency = higher energy.</b>',
      'λ and ν are inverse: as one goes up, the other goes down. Energy goes up with frequency.'
    ],
    tip: 'Gamma rays and X-rays have the most energy; radio waves have too little energy to damage anything.',
    from: 'Lecture 7, slides 6–13; YT: ElectroMagnetic Radiation Chemistry'
    },
    'atom.bohr': {
    title: 'Bohr model: excitation and relaxation',
    steps: [
      '“Note: This model only works for H atoms!” Electrons move in orbits labeled n. The higher n is, the bigger the orbit (farther from the nucleus).',
      'Orbits are quantized: only certain levels are allowed.',
      '<b>Excitation</b>: small n → larger n. It needs energy (the atom absorbs a photon).',
      '<b>Relaxation</b>: large n → small n. The atom releases a photon of light.',
      'The photon energy equals the energy gap, so each line in a spectrum is one transition. Emission spectra are like bar codes: every element has its own.'
    ],
    tip: 'Like stairs: going from the 1st floor to the 5th takes more work than going to the 2nd.',
    from: 'Lecture 7, slides 17–27; YT: ElectroMagnetic Radiation Chemistry Part 2'
    },
    
    /* ---------- Periodic trends (CHEM 3A Ch 3; Lecture 9, Chapter 3 KEY; electronegativity from Lecture 13) ---------- */
    'atom.trends': {
    title: 'Periodic trends: size, ionization energy, metallic character',
    steps: [
      'Atomic size: <b>down a group, larger</b> (a larger valence, outermost, orbital). <b>Across a period, smaller</b> (stronger attraction between the valence electrons and the nucleus).',
      'So the biggest atoms are at the bottom left and the smallest at the top right.',
      'Ionization energy = the energy it takes to remove an electron from a neutral atom. “Electrons are harder to pull off when they’re closer to the nucleus”: I.E. increases across a period and decreases down a group.',
      'Metallic character: metals are on the left. The farther you go from the nonmetals (down and to the left), the more metallic.',
      'Ions: a cation is smaller than its neutral atom; an anion is larger. More charge, bigger effect.'
    ],
    tip: 'Class example, smallest to largest radius: S, P, Ga.',
    from: 'Lecture 9, slides 12–25; Chapter 3 Electrons KEY, Q11; YT: Periodic Trends'
    },
    'atom.electroneg': {
    title: 'Electronegativity',
    steps: [
      'Electronegativity is the “pull” an atom exerts on electrons when it forms bonds.',
      'It goes <b>up and to the right</b>, the same direction as ionization energy. Fluorine is the most electronegative.',
      'Use the values on your periodic table handout: F 4.0, O 3.5, Cl 3.0, S 2.5, P 2.1, As 2.0.'
    ],
    tip: 'Like sharing a milkshake: the more electronegative atom takes more of the “electron milkshake.”',
    from: 'Lecture 13 (VSEPR and Polarity); class electronegativity handout; YT: Electronegativity and Polarity Part 1'
    },
    /* ---------- Electrons: shells, configurations, orbital diagrams, ions (CHEM 3A Ch 3; Lecture 7, Lecture 9, Chapter 3 Electrons KEY, Quiz #4) ---------- */
    'econf.shells': {
    title: 'Shells, subshells and orbitals',
    steps: [
      'Shell = all the orbitals with the same n. Subshell = the orbitals in a shell with the same shape (letter). Orbital = the 3D region where an electron is likely to be found.',
      'Hotel analogy: shell = floor, subshell = style of room, orbital = the room.',
      'Count by pattern: an s subshell has 1 orbital, p has 3, d has 5, f has 7.',
      'Shell n has n subshells: shell 1 = 1s; shell 2 = 2s, 2p; shell 3 = 3s, 3p, 3d; shell 4 = 4s, 4p, 4d, 4f.',
      '<b>Only 2 electrons fit per orbital</b>, so electrons = orbitals × 2 (a p subshell holds 6).',
      'Bigger n → larger and higher energy. Shapes: s is spherical, p is a “pair” of lobes, d is a “double pair” of lobes.'
    ],
    from: 'Lecture 7, slides 31–36, 41–48 and 53'
    },
    'econf.config': {
    title: 'Writing an electron configuration',
    steps: [
      'Count the electrons: a neutral atom has as many electrons as protons (Z).',
      '<b>Aufbau</b>: always fill the lowest energy subshells first. Use the <b>Diagonal Method</b> (“needs to be memorized”): 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f…',
      'Or read the periodic table like a book, left to right and top to bottom: s-block, p-block, d-block (n − 1), f-block (n − 2).',
      'Each subshell holds: s 2, p 6, d 10, f 14 electrons.',
      'Check yourself: <b>add up the superscripts</b>. They must equal the number of electrons.',
      'Noble gas configuration: the core is the noble gas one row above, written in brackets: Mg = [Ne]3s<sup>2</sup>.'
    ],
    tip: 'Exceptions: Cr and Mo end in s<sup>1</sup>d<sup>5</sup>; Cu, Ag and Au end in s<sup>1</sup>d<sup>10</sup>.',
    from: 'Lecture 7, slides 37, 44 and 53–58; Lecture 9, slides 3–4; YT: Electron Configuration; YT: Orbital Diagrams'
    },
    'econf.orbitalDiagram': {
    title: 'Orbital diagrams',
    steps: [
      'Write the electron configuration first. The superscripts tell you how many arrows go in each subshell.',
      'Start at the bottom (1s) and go up the energy axis. <b>Aufbau</b>: always fill the lowest energy orbitals first.',
      '<b>Pauli</b>: only 2 electrons fit per orbital, paired with opposite spins (↑↓).',
      '<b>Hund’s rule</b>: in degenerate orbitals (same shape and n), put one electron in each box first, all pointing the same way. Then pair them up.',
      'Check yourself: count your arrows. They must equal the number of electrons.'
    ],
    tip: '“Your own private room”: roommates each take their own bedroom before anyone doubles up.',
    from: 'Lecture 7, slides 38, 42–45; Quiz #4, Q3; YT: Orbital Diagrams'
    },
    'econf.ions': {
    title: 'Electron configurations of ions',
    steps: [
      'Start from the neutral atom’s configuration.',
      'Anion: add the extra electrons. S<sup>2−</sup>: 3p<sup>4</sup> → 3p<sup>6</sup>, the same as Ar.',
      'Cation: <b>“We always remove electrons from highest n (valence electrons) first!”</b> Take from the highest subshell (2p before 2s).',
      'Transition metals: “Ions of transition metals pull from the highest n orbital, not the last orbital in the configuration! <b>4s leave first!!!!!</b>” Ti = [Ar]4s<sup>2</sup>3d<sup>2</sup>, so Ti<sup>2+</sup> = [Ar]3d<sup>2</sup>.',
      'Check yourself: the superscripts add up to Z minus the charge.'
    ],
    from: 'Lecture 7, slides 60–61; Lecture 9, slides 9 and 27–28'
    },
    'econf.exceptions': {
    title: 'The five exceptions: Cr, Mo, Cu, Ag, Au',
    steps: [
      'These five do not follow the filling order exactly.',
      'Chromium family (Cr, Mo): half-filled. Cr = [Ar]4s<sup>1</sup>3d<sup>5</sup>, “sort of like a special Hund’s rule.”',
      'Copper family (Cu, Ag, Au): “Filled d better than filled s.” Cu = [Ar]4s<sup>1</sup>3d<sup>10</sup>.',
      '<b>Never write __s<sup>2</sup>__d<sup>4</sup> or __s<sup>2</sup>__d<sup>9</sup></b> for these transition metals.'
    ],
    from: 'Lecture 9, slides 6–8; YT: Orbital Diagrams'
    },
    'econf.valence': {
    title: 'Valence and core electrons',
    steps: [
      'Valence electrons: the outermost shell, the electrons in the shell with the highest n.',
      'Core electrons: tucked away in lower energy orbitals. They are not involved in chemistry. In [Ne]3s<sup>2</sup>, the 10 [Ne] electrons are core.',
      '<b>Main group elements have # of valence electrons equal to their group number</b> (Group IIIA → 3 valence electrons).',
      'Elements in the same group have the same valence configuration, so they have similar properties.'
    ],
    from: 'Lecture 7, slides 57–58; Lecture 9, slides 29–31; Lecture 5, slide 46'
    },
    'econf.blocks': {
    title: 'Blocks of the periodic table',
    steps: [
      'The periodic table is organized by the orbitals that carry the electrons.',
      'The first two columns on the left are the s-block. The six columns on the right are the p-block.',
      'The middle (the B groups, transition metals) is the d-block. The two rows at the bottom are the f-block.',
      'The row number is n for s and p. For d it is n − 1 (row 4 → 3d); for f it is n − 2 (row 6 → 4f).'
    ],
    from: 'Lecture 7, slide 55; Lecture 9, slide 4; YT: Electron Configuration'
    },
    /* ---------- Nuclear chemistry (CHEM 3A Ch 14; Lecture 30, Chapter 17-16 KEY, YouTube nuclear lessons) ---------- */
    'nuc.decayTypes': {
    title: 'Types of radiation and what they change',
    steps: [
      'Alpha (α) is identical to a helium nucleus, <sup>4</sup><sub>2</sub>He: the mass number decreases by 4 and the atomic number decreases by 2.',
      'Beta (β) is a high-energy electron, <sup>0</sup><sub>−1</sub>e: a neutron breaks down into a proton, so the atomic number goes up by 1. The mass number stays the same.',
      'Positron (β<sup>+</sup>), <sup>0</sup><sub>+1</sub>e: a proton becomes a neutron. The atomic number goes down by 1; the mass number stays the same.',
      'Electron capture: the nucleus captures an electron (<sup>0</sup><sub>−1</sub>e is a reactant). The atomic number goes down by 1.',
      'Gamma (γ) is pure energy, <sup>0</sup><sub>0</sub>γ: the mass number and atomic number stay the same. An “m” after the mass number (Tc-99m) marks the excited nucleus.'
    ],
    tip: 'Several decays in a row? Do one step at a time and keep track of the top and bottom numbers.',
    from: 'Lecture 30, slides 6, 13 and 17–23; YT: Nuclear Chemistry'
    },
    'nuc.balance': {
    title: 'Completing nuclear equations',
    steps: [
      'Write out the incomplete nuclear reaction.',
      'Determine what is missing.',
      '<b>The sum of the mass numbers and the sum of the atomic numbers are equal</b> for the reactants and the products: top = top, bottom = bottom.',
      'Find the new nucleus symbol: look up its atomic number (the bottom number) on the periodic table.',
      'Complete and balance, then add up both sides to check.'
    ],
    tip: 'Bombardment (transmutation): the small particle that hits the nucleus goes on the left side.',
    from: 'Lecture 30, slides 14–15 and 24–26; YT: Let’s Practice Balancing Nuclear Decay Equations'
    },
    'nuc.halfLife': {
    title: 'Half-life with halving arrows',
    steps: [
      'Write out the known and unknown: starting amount, amount left, total time and half-life.',
      'Number of half-lives = total time ÷ half-life (“44 days ÷ 11 days… four half lives”).',
      'Map it with halving arrows. <b>Every arrow is one half-life</b>: 20 mg → 10 mg → 5 mg → 2.5 mg (100% → 50% → 25% → 12.5%).',
      'Count the arrows: time = number of arrows × half-life, or half-life = total time ÷ number of arrows.',
      'Need the starting amount? Walk the arrows backward: the amount doubles once per half-life.'
    ],
    tip: '“We’re not going to be going through the exponential equations.” Just halve once per half-life.',
    from: 'Lecture 30, slides 32 and 36–40; YT: Nuclear Chemistry Half-Life'
    },
    'nuc.shielding': {
    title: 'Penetrating power and shielding',
    steps: [
      'Heavier particles have a harder time going through things. The lighter it is, the more it plows right through.',
      'Alpha (the heaviest): stopped by paper and clothing. It is the most ionizing.',
      'Beta: stopped by a lab coat or gloves (or metal).',
      'Gamma: needs dense shielding such as lead or concrete. It is the most penetrating.'
    ],
    from: 'Lecture 30, slide 10; Chapter 17-16 KEY, Q6–7; YT: Nuclear Chemistry Radiation and its Applications'
    },

    /* ---------- Naming and formulas (Ch 4) ---------- */
    /* ---------- Naming and formulas (CHEM 3A Ch 4; Week 4 Lab Lecture, Acid Naming slides, Green Sheet, YouTube naming lessons) ---------- */
    'name.t43': {
    title: 'The -ate ions with the T43 method',
    steps: [
      'Learn the -ate ions first: they have the most oxygens for most of the polyatomic ions.',
      'Spell <b>T, 4, 3</b> on the periodic table over the nonmetals. <b>The shape tells you how many oxygens</b>: the T (B, C, N, Si) has 3 O; the 4 (P, As, S, Se, Te) has 4 O; the 3 (Cl, Br, I) has 3 O.',
      'The charges follow the column’s predictable ion: halogens 1− (ClO<sub>3</sub><sup>−</sup>), the sulfur column 2− (SO<sub>4</sub><sup>2−</sup>), phosphorus and arsenic 3− (PO<sub>4</sub><sup>3−</sup>).',
      'The T row resets and goes backward: nitrate 1− (NO<sub>3</sub><sup>−</sup>), carbonate 2− (CO<sub>3</sub><sup>2−</sup>), borate 3− (BO<sub>3</sub><sup>3−</sup>).',
      'Name: the first atom’s name with an <b>-ate</b> ending (carbonate, sulfate, nitrate, chlorate).'
    ],
    tip: 'Think of polyatomic ions as a unit: “ClO<sub>3</sub>” is one unit with a −1 charge.',
    from: 'YT: T43 Method; Week 4 Lab Lecture, slides 16–17 and 26'
    },
    'name.oxyFamily': {
    title: 'Ion families: per-, -ate, -ite, hypo-, hydrogen',
    steps: [
      'Start from the -ate ion (T43).',
      '<b>An -ate ion with one less oxygen is an -ite ion</b>: SO<sub>4</sub><sup>2−</sup> sulfate → SO<sub>3</sub><sup>2−</sup> sulfite. The charge stays the same.',
      'One more oxygen than -ate: per-___-ate (ClO<sub>4</sub><sup>−</sup>, perchlorate). One less than -ite: hypo-___-ite (ClO<sup>−</sup>, hypochlorite).',
      'Bromine and iodine make the same set: hypobromite, bromite, bromate, perbromate.',
      'Add an H<sup>+</sup>: hydrogen ___ (also called bi-___), and the negative charge drops by 1: HCO<sub>3</sub><sup>−</sup> is hydrogen carbonate (bicarbonate). Two H: dihydrogen (H<sub>2</sub>PO<sub>4</sub><sup>−</sup>).'
    ],
    from: 'Week 4 Lab Lecture, slides 18–25; Green Sheet'
    },
    'name.miscIons': {
    title: 'Ions to memorize (no T43 pattern)',
    steps: [
      'These “Miscellaneous Polyatomic Ions” have no pattern: learn each one as a unit.',
      'Acetate C<sub>2</sub>H<sub>3</sub>O<sub>2</sub><sup>−</sup> (also written CH<sub>3</sub>COO<sup>−</sup>), hydroxide OH<sup>−</sup>, peroxide O<sub>2</sub><sup>2−</sup>, cyanide CN<sup>−</sup>, oxalate C<sub>2</sub>O<sub>4</sub><sup>2−</sup>.',
      'Ammonium NH<sub>4</sub><sup>+</sup>: “The only polyatomic cation we deal with.”',
      'From the class table: chromate CrO<sub>4</sub><sup>2−</sup>, dichromate Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup>, permanganate MnO<sub>4</sub><sup>−</sup>.'
    ],
    tip: 'Sodium acetate is the vinegar flavor on chips. Prussian blue paint is made from iron(III) cyanide.',
    from: 'Week 4 Lab Lecture, slides 22 and 31–37'
    },
    'name.swapDrop': {
    title: 'Writing an ionic formula (Swap-Drop)',
    steps: [
      'Determine the predictable charges of the ions. (A Roman numeral is the metal’s charge; an old name tells you too: -ous is the lower charge, -ic the higher.)',
      'Write the symbols side by side with their charges, <b>metal first</b>.',
      '<b>“Swap-Drop” the charges</b>: the charge of the metal becomes the subscript of the nonmetal (no +/− sign), and vice versa.',
      'If the subscripts have a common factor, reduce them.',
      'Double check: (cation charge)(cation #) + (anion charge)(anion #) = 0. Na<sub>2</sub>O: (1+)(2) + (2−)(1) = 0. We don’t write subscripts of “1”.'
    ],
    tip: 'Group IA, group IIA and “the steps” (Al 3+, Zn 2+, Ag 1+) have predictable charges.',
    from: 'Week 4 Lab Lecture, slides 3–4 and 13; YT: Swap-Drop'
    },
    'name.swapDropPoly': {
    title: 'Formulas with polyatomic ions',
    steps: [
      'Same steps: find the charges, write the cation first, swap-drop, reduce.',
      '<b>Think of polyatomic ions as a unit</b>: “ClO<sub>3</sub>” is one unit with a −1 charge. Never change the numbers inside it.',
      '<b>We bracket the unit when we need a subscript!</b> Ca<sup>2+</sup> and PO<sub>4</sub><sup>3−</sup> → Ca<sub>3</sub>(PO<sub>4</sub>)<sub>2</sub>.',
      'Only one of the unit? No brackets: Na<sup>+</sup> and ClO<sub>3</sub><sup>−</sup> → NaClO<sub>3</sub>.',
      'Double check: the charges add up to zero.'
    ],
    from: 'Week 4 Lab Lecture, slides 26–30; YT: Writing Ionic Formulas with Polyatomic Ions'
    },
    'name.ionicName': {
    title: 'Naming an ionic compound',
    steps: [
      'Double check that it is ionic: a cation (a metal or ammonium) followed by an anion (a nonmetal or a polyatomic anion).',
      'Name the cation. A metal in group IA, group IIA, or Al, Zn or Ag: just the metal’s name.',
      'A “variable charge” metal: add the correct Roman numeral or old name (iron(III) or ferric).',
      'Name the anion. A nonmetal swaps the end of its name for <b>-ide</b> (chlorine → chloride). A polyatomic anion keeps its own name.',
      'Ionic compound name = [cation name] [anion name].'
    ],
    from: 'Week 4 Lab Lecture, slides 6, 12–13 and 38–39'
    },
    'name.romanNumeral': {
    title: 'Variable charge metals: the Roman numeral',
    steps: [
      '“If a metal is in group IA, group IIA, or is Al, Zn, or Ag, then it DOES NOT need a roman numeral/old name.” Every other metal does.',
      'Fact: <b>all compounds must be electrically neutral!</b>',
      'Use the anion’s charge and set the total to zero. PbS<sub>2</sub>: (Pb) + 2(−2) = 0, so Pb = 4+.',
      'Write that charge as a Roman numeral, or use the old name: lead(IV) or plumbic.',
      'Old names from the class table: cuprous/cupric (Cu<sup>+</sup>/Cu<sup>2+</sup>), ferrous/ferric (Fe<sup>2+</sup>/Fe<sup>3+</sup>), stannous/stannic (Sn<sup>2+</sup>/Sn<sup>4+</sup>), plumbous/plumbic (Pb<sup>2+</sup>/Pb<sup>4+</sup>).'
    ],
    from: 'Week 4 Lab Lecture, slides 9–11 and 13; YT: Swap-Drop'
    },
    'name.covalent': {
    title: 'Naming covalent (molecular) compounds',
    steps: [
      'Two nonmetals share electrons: a covalent molecule. Use prefixes, no charges.',
      '[prefix][1st element name] [prefix][2nd element with “-ide” ending].',
      'Prefixes: mono- 1, di- 2, tri- 3, tetra- 4, penta- 5, hexa- 6, hepta- 7, octa- 8, nona- 9, deca- 10.',
      '<b>RULE: We don’t use “mono-” before the first element.</b> The name is two words: CO = carbon monoxide.',
      'A prefix ending in a or o drops that letter before “oxide”: N<sub>2</sub>O<sub>5</sub> = dinitrogen pentoxide, CO = carbon monoxide. Di- and tri- do not change (carbon dioxide).'
    ],
    tip: 'Name → formula: the prefixes are the subscripts. Dinitrogen monoxide = N<sub>2</sub>O.',
    from: 'Week 4 Lab Lecture, slides 42–46; YT: Naming Covalent Molecules'
    },
    'name.ionicOrCovalent': {
    title: 'Ionic or covalent? Which kind of ionic?',
    steps: [
      'Is the first element a metal (left of the zig-zag)? Metal + nonmetal = <b>ionic</b> (electrons transfer).',
      'Two nonmetals = <b>covalent</b> (they share). Name it with prefixes.',
      'Ammonium (NH<sub>4</sub><sup>+</sup>) compounds are ionic too: “the only ionic compounds that won’t have a metal.”',
      'Ionic with a group IA or IIA metal, or Al, Zn or Ag: <b>predictable charge</b> (Type I), no Roman numeral.',
      'Any other metal: <b>variable charge</b> (Type II). It needs a Roman numeral or old name.'
    ],
    from: 'Week 4 Lab Lecture, slides 12–13, 22 and 43; YT: Swap-Drop'
    },
    'name.binaryAcid': {
    title: 'Binary acids (hydro-…-ic acid)',
    steps: [
      'A binary acid is hydrogen + a halide (halogen ion) or sulfide. No oxygen.',
      'Name: <b>hydro- + [nonmetal with “-ic” ending] acid</b>. HF(aq) = hydrofluoric acid.',
      'Mnemonic: <b>“My ride has hydrolics”</b>: -ide ions become hydro___ic acids.',
      'Formula: add enough H<sup>+</sup> to cancel the ion’s charge (S<sup>2−</sup> → H<sub>2</sub>S) and write (aq).',
      '“Need the (aq)” because these molecules are only acidic when dissolved in water.'
    ],
    from: 'Acid Naming slides 2–6; YT: Naming Acids and Bases'
    },
    'name.oxyacid': {
    title: 'Oxyacids (-ic and -ous acids)',
    steps: [
      '-ate and -ite ions become oxyacids when combined with H<sup>+</sup> ions.',
      '<b>“I hate this mnemonic”</b>: an -ate ion becomes an -ic acid. Sulfate → sulfuric acid.',
      '<b>“Sprite is delicious”</b>: an -ite ion becomes an -ous acid. Nitrite → nitrous acid.',
      'The prefix stays: hypochlorite (ClO<sup>−</sup>) → HClO, hypochlorous acid.',
      'Formula: add the appropriate number of H<sup>+</sup> to balance the charge. CO<sub>3</sub><sup>2−</sup> → H<sub>2</sub>CO<sub>3</sub>, carbonic acid.'
    ],
    from: 'Acid Naming slides 7–12; YT: Naming Acids and Bases'
    },

    /* ---------- Bonding, IMF, moles, reactions (Ch 5–10) ---------- */
    /* ---------- Lewis structures, VSEPR, polarity (CHEM 3A Ch 6; Lecture 12.5, Lecture 13, Ch 6 KEY, YouTube) ---------- */
    'lewis.draw': {
    title: 'Drawing a Lewis structure',
    steps: [
      '<b>Count the total valence electrons</b> (the group number for each atom). Ion: each negative charge is one extra electron; each positive charge is one less. “You want to make sure you have the same number of valence electrons that you start with and that you end with.”',
      '<b>Pick the center of attention:</b> the atom that can make the most bonds (C and Si 4, B, N and P 3, O and S 2, H and halogens 1). A central atom bonds to 2 or more atoms, so H can NEVER be a central atom (duet rule). Tie? The one furthest down and to the left.',
      'Place the other atoms around it and connect them all with single bonds first.',
      'Assign the remaining electrons so everything is happy: octets on the outer atoms, then any extra electrons on the central atom.',
      '<b>Not happy? Move lone electrons into the middle to make a double bond.</b> If necessary, make a triple bond.',
      'Check: every atom obeys the octet rule (8 e<sup>−</sup>), H the duet rule (2 e<sup>−</sup>). Electrons in a bond count for both bonded atoms. Draw an ion in brackets with its charge outside.'
    ],
    tip: 'Bonds by group: 1 2 3 4 3 2 1. The ideal number of bonds is the same as the predictable charge (C makes 4, N 3, O 2, H and the halogens 1). Hydrogen follows the duet rule: “It only takes two to dance.”',
    from: 'YT: Introduction to Lewis Structures; YT: Exceptions to the Octet Rule; Lecture 12.5 (Ch 6), slides 12 and 17–22; Ch 6 KEY (ion brackets)'
    },
    'lewis.vsepr': {
    title: 'VSEPR: electron group geometry and molecular shape',
    steps: [
      'Draw the Lewis structure first.',
      'Count the electron groups on the central atom. “Electron group: bonded atoms and lone pairs.” A double or triple bond counts as one group (CO<sub>2</sub>: 2 groups around C).',
      'Electron group geometry: 2 groups = linear (180°), 3 = trigonal planar (120°), 4 = tetrahedral (109.5°).',
      '<b>For every lone pair, “pop a balloon”</b> from that geometry (keeping all other balloons in place) and name the molecular geometry: 3 groups with 1 lone pair = bent; 4 groups with 1 lone pair = trigonal pyramidal; 4 groups with 2 lone pairs = bent.',
      'No lone pairs? The molecular geometry is identical to the electron group geometry. With lone pairs, the angles are a little smaller: bent and trigonal pyramidal from 4 groups are less than 109.5°.'
    ],
    tip: 'Think of electron groups as bulky balloons tied together: they bounce away from each other and spread out as far as possible.',
    from: 'Lecture 13 (Ch 6), slides 2–12; classroom VSEPR chart'
    },
    'lewis.bondType': {
    title: 'Nonpolar, polar or ionic bond (ΔEN)',
    steps: [
      'Look up both atoms on your EN sheet (C 2.5, H 2.1, O 3.5, Cl 3.0, F 4.0).',
      'Subtract: ΔEN = larger EN − smaller EN.',
      '<b>ΔEN 0.4 or less: nonpolar (pure covalent). More than 0.4, up to 2.0: polar covalent. More than 2.0: ionic.</b> C–H is 2.5 − 2.1 = 0.4, so C–H is nonpolar.',
      'In a polar bond the more electronegative atom is δ− and the other is δ+. The dipole arrow points toward δ−.'
    ],
    tip: '“It’s a fantastic idea to memorize these”: X–X nonpolar, C–H nonpolar, C or H bonded to N, O, F or Cl polar. H–F is the most polar covalent bond.',
    from: 'Lecture 13 (Ch 6), slides 21–24 (ΔEN table)'
    },
    'lewis.polarity': {
    title: 'Polar or nonpolar molecule',
    steps: [
      'Draw the Lewis structure and find the shape (VSEPR).',
      'Find the polar bonds (from ΔEN). Draw each bond’s dipole arrow toward the more electronegative atom (δ−).',
      '<b>Arrows as driving directions:</b> “If you follow them, do you end up in a new destination (polar)? Or do you end up in the original place where you started (nonpolar)?”',
      '<b>SNAP: Symmetrical molecules are Nonpolar and Asymmetric molecules are Polar.</b> Linear, trigonal planar and tetrahedral with identical outer atoms are nonpolar; bent and trigonal pyramidal are polar. Swap one outer atom and a nonpolar shape becomes polar.'
    ],
    tip: 'Diatomic elements (“Have No Fear Of Ice Cold Beer”: H<sub>2</sub>, N<sub>2</sub>, F<sub>2</sub>, O<sub>2</sub>, I<sub>2</sub>, Cl<sub>2</sub>, Br<sub>2</sub>), noble gases and CO<sub>2</sub> are nonpolar. Know the difference between a polar bond and a polar molecule.',
    from: 'Lecture 13 (Ch 6), slides 25–31 and 36; Lecture 15, slides 9–12'
    },
    'lewis.enTrend': {
    title: 'Which end of a bond is δ−? (periodic trend)',
    steps: [
      'Electronegativity goes <b>up and to the right</b> on the periodic table: “the farther you go up and to the right … the more electronegative an atom is.” Fluorine is the highest (4.0).',
      'It follows the same trend, for the same reason, as ionization energy.',
      'In a bond, the atom closer to fluorine pulls the electrons harder: it is the δ− end, and the dipole arrow points to it.',
      'Bigger difference in electronegativity = more polar bond (H–F is the most polar).'
    ],
    from: 'YT: Electronegativity and Polarity Part 1; Lecture 13 (Ch 6), slides 19–23'
    },
    'lewis.exceptions': {
    title: 'Exceptions to the octet rule',
    steps: [
      'Count the valence electrons. <b>An odd total</b> leaves one electron unpaired: a <b>radical</b> (“at least one unpaired electron”), like NO.',
      '<b>Deficient octet:</b> fewer than 8 electrons around the central atom. “The molecules BH<sub>3</sub> and BF<sub>3</sub> are the common examples” (boron has only 6).',
      '<b>Expanded octet:</b> more than 8 electrons around the central atom. Only atoms in row 3 or below can do this (P, S, Cl, I…).',
      'Drawing one: complete the octets on the outer atoms first, then “assign any remaining electrons to the middle.”'
    ],
    from: 'Lecture 12.5 (Ch 6), slide 24; YT: Exceptions to the Octet Rule'
    },
    'lewis.resonance': {
    title: 'Resonance structures',
    steps: [
      'Draw one good Lewis structure first (every atom with an octet).',
      'Ask: could the double bond move to another outer atom? Move only electrons (the double bond and lone pairs); the atoms never move.',
      'Count every place the double bond can go: that is how many resonance structures (Ch 6 KEY: NO<sub>2</sub><sup>−</sup> 2, CO<sub>3</sub><sup>2−</sup> 3, SO<sub>3</sub> 3).',
      '<b>The real structure is a blend of them all.</b> In SO<sub>2</sub>, both S–O bonds have the same length and the same strength.'
    ],
    tip: 'Mixing paint: “Green is its own color. Green is not half the time blue and half the time yellow.”',
    from: 'Lecture 12.5 (Ch 6), slide 25; Ch 6 KEY (“Resonance Structures Possible? If so, how many”); YT: Final Exam Review Part 2'
    },
    /* ---------- Intermolecular forces, properties of liquids, mixing, osmosis (CHEM 3A Ch 7 and Ch 9; Lectures 15–16, Lecture 21–22, YouTube) ---------- */
    'imf.vsBonds': {
    title: 'Intermolecular forces vs. bonds',
    steps: [
      '<b>Bonds hold atoms together in molecules.</b> They are very hard to break apart.',
      '<b>Intermolecular forces are attractions between molecules.</b> They are relatively weak, and no electrons are being shared.',
      'Melting or boiling a molecular substance separates the molecules from each other (it overcomes the intermolecular forces); the bonds inside each molecule stay.',
      'A hydrogen “bond” is NOT a covalent bond: it is a stronger version of dipole–dipole.'
    ],
    from: 'Lecture 15 (Ch 7), slides 14, 20 and 35'
    },
    'imf.identify': {
    title: 'Which forces are present? Which is strongest?',
    steps: [
      '<b>“Start by deciding if the substance is polar or nonpolar.”</b>',
      'Dispersion forces are in all matter. Nonpolar molecules and noble gases have only dispersion.',
      'A polar molecule has dipole–dipole forces (plus dispersion).',
      'H bonded to N, O or F: hydrogen bonding (plus dipole–dipole and dispersion).',
      'Ions mixed with a polar liquid, like NaCl(aq): ion–dipole.',
      'For molecules of similar size: dispersion &lt; dipole–dipole &lt; hydrogen bond &lt; ion–dipole. “A molecule still exhibits all forces weaker than its strongest force.”'
    ],
    tip: 'H<sub>2</sub>O has hydrogen bonding, dipole–dipole and dispersion; HCl has dipole–dipole and dispersion.',
    from: 'Lecture 15 (Ch 7), slides 16–17, 27, 32–47; Lecture 16, slides 2–3'
    },
    'imf.hbond': {
    title: 'Can it hydrogen bond?',
    steps: [
      'Look for an H bonded directly to N, O or F (an N–H, O–H or F–H bond). That H is a <b>hydrogen bond donor</b>.',
      '“O, N and F atoms with lone pairs … are known as <b>hydrogen bond acceptors</b>.”',
      'The pattern: <b>X–H ------ Y (X, Y = N, O, F)</b>. To hydrogen bond with itself, a molecule needs both the H on N, O or F and an acceptor.',
      'No H on N, O or F, like trimethylamine, N(CH<sub>3</sub>)<sub>3</sub>? It can’t hydrogen bond with itself, but its N (or the O in a molecule like propanone) can still accept a hydrogen bond from water.'
    ],
    tip: 'H bonded to carbon never counts. H<sub>2</sub> is nonpolar, so it has no hydrogen bonding at all.',
    from: 'Lecture 15 (Ch 7), slides 35 and 39–44; Skill Check #7 Q7 (propanone)'
    },
    'imf.boiling': {
    title: 'Which boils higher? Ranking boiling points',
    steps: [
      'Find the strongest force in each substance (polar or nonpolar first).',
      '<b>Stronger intermolecular forces → higher boiling point</b> (and melting point): “the higher the boiling point, the harder it must be for the particles to separate.”',
      'For molecules of similar size, rank by the strongest force: dispersion &lt; dipole–dipole &lt; hydrogen bond &lt; ion–dipole.',
      'Same strongest force? Compare dispersion: more electrons (higher molar mass) = more polarizable = stronger dispersion = higher boiling point.'
    ],
    tip: 'At the same temperature, a gas has the weakest forces and a solid has the strongest.',
    from: 'Lecture 15 (Ch 7), slides 15, 19–20, 26–29 and 51; Lecture 16, slide 2'
    },
    'imf.dispersion': {
    title: 'Dispersion forces and polarizability',
    steps: [
      'Dispersion forces are in all matter: random electron movement makes an instantaneous (temporary) dipole, which induces a dipole in a neighbor.',
      'The bigger the molecule (higher molar mass), the more electrons. “We call the tendency to form an instantaneous dipole the <b>polarizability</b>.” More electrons → more polarizable → stronger dispersion force.',
      'Why? <b>Coin-flip model:</b> each electron is like a coin flip, left side or right side. More electrons (more flips) = less chance of a perfectly even split, so temporary dipoles form more often.',
      'What matters, in order of importance: the number of electrons and the size of the valence shells, then the molecular shape.'
    ],
    tip: '“The dispersion force gets stronger with molar mass (more e<sup>−</sup>)!” Check both: the heavier molecule has more electrons.',
    from: 'Lecture 15 (Ch 7), slides 17–18 and 21–31; YT: Properties of IMF Part 2; YouTube: Intermolecular Forces'
    },
    'imf.mixing': {
    title: 'Will they mix? Like dissolves like',
    steps: [
      'Classify each substance: polar (dipole–dipole or hydrogen bonding), ionic, or nonpolar (dispersion only).',
      '<b>“Like dissolves like.”</b> Polar molecules (D-D, H-B and ion–dipole forces) dissolve each other; nonpolar molecules dissolve each other.',
      'Polar with nonpolar (mismatched forces): immiscible, they cannot be mixed. Nonpolar substances “can’t pull polar molecules apart.”',
      'An ionic compound in water: the ions and the polar water molecules attract (ion–dipole).'
    ],
    tip: 'The power of one atom: CH<sub>4</sub> does not dissolve in water, but CH<sub>3</sub>F does.',
    from: 'Lecture 16 (Ch 7), slides 6–11; Lecture 15, slides 46–50'
    },
    'imf.liquids': {
    title: 'Surface tension and viscosity',
    steps: [
      'Find the strongest force in each liquid.',
      '<b>Stronger intermolecular forces → higher surface tension and higher viscosity</b> (resistance to flow).',
      'Same kind of force (all dispersion)? “Larger number of electrons = higher polarizability = strongest dispersion force”: that liquid is the most viscous.'
    ],
    tip: 'His table: a substance with STRONG forces has a high melting point, high boiling point, low vapor pressure, high viscosity and high surface tension.',
    from: 'Lecture 16 (Ch 7), slides 15–18 and 34'
    },
    'imf.vapor': {
    title: 'Vapor pressure, evaporation and boiling',
    steps: [
      'Volatile = easily evaporates. Vapor pressure is the push of molecules escaping the liquid as a gas.',
      '<b>“The stronger the liquid’s intermolecular forces, the lower its vapor pressure.”</b> Weak forces → high vapor pressure.',
      '“Boiling point: temperature at which a liquid’s vapor pressure matches air pressure.” High vapor pressure → low boiling point.',
      'Evaporation happens at the surface; boiling makes bubbles inside the liquid. Higher temperature and more surface area speed up evaporation.'
    ],
    tip: 'If you can smell a perfume from across the room, it has a high vapor pressure.',
    from: 'Lecture 16 (Ch 7), slides 19–23 and 43'
    },
    'imf.osmosis': {
    title: 'Osmosis and cells in a solution',
    steps: [
      'A semipermeable membrane lets water through, but not the solute.',
      '<b>Water flows from low salt concentration to high salt concentration.</b>',
      'Compare outside with inside the cell. Hypotonic (less solute outside): water flows in. Hypertonic (more solute outside): water flows out and the cell shrinks. Isotonic: water flows in and out evenly.'
    ],
    tip: 'Seawater is a “thirsty solution”: it draws water out of you, so drinking it dehydrates you.',
    from: 'Lecture 21–22 (Ch 9), slides 28–31; YT: Colligative Properties'
    },
    /* ---------- The mole, molar mass, formulas (CHEM 3A Ch 5; Lectures 11, 11.5, 12, Ch 5 KEY) and molarity (Ch 9; Lecture 21–22, Skill Check #10 KEY) ---------- */
    'mole.count': {
    title: 'Counting atoms in a formula',
    steps: [
      'A subscript tells you how many of the atom directly before it. No subscript = 1.',
      '<b>Parentheses: multiply the element’s subscript by the subscript outside the parentheses.</b> Mg(OH)<sub>2</sub>: 1 Mg, 1 × 2 = 2 O, 1 × 2 = 2 H.',
      'A coefficient in front multiplies everything in the formula: 2 NaOH has 2 Na, 2 O and 2 H.'
    ],
    from: 'Lecture 11 (Ch 5), slides 5–7; Week 11 lab lecture (Ch 10), slide 7'
    },
    'mole.molarMass': {
    title: 'Molar mass',
    steps: [
      'Count the atoms of each element (parentheses: multiply by the subscript outside).',
      'Molar mass = the sum of (number of atoms × atomic mass), element by element: Ca(NO<sub>3</sub>)<sub>2</sub> = 1 × (Ca) + 2 × (N) + 6 × (O).',
      'Use the molar masses on your Yellow Sheet. “Always use the max number of sig figs given in table!”',
      'Sig figs: “We’re adding!” Round with the addition rule (decimal places), and only at the end. Units: g/mol.'
    ],
    tip: 'A dozen long nails and a dozen short nails have different weights: that is why every substance has its own molar mass.',
    from: 'Lecture 11 (Ch 5), molar-mass example and sig-fig check; Lecture 11.5, slides 5–8; Ch 5 KEY'
    },
    'mole.gmol': {
    title: 'Grams ↔ moles',
    map: 'mass (g) → ÷ molar mass → moles; moles → × molar mass → mass (g)',
    steps: [
      'Write the Given and the Desired, with full units (g H<sub>2</sub>O, mol H<sub>2</sub>O).',
      'Find the molar mass (g/mol) from the formula.',
      'Set up the factor so the units cancel: g × (1 mol / molar mass g) = mol, or mol × (molar mass g / 1 mol) = g.'
    ],
    tip: 'Like the nails: if 6.0 dozen nails weigh 1 lb, the weight tells you how many dozen. Molar mass does the same for moles.',
    from: 'Lecture 11.5 (Ch 5), slide 10 (road map); Lecture 11, slides 14–15 and 21–23'
    },
    'mole.particles': {
    title: 'Moles ↔ particles (Avogadro’s number)',
    steps: [
      'Write the Given and the Desired, and name the particles (atoms, molecules, formula units).',
      '<b>1 mol = 6.022 × 10<sup>23</sup> particles</b>, the “chemist’s dozen.”',
      'Moles → particles: × (6.022 × 10<sup>23</sup> particles / 1 mol). Particles → moles: × (1 mol / 6.022 × 10<sup>23</sup> particles).'
    ],
    tip: '1 dozen eggs = 12 eggs; 1 mol H<sub>2</sub>O = 6.022 × 10<sup>23</sup> H<sub>2</sub>O molecules.',
    from: 'Lecture 11 (Ch 5), slides 16–23'
    },
    'mole.roadMap': {
    title: 'The Mole Road Map (more than one step)',
    map: 'mass (g) ⇄ moles ⇄ number of particles (÷ or × molar mass; × or ÷ N<sub>A</sub>)',
    steps: [
      'Write the Given and the Desired. Find both on the road map.',
      '<b>Go through moles.</b> Grams → moles (÷ molar mass), then moles → particles (× 6.022 × 10<sup>23</sup>), or the reverse.',
      'Need one element in a compound? Add the formula factor (2 mol O / 1 mol CO<sub>2</sub>).',
      '“Don’t forget unit conversions!” (mg → g; mL → g with the density).',
      'Write every factor with full units and check that they cancel.'
    ],
    from: 'Lecture 11.5 (Ch 5), slide 10; Ch 5 KEY 5a; YT: Practicing Conversion Factors in Chemical Formulas'
    },
    'mole.subscript': {
    title: 'Formula subscripts as conversion factors',
    map: 'g compound → mol compound → mol element → g element (or atoms)',
    steps: [
      'Write the Given and the Desired.',
      '<b>The subscripts in a chemical formula become conversion factors:</b> CO<sub>2</sub> gives 2 mol O / 1 mol CO<sub>2</sub>.',
      'Starting from grams? Go to moles of the compound first (÷ its molar mass).',
      'Then × the subscript factor, then × the element’s molar mass (for grams) or × 6.022 × 10<sup>23</sup> (for atoms).'
    ],
    tip: 'Diatomic elements: 1 mol O<sub>2</sub> holds 2 mol O atoms (2 × 6.022 × 10<sup>23</sup> atoms).',
    from: 'Lecture 11 (Ch 5), slides 24–29; Ch 5 KEY 5a (212 g PbCl<sub>2</sub> → g Cl)'
    },
    'mole.percent': {
    title: 'Percent composition from a formula',
    steps: [
      'Find the molar mass of the compound.',
      'Use the formula as a recipe: mass of the element in 1 mol = (number of atoms) × (its molar mass).',
      '<b>% element = mass of the element ÷ molar mass of the compound × 100%</b>.',
      'Check: all the percents add up to 100%.'
    ],
    tip: 'From measured masses instead of a formula? % = mass of the part ÷ total mass × 100%.',
    from: 'Lecture 11.5 (Ch 5), slides 11–13; Ch 5 KEY Q9'
    },
    'mole.empirical': {
    title: 'Empirical formula',
    map: 'Question gives grams → convert to moles → find the ratio between elements → write the empirical formula',
    steps: [
      'Given percents? “Assume we have 100 g of the compound”: each percent becomes grams.',
      'Convert each element’s grams to moles (÷ molar mass).',
      '<b>“Take all mole values and divide by smallest number.”</b> These are the subscripts.',
      'A ratio ending in .5? Multiply ALL mole values by 2. Not close to a whole number or .5? “You may have made an error”: recheck your moles.'
    ],
    from: 'Lecture 12 (Ch 5), slides 18–26'
    },
    'mole.molecular': {
    title: 'Molecular formula',
    steps: [
      'Find the empirical formula (if it is not given).',
      'Find the empirical formula mass (CH<sub>2</sub> = 14 g/mol).',
      '<b>How much bigger? Molar mass ÷ empirical formula mass</b> = a whole number (84 ÷ 14 = 6).',
      'Multiply all the subscripts by that number: CH<sub>2</sub> × 6 = C<sub>6</sub>H<sub>12</sub>.'
    ],
    tip: '“A molecular formula’s mass is always an exact multiple of the empirical formula’s mass.”',
    from: 'Lecture 12 (Ch 5), slides 27–31; YT: Empirical Formulas'
    },
    'mole.sense': {
    title: 'Mole sense (no calculator)',
    steps: [
      'A mole counts particles: 1 mol of anything = 6.022 × 10<sup>23</sup> particles. Same moles = same number of particles.',
      'Molar mass is how heavy one mole is: for the same moles, the bigger molar mass has the greater mass.',
      'For the same grams, the smaller molar mass has more moles (more particles).',
      'Read what is being counted: atoms in a molecule come from the subscripts (1 mol H<sub>2</sub>O holds 3 mol atoms).'
    ],
    tip: 'A dozen long nails and a dozen short nails: same count, different weight.',
    from: 'Lecture 11 (Ch 5), slides 8 and 14–19; YT: What is a Mole?'
    },
    'mole.molarity': {
    title: 'Molarity',
    steps: [
      '<b>Molarity (M) = mol of solute / L of solution</b> (liters of solution, NOT liters of solvent).',
      'Grams of solute → moles (÷ molar mass).',
      'mL → L: × (1 L / 1000 mL).',
      'Divide: M = mol ÷ L. Going the other way, use molarity as a conversion factor, written like 0.100 mol NaOH / 1 L NaOH.'
    ],
    tip: '[X] means “molarity of X.” 1 M is the same as 1 mol/L.',
    from: 'Lecture 21–22 (Ch 9), slides 33–36; Skill Check #10 KEY; YT: Molarity, What is It?'
    },
    'mole.dilution': {
    title: 'Dilution (M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub>)',
    steps: [
      'List the givens first: V<sub>1</sub>, M<sub>1</sub>, M<sub>2</sub> or V<sub>2</sub>, and the Desired.',
      '<b>Units need to match each other</b> (mM → M: 1000 mM = 1 M; mL with mL).',
      'Use the dilution equation M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub> (it looks a lot like Boyle’s law). Rearrange and solve.',
      'Sense check: “When volume goes up, concentration goes down!”'
    ],
    from: 'Lecture 21–22 (Ch 9), slides 38–43; Ch 9 KEY Q10; YT: Dilutions'
    },
    'mole.massPercent': {
    title: 'Mass percent, %(m/m)',
    steps: [
      'Mass of solution = mass of solute + mass of solvent.',
      '<b>%(m/m) = grams of solute ÷ grams of solution × 100%</b>.',
      'Example: 5.00 g NaCl in 95.00 g water → 5.00 g ÷ 100.00 g × 100% = 5.00%(m/m) NaCl.'
    ],
    from: 'Lecture 21–22 (Ch 9), slide 21; Ch 9 KEY Q4'
    },
    /* ---------- Chemical reactions (CHEM 3A Ch 9–10; Week 11 lab lecture, Lecture 21 Aqueous Reactions, Skill Check #9, Ch 10 KEY, green sheet, YouTube) ---------- */
    'rxn.balance': {
    title: 'Balancing a chemical equation',
    steps: [
      'Write a skeletal equation, with states ((s), (l), (aq), (g)).',
      'Count the atoms of each element on each side.',
      '<b>If the same polyatomic ion appears on both sides, balance it as a unit</b> (SO<sub>4</sub><sup>2−</sup> as one piece, not S and O).',
      'If an element appears only once on each side, balance it first. <b>If an element appears as a free element, leave its coefficient till the end</b> (in a combustion, “leave oxygen for dead last”).',
      'If one side has an odd number, start with a coefficient that makes it even (usually a 2). A fraction at the end? Multiply ALL the coefficients by 2 (the denominator) and try again.',
      'Change only coefficients, never subscripts (Br<sub>2</sub> ≠ 2 Br). Recount every atom.'
    ],
    tip: 'Water from an acid and a base? Write H<sub>2</sub>O as HOH while you balance. “Every Homework/exam question that asks to write a chemical equation expects you to balance! ALWAYS”',
    from: 'Week 11 lab lecture (Ch 10), slides 6–16; YT: How to Balance Chemical Reactions'
    },
    'rxn.predict': {
    title: 'Reaction type and predicting products',
    steps: [
      'Name the type from the reactants: two or more → one product = <b>combination</b> (A + B → AB); one species splits = <b>decomposition</b> (AB → A + B); an element + a compound = <b>single displacement</b> (A + BC → AC + B); two ionic compounds = <b>double displacement</b> (AB + CD → AD + CB); a fuel + O<sub>2</sub>(g) = <b>combustion</b>.',
      'Write ionic products with swap-drop: “label your ions before you swap drop anything.”',
      'Single displacement: the element replaces the partner with the same charge (a metal replaces the cation).',
      'Combustion of a carbon fuel makes CO<sub>2</sub> + H<sub>2</sub>O. A heated metal carbonate decomposes into a metal oxide + CO<sub>2</sub>.',
      'Free elements that are diatomic stay diatomic (“Have No Fear Of Ice Cold Beer”). Then <b>balance</b>.'
    ],
    from: 'Skill Check #9 (reaction recipes); Week 11 lab lecture (Ch 10), slides 17–31; YT: Tips and Tricks for Predicting and Balancing Chemical Reactions'
    },
    'rxn.doubleDisp': {
    title: 'Double displacement: precipitate, acid–base or gas',
    steps: [
      '<b>“Two ionic compounds will switch their partners”</b>: AB + CD → AD + CB (outside with outside, inside with inside; always write the cation first).',
      'Write each new formula with swap-drop (charges first), then balance.',
      'Check the solubility of the products on the green sheet. An insoluble product is the precipitate, (s).',
      'Acid + base: H<sup>+</sup> and OH<sup>−</sup> make “HOH,” written H<sub>2</sub>O(l). “We don’t write (aq) for water.”',
      '<b>Three compounds should NEVER be your final answer:</b> erase H<sub>2</sub>CO<sub>3</sub>, H<sub>2</sub>SO<sub>3</sub> and NH<sub>4</sub>OH and write CO<sub>2</sub>(g) + H<sub>2</sub>O(l), SO<sub>2</sub>(g) + H<sub>2</sub>O(l), NH<sub>3</sub>(g) + H<sub>2</sub>O(l). H<sub>2</sub>S is also a gas.',
      'Every product aqueous? Answer “NO REACTION.”'
    ],
    from: 'Week 11 lab lecture (Ch 10), slide 26; Lecture 21 (Aqueous Reactions), slides 30–47'
    },
    'rxn.solubility': {
    title: 'Soluble or insoluble? (green sheet)',
    steps: [
      'Find the cation and the anion.',
      '<b>Always soluble (AANA):</b> alkali metals, ammonium, nitrate, acetate.',
      'Soluble, with exceptions: heavy halides Cl<sup>−</sup>, Br<sup>−</sup>, I<sup>−</sup> (“What’s the H.A.P. with the heavy halides?”: Hg<sub>2</sub><sup>2+</sup>, Ag<sup>+</sup>, Pb<sup>2+</sup>); sulfate (“Sulfate stays home to watch CBS and PBS”: Ca<sup>2+</sup>, Ba<sup>2+</sup>, Sr<sup>2+</sup>, Pb<sup>2+</sup>).',
      'Insoluble, with exceptions: hydroxide and sulfide (“Hydroxide and Sulfide take Ca.B.S. to the party”: Ca<sup>2+</sup>, Ba<sup>2+</sup>, Sr<sup>2+</sup>); carbonate and phosphate (only AANA dissolve them).',
      '“Anything that’s not on the list, isn’t soluble!”'
    ],
    tip: 'The green sheet is the standard. It lists a few more ions than the slide (F<sup>−</sup>, ClO<sub>4</sub><sup>−</sup>, Ag<sup>+</sup> with sulfate…); when they differ, go with the green sheet.',
    from: 'Lecture 21 (Aqueous Reactions), slides 26–27; green sheet'
    },
    'rxn.netIonic': {
    title: 'Complete ionic and net ionic equations',
    steps: [
      'Write the balanced molecular equation with states (solubility from the green sheet).',
      'Complete ionic: split every aqueous ionic compound into its ions (with charges and coefficients). Keep solids, water (l) and gases together.',
      '<b>Cancel the spectators</b>: identical ions on both sides.',
      'What is left is the net ionic equation: “only containing the reactant ions (aq) needed to produce the non-aqueous product(s).” Use the lowest whole-number coefficients.',
      'Everything cancels? “No Reaction.”'
    ],
    from: 'Lecture 21 (Aqueous Reactions), slides 33–38; Ch 10 KEY Q3–4'
    },
    'rxn.ionFormula': {
    title: 'Ionic formula from a name (swap-drop)',
    steps: [
      'Write each ion with its charge (“label your ions before you swap drop anything”). A polyatomic ion is a unit.',
      '<b>Swap-drop:</b> the charge number of each ion becomes the other ion’s subscript, with no sign.',
      'Reduce to the lowest ratio, and don’t write subscripts of 1. Bracket a polyatomic ion that needs a subscript.',
      'Double check: (cation charge)(cation #) + (anion charge)(anion #) = 0.'
    ],
    from: 'Week 4 lab lecture (Ch 4), slides 3–4 and 26–30; YT: Swap-Drop'
    },

    /* ---------- Heat, gases, redox (Ch 7–8, 16–17) ---------- */
    /* ---------- Heat and phase changes (CHEM 3A Ch 7; Lectures 17–18, Thermochemistry formulas, Ch 7 KEY, Skill Check #7) ---------- */
    'heat.mcdt': {
    title: 'Heat from a temperature change (q = m·c·ΔT)',
    steps: [
      '<b>State Known/Unknown</b>: first find what the question asks for (the Desired, e.g. q = ?), then list the Given (m, c, T<sub>i</sub>, T<sub>f</sub>). A volume of water? Use the density to get grams.',
      '<b>Calculate Temperature (ΔT)</b>: ΔT = T<sub>f</sub> − T<sub>i</sub>. Always subtract initial from final, and keep the negative sign if it is negative.',
      '<b>Write out Equations/Conversions!</b> q = m·c·ΔT (and 1 kJ = 1000 J, 1 cal = 4.184 J if the answer needs them).',
      '<b>Substitute!</b> Put in m (g), c (J/g·°C) and ΔT (°C).',
      '<b>Cancel Units and Calculate!</b> g and °C cancel, leaving J.'
    ],
    tip: 'Think “MCAT” for m·c·ΔT. A negative q means heat is LOST (exothermic); a positive q means heat is absorbed (endothermic).',
    from: 'Lecture 17, slide 8; Lecture 18 (Heat, Fusion and Vaporization), slides 29–35; Ch 7 KEY Q7; YouTube: Specific Heat Capacity'
    },
    'heat.solveFor': {
    title: 'Solve q = m·c·ΔT for T<sub>f</sub>, T<sub>i</sub>, m or c (and name the metal)',
    steps: [
      '<b>State Known/Unknown</b>: list the Given, then ask “what are we missing?”; that is the Desired (T<sub>f</sub>, T<sub>i</sub>, m or c).',
      'Get the units ready: kJ → J (× 1000 J / 1 kJ), since c is in J/g·°C.',
      'Rearrange q = m·c·ΔT for the unknown before you substitute (divide out what you have): <b>c = q ÷ (m·ΔT)</b>, <b>m = q ÷ (c·ΔT)</b>, <b>T<sub>f</sub> = T<sub>i</sub> + q ÷ (m·c)</b>, or <b>T<sub>i</sub> = T<sub>f</sub> − q ÷ (m·c)</b>.',
      'Find ΔT = T<sub>f</sub> − T<sub>i</sub> if both temperatures are given.',
      'Substitute, cancel units and calculate. Use parentheses on your calculator for the bottom: q ÷ (m × ΔT).',
      'Unknown metal? Specific heat is unique for every material: match your c to the table (Cu 0.385, Fe 0.449, Al 0.903, Ag 0.235…).'
    ],
    tip: 'Mass and specific heat are always positive; only q and ΔT carry a sign.',
    from: 'Lecture 18 (Heat, Fusion and Vaporization), slides 36–37 (Practice IV); Ch 7 KEY Q11, Q13; Skill Check #7 Q4; YouTube: Specific Heat Capacity'
    },
    'heat.phaseChange': {
    title: 'Heat for a phase change (q = n·ΔH)',
    map: 'grams → moles → kJ',
    steps: [
      '<b>State Known/Unknown</b>: mass, which phase change, ΔH<sub>fus</sub> or ΔH<sub>vap</sub> (kJ/mol) from the chart.',
      '<b>Our goal is always the mole</b>: convert grams to moles first, × (1 mol / 18.02 g) for water.',
      'Pick the equation: melting or freezing → q = n·ΔH<sub>fus</sub>; boiling or condensing → q = n·ΔH<sub>vap</sub>.',
      'Sign: melting and boiling absorb heat (+ΔH); <b>freezing and condensing use a negative ΔH</b> (−6.02, −40.7 kJ/mol).',
      'Write it as one chain, then cancel units: 250. g × (1 mol / 18.02 g) × 6.02 kJ/mol = 83.5 kJ.'
    ],
    tip: 'On a plateau the temperature does not change, so there is no ΔT. Use q = n·ΔH, never m·c·ΔT, during the phase change. Going backward (find mass or ΔH)? Use the same chain: n = q ÷ ΔH, or ΔH = q ÷ n.',
    from: 'Lecture 18 (Heat, Fusion and Vaporization), slides 38–45; Lecture 17, slide 13 (Guide to Calculations Using a Heat Conversion Factor); Ch 7 KEY Q9, Q12; YouTube: Phase Changes, Heat of Fusion and Heat of Vaporization'
    },
    'heat.multiStage': {
    title: 'Total heat along a heating curve',
    steps: [
      'Sketch the heating curve between the start and end temperatures: <b>diagonal lines are temperature changes, plateaus are changes of state</b>.',
      'Name each stage in order, for example: warm the ice → melt → warm the water → boil → warm the steam.',
      'Slopes: q = m·c·ΔT with the c of that phase (ice 2.09, water 4.184, steam 2.01 J/g·°C). Convert J → kJ (× 1 kJ / 1000 J).',
      'Plateaus: q = n·ΔH (grams → moles first; negative ΔH for freezing or condensing).',
      '<b>q<sub>tot</sub> = q<sub>1</sub> + q<sub>2</sub> + …</b>: add every stage, all in kJ, keeping the signs.'
    ],
    tip: 'Only include the stages between your two temperatures. Each slope uses its own ΔT.',
    from: 'Ch 7 KEY Q12, Q14; Lecture 18 (Heat, Fusion and Vaporization), slides 44–45; Thermochemistry formulas; YouTube: Heating and Cooling Curves'
    },
    'heat.curve': {
    title: 'Reading a heating or cooling curve',
    steps: [
      '<b>Diagonal lines indicate changes in temperature</b> for one physical state; <b>horizontal lines (plateaus) indicate changes of state</b>.',
      'Heating curve: the first plateau is the melting point (solid → liquid), the second is the boiling point (liquid → gas). On a cooling curve they are condensing and then freezing.',
      'Below the first plateau the substance is a solid, between the plateaus a liquid, above the second a gas.',
      'Pick the equation for a segment: slopes use q = m·c·ΔT; plateaus use q = n·ΔH<sub>fus</sub> or q = n·ΔH<sub>vap</sub>.'
    ],
    tip: 'Going up (heating) means heat is added, q &gt; 0. Going down (cooling) means heat is removed, q &lt; 0.',
    from: 'Lecture 17, slides 22–24; Lecture 18 (Heat, Fusion and Vaporization), slides 42–43; Ch 7 KEY Q6; YouTube: Heating and Cooling Curves'
    },
    'heat.exoEndo': {
    title: 'Exothermic or endothermic?',
    steps: [
      'Treat the reacting chemicals (or the sample) as the system.',
      'Find where the heat is: <b>A → B + Heat is exothermic</b> (heat released); <b>A + Heat → B is endothermic</b> (heat absorbed).',
      'Sign of q: (+) the system gains energy, q &gt; 0, endothermic; (−) the system loses energy, q &lt; 0, exothermic.',
      'On an energy diagram, products lower than reactants (energy drops) is exothermic; products higher (energy increases) is endothermic.'
    ],
    tip: 'Feel it: something that feels hot is giving off heat (exothermic, like a heat pack); something that feels cold is taking in heat from your hand (endothermic).',
    from: 'Lecture 18 (Heat, Fusion and Vaporization), slides 19, 21–22; Lectures 24–25, slides 20–21; Ch 10 KEY Q9; YouTube: Heat and Energy Mini Lecture'
    },
    'heat.phaseNames': {
    title: 'Naming phase changes (and which way heat goes)',
    steps: [
      'A phase diagram is a “map” for phase changes: crossing a line means a phase change.',
      'Read the start and end phases in order, then name it: solid → liquid <b>melting</b>; liquid → solid <b>freezing</b>; liquid → gas <b>boiling</b> (vaporization); gas → liquid <b>condensation</b>; solid → gas <b>sublimation</b>; gas → solid <b>deposition</b>.',
      'Heat: melting, boiling and sublimation absorb heat (q &gt; 0); freezing, condensation and deposition release heat (q &lt; 0).',
      'The point where all curves meet is the triple point. The normal melting and boiling points are read at 1.0 atm.'
    ],
    tip: 'When water freezes, heat is removed; when steam condenses, heat is released.',
    from: 'Lecture 18 (Heat, Fusion and Vaporization), slides 17–18, 43; Lecture 16, slides 37–39; Lecture 17, slide 20; Skill Check #7 Q1'
    },
    'heat.compare': {
    title: 'Same heat, which one warms more?',
    steps: [
      'Specific heat (c) measures how much energy is necessary to raise the temperature of 1 g by 1 °C.',
      'From q = m·c·ΔT: with the same heat, a <b>smaller c (or a smaller mass) gives a bigger ΔT</b>.',
      'Water (4.184 J/g·°C) takes a lot of energy to heat; a metal pan (Fe 0.449) heats up in seconds.',
      'Energy cannot be created or destroyed, but can be transferred from one object to another: heat moves from the hotter object to the colder one.'
    ],
    tip: 'Temperature is the average kinetic energy, not the total heat: a bigger sample at the same temperature holds (and releases) more heat.',
    from: 'Lecture 18 (Heat, Fusion and Vaporization), slides 3, 11, 27–28; YouTube: Specific Heat Capacity'
    },
    'heat.dhStoich': {
    title: 'Heat from a balanced equation (ΔH stoichiometry)',
    map: 'grams given → moles given → kJ desired',
    steps: [
      '<b>First step: BALANCE!</b> ΔH<sub>rxn</sub> is specific to the exact mol amounts in the balanced equation.',
      'Convert to moles given: grams × (1 mol / molar mass).',
      'Use the enthalpy conversion factor: for C<sub>3</sub>H<sub>8</sub> + 5 O<sub>2</sub> → 3 CO<sub>2</sub> + 4 H<sub>2</sub>O, ΔH = −2044 kJ, so (−2044 kJ / 1 mol C<sub>3</sub>H<sub>8</sub>).',
      '<b>Enthalpy amounts can be calculated just like a product</b>: cancel units to kJ.',
      'Interpret your final answer: negative = the reaction releases heat (exothermic); positive = it absorbs heat.'
    ],
    tip: 'Use the coefficient of the substance you were given in the conversion factor (2 mol B<sub>2</sub>O<sub>3</sub> goes with −1273 kJ in 4 B + 3 O<sub>2</sub> → 2 B<sub>2</sub>O<sub>3</sub>).',
    from: 'Lectures 24–25 (Ch 11), slides 19–24; YouTube: Enthalpy (H) Stoichiometry Practice Problems'
    },
    /* ---------- Gases (CHEM 3A Ch 8; Lecture 18 Gas Laws Part I, Lecture 20 Gases Part II, Ch 8 KEY, Skill Check #10) ---------- */
    'gas.units': {
    title: 'Getting gas units ready',
    steps: [
      '<b>1 atm = 101,325 Pa = 760 mm Hg = 14.7 psi</b> (mm Hg is the same as torr).',
      'Write the factor so the units cancel: mm Hg → atm, put <b>760 mm Hg on the bottom</b>: × (1 atm / 760 mm Hg).',
      'Temperature: <b>K = °C + 273.15</b> (from °F, first °C = (°F − 32) ÷ 1.8).',
      'Volume: mL → L, × (1 L / 1000 mL).'
    ],
    tip: 'You always want your volume in liters, temperature in Kelvin, and pressure in atmospheres.',
    from: 'Lecture 18 (Gas Laws Part I), slides 4 and 7; Ch 8 KEY Q2; YouTube: Introduction to Gases and KMT'
    },
    'gas.kmt': {
    title: 'How gas particles behave (KMT)',
    steps: [
      'A gas is a collection of particles in constant motion.',
      'No interactions: they bounce like billiard balls.',
      'Lots of space between particles.',
      'Gas particles are constantly moving quickly in straight paths.',
      'The average kinetic energy is proportional to temperature.'
    ],
    tip: 'The state of a gas is set by four variables: P, V, n and T.',
    from: 'Lecture 18 (Gas Laws Part I), slides 5–6'
    },
    'gas.relationship': {
    title: 'A gas law with changing conditions',
    steps: [
      '<b>Write givens, desired.</b> If a given is changing, use subscripts for before and after (V<sub>1</sub> and V<sub>2</sub>).',
      '<b>Identify which variables are changing.</b>',
      '<b>Identify their relationship (direct or inverse).</b> Have an example in mind: chip bag (P &amp; V), frozen balloon (T &amp; V), hot spray paint can (T &amp; P), inflating balloon (V &amp; n).',
      '<b>Turn their relationship into an equation</b>: direct A<sub>1</sub>/B<sub>1</sub> = A<sub>2</sub>/B<sub>2</sub>; inverse A<sub>1</sub>B<sub>1</sub> = A<sub>2</sub>B<sub>2</sub>.',
      '<b>Solve for the desired</b>, then check it makes sense (pressure up → volume down for P and V).'
    ],
    tip: 'Temperatures must be in Kelvins. Units of the two states must match so they cancel.',
    from: 'Lecture 18 (Gas Laws Part I), slides 13–27 and 37 (Gallery Walk); YouTube: Gas Laws Part 1'
    },
    'gas.combined': {
    title: 'Combined gas law (P, V and T all change)',
    steps: [
      'Write givens and desired with subscripts 1 and 2. STP means 1.00 atm and 273.15 K (0 °C).',
      'Identify which variables are changing: P, V and T.',
      'Use <b>P<sub>1</sub>V<sub>1</sub>/T<sub>1</sub> = P<sub>2</sub>V<sub>2</sub>/T<sub>2</sub></b>. (The full form is P<sub>1</sub>V<sub>1</sub>/(n<sub>1</sub>T<sub>1</sub>) = P<sub>2</sub>V<sub>2</sub>/(n<sub>2</sub>T<sub>2</sub>); cross out anything that does not change.)',
      'Temperatures in Kelvin (K = °C + 273.15); same pressure and volume units on both sides.',
      'Solve for the desired.'
    ],
    tip: 'Not sure which law? Ask: what is changing? Whatever stays the same cancels out.',
    from: 'Lecture 18 (Gas Laws Part I), slides 28–30; Lecture 20, slide 19; Ch 8 KEY Q10; YouTube: Gas Laws Part II'
    },
    'gas.ideal': {
    title: 'Ideal gas law (one set of conditions)',
    steps: [
      'Givens and desired. Nothing is changing and you have 3 of the 4 variables (P, V, n, T): use <b>PV = nRT</b>.',
      'Rearrange for the desired: n = PV/RT, T = PV/nR, P = nRT/V, V = nRT/P.',
      'Units must match R = 0.08206 L·atm/(mol·K). Check them in order: P in atm (mm Hg ÷ 760), V in L, T in K (°C + 273.15), n in mol.',
      'Substitute and cancel units.',
      'Mass asked? Convert the moles to grams with the molar mass.'
    ],
    tip: 'R “glues” the gas relationships into one equation that works for any conditions.',
    from: 'Lecture 18 (Gas Laws Part I), slides 31–32; Ch 8 KEY Q2d, Q4, Q5; Skill Check #10 KEY Q3a; YouTube: Introduction to the Ideal Gas Law'
    },
    'gas.molarVolume': {
    title: 'Molar volume at STP (22.4 L)',
    map: 'grams → moles → liters',
    steps: [
      'STP means P = 1.00 atm and T = 273.15 K (0 °C).',
      '<b>Molar volume = 22.4 L for all gases at STP</b>: 1 mol gas = 22.4 L.',
      'Make a little road map: grams → moles (÷ molar mass) → liters (× 22.4 L / 1 mol).',
      'Use 22.4 L/mol as a conversion factor, just like molar mass, and cancel units.'
    ],
    tip: 'Gas molecules are so small and so far apart that their identity doesn’t change their volume. PV = nRT works too.',
    from: 'Lecture 18 (Gas Laws Part I), slides 33–36; Lecture 20, slides 3–4; YouTube: Introduction to the Ideal Gas Law'
    },
    'gas.molarMass': {
    title: 'Molar mass of a gas (mystery gas)',
    map: 'P, V, T → n → m/n = molar mass → identity',
    steps: [
      'Givens and desired. Molar mass is like an I.D. number: grams ÷ moles. You have the grams, so the missing piece is the moles.',
      '<b>Which form of PV = nRT gives you n?</b> Rearrange first: n = PV/RT. (At STP you can use 1 mol = 22.4 L instead.)',
      'Units must match R = 0.08206 L·atm/(mol·K). Convert in order: pressure first, mm Hg → atm (÷ 760); then volume, mL → L; then temperature, <b>°C → K</b> (+ 273.15).',
      '<b>Use P, V, T to get n</b>: substitute into n = PV/RT with R = 0.08206.',
      '<b>Use m/n = molar mass</b>: grams ÷ moles.',
      '<b>Use the molar mass and the clue</b> (“noble gas”, “elemental diatomic gas”) to name the gas.'
    ],
    tip: 'Don’t stop at moles: the answer is grams ÷ moles.',
    from: 'YouTube: Introduction to the Ideal Gas Law, Tips and Tricks on Solving Gas Laws, Dalton’s Law of Partial Pressure; Lecture 20, slides 5–12; Skill Check #10 KEY Q3a–b; Ch 8 KEY Q6'
    },
    'gas.dalton': {
    title: 'Partial pressures (Dalton’s law)',
    steps: [
      '<b>P<sub>total</sub> = P<sub>1</sub> + P<sub>2</sub> + …</b> (all in the same unit).',
      'A gas’s share of the pressure matches its share of the particles: mole fraction = n<sub>1</sub>/n<sub>total</sub>.',
      '<b>P<sub>1</sub> = (n<sub>1</sub>/n<sub>total</sub>) × P<sub>total</sub></b>. A percent? Divide by 100 first (82% → 0.82).',
      'A balloon expands until its pressure matches the air outside, so P<sub>total</sub> = 1.00 atm.',
      'A rigid container (fixed V and T): P depends only on the total moles, so P<sub>1</sub>/n<sub>1</sub> = P<sub>2</sub>/n<sub>2</sub>. Find the new total moles, subtract the old moles, then convert to grams.'
    ],
    tip: 'KMT: gas particles are indistinguishable, so the total pressure only depends on how many total moles are there.',
    from: 'Lecture 20, slides 13–21; Ch 8 KEY Q9; YouTube: Dalton’s Law of Partial Pressure'
    },
    'gas.overWater': {
    title: 'Gas collected over water',
    steps: [
      'Gases collected over water are always “wet”: P<sub>total</sub> = P<sub>gas</sub> + P<sub>water</sub>.',
      'Look up P<sub>water</sub> at the water temperature in the table.',
      '<b>P<sub>gas</sub> = P<sub>total</sub> − P<sub>water</sub></b>.',
      'Units ready: mm Hg → atm (÷ 760), mL → L, °C → K (+ 273.15).',
      'n = PV/RT with R = 0.08206. Mass asked? × molar mass.'
    ],
    tip: 'Psst… this is how you do the lab. Use the dry-gas pressure, not the total.',
    from: 'Lecture 20, slides 22–27; Ch 8 KEY Q8; YouTube: Dalton’s Law of Partial Pressure'
    },
    /* ---------- Redox (CHEM 3A Ch 14 "back to Chapter 10"; Lecture 31–32, Ch 16–17 KEY, Ch 10 KEY) ---------- */
    'redox.oxRules': {
    title: 'Oxidation numbers: the ranked rule list',
    steps: [
      '<b>Follow these rules in order. Follow the first applicable rule and ignore later conflicting rules.</b>',
      'Rule 1: the OS of a free (pure) element is 0 (Cl<sub>2</sub>, O<sub>2</sub>, S<sub>8</sub>, P<sub>4</sub>, Fe, Cu, Au).',
      'Rule 2: the sum of the OSs of all the atoms equals the charge (NO<sub>3</sub><sup>−</sup> sum is −1, NaCl sum is 0, NH<sub>4</sub><sup>+</sup> sum is +1).',
      'Rule 3: use arithmetic to calculate the OS if there is only one unassigned element left.',
      'Rule 4: Group 1 metals are +1 and Group 2 metals are +2.',
      'Rule 5: fluorine is −1.',
      'Rule 6: hydrogen is +1.',
      'Rule 7: oxygen is −2.',
      'Rule 8: the other Group 17 halogens (Cl, Br, I) are −1.'
    ],
    tip: 'Higher rules win: in NaH, Na is +1 (Rule 4), so H is −1 “because of higher priority rules.” In H<sub>2</sub>O<sub>2</sub>, H is +1 (Rule 6), so O must be −1.',
    from: 'Lecture 31–32 (Ch 14), slide 13; Ch 10 KEY Q7; Ch 16–17 KEY Q5'
    },
    'redox.roles': {
    title: 'Oxidized, reduced and the agents',
    steps: [
      'Assign oxidation states to every element on both sides (ranked rule list).',
      '<b>LEO goes GER</b> (OIL RIG): Loss of Electrons is Oxidation, the OS goes up; Gain of Electrons is Reduction, the OS goes down.',
      'Name the element oxidized and the element reduced.',
      'The <b>oxidizing agent</b> is the reactant whose element is reduced; the <b>reducing agent</b> is the reactant whose element is oxidized.',
      'Name the whole reactant: “NO<sub>3</sub><sup>−</sup> is the oxidizing agent (N is reduced)”; “Oxidizing agent CuCl<sub>2</sub>, reducing agent Al.”'
    ],
    tip: 'Oxidation and reduction must occur together: the total electrons lost equals the total electrons gained.',
    from: 'Lecture 31–32 (Ch 14), slides 6–8 and 14–17; Ch 10 KEY Q8; YouTube: Introduction to Oxidation and Reduction Reactions'
    },
    'redox.half3A': {
    title: 'Balancing with half-reactions (CHEM 3A)',
    steps: [
      '<b>Assign oxidation states.</b> There may be spectator ions; these can be ignored for now.',
      'Identify what is oxidized and reduced, and the oxidizing and reducing agents.',
      'Write the oxidation half-reaction and balance its atoms: Mg(s) → <span style="white-space:nowrap">Mg<sup>2+</sup>(aq)</span>.',
      'Add the electrons lost: Mg(s) → <span style="white-space:nowrap">Mg<sup>2+</sup>(aq)</span> + 2&nbsp;e<sup>−</sup>.',
      'Write the reduction half-reaction and balance its atoms: <span style="white-space:nowrap">2 H<sup>+</sup>(aq)</span> → H<sub>2</sub>(g).',
      'Add the electrons gained: <span style="white-space:nowrap">2 H<sup>+</sup>(aq)</span> + 2&nbsp;e<sup>−</sup> → H<sub>2</sub>(g).',
      '<b>The number of electrons lost in oxidation must equal the number gained in reduction</b>: multiply (distribute) if needed. That number is the electrons transferred.',
      'Add the two half-reactions; the electrons cancel.',
      'Put back the spectator ions (if required): Mg + 2 HCl → MgCl<sub>2</sub> + H<sub>2</sub>.'
    ],
    tip: 'In CHEM 3A you will not need to balance anything with H<sub>2</sub>O, H<sup>+</sup> or OH<sup>−</sup> added: just simple single-replacement and combination reactions.',
    from: 'Lecture 31–32 (Ch 14), slides 20–23; Ch 16–17 KEY Q1 and Q5c'
    },
    'redox.activity': {
    title: 'Will it react? (activity series)',
    steps: [
      'Find the free metal that would be oxidized and the ion that would be reduced.',
      'Find both on the activity series: Li, K, Ca, Na, Mg, Al, Mn, Zn, Cr, Fe, Ni, Sn, Pb, H<sub>2</sub>, Cu, Ag, Au (most easily oxidized at the top).',
      '<b>For a reaction to be spontaneous, the oxidation half-reaction must be higher in the list than the reduction.</b>',
      'Higher: Spontaneous. Predict the products and balance the equation.',
      'Lower: Not spontaneous. Write “no reaction.”'
    ],
    tip: 'Metals above H<sub>2</sub> dissolve in acids; metals below H<sub>2</sub> (Cu, Ag, Au) do not.',
    from: 'Lecture 31–32 (Ch 14), slides 27–32; Ch 16–17 KEY Q2–3'
    },
    'redox.cells': {
    title: 'Electrochemical cells and corrosion',
    steps: [
      'In both types of electrochemical cell, <b>oxidation occurs at the anode and reduction occurs at the cathode</b>.',
      'A voltaic (galvanic) cell uses a spontaneous reaction to generate electric current; the electrons move through a wire. Batteries are voltaic cells.',
      'An electrolytic cell uses electrical current to drive a reaction that would otherwise not happen. Jewelry is plated by using the object as the cathode.',
      'Corrosion is the oxidation of metals. Iron(III) oxide flakes off; copper and aluminum form a protective oxide layer.',
      'Prevent corrosion with a metal higher than iron in the activity series: a sacrificial anode (Mg or Al, used on boats) or galvanizing with Zn (used on fencing).'
    ],
    tip: 'High-voltage battery: combine two metals far apart on the activity series.',
    from: 'Lecture 31–32 (Ch 14), slides 33–40'
    },

    /* ---------- Acids, equilibrium, rates (Ch 12–13) ---------- */
    /* ---------- Acids and bases (CHEM 3A Ch 12; Lecture 26, Lecture 27, Lab Lectures 12a/12b, Ch 12 KEY, YouTube) ---------- */
    'acid.spot': {
    title: 'Acid or base? Strong or weak?',
    steps: [
      '<b>Green sheet first.</b> Is it one of the six strong acids (HI, HBr, HClO<sub>4</sub>, HCl, H<sub>2</sub>SO<sub>4</sub>, HNO<sub>3</sub>)? Then it is a strong acid. “Memorize them!”',
      'Is it a soluble hydroxide (NaOH, LiOH, Sr(OH)<sub>2</sub>, …)? Strong bases are “ALL SOLUBLE HYDROXIDE SALTS.”',
      'Not on those lists? Spot the family. Acids: binary acids (H with a nonmetal: HCl), oxyacids (H with a polyatomic anion containing O: H<sub>2</sub>SO<sub>4</sub>), molecular (organic) acids with a –COOH group.',
      'Bases: contain the OH<sup>−</sup> anion (NaOH), contain the CO<sub>3</sub><sup>2−</sup> anion (Na<sub>2</sub>CO<sub>3</sub>, NaHCO<sub>3</sub>), or an amine: the “lone pair on N accepts H.”',
      'Weak acids and bases “are any substances that aren’t on the previous two slides!”'
    ],
    from: 'Lecture 26 (Ch 12), slides 9–10 and 33–34'
    },
    'acid.indicators': {
    title: 'Acid or base? Properties, indicators and the pH scale',
    steps: [
      'Properties: acids taste sour; bases taste bitter and feel soapy/chalky.',
      'Litmus paper: acids turn it <b>red</b>, bases turn it <b>blue</b>.',
      'Phenolphthalein: acids turn it <b>colorless</b>, bases turn it <b>pink</b>.',
      'pH = 7 neutral, pH below 7 acidic, pH above 7 basic.',
      'Each pH unit is ×10: “pH = 2 is x10 more acidic than pH = 3,” and “pH 10 is x1000 more basic than pH = 7.”',
      'Arterial blood plasma is pH 7.35 to 7.45: below that is acidosis, above it is alkalosis.'
    ],
    from: 'Lecture 26 (Ch 12), slides 22–23, 37, 43–46 and 49 (properties table)'
    },
    'acid.strong': {
    title: 'Strong vs. weak, and how many ions',
    steps: [
      'Strong = “makes many ions (dissociates completely).” Weak = “makes few ions (does not dissociate very much).”',
      'Strong acids: the six on the green sheet. Strong bases: all soluble hydroxides. Everything else is weak.',
      '“Strong acids/bases make strong electrolyte solutions”; weak acids/bases make weak electrolyte solutions.',
      '<b>Count the H<sup>+</sup> or OH<sup>−</sup> in the formula:</b> 2.0 M HCl gives 2.0 M H<sub>3</sub>O<sup>+</sup>; 2.0 M Ca(OH)<sub>2</sub> gives 4.0 M OH<sup>−</sup>.',
      'A weak acid (HF) gives less: 2.0 M HF has [H<sub>3</sub>O<sup>+</sup>] below 2.0 M.'
    ],
    tip: 'Strong is not the same as concentrated: “Concentration refers to quantity per unit volume, which is independent to acid strength.”',
    from: 'Lecture 26 (Ch 12), slides 7 and 9–10; Ch 12 KEY, Q5–8'
    },
    'acid.defs': {
    title: 'Arrhenius and Brønsted–Lowry definitions',
    steps: [
      'Arrhenius acid: “Produce H<sup>+</sup> when dissolved.” Write it breaking apart in water: HCl(aq) → H<sup>+</sup>(aq) + Cl<sup>−</sup>(aq).',
      'Arrhenius base: “Produce OH<sup>−</sup>.” NaOH(aq) → Na<sup>+</sup>(aq) + OH<sup>−</sup>(aq).',
      'Brønsted–Lowry: “an acid is a substance that donates H<sup>+</sup>,” and “a base is a substance that accepts H<sup>+</sup>.”',
      'NH<sub>3</sub> makes no OH<sup>−</sup> of its own, but it can accept an H<sup>+</sup>: a Brønsted–Lowry base.',
      'Neither definition? An ionic compound like MgCl<sub>2</sub> is a salt; a covalent one like CH<sub>4</sub> is molecular.'
    ],
    tip: 'HCl and CH<sub>3</sub>COOH check both acid boxes (Arrhenius and Brønsted–Lowry).',
    from: 'Lecture 26 (Ch 12), slides 3 and 49; Ch 12 KEY, Q2; YouTube: Properties of Acids and Bases (Arrhenius, Brønsted–Lowry)'
    },
    'acid.conj': {
    title: 'Conjugate acid–base pairs',
    steps: [
      'Identify the donor and the acceptor: the acid donates H<sup>+</sup>, the base accepts H<sup>+</sup>.',
      'Look for “the difference of a single hydrogen” between two species.',
      'Conjugate base = the acid with one H<sup>+</sup> taken off (one less H, charge down by 1): HBr → Br<sup>−</sup>, H<sub>2</sub>CO<sub>3</sub> → HCO<sub>3</sub><sup>−</sup>.',
      'Conjugate acid = the base with one H<sup>+</sup> added (one more H, charge up by 1): HSO<sub>4</sub><sup>−</sup> → H<sub>2</sub>SO<sub>4</sub>, OH<sup>−</sup> → H<sub>2</sub>O.',
      'Label the two pairs: “Each pair is related by the loss and gain of H<sup>+</sup>.” HA + B ⇌ A<sup>−</sup> + BH<sup>+</sup>.'
    ],
    from: 'Lecture 26 (Ch 12), slide 5; Ch 12 KEY, Q3–4; YouTube: Conjugate Acid-Base Pairs'
    },
    'acid.kw': {
    title: '[H<sup>+</sup>] and [OH<sup>−</sup>] with K<sub>w</sub>',
    steps: [
      'At 25 °C: <b>[H<sup>+</sup>][OH<sup>−</sup>] = 1.0 × 10<sup>−14</sup></b> (K<sub>w</sub>). The two ions “when multiplied together ALWAYS equals 1.0 × 10<sup>−14</sup>.”',
      'Know one, find the other: [OH<sup>−</sup>] = 1.0 × 10<sup>−14</sup> ÷ [H<sup>+</sup>].',
      'Compare with neutral water, where [H<sup>+</sup>] = [OH<sup>−</sup>] = 10<sup>−7</sup> M.',
      '[H<sup>+</sup>] greater than 10<sup>−7</sup> M → acidic. [H<sup>+</sup>] less than 10<sup>−7</sup> M → basic.'
    ],
    tip: 'As one goes up, the other goes down: an acid raises [H<sup>+</sup>] and lowers [OH<sup>−</sup>].',
    from: 'Lecture 26 (Ch 12), slides 15–20'
    },
    'acid.pH': {
    title: 'pH and pOH from a concentration',
    steps: [
      'Find where you start and where you need to go on the pH / pOH / [H<sup>+</sup>] / [OH<sup>−</sup>] cycle.',
      'Strong acid: [H<sup>+</sup>] = the acid’s molarity. Strong base: count the OH<sup>−</sup> (Ca(OH)<sub>2</sub> gives 2).',
      '<b>pH = −log[H<sup>+</sup>]</b> and <b>pOH = −log[OH<sup>−</sup>]</b>. Use the log key, not ln (ln is the natural log: “it’s not the right one”).',
      'Need the other one? <b>pH + pOH = 14.00</b>.',
      'Round: “the answer has the same number of decimal places as the number of significant figures in the original number.”'
    ],
    tip: 'Ch 12 KEY Q10: [OH<sup>−</sup>] = 4.0 × 10<sup>−5</sup> M → pOH = 4.3979 → pH = 14 − 4.3979 = 9.60.',
    from: 'Lecture 26 (Ch 12), slides 24 and 29–30; Ch 12 KEY, Q9–11; YouTube: pH and pOH; Logarithms and AntiLogs'
    },
    'acid.invLog': {
    title: '[H<sup>+</sup>] from pH (inverse log)',
    steps: [
      'Start from pH = −log[H<sup>+</sup>]. “Begin solving for desired by moving negative sign”: −pH = log[H<sup>+</sup>].',
      '“Use inverse log or 10^”: <b>[H<sup>+</sup>] = 10<sup>−pH</sup></b> (and [OH<sup>−</sup>] = 10<sup>−pOH</sup>).',
      'Given pOH but asked for [H<sub>3</sub>O<sup>+</sup>]? First pH = 14 − pOH, then 10<sup>−pH</sup>.',
      '“Plug in number, round appropriately”: decimal places in the pH = sig figs in the concentration.'
    ],
    tip: 'Ch 12 KEY Q12: pOH = 11.15 → pH = 14 − 11.15 = 2.85 → [H<sub>3</sub>O<sup>+</sup>] = 10<sup>−2.85</sup> = 0.0014 M.',
    from: 'Lecture 26 (Ch 12), slides 25–27; Ch 12 KEY, Q12'
    },
    'acid.massPH': {
    title: 'pH from grams of a strong acid or base',
    map: 'grams given → moles → moles of H<sup>+</sup> or OH<sup>−</sup> → molarity → pOH (or pH)',
    steps: [
      'Identify it: “is this an acid or is this a base?”',
      'Grams → moles (÷ molar mass).',
      'Mole ratio to the ion: 1 mol Ca(OH)<sub>2</sub> gives 2 mol OH<sup>−</sup>.',
      'Molarity = moles ÷ liters of solution: “OH<sup>−</sup> has to be in molarity.”',
      'pOH = −log[OH<sup>−</sup>] (an acid: pH = −log[H<sup>+</sup>]). For a base, last step: pH = 14 − pOH.'
    ],
    from: 'YouTube: Practice Problems: Acid Base Stoichiometry (calcium hydroxide example)'
    },
    'acid.reactions': {
    title: 'Writing neutralization and acid–metal reactions',
    steps: [
      'Neutralization is a double replacement: <b>Acid(aq) + Base(aq) → Salt(aq) + H<sub>2</sub>O(l)</b> (H<sup>+</sup> + OH<sup>−</sup> → H<sub>2</sub>O).',
      'The outside ions (H and OH) make water; the inside ions make the salt. Build the salt with “swap, drop.”',
      '“Write it as HOH until we have it balanced,” then balance, starting with the polyatomics.',
      'A carbonate as the base? “H<sub>2</sub>CO<sub>3</sub>” decomposes into H<sub>2</sub>O and CO<sub>2</sub> (gas evolution).',
      'Acid + metal is a single replacement: M(s) + HA(aq) → MA(aq) + H<sub>2</sub>(g). Always swap-drop the salt’s formula, then balance.'
    ],
    from: 'Lecture 27 (Ch 12), slides 4–6; Ch 12 KEY, Q13a; YouTube: Practice Problems: Acid Base Stoichiometry'
    },
    'acid.titration': {
    title: 'Titration: find the molarity',
    map: 'solution volume and concentration given → moles given → moles desired → concentration desired',
    steps: [
      '“Predict and balance” the reaction.',
      '“Stay organized and write down all the key terms”: mL and molarity of the titrant, mL of the unknown.',
      'Buret readings? Volume dispensed = “final minus initial.”',
      '<b>One mole-map chain:</b> start with the given that is by itself (mL of titrant) × 1 L / 1000 mL × molarity (0.100 mol NaOH / 1 L NaOH) × mole ratio. “You need to write that step down because your units need to cancel.”',
      '“M is equal to moles over liters”: mol acid ÷ L of acid.',
      'Lecture 27: 80.00 mL NaOH × 1 L / 1000 mL × 0.100 mol NaOH / 1 L NaOH × 1 mol HCl / 1 mol NaOH = 0.00800 mol HCl; 0.00800 mol ÷ 0.0200 L = 0.400 M HCl.'
    ],
    tip: '“Titration is not a ‘new’ problem”: given grams instead of mL, start with grams ÷ molar mass. M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub> is for dilutions only, never titrations.',
    from: 'Lecture 27 (Ch 12), slides 16–21; YouTube: Acid Base Titration Stoichiometry; YouTube: Dilutions'
    },
    'acid.titrVolume': {
    title: 'Neutralization: find a volume (mL in, mL out)',
    map: 'volume (or grams) given → moles given → moles desired → volume desired',
    steps: [
      '<b>Balance the equation first.</b>',
      'Start with the given that is by itself (mL of one solution, or grams).',
      'Write the molarity as a factor: “0.245 moles over 1,000 milliliters… It’s a shortcut.” Grams? ÷ molar mass instead.',
      'Mole ratio from the balanced equation: desired on top, given on the bottom.',
      'Finish with the molarity of the solution you want, flipped (1000 mL / mol). “Since the starting volume is in mL and the desired unit is mL, it is unnecessary to convert to L and then back into mL.”'
    ],
    tip: 'Round to your data at the end: 5.76 mL → 5.8 mL (Ch 12 KEY Q13b).',
    from: 'Ch 12 KEY, Q13b and Q14b; YouTube: Practice Problems: Acid Base Stoichiometry'
    },
    'acid.buffer': {
    title: 'Buffers',
    steps: [
      '“Buffers are solutions that resist changing pH when small amounts of acid or base are added.”',
      'A buffer = “a weak acid and its conjugate base (or a weak base with its conjugate acid),” the conjugate “often added as an ionic salt.” The two differ by a single proton.',
      'Added base (OH<sup>−</sup>)? “The weak acid present in the buffer mixture can neutralize added base.”',
      'Added acid (H<sup>+</sup>)? “The conjugate base present in the buffer mixture can neutralize added acid.”',
      'A buffer works only within a certain capacity: the buffer capacity.'
    ],
    tip: 'Your blood is “a giant buffer system”: carbonic acid (H<sub>2</sub>CO<sub>3</sub>) with bicarbonate (HCO<sub>3</sub><sup>−</sup>).',
    from: 'Lecture 26 (Ch 12), slides 50–52; YouTube: Buffers, Buffer Capacity'
    },
    /* ---------- Equilibrium (CHEM 3A Ch 13; Lecture 28–29, Ch 13 KEY, YouTube) ---------- */
    'eq.dynamic': {
    title: 'Is it at equilibrium?',
    steps: [
      'A reversible reaction runs both ways (double arrow): reactants collide to make products, and products collide to make reactants.',
      '“At equilibrium, the rates of the forward and reverse reactions are equal.”',
      '“Equilibrium is reached when there are no further changes in the concentrations of reactants and products.”',
      '<b>Equal rates, not equal concentrations:</b> “The concentrations do not need to be the same.”',
      'Closed system: “Neither reactant nor product can escape the system.”'
    ],
    tip: 'Like a ski lift: “the number of people riding up the lift and the number of people skiing down the slope are constant.”',
    from: 'Lecture 28 (Ch 13), slides 4–13; YouTube: Equilibrium, Collision Theory and Rates Explained'
    },
    'eq.expr': {
    title: 'Writing the equilibrium expression (K<sub>eq</sub>)',
    steps: [
      '<b>Balance the reaction.</b>',
      'Write “the concentrations of the products as the numerator and reactants as the denominator.”',
      '“Coefficients are written as the exponent.”',
      'Leave out pure solids and liquids: “only include gases and aqueous.” (Water as the liquid solvent stays out of K<sub>a</sub>.)'
    ],
    tip: 'Ch 13 KEY Q4b: FeO(s) + CO(g) ⇌ Fe(s) + CO<sub>2</sub>(g) gives K<sub>eq</sub> = [CO<sub>2</sub>] / [CO]. “Solids do not appear in the equilibrium expression.”',
    from: 'Lecture 28 (Ch 13), slides 15 and 21; Ch 13 KEY, Q3a, Q4, Q9–10; YouTube: Chemical Equilibrium'
    },
    'eq.calcK': {
    title: 'Calculate K<sub>eq</sub> from equilibrium concentrations',
    steps: [
      'Write the K<sub>eq</sub> expression first (products over reactants, coefficients as exponents).',
      '<b>Plug in each equilibrium concentration</b>, in parentheses with its power, for example (2.0)<sup>2</sup>(3.0).',
      'Multiply out the top and the bottom, then divide.',
      'Read the size: K<sub>eq</sub> bigger than 1 → more products; smaller than 1 → more reactants.'
    ],
    tip: 'Ch 13 KEY Q3b: K<sub>eq</sub> = [SF<sub>2</sub>]<sup>2</sup>[F<sub>2</sub>] / [S<sub>2</sub>F<sub>6</sub>] = (2.0)<sup>2</sup>(3.0) / (1.0) = 12, so more products.',
    from: 'Ch 13 KEY, Q3b–c and Q5; Lecture 28 (Ch 13), slides 17–18; YouTube: Let’s Practice Equilibrium Problems'
    },
    'eq.solveConc': {
    title: 'Find a missing concentration from K<sub>eq</sub>',
    steps: [
      'Write the K<sub>eq</sub> expression.',
      '<b>Plug in K<sub>eq</sub> and every concentration you know:</b> 680. = [SO<sub>3</sub>]<sup>2</sup> / ((0.300)<sup>2</sup>(0.150)).',
      'Get the unknown by itself: [SO<sub>3</sub>]<sup>2</sup> = 680. × (0.300)<sup>2</sup>(0.150) = 9.18.',
      'Squared? “Square root both sides”: [SO<sub>3</sub>] = √9.18 = 3.03 M.'
    ],
    from: 'Ch 13 KEY, Q7; YouTube: Let’s Practice Equilibrium Problems'
    },
    'eq.sizeK': {
    title: 'What the size of K tells you',
    steps: [
      'K = products over reactants.',
      '<b>K ≫ 1 favors products; K ≪ 1 favors reactants.</b>',
      'Reverse reaction: K is “the reciprocal,” so K<sub>reverse</sub> = 1 / K (“flip”).',
      'One temperature, one K: “a reaction at a specific temperature can have only one value for the equilibrium constant.”'
    ],
    tip: 'Ch 13 KEY Q3c: K<sub>eq</sub> = 12 → more products.',
    from: 'Lecture 28 (Ch 13), slides 18–20; Ch 13 KEY, Q3c; YouTube: Equilibrium, Collision Theory and Rates Explained'
    },
    'eq.shiftConc': {
    title: 'Le Châtelier: add or remove a substance',
    steps: [
      'Find the substance in the equation. It must be in the reaction: “It has to be a common gas or a common ion.”',
      '<b>Added it? Shift away from it</b> (“add away”).',
      '<b>Removed it? Shift toward it:</b> “it’s going to want to go towards that substance.”',
      'Say it as “shift towards the right” (products) or “towards the left” (reactants).'
    ],
    tip: 'Ch 13 KEY Q3d: remove F<sub>2</sub>, a product, and more products form to make up for it.',
    from: 'YouTube: Le Châtelier’s Principle; Lecture 28 (Ch 13), slides 28 and 34–35; Ch 13 KEY, Q3d and Q8'
    },
    'eq.shiftTemp': {
    title: 'Le Châtelier: temperature',
    steps: [
      'Write heat into the equation: endothermic → “heat is a reactant”; exothermic (ΔH negative) → “heat is a product.”',
      'Treat heat like a substance. <b>Add heat → shift away from heat.</b>',
      'Cool it (take heat away) → shift toward the heat side.',
      'A new temperature means a new K: one K value per temperature.'
    ],
    tip: 'Endothermic: reactants + heat ⇌ products. Heating shifts right; cooling shifts left.',
    from: 'YouTube: Le Châtelier’s Principle; Lecture 28 (Ch 13), slides 18 and 37; Ch 13 KEY, Q8'
    },
    'eq.shiftVolume': {
    title: 'Le Châtelier: volume and pressure',
    steps: [
      'Count the moles of gas on each side (gases only).',
      '<b>Smaller volume (more pressure) → shift toward fewer moles of gas</b> (“less moles of gas”).',
      'Bigger volume (less pressure) → shift toward more moles of gas.',
      'Same moles of gas on both sides? “No change.”'
    ],
    from: 'Lecture 28 (Ch 13), slides 30 and 36; YouTube: Le Châtelier’s Principle; Ch 13 KEY, Q8d'
    },
    'eq.leChat': {
    title: 'Le Châtelier’s principle: which way will it shift?',
    steps: [
      'A stress on a system at equilibrium: “the system responds by changing the rate of the forward or reverse reaction in the direction that relieves that stress.”',
      'Add a substance → shift away; remove it → shift toward it.',
      'Heat: endothermic = heat is a reactant, exothermic = heat is a product. Add heat → shift away from heat.',
      'Smaller volume (more pressure) → toward fewer moles of gas.',
      '<b>No shift:</b> a catalyst, an inert gas (“It has to be a common gas or a common ion”), or a pure solid or liquid.'
    ],
    tip: 'A catalyst only gets you to equilibrium faster; it does not change the amounts or K. Only a temperature change gives a new K.',
    from: 'Lecture 28 (Ch 13), slides 18 and 28–33; YouTube: Le Châtelier’s Principle'
    },
    'eq.acidDir': {
    title: 'Which side does an acid–base equilibrium favor?',
    steps: [
      '“Write and Balance the Chemical Equation.”',
      '“Identify the acids on each side of the equation and determine their relative strengths”: weak acid = K<sub>a</sub> &lt; 1, strong acid = K<sub>a</sub> &gt; 1. Larger K<sub>a</sub> = stronger acid.',
      '“Set up K<sub>a</sub> equation (Products/Reactants).”',
      '<b>The reaction favors the weaker acid</b> (and weaker base): “Higher pK<sub>a</sub> wins.”'
    ],
    from: 'Lecture 28–29 (Ch 13), slides 40–45 (Quick Guide)'
    },
    /* ---------- Reaction rates, CHEM 3A qualitative only (Ch 13 KEY Q1–2, Lecture 28, Lectures 24–25, YouTube) ---------- */
    'rate.collide': {
    title: 'Collision theory: when does a collision react?',
    steps: [
      'Molecules move and collide, like billiard balls.',
      'To react, they must hit “in the correct orientation.”',
      'They also need “enough energy” to climb over the barrier: the activation energy.',
      'A collision with the wrong orientation or too little energy does not make products.'
    ],
    from: 'YouTube: Equilibrium, Collision Theory and Rates Explained'
    },
    'rate.factors': {
    title: 'What changes the rate?',
    steps: [
      'Ask: does the change give more collisions, or more collisions with enough energy?',
      'More reactant particles (higher concentration) or a smaller container → more collisions → faster.',
      'Hotter → the molecules are “running around,” colliding more often and with more energy → faster. Colder → slower.',
      'A catalyst or enzyme “will lower this barrier” → faster.',
      '“The higher this barrier is, the harder it is to happen, the slower it is.”'
    ],
    tip: 'Heat is like giving “a five year old a ton of sugar”: the molecules bounce all over the place.',
    from: 'YouTube: Equilibrium, Collision Theory and Rates Explained; YouTube: Le Châtelier’s Principle'
    },
    'rate.catalyst': {
    title: 'Catalysts and enzymes',
    steps: [
      '“Catalysts are substances that speed up a chemical reaction.” “Enzymes are catalysts for biological chemical reactions.”',
      '<b>A catalyst lowers the activation energy</b> (the barrier). The number of collisions stays about the same; more of them now have enough energy.',
      'A catalyst is not a reactant and is not used up (consumed).',
      'It does not change the energy difference between the reactants and the products.',
      'In a reversible reaction it speeds up the forward and reverse reactions, so equilibrium comes sooner, but the equilibrium amounts and K do not change.'
    ],
    from: 'Ch 13 KEY, Q1; Lecture 28 (Ch 13), slide 33; YouTube: Equilibrium, Collision Theory and Rates Explained; Dr. Dan’s ruling (2026-12-09): a catalyst lowers Ea'
    },
    'rate.energy': {
    title: 'Reading an energy diagram',
    steps: [
      'Reactants are on the left, products on the right; higher on the diagram = more energy.',
      'Products lower than reactants → energy is released: <b>exothermic</b>, ΔH negative, heat is a product (A → B + heat).',
      'Products higher than reactants → energy is absorbed: <b>endothermic</b>, ΔH positive, heat is a reactant (A + heat → B).',
      'The top of the hill is the transition state. The climb from the reactants to the top is the activation energy, the energy that “needs to be added to initiate the reaction.”',
      '“The higher this barrier is… the slower it is.” A catalyst gives a lower hill with the same start and end.'
    ],
    from: 'Lectures 24–25 (Ch 11), slides 20–21 (reaction enthalpy); Ch 13 KEY, Q1–2; YouTube: Equilibrium, Collision Theory and Rates Explained'
    }
  };

  var CSS = '.ddm-card{border:1.5px solid #d9cdf3;border-radius:16px;background:#faf7ff;color:#1f2a44;font-weight:400;text-align:left;margin:12px 0;padding:0}' +
    '.ddm-card>summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:8px;min-height:44px;padding:8px 14px;font-weight:800;color:#3b2a7a}' +
    '.ddm-card>summary::-webkit-details-marker{display:none}' +
    '.ddm-card>summary::after{content:"\\25BE";margin-left:auto;transition:transform .15s}' +
    '.ddm-card[open]>summary::after{transform:rotate(180deg)}' +
    '.ddm-body{padding:0 14px 10px}' +
    '.ddm-title{margin:0 0 6px;font-weight:700}' +
    '.ddm-map{margin:0 0 8px;padding:6px 10px;border-radius:10px;background:#efe8ff;font-weight:600;overflow-wrap:anywhere}' +
    '.ddm-card ol{margin:0 0 8px;padding-left:1.4em}.ddm-card li{margin:3px 0}' +
    '.ddm-tip{margin:0 0 6px}.ddm-from{margin:0;font-size:.85rem;color:#5d5675}';
  function css() {
    if (document.getElementById('ddm-css')) return;
    var s = document.createElement('style'); s.id = 'ddm-css'; s.textContent = CSS; (document.head || document.documentElement).appendChild(s);
  }
  function html(id, o) {
    var c = C[id]; if (!c) return '';
    css(); o = o || {};
    var h = '<details class="ddm-card" data-method="' + id + '"' + (o.open ? ' open' : '') + '>' +
      '<summary><span aria-hidden="true">📋</span>How we solve it in class</summary><div class="ddm-body">' +
      '<p class="ddm-title">' + c.title + '</p>';
    if (c.map) h += '<p class="ddm-map">Solution map: ' + c.map + '</p>';
    h += '<ol>' + c.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>';
    if (c.tip) h += '<p class="ddm-tip"><span aria-hidden="true">💡</span> ' + c.tip + '</p>';
    if (c.from) h += '<p class="ddm-from">From Dr. Dan’s class: ' + c.from + '</p>';
    return h + '</div></details>';
  }
  window.ddMethod = {
    cards: C,
    html: html,
    has: function (id) { return !!C[id]; },
    list: function () { return Object.keys(C); },
    add: function (o) { for (var k in o) C[k] = o[k]; }
  };
})();
