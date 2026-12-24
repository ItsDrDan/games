/* ItsDrDan practice calculator, version 2 (ddCalc): one copy of the TI-36X Pro-style calculator for every game with math.
   It is the same calculator as Final Boss, Mole-ky Way!, the Algebra Trainer, Lab Practical and the Retake Preps (those
   games still carry their own copy; a new game loads this file).

   <script src="https://itsdrdan.github.io/games/brand/tour.v2.js"></script>
   <script src="https://itsdrdan.github.io/games/brand/calc.v2.js"></script>      (after tour.v2.js, before ddTour.init)

   Nothing else to write. The file adds, by itself:
   - a "Calculator" button next to every Hint button (button.dd-hint, #hintBtn or #hint), also after the game redraws
     the question; it copies the Hint button's classes, so it is the same size
   - a quiet "Calculator" button after the Tour button (#tourSlot), so it is there in modes with no Hint button
   - the calculator itself: <aside id="calcDock">, which embed.js already keeps clear of the Check button on phones and
     places inside a Canvas frame (the "Phone calculator" block at the end of embed.js)
   - one step at the end of the game's tour that points at the button
   A page that already has its own #calcDock is left alone.
   ddCalc.open() / ddCalc.close() / ddCalc.toggle() / ddCalc.scan() (add missing buttons now).
   A page built differently (the virtual labs) sets, before this file loads:
     window.ddCalcOpts = {hint: '.btnrow > button.hint', top: '#tourSlot,header.hero'}   // its Hint buttons; what the top button goes after
   Version 2 (2026-12-23): √ draws a root bar and ▶ leaves it, like a real TI-36X Pro (v1 used √( and a closing parenthesis).
   Never edited once live: a change is a new file (calc.v3.js). No optional chaining and no lookbehind (old iPhones). */
(function () {
if (window.ddCalc) return;
var CSS = "#calcDock{position:fixed;right:16px;bottom:16px;z-index:9000;width:340px;max-height:calc(100vh - var(--topbar,72px) - 28px);overflow:auto;border-radius:24px;box-shadow:0 18px 50px #11152b55}\n#calcDock .dock-head{position:sticky;top:0;z-index:2;display:flex;justify-content:space-between;align-items:center;background:#24282f;color:#e8ebf2;padding:8px 10px 0 16px;border-radius:24px 24px 0 0}\n#calcDock .dock-head b{font-size:.9rem}#calcDock .dock-head button{border:0;background:#3a3f49;color:#fff;border-radius:10px;width:40px;height:40px;font-size:1rem}\n#calcDock .calc{background:linear-gradient(180deg,#24282f,#1a1d22);padding:10px 14px 14px;color:#e8ebf2;font-family:inherit}\n#calcDock .calc-brand{display:flex;justify-content:space-between;align-items:baseline;font-size:.72rem;color:#9aa3b5;margin-bottom:6px}#calcDock .calc-brand b{color:#d6dbe6;letter-spacing:.04em}\n#calcDock .lcd{background:linear-gradient(180deg,#cfd8c6,#bfcab5);border-radius:10px;box-shadow:inset 0 2px 6px #0005;padding:4px 8px 6px;color:#1b2418;min-height:132px;position:relative}\n#calcDock .lcd .ind{height:14px;font:700 .62rem/14px inherit;letter-spacing:.06em}\n#calcDock .scr{max-height:150px;overflow:auto;font:500 1.02rem/1.25 \"Courier New\",ui-monospace,monospace}\n#calcDock .scr .hl{text-align:left;min-height:1.35em;display:flex;align-items:center;flex-wrap:wrap}#calcDock .scr .hr{text-align:right;font-weight:700;border-bottom:1px dotted #0003;padding-bottom:2px;margin-bottom:2px}\n#calcDock .scr .herr{color:#7a1020;font-weight:700;font-size:.85rem}\n#calcDock .scr .cc{display:inline-block;width:2px;height:1.05em;background:#1b2418;vertical-align:middle;animation:ddcalcblink 1s steps(1) infinite;margin:0 1px}\n#calcDock .scr .slot{display:inline-block;width:.6em;height:.8em;border:1px dashed #1b241888;vertical-align:middle;margin:0 1px}\n#calcDock .scr .rd{display:inline-block;border-top:1.5px solid #1b2418;padding:1px 2px 0;margin-right:2px}\n#calcDock .scr .mf{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 2px;font-size:.92em}#calcDock .scr .mf>b{height:1.5px;background:#1b2418;align-self:stretch}#calcDock .scr .mf>span{min-width:.7em;text-align:center;display:inline-flex;align-items:center}\n#calcDock .scr sup{font-size:.7em;line-height:0;vertical-align:.55em;display:inline-flex;align-items:center}#calcDock .scr .ng{font-size:.75em;vertical-align:.25em}#calcDock .scr .ee{font-weight:700}\n#calcDock .calc .keys{display:grid;grid-template-columns:repeat(5,1fr);gap:4px 7px;margin-top:10px}\n#calcDock .kc{display:flex;flex-direction:column;align-items:stretch}#calcDock .kc small{font-size:.6rem;line-height:1.1;height:12px;text-align:center;color:#62a8ff;font-weight:700;white-space:nowrap;overflow:hidden}\n#calcDock .calc .keys button{border:0;border-radius:9px;min-height:38px;background:#33373f;color:#fff;font:700 .86rem inherit;box-shadow:0 2px 0 #0008,inset 0 1px 0 #ffffff1a;padding:2px 0;display:flex;align-items:center;justify-content:center;transition:transform .08s}\n#calcDock .calc .keys button.num{background:#e9ebef;color:#1d2027;font-size:1.05rem}\n#calcDock .calc .keys button.k2nd{background:#2f7de1}\n#calcDock .calc .keys button.kent{background:#4a505c}\n#calcDock .calc .keys button.off{opacity:.4;cursor:default}\n#calcDock .calc .keys button.lit{background:#ffd166;color:#1d2027;box-shadow:0 0 0 3px #ffd16688}\n#calcDock .calc .keys button.press,#calcDock .calc .keys button:active{transform:scale(.92);box-shadow:0 0 0 3px #ffd166,0 1px 0 #0008}\n#calcDock .calc .keys button:focus-visible{outline:3px solid #ffd166}\n#calcDock .dpad{grid-column:span 2;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,23px);gap:2px;align-self:end}\n#calcDock .dpad button{min-height:0!important;height:23px;border-radius:7px!important;font-size:.7rem!important;background:#3f444e!important}\n#calcDock .dpad [data-k=up]{grid-column:2;grid-row:1}#calcDock .dpad [data-k=left]{grid-column:1;grid-row:1/3;height:48px!important}#calcDock .dpad [data-k=right]{grid-column:3;grid-row:1/3;height:48px!important}#calcDock .dpad [data-k=down]{grid-column:2;grid-row:2}\n#calcDock .calc-foot{display:flex;gap:8px;margin-top:10px}#calcDock .calc-foot .btn{flex:1;min-height:42px;background:#3a3f49;color:#fff;border-color:#4a505c}\n#calcDock .calc-help{font-size:.72rem;color:#9aa3b5;margin-top:6px;line-height:1.35}\n#calcDock[hidden]{display:none}\n#calcDock .calc .calc-foot{display:none}\nhtml.dd-autosize #calcDock{position:absolute;bottom:auto}\n@media(max-width:640px){#calcDock{right:8px;left:8px;width:auto;bottom:8px}}\n@keyframes ddcalcblink{50%{opacity:0}}\n#calcDock .calc .keys{grid-template-columns:repeat(5,minmax(0,1fr))}#calcDock .calc .keys button{min-width:0;max-width:none;width:auto;margin:0;flex:none;outline-offset:0}#calcDock button{text-transform:none;letter-spacing:normal;cursor:pointer}\nbutton.dd-calc-btn.dd-calc-btn:not(.dd-calc-top){background:#fff4c2!important;background-image:none!important;border-color:#e6c34a!important;color:#7a5a00!important}\nbody.calc-open button.dd-calc-btn.dd-calc-btn:not(.dd-calc-top){background:#ffd166!important;border-color:#c99a1e!important}\n.dd-calc-top{margin-left:8px}\n:where(.dd-calc-top){font:inherit;font-weight:700;font-size:.92rem;min-height:40px;padding:8px 14px;border:1.5px solid #cfd4e6;border-radius:12px;background:#fff;color:#2b2f6b;cursor:pointer}\n:where(header.hero + .dd-calc-top){margin:8px 0 0}\nbody.calc-open .ddfb-float{display:none!important}";
/* ---------- the calculator engine (from Final Boss / Mole-ky Way!, unchanged) ---------- */
const Calc=(()=>{
/* ---------- entry model ----------
   list of tokens: {t:'c',v} char/operator, {t:'f',v:'ln'|'log'} function with "(", {t:'rad',e:[]} square root (▶ leaves it, no ")"),
   {t:'frac',n:[],d:[]}, {t:'pow',e:[]} (superscript on the thing before it), {t:'base',b:'e'|'10',e:[]} */
let entry=[],frames=[{list:entry,i:0}],hist=[],ans=0,second=false,last=null,lastTok=null,fresh=true,showFrac=false,err=null;
const top=()=>frames[frames.length-1];
const slotsOf=t=>t.t==='frac'?['n','d']:t.t==='pow'||t.t==='base'||t.t==='rad'?['e']:[];
function reset(){entry=[];frames=[{list:entry,i:0}];err=null}
function ins(tok){const f=top();f.list.splice(f.i,0,tok);f.i++;const s=slotsOf(tok);if(s.length)frames.push({list:tok[s[0]],i:0,tok,slot:s[0],at:f.i-1});return tok}
function exitRight(){if(frames.length<2)return false;const fr=frames.pop();top().i=fr.at+1;return true}
function exitLeft(){if(frames.length<2)return false;const fr=frames.pop();top().i=fr.at;return true}
function right(){const f=top();if(f.i<f.list.length){const t=f.list[f.i],s=slotsOf(t);if(s.length){frames.push({list:t[s[0]],i:0,tok:t,slot:s[0],at:f.i})}else f.i++}
 else{const fr=top();if(fr.tok&&fr.tok.t==='frac'&&fr.slot==='n'){fr.slot='d';fr.list=fr.tok.d;fr.i=0}else exitRight()}}
function left(){const f=top();if(f.i>0){const t=f.list[f.i-1],s=slotsOf(t);if(s.length){const sl=s[s.length-1];frames.push({list:t[sl],i:t[sl].length,tok:t,slot:sl,at:f.i-1})}else f.i--}
 else{const fr=top();if(fr.tok&&fr.tok.t==='frac'&&fr.slot==='d'){fr.slot='n';fr.list=fr.tok.n;fr.i=fr.list.length}else exitLeft()}}
function vert(dir){for(let k=frames.length-1;k>0;k--){const fr=frames[k];if(fr.tok.t==='frac'){const want=dir>0?'d':'n';if(fr.slot!==want){frames.length=k+1;fr.slot=want;fr.list=fr.tok[want];fr.i=Math.min(fr.i,fr.list.length)}return}}}
function del(){const f=top();if(f.i>0){f.list.splice(f.i-1,1);f.i--}else if(frames.length>1){const fr=frames.pop();const p=top();
 const empty=slotsOf(fr.tok).every(s=>!fr.tok[s].length);if(empty){p.list.splice(fr.at,1);p.i=fr.at}else p.i=fr.at}}

/* ---------- evaluate ---------- */
class CalcErr extends Error{}
function lex(list){const out=[];let i=0;
 while(i<list.length){const t=list[i];
  if(t.t==='c'&&/[0-9.]/.test(t.v)){let s='';while(i<list.length&&list[i].t==='c'&&/[0-9.]/.test(list[i].v)){s+=list[i].v;i++}
   if(i<list.length&&list[i].t==='c'&&list[i].v==='E'){i++;let sg='';if(i<list.length&&list[i].t==='c'&&list[i].v==='⁻'){sg='-';i++}let ex='';while(i<list.length&&list[i].t==='c'&&/[0-9]/.test(list[i].v)){ex+=list[i].v;i++}if(!ex)throw new CalcErr('SYNTAX');s+='e'+sg+ex}
   if((s.match(/\./g)||[]).length>1||s==='.')throw new CalcErr('SYNTAX');out.push({k:'val',v:parseFloat(s)});continue}
  if(t.t==='c'&&t.v==='E'){i++;let sg='';if(i<list.length&&list[i].t==='c'&&list[i].v==='⁻'){sg='-';i++}let ex='';while(i<list.length&&list[i].t==='c'&&/[0-9]/.test(list[i].v)){ex+=list[i].v;i++}if(!ex)throw new CalcErr('SYNTAX');out.push({k:'val',v:parseFloat('1e'+sg+ex)});continue}
  i++;
  if(t.t==='c'){const v=t.v;
   if('+−×÷'.includes(v))out.push({k:'op',v});else if(v==='(')out.push({k:'lp'});else if(v===')')out.push({k:'rp'});
   else if(v==='⁻')out.push({k:'neg'});else if(v==='²'||v==='⁻¹')out.push({k:'post',v});
   else if(v==='π')out.push({k:'val',v:Math.PI});else if(v==='ans')out.push({k:'val',v:ans});else throw new CalcErr('SYNTAX')}
  else if(t.t==='f')out.push({k:'fn',v:t.v});
  else if(t.t==='frac'){const n=value(t.n),d=value(t.d);if(d===0)throw new CalcErr('DIVIDE BY 0');out.push({k:'val',v:n/d})}
  else if(t.t==='rad'){const x=value(t.e);if(x<0)throw new CalcErr('DOMAIN');out.push({k:'val',v:Math.sqrt(x)})}
  else if(t.t==='pow')out.push({k:'powt',v:value(t.e)});
  else if(t.t==='base')out.push({k:'val',v:Math.pow(t.b==='e'?Math.E:10,value(t.e))})}
 return out}
function value(list){if(!list.length)throw new CalcErr('SYNTAX');return parseTokens(lex(list))}
function parseTokens(T){let i=0;const pk=()=>T[i];
 const startsPrimary=t=>t&&(t.k==='val'||t.k==='lp'||t.k==='fn'||t.k==='neg');
 function add(){let v=mul();while(pk()&&pk().k==='op'&&(pk().v==='+'||pk().v==='−')){const o=T[i++].v,r=mul();v=o==='+'?v+r:v-r}return v}
 function mul(){let v=neg();for(;;){const t=pk();if(t&&t.k==='op'&&(t.v==='×'||t.v==='÷')){i++;const r=neg();if(t.v==='÷'){if(r===0)throw new CalcErr('DIVIDE BY 0');v/=r}else v*=r}
   else if(startsPrimary(t)&&t.k!=='neg'){v*=neg()}else break}return v}
 function neg(){if(pk()&&pk().k==='neg'){i++;return-neg()}return post()}
 function post(){let v=prim();for(;;){const t=pk();if(!t)break;if(t.k==='post'){i++;v=t.v==='²'?v*v:(v===0?(()=>{throw new CalcErr('DIVIDE BY 0')})():1/v)}else if(t.k==='powt'){i++;v=Math.pow(v,t.v)}else break}return v}
 function prim(){const t=T[i++];if(!t)throw new CalcErr('SYNTAX');
  if(t.k==='val')return t.v;
  if(t.k==='lp'){const v=add();if(pk()&&pk().k==='rp')i++;return v}
  if(t.k==='fn'){const x=add();if(pk()&&pk().k==='rp')i++;if(x<=0)throw new CalcErr('DOMAIN');return t.v==='ln'?Math.log(x):Math.log10(x)}
  throw new CalcErr('SYNTAX')}
 const v=add();if(i<T.length){if(T[i].k==='rp'){throw new CalcErr('SYNTAX')}throw new CalcErr('SYNTAX')}return v}
function evaluate(list){const v=value(list);if(!isFinite(v)||isNaN(v))throw new CalcErr('OVERFLOW');return v}

/* ---------- formatting ---------- */
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
function fmt(x){if(x===0)return'0';const a=Math.abs(x);
 if(a>=1e10||a<1e-3){let[m,e]=x.toExponential(9).split('e');m=m.replace(/\.?0+$/,'');return m.replace('-','⁻')+'×10'+String(+e).split('').map(c=>SUP[c]).join('')}
 let s=String(+x.toPrecision(10));if(/e/.test(s))s=x.toFixed(10).replace(/\.?0+$/,'');return s.replace('-','⁻')}
function plainE(x){if(x===0)return'0';const a=Math.abs(x);if(a>=1e10||a<1e-3){let[m,e]=x.toExponential(9).split('e');return m.replace(/\.?0+$/,'')+'E'+(+e)}return String(+x.toPrecision(10))}
function frac(x){if(!isFinite(x)||Number.isInteger(x))return null;for(let d=2;d<=1000;d++){const n=Math.round(x*d);if(Math.abs(n/d-x)<1e-12*Math.max(1,Math.abs(x)))return[n,d]}return null}

/* ---------- rendering ---------- */
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function rList(list,cur){let h='';list.forEach((t,k)=>{if(cur&&cur.list===list&&cur.i===k)h+='<i class="cc"></i>';h+=rTok(t,cur)});
 if(cur&&cur.list===list&&cur.i===list.length)h+='<i class="cc"></i>';if(!list.length&&!(cur&&cur.list===list))h='<span class="slot"></span>';return h}
function rTok(t,cur){if(t.t==='c'){const m={'⁻':'<span class="ng">-</span>','E':'<span class="ee">E</span>','²':'<sup>2</sup>','⁻¹':'<sup>-1</sup>','ans':'ans'};return m[t.v]!=null?m[t.v]:esc(t.v)}
 if(t.t==='f')return t.v+'(';
 if(t.t==='frac')return'<span class="mf"><span>'+rList(t.n,cur)+'</span><b></b><span>'+rList(t.d,cur)+'</span></span>';
 if(t.t==='rad')return'√<span class="rd">'+rList(t.e,cur)+'</span>';
 if(t.t==='pow')return'<sup class="ms">'+rList(t.e,cur)+'</sup>';
 return(t.b==='e'?'e':'10')+'<sup class="ms">'+rList(t.e,cur)+'</sup>'}
function rFrac(f){return'<span class="mf"><span>'+(f[0]<0?'⁻':'')+Math.abs(f[0])+'</span><b></b><span>'+f[1]+'</span></span>'}

/* ---------- keys ---------- */
const OPS={add:'+',sub:'−',mul:'×',div:'÷'};
function press(k){
 if(k==='second'){second=!second;draw();return}
 const s2=second;second=false;
 if(err&&k!=='clear'&&k!=='del'&&k!=='left'&&k!=='right'){err=null}
 const prevLast=last;last=k;
 // after enter: operator keys start with ans
 if(fresh&&!entry.length&&hist.length&&(OPS[k]||k==='sq'&&!s2||k==='pow'||(k==='pow'&&s2))){ins({t:'c',v:'ans'})}
 if(k!=='toggle')showFrac=false;
 if(/^[0-9]$/.test(k)){ins({t:'c',v:k})}
 else if(k==='dot')ins({t:'c',v:'.'});
 else if(OPS[k])ins({t:'c',v:OPS[k]});
 else if(k==='lp')ins({t:'c',v:'('});else if(k==='rp')ins({t:'c',v:')'});
 else if(k==='neg'){if(s2)ins({t:'c',v:'ans'});else ins({t:'c',v:'⁻'})}
 else if(k==='ee')ins({t:'c',v:'E'});
 else if(k==='pi')ins({t:'c',v:'π'});
 else if(k==='sq'){if(s2)ins({t:'rad',e:[]});else ins({t:'c',v:'²'})}
 else if(k==='pow'){if(s2)ins({t:'c',v:'⁻¹'});else{const fr=top();if(fr.tok&&fr.tok.t==='pow'){if(!fr.tok.e.length){frames.pop();const pf=top();pf.list.splice(fr.at,1);pf.i=fr.at}else exitRight()}else ins({t:'pow',e:[]})}}
 else if(k==='lnlog'){const f=top();if(prevLast==='lnlog'&&lastTok&&f.list[f.i-1]===lastTok&&lastTok.t==='f'){lastTok.v=lastTok.v==='ln'?'log':'ln'}else lastTok=ins({t:'f',v:'ln'})}
 else if(k==='expk'){const f=top();if(prevLast==='expk'&&lastTok&&f.tok===lastTok&&!lastTok.e.length){lastTok.b=lastTok.b==='e'?'10':'e'}else lastTok=ins({t:'base',b:'e',e:[]})}
 else if(k==='frac'){const f=top(),prev=f.list[f.i-1];
  /* typing a number first then □/□ puts that number on top, like MathPrint */
  let n=[];if(!s2){let j=f.i;while(j>0&&f.list[j-1].t==='c'&&/[0-9.]/.test(f.list[j-1].v))j--;if(j<f.i){n=f.list.splice(j,f.i-j);f.i=j}}
  const t={t:'frac',n,d:[]};f.list.splice(f.i,0,t);f.i++;frames.push(n.length?{list:t.d,i:0,tok:t,slot:'d',at:f.i-1}:{list:t.n,i:0,tok:t,slot:'n',at:f.i-1})}
 else if(k==='right')right();else if(k==='left')left();else if(k==='down')vert(1);else if(k==='up')vert(-1);
 else if(k==='del'){del()}
 else if(k==='clear'){if(entry.length||err)reset();else hist=[];showFrac=false}
 else if(k==='toggle'){if(!entry.length&&hist.length){showFrac=!showFrac}}
 else if(k==='enter'){enter();return}
 else if(k==='mode'){err='Mode menu is not included here.'}
 fresh=false;draw()}
function enter(){if(!entry.length){if(hist.length){entry=JSON.parse(JSON.stringify(hist[hist.length-1].entry));}else{draw();return}}
 try{const v=evaluate(entry);ans=v;hist.push({entry,v,html:rList(entry,null)});if(hist.length>12)hist.shift();reset();fresh=true;showFrac=false}
 catch(e){err=e instanceof CalcErr?e.message+' ERROR':'SYNTAX ERROR'}draw()}

/* ---------- UI ---------- */
let root=null,screen=null,onAns=null,playing=false;
const KEYS=[ // [id, label, 2nd label, class]; null = arrow pad spot
 ['second','2nd','','k2nd'],['mode','mode','quit',''],['del','delete','insert',''],null,
 ['lnlog','ln/log','',''],['expk','eˣ/10ˣ','',''],['frac',null,'Un/d',''],['toggle','◂ ▸','',''],['clear','clear','',''],
 ['sq','x²','√',''],['pow','x<sup>□</sup>','x⁻¹',''],['lp','(','',''],['rp',')','',''],['div','÷','',''],
 ['ee','EE','',''],['7','7','','num'],['8','8','','num'],['9','9','','num'],['mul','×','',''],
 ['pi','π','',''],['4','4','','num'],['5','5','','num'],['6','6','','num'],['sub','−','',''],
 ['sto','sto→','','off'],['1','1','','num'],['2','2','','num'],['3','3','','num'],['add','+','',''],
 ['on','on','off','off'],['0','0','','num'],['dot','.','','num'],['neg','(−)','ans',''],['enter','enter','','kent']];
const FRAC_ICON='<svg viewBox="0 0 12 20" width="13" height="21" aria-hidden="true"><rect x="1.5" y="1" width="9" height="7" rx="1" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1=".5" y1="10" x2="11.5" y2="10" stroke="currentColor" stroke-width="1.6"/><rect x="1.5" y="12" width="9" height="7" rx="1" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
const NAMES={second:'2nd',del:'delete',lnlog:'ln / log',expk:'e to the x / 10 to the x',frac:'fraction',toggle:'toggle',clear:'clear',pi:'pi',pow:'power',sq:'x squared',lp:'open parenthesis',rp:'close parenthesis',ee:'EE',div:'divide',neg:'negative',mul:'times',sub:'minus',add:'plus',dot:'decimal point',enter:'enter',left:'left',right:'right',up:'up',down:'down',mode:'mode'};
function mount(el,cb){root=el;onAns=cb;
 const pad='<div class="dpad" role="group" aria-label="Arrow keys"><button type="button" data-k="up" aria-label="up">▲</button><button type="button" data-k="left" aria-label="left">◀</button><button type="button" data-k="right" aria-label="right">▶</button><button type="button" data-k="down" aria-label="down">▼</button></div>';
 let keys='';KEYS.forEach(k=>{if(k===null){keys+=pad;return}
  const lab=k[0]==='frac'?FRAC_ICON:k[1];keys+='<div class="kc"><small>'+(k[2]||'&nbsp;')+'</small><button type="button" class="'+k[3]+'" data-k="'+k[0]+'" aria-label="'+(NAMES[k[0]]||k[0])+'"'+(k[3]==='off'?' disabled title="Not used in this game"':'')+'>'+lab+'</button></div>'});
 el.innerHTML='<div class="calc"><div class="calc-brand"><b>Practice calculator</b><span>TI-36X Pro-style keys</span></div><div class="lcd" aria-live="polite"><div class="ind" id="cInd"></div><div class="scr" id="cScr"></div></div><div class="keys">'+keys+'</div>'+
  '<div class="calc-help">Same keys as a TI-36X Pro. Press ▶ to leave a root, exponent or fraction. Type on your keyboard too: numbers, + − × ÷, ^, ( ), E for EE, Enter.</div><div class="calc-foot"><button type="button" class="btn" id="cUse">↧ Put ans in my answer</button></div></div>';
 screen=el.querySelector('#cScr');
 el.querySelectorAll('[data-k]').forEach(b=>b.addEventListener('click',()=>{if(!playing)press(b.dataset.k)}));
 el.querySelector('#cUse').onclick=()=>{if(onAns&&hist.length)onAns(plainE(ans))};
 el.addEventListener('keydown',e=>{const m={'+':'add','-':'sub','*':'mul','/':'div','(':'lp',')':'rp','.':'dot','Enter':'enter','=':'enter','Backspace':'del','ArrowLeft':'left','ArrowRight':'right','ArrowUp':'up','ArrowDown':'down','^':'pow','Escape':'clear','e':'ee','E':'ee'};
  const k=/^[0-9]$/.test(e.key)?e.key:m[e.key];if(k&&!playing&&!e.ctrlKey&&!e.metaKey){e.preventDefault();press(k);flash(k)}});
 draw()}
function draw(){if(!screen)return;const ind=root.querySelector('#cInd');const fr0=top(),inPow=!!(fr0&&fr0.tok&&fr0.tok.t==='pow');ind.textContent=(second?'2ND ':'')+(inPow?'EXPONENT':'');const pk=root.querySelector('[data-k="pow"]');if(pk)pk.classList.toggle('lit',inPow);
 let h='';hist.slice(-2).forEach((r,k,arr)=>{const res=k===arr.length-1&&showFrac&&frac(r.v)?rFrac(frac(r.v)):fmt(r.v);h+='<div class="hl">'+r.html+'</div><div class="hr">'+res+'</div>'});
 h+='<div class="hl cur">'+rList(entry,top())+'</div>';if(err)h+='<div class="herr">'+esc(err)+'</div>';screen.innerHTML=h;screen.scrollTop=screen.scrollHeight}
function flash(k){if(!root)return;const b=root.querySelector('[data-k="'+k+'"]');if(!b)return;b.classList.add('press');setTimeout(()=>b.classList.remove('press'),220)}
async function play(seq,ms=340){if(playing)return;playing=true;second=false;reset();draw();
 for(const k of seq){flash(k);press(k);await new Promise(r=>setTimeout(r,ms))}playing=false;return ans}
function clearAll(){reset();hist=[];second=false;showFrac=false;draw()}
return{mount,press,play,evaluate,fmt,plainE,clearAll,get ans(){return ans},get hist(){return hist},get entry(){return entry},_t:{ins,reset}}})();
/* ---------- the dock and its buttons ---------- */
var dock = null, mounted = false, tapY = 0, topBtn = null, own = false, timer = 0, OPT = window.ddCalcOpts || {};
var HINT = OPT.hint || 'button.dd-hint,button#hintBtn,button#hint', TOP = OPT.top || '#tourSlot';
function setState(on) {
  document.body.classList.toggle('calc-open', on);
  Array.prototype.forEach.call(document.querySelectorAll('.dd-calc-btn'), function (b) { b.setAttribute('aria-expanded', on ? 'true' : 'false'); });
}
function open() {
  if (!dock) return;
  if (!mounted) { Calc.mount(dock.querySelector('#calcMount'), null); mounted = true; }
  dock.hidden = false; setState(true);
  if (document.documentElement.classList.contains('dd-autosize')) {          // in a Canvas frame grown to full height: near the tap
    var h = document.body.getBoundingClientRect().height, bx = dock.offsetHeight || 560;
    dock.style.top = Math.max(8, Math.min(tapY + 120 - bx / 2, h - bx - 8)) + 'px';
  }
  var k = dock.querySelector('[data-k="7"]'); if (k) k.focus({ preventScroll: true });
}
function close() { if (!dock) return; dock.hidden = true; setState(false); }
function toggle() { if (dock) { if (dock.hidden) open(); else close(); } }
function mk(cls) {
  var b = document.createElement('button'); b.type = 'button'; b.className = cls; b.innerHTML = '\uD83E\uDDEE Calculator';
  b.setAttribute('aria-label', 'Open the practice calculator'); b.setAttribute('aria-expanded', dock && !dock.hidden ? 'true' : 'false');
  b.addEventListener('click', function (e) { e.stopPropagation(); toggle(); });
  return b;
}
function scan() {
  if (!dock) return;
  if (!dock.isConnected) document.body.appendChild(dock);
  Array.prototype.forEach.call(document.querySelectorAll(HINT), function (h) {
    var row = h.parentNode, kids = row ? row.children : [], i, plain = kids.length <= 6;
    if (!row || h.classList.contains('dd-calc-btn') || (h.closest && h.closest('#calcDock,dialog,[role=dialog],.ddtour-pop'))) return;
    for (i = 0; i < kids.length; i++) { if (kids[i].classList.contains('dd-calc-btn')) return; if (!/^(BUTTON|A)$/.test(kids[i].tagName)) plain = false; }
    var b = mk((h.className.replace(/(^|\s)(dd-hint|hint|hidden|active|on|used|lit)(?=\s|$)/g, ' ') + ' dd-calc-btn').replace(/\s+/g, ' ').replace(/^ /, ''));
    if (plain) row.appendChild(b); else h.insertAdjacentElement('afterend', b);   // a row of buttons: at its end; anything else: right after Hint
  });
  if (!topBtn || !topBtn.isConnected) {
    var slot = document.querySelector(TOP);
    if (slot && slot.parentNode) { topBtn = mk('dd-btn-quiet dd-calc-btn dd-calc-top'); slot.insertAdjacentElement('afterend', topBtn); }
  }
}
function build() {
  if (dock || own) return;
  if (document.getElementById('calcDock')) { own = true; return; }           // this game has its own calculator
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  dock = document.createElement('aside'); dock.className = 'calc-dock'; dock.id = 'calcDock'; dock.hidden = true; dock.setAttribute('aria-label', 'Practice calculator');
  dock.innerHTML = '<div class="dock-head"><b>Calculator</b><button type="button" id="calcClose" aria-label="Close calculator">\u2715</button></div><div id="calcMount"></div>';
  document.body.appendChild(dock);
  dock.querySelector('#calcClose').addEventListener('click', close);
  document.addEventListener('pointerdown', function (e) { tapY = e.pageY; }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !dock.hidden && dock.contains(document.activeElement)) close(); });
  scan();
  new MutationObserver(function () { if (!timer) timer = setTimeout(function () { timer = 0; scan(); }, 60); }).observe(document.body, { childList: true, subtree: true });
}
/* the tour: one more step, on the button after the Tour button */
if (window.ddTour && window.ddTour.init && !window.ddTour._calc) {
  var init0 = window.ddTour.init; window.ddTour._calc = 1;
  window.ddTour.init = function (c) {
    if (c && c.steps) {
      var s = c.steps, o = {}, k; for (k in c) o[k] = c[k];
      o.steps = function () { var l = (typeof s === 'function' ? s() : s).slice(); if (dock) l.push(['.dd-calc-top', '\uD83E\uDDEE <b>Calculator</b> opens a practice calculator for any question with math. There is one next to \uD83D\uDCA1 Hint too.']); return l; };
      c = o;
    }
    return init0.call(window.ddTour, c);
  };
}
window.ddCalc = { open: open, close: close, toggle: toggle, scan: scan };
/* build as soon as <body> exists: embed.js (often loaded with defer) looks for #calcDock before DOMContentLoaded */
if (document.body) build();
else { var wait = new MutationObserver(function () { if (document.body) { wait.disconnect(); build(); } }); wait.observe(document.documentElement, { childList: true }); document.addEventListener('DOMContentLoaded', build); }
})();
