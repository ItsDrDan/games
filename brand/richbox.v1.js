/* richbox.v1.js — shared rich answer box for the ItsDrDan study games (window.ddRich).
   Never edited once live: a change is a new version file (richbox.v2.js).

   As a student types in the box:
     ^  turns the digits or signs that follow into a superscript   10^23 → 10²³,  PO4^3- → PO4³⁻
     _  turns the digits that follow into a subscript              H_2O → H₂O,   Fe_2(SO_4)_3
   A letter, a space or a bracket ends the raised or lowered part. A lone ^ or _ stays as typed until a digit follows.

   Use:
     <div id="ans" contenteditable="true" role="textbox" aria-multiline="false" autocapitalize="off"
          autocorrect="off" spellcheck="false" data-ph="Type your answer"></div>
     ddRich.box(document.getElementById('ans'));
   After that the box works like an <input> for a checker:
     el.value      text to grade: ^ is kept (10^23, PO4^3-), _ is dropped (H_2O is read as H2O)
     el.value = s  shows s with its ^ and _ parts formatted
     el.disabled   true / false locks and unlocks the box (and closes the phone keyboard)
     el.richSource the text exactly as typed, with both ^ and _
   ddRich.html(text) gives the formatted HTML for a string (for showing an answer back).
   The page handles Enter itself (a keydown listener on the box). Pasted text comes in as plain text.
   Written for old iPhones too: no lookbehind, no optional chaining. */
(function(){
 if(window.ddRich)return;
 var RX=/\^([0-9+\-−]+)|_([0-9]+)/g;
 function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
 function html(src){src=String(src==null?'':src);var h='',i=0,m;RX.lastIndex=0;
  while((m=RX.exec(src))){h+=esc(src.slice(i,m.index))+(m[1]!=null?'<sup>'+m[1]+'</sup>':'<sub>'+m[2]+'</sub>');i=RX.lastIndex}
  return h+esc(src.slice(i))}
 /* the box's text with ^ and _ put back; stops at the caret when one is given */
 function read(el,stopNode,stopOff){var out='',done=false;
  (function walk(n){if(done)return;
   if(n.nodeType===3){if(n===stopNode){out+=n.nodeValue.slice(0,stopOff);done=true}else out+=n.nodeValue;return}
   if(n!==el&&n.nodeName==='SUP')out+='^';if(n!==el&&n.nodeName==='SUB')out+='_';
   var kids=[].slice.call(n.childNodes),i;
   if(n===stopNode){for(i=0;i<stopOff&&i<kids.length;i++)walk(kids[i]);done=true;return}
   for(i=0;i<kids.length;i++){walk(kids[i]);if(done)return}})(el);
  return out.replace(/[\n\r​]/g,'').replace(/ /g,' ')}
 function format(el){var sel=window.getSelection(),src=read(el),pos=src.length;
  if(sel&&sel.rangeCount&&el.contains(sel.anchorNode))pos=read(el,sel.anchorNode,sel.anchorOffset).length;
  if(!src){el.innerHTML='';return}
  var used=0,m;RX.lastIndex=0;while((m=RX.exec(src))){if(m.index<pos)used++}   /* each ^ or _ that became formatting is one character the box no longer shows */
  el.innerHTML=html(src);var off=pos-used,w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null,false),n,last=null;
  function put(node,o){try{var g=document.createRange();g.setStart(node,o);g.collapse(true);sel.removeAllRanges();sel.addRange(g)}catch(e){}}
  while((n=w.nextNode())){last=n;if(off<=n.length)return put(n,off);off-=n.length}
  if(last)put(last,last.length)}
 function box(el){if(!el||el.ddRichOn)return el;el.ddRichOn=1;el.classList.add('dd-rich');
  Object.defineProperty(el,'value',{configurable:true,get:function(){return read(el).replace(/_/g,'')},set:function(v){el.innerHTML=html(v)}});
  Object.defineProperty(el,'richSource',{configurable:true,get:function(){return read(el)}});
  Object.defineProperty(el,'disabled',{configurable:true,get:function(){return el.getAttribute('contenteditable')==='false'},
   set:function(v){el.setAttribute('contenteditable',v?'false':'true');el.setAttribute('aria-disabled',v?'true':'false');if(v)el.blur()}});
  el.addEventListener('input',function(){format(el)});
  el.addEventListener('paste',function(e){e.preventDefault();var t=((e.clipboardData||window.clipboardData).getData('text')||'').replace(/[\r\n]+/g,' ');
   try{document.execCommand('insertText',false,t)}catch(x){el.value=t}});
  return el}
 try{var st=document.createElement('style');st.textContent='.dd-rich{white-space:pre-wrap;overflow-wrap:anywhere;cursor:text;-webkit-user-select:text;user-select:text}.dd-rich:empty::before{content:attr(data-ph);opacity:.55}.dd-rich sup,.dd-rich sub{font-size:.72em;line-height:0}';(document.head||document.documentElement).appendChild(st)}catch(e){}
 window.ddRich={box:box,html:html,read:read,format:format};
})();
