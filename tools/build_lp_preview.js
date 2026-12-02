/* Builds data/qpreview-labpractical.json: one sample of every Lab Practical Prep station, for the Chemistry Professor Hub's
 question preview (stats.html). Lab Practical makes new numbers every attempt, so this is an example of each station.
 Run after changing labpractical stations:  cd github && node games/tools/build_lp_preview.js <copy of labpractical folder outside Desktop> games/data/qpreview-labpractical.json
 (browsers can't open files on the iCloud Desktop, so copy the labpractical folder to a temp folder first). */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
 p.on('pageerror',e=>console.error('pageerror',String(e).slice(0,200)));
 await p.goto('file://'+process.argv[2]+'/index.html');await p.waitForTimeout(2500);
 const out=await p.evaluate(()=>{const res={};const strip=h=>String(h==null?'':h);
  for(const lab of LABS){for(const k of Object.keys(lab.K||{})){try{const q=makeQ(lab.id,k);
    res[lab.id+'.'+k]={lab:lab.id,labName:lab.name,tag:q.tag||'',prompt:strip(q.prompt),parts:(q.parts||[]).map(x=>({type:x.type,label:strip(x.label||''),unit:x.unit||'',options:x.options||null,ans:x.type==='choice'?x.ans:(x.ans!=null?String(x.ans):'')})),solution:strip(q.solution),hint:strip(q.hint||'')}}catch(e){res[lab.id+'.'+k]={lab:lab.id,labName:lab.name,error:String(e).slice(0,120)}}}}
  for(const id of Object.keys(HANDS)){try{const h=HANDS[id]();res[id+'.hands']={lab:id,labName:labById(id).name,tag:'Hands-on station',title:h.title,
    versions:Object.keys(h.versions).map(v=>({v,prompt:String(h.versions[v].prompt),parts:(h.versions[v].parts||[]).map(x=>({type:x.type||'num',label:String(x.label||''),unit:x.unit||''}))}))}}catch(e){res[id+'.hands']={lab:id,error:String(e).slice(0,120)}}}
  /* Virtual Lab benches (item vlab.<bench>.<step slug>) and PhET benches (item phet.<sim>.t<n>) */
  for(const b of (typeof VBENCH!=='undefined'?VBENCH:[])){let s0={};try{s0=b.setup?b.setup():{}}catch(e){}
   /* fill in what a student's first moves at the bench would set, so later steps can show real numbers */
   try{if(b.id==='ph'){const h=HOUSE[0];Object.assign(s0,{item:h,pH:rnd(h[1],h[2],2),ind:true});s0.pHR=s0.pH}
    if(b.id==='mix'){const ks=Object.keys(VR);outer:for(const x of ks)for(const y of ks){if(x===y)continue;let r=null;try{r=mixResult(x,y)}catch(e){}if(r&&r.kind==='ppt'){s0.added=[x,y];s0.res=r;break outer}}}
    try{VL.bench=b}catch(e){}
    if(b.id==='titrate'){s0.v=s0.ve;Object.assign(s0,{soda:true,ind:true,done:true})}
    if(/water|salt/.test(b.id)&&s0.target!=null){s0.v=+(s0.target+0.02).toFixed(2);Object.assign(s0,{filled:true,onBal:true,tared:true});if(typeof RHO_W!=='undefined')s0.dR=RHO_W*1.004}}catch(e){}
   /* a step's wording can be a function of the bench state (s => `...`): show one sample, not the code */
   const run=(f,s)=>{if(typeof f!=='function')return f;try{const v=f(s);return v==null?'':v}catch(e){return null}};
   for(const st of (b.steps||[])){try{const say=run(st.say,s0),parts=run(st.parts,s0),sol=run(st.sol,s0);
    res[vlItem(b,st)]={lab:(b.labs||[])[0]||'',labName:b.title,tag:'Virtual Lab · '+String(st.title||''),bench:b.title,benchId:b.id,blurb:b.blurb||'',
     prompt:(say==null?'<i>The wording of this step depends on what the student does at the bench. Open the Virtual Lab to see it.</i>':String(say))+(st.eq?' <b>'+st.eq+'</b>':''),
     parts:Array.isArray(parts)?parts.map(x=>({type:x.type||'num',label:String(x.label||''),unit:x.unit||'',options:x.options||null,ans:x.type==='choice'?x.ans:(x.ans!=null?String(x.ans):'')})):[],
     solution:sol==null?'':String(sol),hint:''};
    /* record the shown answers, as "Show answer" does, so the next steps use these numbers */
    if(st.rec&&Array.isArray(parts))try{st.rec(s0,parts.map(p=>p.type==='num'?p.v:p.ok))}catch(e){}}catch(e){}}}
  for(const s of (typeof PHET!=='undefined'?PHET:[])){(s.tasks||[]).forEach((t,i)=>{try{res['phet.'+s.id+'.t'+(i+1)]={lab:(s.labs||[])[0]||'',labName:'PhET '+s.title,tag:'PhET bench · task '+(i+1),bench:'PhET '+s.title,blurb:s.blurb||'',prompt:'<ol>'+(t.steps||[]).map(x=>'<li>'+x+'</li>').join('')+'</ol>'+(t.q?'<p><b>'+t.q+'</b></p>':''),parts:(t.parts||[]).map(x=>({type:x.type||'num',label:String(x.label||''),unit:x.unit||''})),solution:'',hint:''}}catch(e){}})}
  return res});
 require('fs').writeFileSync(process.argv[3],JSON.stringify(out));
 console.log(Object.keys(out).length,'items', Object.values(out).filter(x=>x.error).length,'errors');await b.close()})();
