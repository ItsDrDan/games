/* ddBoard: opt-in class board for any study game (v1, 2026-12-16; 2026-12-17: several boards per game, review fixes).
   Moved out of Mole-ky Way! (and its copies in Periodic Pursuit! and Trail Mixture!) so new games load one file.
   Sent: class code, a nickname, one number for this day or week. Nothing else.
   Stored in the Class Game's Firebase project under mwboards/<prefix><class>/<YYYY-MM-DD>/<uid>
   (rules: finalexam/tools/firebase-rules.json; the path is the same as the copied boards, so no rule change).
   The date key is today (period 'day') or this week's Monday (period 'week').
   REST + anonymous sign-in, no open connection. The sign-in is shared with the other boards on this site.
   ?net=local keeps the board in this browser only, for tests. Nicknames are checked by finalexam/assets/namefilter.js (cgBadName).

   Use:
     ddBoard.init({id:'saltmine', prefix:'sm-', period:'day', mode:'best', mount:'#lbBody', chip:'#lbChip',
                   what:'Daily Rush score', unit:'pts', who:'Miner', empty:'Play today’s Daily Rush to be first.'});
     ddBoard.post(score)      // mode 'best': keeps the highest; mode 'total': adds to the running total
     ddBoard.joined()         // true when this device has joined
     ddBoard.rank()           // {place, of} from the last fetch, or null
     ddBoard.render()         // redraw the card; ddBoard.sync(true) refreshes from the server
   A second board in the same game (same id, its own key and prefix) shares the join: one class code + nickname for both.
     const wk=ddBoard.make({id:'saltmine', key:'week', prefix:'sw-', period:'week', mode:'total', mount:'#wkBody', ...});
     wk.post(5)               // same methods as ddBoard
*/
(function(){
 const KEY='AIzaSyDoNEPFex_--k2gaL8WxsvdU0NWl-T8yHI',DB='https://finalboss-classgame-default-rtdb.firebaseio.com',AK='itsdrdan-molekyway-lbauth',MAX=20000;
 const A=['Cobalt','Neon','Argon','Quantum','Ionic','Molar','Noble','Radiant','Cosmic','Lunar','Solar','Turbo','Copper','Crystal','Plasma','Stellar'],
       B=['Comet','Falcon','Otter','Fox','Rocket','Panda','Nova','Pilot','Gecko','Orbit','Photon','Badger','Heron','Lynx','Meteor','Koala'];
 const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const qs=new URLSearchParams(location.search),LOCAL=qs.get('net')==='local';
 const pad=n=>String(n).padStart(2,'0'),dstr=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
 const $=s=>typeof s==='string'?document.querySelector(s):s;
 const dice=()=>A[Math.floor(Math.random()*A.length)]+' '+B[Math.floor(Math.random()*B.length)];
 const REG={};let nInst=0;
 /* one record per game id in localStorage '<id>-board': {c, n, p, x, sent} for the first board, b:{<key>:{p,x,sent}} for others, del:[paths to delete] */
 const rd=id=>{let o=null;try{o=JSON.parse(localStorage.getItem(id+'-board')||'null')}catch(e){}return o&&typeof o==='object'?o:{c:'',n:''}};
 const wr=(id,o)=>{try{localStorage.setItem(id+'-board',JSON.stringify(o))}catch(e){}};
 function nameCheck(){if(typeof window.cgBadName==='function'||document.querySelector('script[data-ddb-nf]'))return;const s=document.createElement('script');s.src='https://itsdrdan.github.io/finalexam/assets/namefilter.js';s.defer=true;s.dataset.ddbNf='1';document.head.appendChild(s)}
 async function auth(){if(LOCAL)return{uid:'me',tok:''};
  let a=null;try{a=JSON.parse(localStorage.getItem(AK)||'null')}catch(e){}
  if(a&&a.tok&&a.exp>Date.now()+60000)return a;
  const keep=x=>{try{localStorage.setItem(AK,JSON.stringify(x))}catch(e){}return x};
  if(a&&a.ref){const r=await fetch('https://securetoken.googleapis.com/v1/token?key='+KEY,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(a.ref)});
   if(r.ok){const j=await r.json();return keep({uid:j.user_id,tok:j.id_token,ref:j.refresh_token,exp:Date.now()+(+j.expires_in||3600)*1000})}
   if(r.status!==400)throw new Error('auth '+r.status)}
  const r=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key='+KEY,{method:'POST',headers:{'Content-Type':'application/json'},body:'{"returnSecureToken":true}'});
  if(!r.ok)throw new Error('auth '+r.status);const j=await r.json();return keep({uid:j.localId,tok:j.idToken,ref:j.refreshToken,exp:Date.now()+(+j.expiresIn||3600)*1000})}
 const LK=id=>id+'-board-local',loc=id=>{try{return JSON.parse(localStorage.getItem(LK(id))||'{}')}catch(e){return{}}};
 async function putAt(id,p,v){const a=await auth();
  if(LOCAL){const t=loc(id);t[p]=t[p]||{};if(v)t[p][a.uid]=Object.assign({},v,{t:Date.now()});else delete t[p][a.uid];localStorage.setItem(LK(id),JSON.stringify(t));return}
  const r=await fetch(DB+p+'/'+a.uid+'.json?auth='+encodeURIComponent(a.tok),v?{method:'PUT',body:JSON.stringify(v)}:{method:'DELETE'});if(!r.ok)throw new Error('put '+r.status)}
 /* deletes (leave, class change) wait in the record until they reach the server */
 async function flushDel(id){const o=rd(id);if(!o.del||!o.del.length)return;const left=[];
  for(const p of o.del){try{await putAt(id,p,null)}catch(e){left.push(p)}}
  const o2=rd(id);o2.del=(o2.del||[]).filter(p=>left.includes(p)||!o.del.includes(p));wr(id,o2);if(left.length)throw new Error('del')}
 function css(){if(document.getElementById('ddb-css'))return;const s=document.createElement('style');s.id='ddb-css';
  s.textContent='.ddb-l{display:block;font-weight:700;margin:10px 0 4px}.ddb-i{width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:10px 12px;border:2px solid #8a93b8;border-radius:12px;background:#fff;color:#1d2733}.ddb-name{display:flex;gap:8px}.ddb-name .ddb-i{flex:1;min-width:0}.ddb-warn{color:#b3261e;margin:8px 0 0}.ddb-warn:empty{display:none}.ddb-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.ddb-ol{list-style:none;margin:8px 0;padding:0}.ddb-ol li{display:grid;grid-template-columns:2.2em minmax(0,1fr) auto;gap:6px;padding:7px 10px;border-radius:10px}.ddb-ol li:nth-child(odd){background:rgba(127,127,127,.09)}.ddb-ol li.me{background:#fff4d6;color:#1d2733;font-weight:800}.ddb-ol .nm{min-width:0;overflow-wrap:anywhere}.ddb-ol .xp{font-variant-numeric:tabular-nums;font-weight:700}.ddb-gap{text-align:center;opacity:.6}';
  document.head.appendChild(s)}
 function make(o){
  const O=Object.assign({prefix:'',period:'week',mode:'best',unit:'',what:'score',who:'Player',key:''},o),K=O.key,ID=O.id,U='ddb'+(nInst++)+'-';
  let rows=null,at=0,busy=false,again=false,err='',edit=false,me='',sure=false;
  const per=()=>{const d=new Date();if(O.period==='week')d.setDate(d.getDate()-((d.getDay()+6)%7));return dstr(d)};
  /* score state for this board, always read fresh so two tabs never post an older number */
  const getS=()=>{const r=rd(ID),s=K?((r.b||{})[K]||{}):r,p=per();return s.p===p?{p,x:+s.x||0,sent:s.sent==null?-1:s.sent}:{p,x:0,sent:-1}};
  const putS=s=>{const r=rd(ID);if(K){r.b=r.b||{};r.b[K]={p:s.p,x:s.x,sent:s.sent}}else Object.assign(r,{p:s.p,x:s.x,sent:s.sent});wr(ID,r)};
  const who=()=>{const r=rd(ID);return {c:r.c||'',n:r.n||''}};
  const maxC=()=>12-O.prefix.length;
  const path=(c,p)=>'/mwboards/'+O.prefix+c+'/'+p;
  function hint(){let c=(qs.get('class')||'').toLowerCase();if(!c||c==='off'){try{c=localStorage.getItem('ddInst')||''}catch(e){c=''}}return new RegExp('^[a-z0-9_-]{2,'+maxC()+'}$').test(c)?c:''}
  async function fetchRows(c,p){const a=await auth();let d;
   if(LOCAL)d=loc(ID)[path(c,p)]||{};else{const r=await fetch(DB+path(c,p)+'.json?auth='+encodeURIComponent(a.tok));if(!r.ok)throw new Error('get '+r.status);d=await r.json()}
   me=a.uid;rows=Object.keys(d||{}).map(k=>({u:k,n:String((d[k]||{}).n||''),x:+(d[k]||{}).x||0,t:+(d[k]||{}).t||0})).sort((p,q)=>q.x-p.x||p.t-q.t);at=Date.now()}
  async function postNow(c,n){const s=getS(),x=Math.max(0,Math.min(MAX,Math.round(s.x)));if(s.sent===x||!x)return false;
   await putAt(ID,path(c,s.p),{n,x,t:{'.sv':'timestamp'}});const s2=getS();s2.sent=x;putS(s2);return true}
  async function sync(force){const w=who();if(!w.c||!w.n)return;if(busy){again=true;return}busy=true;err='';render();
   try{await flushDel(ID);const sent=await postNow(w.c,w.n);if(force||sent||!rows||Date.now()-at>60000)await fetchRows(w.c,getS().p)}catch(e){err=navigator.onLine===false?'off':'err'}
   busy=false;render();if(O.onSync)try{O.onSync()}catch(e){}if(again){again=false;sync(false)}}
  const show=n=>typeof window.cgBadName!=='function'||window.cgBadName(n)||!String(n).trim()?(O.who||'Player'):String(n).slice(0,16);
  const perTxt=p=>{const q=p.split('-').map(Number),d=new Date(q[0],q[1]-1,q[2]).toLocaleDateString(undefined,{weekday:O.period==='day'?'short':undefined,month:'short',day:'numeric'});return O.period==='day'?'today ('+d+')':'week of '+d};
  function render(){const el=$(O.mount);if(!el)return;const w=who(),s=getS(),joined=!!(w.c&&w.n),U1=O.unit||'',un=x=>!U1?'':' '+(x===1&&/s$/.test(U1)?U1.slice(0,-1):U1);
   const f=document.activeElement&&el.contains(document.activeElement)?document.activeElement.id:'';
   const chip=$(O.chip);if(chip)chip.textContent=joined?(s.x?s.x.toLocaleString()+un(s.x):'Joined'):'Join';
   if(!joined||edit){const c=w.c||hint(),n=w.n||dice();
    el.innerHTML='<p>Compare your '+esc(O.what)+' with your class. Your class sees your nickname and that one number. Nothing else is sent, and joining is up to you.</p><label class="ddb-l" for="'+U+'c">Class code (from your instructor)</label><input class="ddb-i" id="'+U+'c" maxlength="'+maxC()+'" autocapitalize="none" autocomplete="off" spellcheck="false" value="'+esc(c)+'"><label class="ddb-l" for="'+U+'n">Nickname (not your real name; 🎲 picks one)</label><div class="ddb-name"><input class="ddb-i" id="'+U+'n" maxlength="16" autocomplete="off" value="'+esc(n)+'"><button class="dd-btn-quiet" id="'+U+'d" type="button" aria-label="Pick a different nickname for me">🎲</button></div><p class="ddb-warn" id="'+U+'m" role="alert"></p><div class="ddb-row"><button class="dd-btn" id="'+U+'j" type="button">'+(joined?'Save':'Join the board')+'</button>'+(joined?'<button class="dd-btn-quiet" id="'+U+'x" type="button">Cancel</button>':'')+'</div>';
    $('#'+U+'d').onclick=()=>{$('#'+U+'n').value=dice()};$('#'+U+'j').onclick=join;if(joined)$('#'+U+'x').onclick=()=>{edit=false;render();const b=$('#'+U+'e');if(b)b.focus()}}
   else{let h='<p>Class <b>'+esc(w.c.toUpperCase())+'</b> · '+perTxt(s.p)+' · starts over '+(O.period==='day'?'every day':'every Monday')+'</p>';
    h+='<p class="ddb-warn" role="status">'+(err?(err==='off'?'You are offline. Your score is saved on this device and posts when you are back online.':'The board could not be reached. Your score is saved on this device; try Refresh in a minute.'):'')+'</p>';
    let st='';
    if(rows){const mi=rows.findIndex(x=>x.u===me),li=(x,i)=>'<li'+(x.u===me?' class="me"':'')+'><span>'+(i+1)+'.</span><span class="nm">'+esc(x.u===me?w.n:show(x.n))+(x.u===me?' (you)':'')+'</span><span class="xp">'+x.x.toLocaleString()+un(x.x)+'</span></li>';
     if(!rows.length)st=esc(O.empty||'No scores yet.');
     else{h+='<ol class="ddb-ol">'+rows.slice(0,10).map(li).join('')+'</ol>';if(mi>=10)h+='<div class="ddb-gap">⋮</div><ol class="ddb-ol">'+li(rows[mi],mi)+'</ol>';st=rows.length+' on the board '+(O.period==='day'?'today':'this week')+(mi>=0?'. You are number '+(mi+1)+'.':'.')}}
    else if(busy)st='Loading the board…';
    h+='<p role="status" aria-live="polite">'+st+'</p>';
    h+='<div class="ddb-row"><button class="dd-btn-quiet" id="'+U+'r" type="button"'+(busy?' aria-disabled="true"':'')+'>↻ Refresh</button><button class="dd-btn-quiet" id="'+U+'e" type="button">Change name or class</button><button class="dd-btn-quiet" id="'+U+'l" type="button">'+(sure?'Tap again to leave':'Leave the board')+'</button></div>';
    el.innerHTML=h;$('#'+U+'r').onclick=()=>{if(!busy)sync(true)};$('#'+U+'e').onclick=()=>{edit=true;sure=false;render();const i=$('#'+U+'c');if(i)i.focus()};$('#'+U+'l').onclick=leave}
   if(f){const b=document.getElementById(f);if(b)b.focus({preventScroll:true})}}
  const all=()=>REG[ID]||[];
  function join(){const c=$('#'+U+'c').value.trim().toLowerCase(),n=$('#'+U+'n').value.replace(/\s+/g,' ').trim(),msg=t=>{$('#'+U+'m').textContent=t};
   const mc=Math.min(...all().map(b=>b._maxC()));
   if(!new RegExp('^[a-z0-9_-]{2,'+mc+'}$').test(c))return msg('Type the class code from your instructor: 2 to '+mc+' letters or numbers, no spaces.');
   if(n.length<2||n.length>16)return msg('Type a nickname with 2 to 16 characters.');
   if(typeof window.cgBadName!=='function'){nameCheck();return msg('The name check is still loading. Check your internet and try again.')}
   if(window.cgBadName(n))return msg('Please pick a different nickname.');
   const r=rd(ID);if(r.c&&r.c!==c){r.del=r.del||[];all().forEach(b=>r.del.push(b._path(r.c)))}
   r.c=c;r.n=n;wr(ID,r);all().forEach(b=>b._reset());edit=false;all().forEach(b=>b.sync(true));const e=$('#'+U+'r');if(e)e.focus()}
  function leave(){if(!sure){sure=true;render();return}
   const r=rd(ID);if(r.c){r.del=r.del||[];all().forEach(b=>r.del.push(b._path(r.c)))}r.c='';r.n='';wr(ID,r);all().forEach(b=>b._reset());
   flushDel(ID).catch(()=>{});all().forEach(b=>b.render());const i=$('#'+U+'c');if(i)i.focus()}
  const inst={
   post(v){const s=getS();v=Math.max(0,Math.round(+v||0));s.x=Math.min(MAX,O.mode==='total'?s.x+v:Math.max(s.x,v));putS(s);if(who().c)sync(false);else render()},
   joined(){const w=who();return !!(w.c&&w.n)},
   code(){return who().c},
   rank(){if(!rows||!me)return null;const i=rows.findIndex(x=>x.u===me);return i<0?null:{place:i+1,of:rows.length}},
   score(){return getS().x},
   render(){render()},sync(f){return sync(f)},
   _maxC:maxC,_reset(){rows=null;sure=false;err='';const s=getS();s.sent=-1;putS(s)}};
  inst._path=c=>path(c,getS().p);
  (REG[ID]=REG[ID]||[]).push(inst);css();nameCheck();render();if(who().c)sync(false);
  return inst}
 let def=null;
 const syncAll=()=>{Object.values(REG).forEach(L=>L.forEach(b=>b.sync(false)))};
 addEventListener('online',syncAll);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')syncAll()});
 window.ddBoard={
  init(o){def=make(o);return this},
  make(o){return make(o)},
  post(v){if(def)def.post(v)},
  joined(){return def?def.joined():false},
  code(){return def?def.code():''},
  rank(){return def?def.rank():null},
  score(){return def?def.score():0},
  render(){if(def)def.render()},sync(f){return def?def.sync(f):undefined}};
})();
