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
  return res});
 require('fs').writeFileSync(process.argv[3],JSON.stringify(out));
 console.log(Object.keys(out).length,'items', Object.values(out).filter(x=>x.error).length,'errors');await b.close()})();
