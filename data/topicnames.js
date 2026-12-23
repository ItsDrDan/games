/* Shared by the Chemistry Professor Hub (stats.html) and How topics are sorted (sorting.html):
   game names, repo aliases, and clean topic names (no HTML tags, no short codes). Load after data/hub.js. */
(function(root){
var NAMES={hub:'Study Hub · Daily 5',finalboss:'Final Boss',labpractical:'Lab Practical Prep',teas:'TEAS Study Hub (Scrub In)',mcat:'MCAT Prep',retakeprep:'CHEM 3A Retake Prep',retakeprep1a:'CHEM 1A Retake Prep',textbook:'CHEM 3B textbook (Try It)',textbook3a:'CHEM 3A textbook (Try It)',chem1bready:'Bridge to 1B',chem3blabs:'CHEM 3B Virtual Labs',chem3alabs:'CHEM 3A Virtual Labs',virtuallabs:'CHEM 1A Virtual Labs'};
var ALIAS={finalboss:'finalexam',phcharge:'pHcharge',imf:'IMF',mcat:'MCAT',retakeprep:'retakeprepCHEM3A',retakeprep1a:'retakeprepCHEM1A'};
try{(root.HUB_DATA?HUB_DATA.games.concat(HUB_DATA.merged||[]):[]).forEach(function(g){var id=String(g.id).toLowerCase();if(!NAMES[id])NAMES[id]=g.title;Object.keys(ALIAS).forEach(function(k){if(ALIAS[k]===g.id&&!NAMES[k])NAMES[k]=g.title})})}catch(e){}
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
