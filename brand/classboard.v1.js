/* ddBoard: opt-in class board for any study game (v1, 2026-12-16).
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
     ddBoard.post(score)      // mode 'best': keeps the highest today; mode 'total': adds to the running total
     ddBoard.joined()         // true when this device has joined
     ddBoard.rank()           // {place, of} from the last fetch, or null
     ddBoard.render()         // redraw the card; ddBoard.sync(true) refreshes from the server
*/
(function(){
 const KEY='AIzaSyDoNEPFex_--k2gaL8WxsvdU0NWl-T8yHI',DB='https://finalboss-classgame-default-rtdb.firebaseio.com',AK='itsdrdan-molekyway-lbauth',MAX=20000;
 const A=['Cobalt','Neon','Argon','Quantum','Ionic','Molar','Noble','Radiant','Cosmic','Lunar','Solar','Turbo','Copper','Crystal','Plasma','Stellar'],
       B=['Comet','Falcon','Otter','Fox','Rocket','Panda','Nova','Pilot','Gecko','Orbit','Photon','Badger','Heron','Lynx','Meteor','Koala'];
 const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const qs=new URLSearchParams(location.search),LOCAL=qs.get('net')==='local';
 const pad=n=>String(n).padStart(2,'0'),dstr=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
 let O=null,S=null,rows=null,at=0,busy=false,err='',edit=false,me='';
 const $=s=>typeof s==='string'?document.querySelector(s):s;
 function per(){const d=new Date();if(O.period==='week')d.setDate(d.getDate()-((d.getDay()+6)%7));return dstr(d)}
 function load(){try{S=JSON.parse(localStorage.getItem(O.id+'-board')||'null')}catch(e){}if(!S||typeof S!=='object')S={c:'',n:'',p:'',x:0,sent:-1};roll()}
 function save(){try{localStorage.setItem(O.id+'-board',JSON.stringify(S))}catch(e){}}
 function roll(){const p=per();if(S.p!==p){S.p=p;S.x=0;S.sent=-1;rows=null}}
 const maxC=()=>12-O.prefix.length;
 function hint(){let c=(qs.get('class')||'').toLowerCase();if(!c||c==='off'){try{c=localStorage.getItem('ddInst')||''}catch(e){c=''}}return new RegExp('^[a-z0-9_-]{2,'+maxC()+'}$').test(c)?c:''}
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
 const path=(c,uid)=>'/mwboards/'+O.prefix+c+'/'+S.p+(uid?'/'+uid:'');
 const LK=()=>O.id+'-board-local',loc=()=>{try{return JSON.parse(localStorage.getItem(LK())||'{}')}catch(e){return{}}};
 async function put(c,v){const a=await auth();
  if(LOCAL){const t=loc(),k=path(c);t[k]=t[k]||{};if(v)t[k][a.uid]=Object.assign({},v,{t:Date.now()});else delete t[k][a.uid];localStorage.setItem(LK(),JSON.stringify(t));return}
  const r=await fetch(DB+path(c,a.uid)+'.json?auth='+encodeURIComponent(a.tok),v?{method:'PUT',body:JSON.stringify(v)}:{method:'DELETE'});if(!r.ok)throw new Error('put '+r.status)}
 async function fetchRows(){const a=await auth();let d;
  if(LOCAL)d=loc()[path(S.c)]||{};else{const r=await fetch(DB+path(S.c)+'.json?auth='+encodeURIComponent(a.tok));if(!r.ok)throw new Error('get '+r.status);d=await r.json()}
  me=a.uid;rows=Object.keys(d||{}).map(k=>({u:k,n:String((d[k]||{}).n||''),x:+(d[k]||{}).x||0,t:+(d[k]||{}).t||0})).sort((p,q)=>q.x-p.x||p.t-q.t);at=Date.now()}
 async function postNow(){if(!S.c||!S.n)return false;roll();const x=Math.max(0,Math.min(MAX,Math.round(+S.x||0)));if(S.sent===x||!x)return false;
  await put(S.c,{n:S.n,x:x,t:{'.sv':'timestamp'}});S.sent=x;save();return true}
 async function sync(force){if(!O||!S.c||busy)return;busy=true;err='';render();
  try{const sent=await postNow();if(force||sent||!rows||Date.now()-at>60000)await fetchRows()}catch(e){err=navigator.onLine===false?'off':'err'}
  busy=false;render();if(O.onSync)try{O.onSync()}catch(e){}}
 const show=n=>(typeof window.cgBadName==='function'&&window.cgBadName(n))||!String(n).trim()?(O.who||'Player'):String(n).slice(0,16);
 const perTxt=()=>{const p=S.p.split('-').map(Number),d=new Date(p[0],p[1]-1,p[2]).toLocaleDateString(undefined,{weekday:O.period==='day'?'short':undefined,month:'short',day:'numeric'});return O.period==='day'?'today ('+d+')':'week of '+d};
 function render(){const el=$(O.mount);if(!el)return;roll();const joined=!!(S.c&&S.n),u=O.unit||'';
  const chip=$(O.chip);if(chip)chip.textContent=joined?(S.x?S.x.toLocaleString()+(u?' '+u:''):'Joined'):'Join';
  if(!joined||edit){const c=S.c||hint(),n=S.n||'';
   el.innerHTML='<p>Compare your '+esc(O.what)+' with your class. Only your class code, a nickname and that one number are sent. Joining is up to you.</p><label class="ddb-l" for="ddbClass">Class code (from your instructor)</label><input class="ddb-i" id="ddbClass" maxlength="'+maxC()+'" autocapitalize="none" autocomplete="off" spellcheck="false" value="'+esc(c)+'"><label class="ddb-l" for="ddbName">Nickname (not your full name)</label><div class="ddb-name"><input class="ddb-i" id="ddbName" maxlength="16" autocomplete="off" value="'+esc(n)+'"><button class="dd-btn-quiet" id="ddbDice" type="button" aria-label="Pick a nickname for me">🎲</button></div><p class="ddb-warn" id="ddbMsg" role="alert"></p><div class="ddb-row"><button class="dd-btn" id="ddbJoin" type="button">'+(joined?'Save':'Join the board')+'</button>'+(joined?'<button class="dd-btn-quiet" id="ddbCancel" type="button">Cancel</button>':'')+'</div>';
   $('#ddbDice').onclick=()=>{$('#ddbName').value=A[Math.floor(Math.random()*A.length)]+' '+B[Math.floor(Math.random()*B.length)]};$('#ddbJoin').onclick=join;if(joined)$('#ddbCancel').onclick=()=>{edit=false;render()};return}
  let h='<p>Class <b>'+esc(S.c.toUpperCase())+'</b> · '+perTxt()+' · starts over '+(O.period==='day'?'every day':'every Monday')+'</p>';
  if(err)h+='<p class="ddb-warn">'+(err==='off'?'You are offline. Your score is saved and will post when you are back online.':'The board could not be reached. Your score is saved; try Refresh in a minute.')+'</p>';
  if(rows){const mi=rows.findIndex(x=>x.u===me),li=(x,i)=>'<li'+(x.u===me?' class="me"':'')+'><span>'+(i+1)+'.</span><span class="nm">'+esc(show(x.n))+(x.u===me?' (you)':'')+'</span><span class="xp">'+x.x.toLocaleString()+(u?' '+u:'')+'</span></li>';
   if(!rows.length)h+='<p>'+esc(O.empty||'No scores yet.')+'</p>';
   else{h+='<ol class="ddb-ol">'+rows.slice(0,10).map(li).join('')+'</ol>';if(mi>=10)h+='<div class="ddb-gap">⋮</div><ol class="ddb-ol">'+li(rows[mi],mi)+'</ol>';h+='<p>'+rows.length+' on the board '+(O.period==='day'?'today':'this week')+'.</p>'}}
  else if(busy)h+='<p>Loading the board…</p>';
  h+='<div class="ddb-row"><button class="dd-btn-quiet" id="ddbRef" type="button"'+(busy?' disabled':'')+'>↻ Refresh</button><button class="dd-btn-quiet" id="ddbEdit" type="button">Change name or class</button><button class="dd-btn-quiet" id="ddbLeave" type="button">Leave the board</button></div>';
  el.innerHTML=h;$('#ddbRef').onclick=()=>sync(true);$('#ddbEdit').onclick=()=>{edit=true;render()};$('#ddbLeave').onclick=leave}
 function join(){const c=$('#ddbClass').value.trim().toLowerCase(),n=$('#ddbName').value.replace(/\s+/g,' ').trim(),msg=t=>{$('#ddbMsg').textContent=t};
  if(!new RegExp('^[a-z0-9_-]{2,'+maxC()+'}$').test(c))return msg('Type the class code from your instructor: 2 to '+maxC()+' letters or numbers, no spaces.');
  if(n.length<2||n.length>16)return msg('Type a nickname with 2 to 16 characters.');
  if(typeof window.cgBadName!=='function'){nameCheck();return msg('The name check is still loading. Check your internet and try again.')}
  if(window.cgBadName(n))return msg('Please pick a different nickname.');
  const old=S.c;roll();if(old&&old!==c)put(old,null).catch(()=>{});
  S.c=c;S.n=n;S.sent=-1;edit=false;rows=null;save();sync(true)}
 function leave(){const b=$('#ddbLeave');if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Tap again to leave';return}
  const old=S.c;put(old,null).catch(()=>{});S.c='';S.n='';S.sent=-1;rows=null;err='';save();render()}
 function css(){if(document.getElementById('ddb-css'))return;const s=document.createElement('style');s.id='ddb-css';
  s.textContent='.ddb-l{display:block;font-weight:700;margin:10px 0 4px}.ddb-i{width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:10px 12px;border:2px solid #d5d9ea;border-radius:12px;background:#fff}.ddb-name{display:flex;gap:8px}.ddb-name .ddb-i{flex:1}.ddb-warn{color:#b3261e;margin:8px 0 0;min-height:0}.ddb-warn:empty{display:none}.ddb-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.ddb-ol{list-style:none;margin:8px 0;padding:0}.ddb-ol li{display:grid;grid-template-columns:2.2em 1fr auto;gap:6px;padding:7px 10px;border-radius:10px}.ddb-ol li:nth-child(odd){background:rgba(0,0,0,.035)}.ddb-ol li.me{background:#fff4d6;font-weight:800}.ddb-ol .xp{font-variant-numeric:tabular-nums;font-weight:700}.ddb-gap{text-align:center;opacity:.6}';
  document.head.appendChild(s)}
 window.ddBoard={
  init(o){O=Object.assign({prefix:'',period:'week',mode:'best',unit:'',what:'score',who:'Player'},o);load();css();nameCheck();render();if(S.c)sync(false);return this},
  post(v){if(!O)return;roll();v=Math.max(0,Math.round(+v||0));S.x=Math.min(MAX,O.mode==='total'?(+S.x||0)+v:Math.max(+S.x||0,v));save();if(S.c)sync(false);else render()},
  joined(){return !!(S&&S.c&&S.n)},
  code(){return S?S.c:''},
  rank(){if(!rows||!me)return null;const i=rows.findIndex(x=>x.u===me);return i<0?null:{place:i+1,of:rows.length}},
  score(){roll();return +S.x||0},
  render(){if(O)render()},sync(f){return sync(f)}};
})();
