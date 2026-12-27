/* harisapkota.com.np — shared app. No service worker is registered here:
   sw.js is a kill-switch that clears old caches and unregisters itself. */
(function(){try{var s=localStorage.getItem('theme');if(s)document.documentElement.dataset.theme=s;}catch(e){}})();
window.downloadBlob=function(blob,name){var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href);},2000);};
window.fmtBytes=function(n){return n<1024?n+' B':n<1048576?(n/1024).toFixed(1)+' KB':(n/1048576).toFixed(2)+' MB';};
window.setupDrop=function(el,input,onFiles){if(!el||!input)return;el.addEventListener('click',function(){input.click();});
el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();input.click();}});
['dragover','dragenter'].forEach(function(e){el.addEventListener(e,function(ev){ev.preventDefault();el.classList.add('drag');});});
['dragleave','drop'].forEach(function(e){el.addEventListener(e,function(ev){ev.preventDefault();el.classList.remove('drag');});});
el.addEventListener('drop',function(ev){onFiles([].slice.call(ev.dataTransfer.files));});
input.addEventListener('change',function(){onFiles([].slice.call(input.files));});};
window.copyText=async function(t,btn){await navigator.clipboard.writeText(t);if(btn){var o=btn.textContent;btn.textContent='Copied!';setTimeout(function(){btn.textContent=o;},1600);}};
/* Nepali (Bikram Sambat) conversion. Month-length table BS 2000-2083,
   anchored BS 2000-01-01 = AD 1943-04-14. Cross-checked: 2080-01-01=2023-04-14,
   2081-01-01=2024-04-13, 2082-01-01=2025-04-14, 2083-01-01=2026-04-14.
   Years after 2083 refused rather than guessed (official lengths unsettled). */
window.NepaliDate=(function(){
var T=[
[30,32,31,32,31,30,30,30,29,30,29,31],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[30,32,31,32,31,30,30,30,29,30,29,31],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[31,31,31,32,31,31,29,30,30,29,29,31],[31,31,32,31,31,31,30,29,30,29,30,30],
[31,31,32,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[31,31,31,32,31,31,29,30,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[31,31,31,32,31,31,29,30,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30],[31,32,31,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,30,29,31],
[31,31,31,32,31,31,30,29,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,30],[31,32,31,32,31,30,30,30,29,30,29,31],[31,31,31,32,31,31,30,29,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[30,32,31,32,31,30,30,30,29,30,29,31],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,31,32,30,30,29,30,29,30,30],
[31,32,31,32,31,30,30,30,29,29,30,31],[30,32,31,32,31,30,30,30,29,30,29,31],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[30,32,31,32,31,31,29,30,30,29,29,31],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[31,31,31,32,31,31,29,30,30,29,29,31],
[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[31,31,31,32,31,31,29,30,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30],[31,32,31,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[31,31,31,32,31,31,30,29,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30],[31,32,31,32,31,30,30,29,30,29,30,30],
[31,32,31,32,31,30,30,30,29,30,29,31],[31,31,31,32,31,31,30,29,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,30],[31,32,31,32,31,30,30,30,29,30,29,31],[31,31,31,32,31,31,30,29,30,29,30,30],[31,31,32,31,32,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[30,32,31,32,31,30,30,30,29,30,29,31],[31,31,32,31,31,31,30,29,30,29,30,30],
[31,31,32,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[30,32,31,32,31,31,29,30,29,30,29,31],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[31,31,31,32,31,31,29,30,30,29,29,31],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],
[31,31,31,32,31,31,30,29,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30],[31,32,31,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[31,31,31,32,31,31,30,29,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,30],[31,32,31,32,31,30,30,30,29,30,29,31],[31,31,31,32,31,31,30,29,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30],
[31,32,31,32,31,30,30,30,29,29,30,30],[31,32,31,32,31,30,30,30,29,30,29,31],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30]];
var MONTHS=['Baisakh','Jestha','Ashar','Shrawan','Bhadra','Ashoj','Kartik','Mangsir','Poush','Magh','Falgun','Chaitra'];
var MONTHS_NE=['बैशाख','जेठ','असार','श्रावण','भाद्र','आश्विन','कार्तिक','मंसिर','पौष','माघ','फाल्गुन','चैत्र'];
var DAYS_NE=['आइतबार','सोमबार','मंगलबार','बुधबार','बिहिबार','शुक्रबार','शनिबार'];
var EPOCH=Date.UTC(1943,3,14),DAY=86400000;
function yearDays(y){return T[y-2000].reduce(function(a,b){return a+b;},0);}
function bsToAd(y,m,d){
 if(y<2000||y>2083)throw new Error('BS year must be 2000–2083 (official month lengths beyond 2083 are not settled yet).');
 if(m<1||m>12)throw new Error('BS month must be 1–12.');
 var max=T[y-2000][m-1];
 if(d<1||d>max)throw new Error(MONTHS[m-1]+' '+y+' has '+max+' days — pick a day from 1 to '+max+'.');
 var n=0,i;for(i=2000;i<y;i++)n+=yearDays(i);
 for(i=0;i<m-1;i++)n+=T[y-2000][i];
 return new Date(EPOCH+(n+d-1)*DAY);}
function adToBs(date){
 var n=Math.round((Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())-EPOCH)/DAY);
 if(n<0)throw new Error('Date is before 14 April 1943 (BS 2000-01-01).');
 var y=2000;while(y<=2083&&n>=yearDays(y)){n-=yearDays(y);y++;}
 if(y>2083)throw new Error('Date is after 13 April 2027 (end of BS 2083). Later official month lengths are not settled yet.');
 var m=0;while(n>=T[y-2000][m]){n-=T[y-2000][m];m++;}
 return {year:y,month:m+1,day:n+1,monthName:MONTHS[m],monthNameNe:MONTHS_NE[m],daysInMonth:T[y-2000][m],daysInYear:yearDays(y)};}
function toNeDigits(s){return String(s).replace(/[0-9]/g,function(c){return '०१२३४५६७८९'[+c];});}
return {bsToAd:bsToAd,adToBs:adToBs,months:MONTHS,monthsNe:MONTHS_NE,daysNe:DAYS_NE,
 daysInMonth:function(y,m){return (y>=2000&&y<=2083&&m>=1&&m<=12)?T[y-2000][m-1]:null;},
 toNeDigits:toNeDigits,minYear:2000,maxYear:2083};
})();
var TOOLS=[
 {slug:'pdf-merger',name:'PDF Merger',cat:'PDF & Image',desc:'Merge multiple PDFs into one'},
 {slug:'pdf-splitter',name:'PDF Splitter',cat:'PDF & Image',desc:'Extract pages or split a PDF apart',isNew:true},
 {slug:'images-to-pdf',name:'Images to PDF',cat:'PDF & Image',desc:'Turn JPG and PNG images into a PDF'},
 {slug:'image-compressor',name:'Image Compressor',cat:'PDF & Image',desc:'Compress and convert images, before/after slider'},
 {slug:'image-resizer',name:'Image Resizer',cat:'PDF & Image',desc:'Resize images to exact pixels'},
 {slug:'word-counter',name:'Word Counter',cat:'Text & Writing',desc:'Words, characters and reading time'},
 {slug:'text-cleaner',name:'Text Case Converter',cat:'Text & Writing',desc:'Fix case, spacing and duplicates'},
 {slug:'qr-code',name:'QR Code Generator',cat:'Generators & Dev',desc:'QR codes for links, text and Wi-Fi'},
 {slug:'password-generator',name:'Password Generator',cat:'Generators & Dev',desc:'Secure passwords, generated locally'},
 {slug:'json-formatter',name:'JSON Formatter',cat:'Generators & Dev',desc:'Pretty-print, minify and validate JSON'},
 {slug:'calculator',name:'Unit & Percentage Calculator',cat:'Calculators',desc:'Convert units and solve percentages'},
 {slug:'pdf-to-image',name:'PDF to Image',cat:'PDF & Image',desc:'Convert PDF pages to PNG or JPG',isNew:true},
 {slug:'ocr',name:'OCR — Image to Text',cat:'Text & Writing',desc:'Extract editable text from images',isNew:true},
 {slug:'colour-palette',name:'Colour Palette from Photo',cat:'PDF & Image',desc:'HEX colour palette from any photo',isNew:true},
 {slug:'pdf-editor',name:'PDF Editor',cat:'PDF & Image',desc:'Add text, draw, highlight and sign PDFs',isNew:true},
 {slug:'pdf-compressor',name:'PDF Compressor',cat:'PDF & Image',desc:'Shrink PDFs for email and forms',isNew:true},
 {slug:'nepali-calendar',name:'Nepali Calendar 2083',cat:'Calculators',desc:'BS patro with AD dates, today highlighted',isNew:true},
 {slug:'image-to-webp',name:'Image to WebP Converter',cat:'PDF & Image',desc:'Convert JPG/PNG to smaller WebP',isNew:true},
 {slug:'passport-photo',name:'Passport Photo Maker',cat:'PDF & Image',desc:'Nepal, DV Lottery, AU and Loksewa photos under 300 KB',isNew:true},
 {slug:'invoice-maker',name:'Invoice Maker',cat:'Generators & Dev',desc:'Nepal PAN/VAT and Australia ABN GST invoices',isNew:true},
 {slug:'resume-builder',name:'Resume Builder',cat:'Text & Writing',desc:'Australia ATS resume and Nepal CV builder',isNew:true},
 {slug:'nepali-date-converter',name:'Nepali Date Converter (BS ⇄ AD)',cat:'Calculators',desc:'Bikram Sambat to English date and back',isNew:true}];
window.HARI_TOOLS=TOOLS;
function inTools(){return /\/tools\//.test(location.pathname);}
function toolUrl(slug){return (inTools()?'':'tools/')+slug+'.html';}
function lsGet(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function idb(){return new Promise(function(res,rej){var r=indexedDB.open('hari-tools',1);
 r.onupgradeneeded=function(){r.result.createObjectStore('pending');};
 r.onsuccess=function(){res(r.result);};r.onerror=function(){rej(r.error);};});}
function idbSet(files){return idb().then(function(db){return new Promise(function(res,rej){
 var tx=db.transaction('pending','readwrite');tx.objectStore('pending').put(files,'files');
 tx.oncomplete=res;tx.onerror=function(){rej(tx.error);};});});}
function idbTake(){return idb().then(function(db){return new Promise(function(res){
 var tx=db.transaction('pending','readwrite'),st=tx.objectStore('pending'),g=st.get('files');
 g.onsuccess=function(){st.delete('files');res(g.result||null);};g.onerror=function(){res(null);};});}).catch(function(){return null;});}
function injectFiles(files){var input=document.getElementById('input');if(!input||!files||!files.length)return false;
 try{var dt=new DataTransfer();files.forEach(function(f){dt.items.add(f);});input.files=dt.files;
 input.dispatchEvent(new Event('change',{bubbles:true}));return true;}catch(e){return false;}}
function goWithFiles(slug,files){
 if(location.pathname.indexOf('/tools/'+slug+'.html')>-1){injectFiles(files);return;}
 idbSet(files).then(function(){location.href=toolUrl(slug);}).catch(function(){location.href=toolUrl(slug);});}
document.addEventListener('DOMContentLoaded',function(){
 var b=document.querySelector('[data-theme-toggle]');
 if(b){var sync=function(){b.textContent=document.documentElement.dataset.theme==='dark'?'☀ Light':'☾ Dark';};sync();
  b.addEventListener('click',function(){var n=document.documentElement.dataset.theme==='dark'?'light':'dark';
   document.documentElement.dataset.theme=n;try{localStorage.setItem('theme',n);}catch(e){}sync();});}
 var bar=document.createElement('div');bar.id='scroll-progress';document.body.appendChild(bar);
 var onScroll=function(){var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
  bar.style.width=(max>0?(h.scrollTop/max)*100:0)+'%';};
 addEventListener('scroll',onScroll,{passive:true});onScroll();
 if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.1});
  document.querySelectorAll('.reveal,.panel').forEach(function(el){el.classList.add('reveal');io.observe(el);});
 }else{document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in');});}
 var hero=document.querySelector('.hero');
 if(hero){var move=function(x,y){var r=hero.getBoundingClientRect();
   var px=(x-r.left)/r.width,py=(y-r.top)/r.height;
   hero.style.setProperty('--mx',(px*100)+'%');hero.style.setProperty('--my',(py*100)+'%');
   hero.querySelectorAll('.orb').forEach(function(o,i){var f=(i+1)*14;
    o.style.translate=((px-.5)*f)+'px '+((py-.5)*f)+'px';});};
  hero.addEventListener('pointermove',function(e){move(e.clientX,e.clientY);},{passive:true});
  hero.addEventListener('touchmove',function(e){if(e.touches[0])move(e.touches[0].clientX,e.touches[0].clientY);},{passive:true});}
 var m=location.pathname.match(/\/tools\/([a-z0-9-]+)\.html/);
 if(m&&TOOLS.some(function(t){return t.slug===m[1];})){
  var recent=lsGet('recentTools',[]).filter(function(s){return s!==m[1];});
  recent.unshift(m[1]);lsSet('recentTools',recent.slice(0,6));}
 var favs=lsGet('favTools',[]);
 document.querySelectorAll('.tool-card').forEach(function(card){
  var href=card.getAttribute('href')||'',slug=(href.match(/tools\/([a-z0-9-]+)\.html/)||[])[1];if(!slug)return;
  var star=document.createElement('button');star.type='button';star.className='fav-star';
  var paint=function(){var on=favs.indexOf(slug)>-1;star.textContent=on?'★':'☆';
   star.setAttribute('aria-pressed',on);star.setAttribute('aria-label',(on?'Remove favourite ':'Pin as favourite ')+slug);};
  paint();card.appendChild(star);
  star.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();
   favs=favs.indexOf(slug)>-1?favs.filter(function(s){return s!==slug;}):favs.concat(slug);
   lsSet('favTools',favs);paint();renderShelves();});});
 function shelf(el,slugs,empty){if(!el)return;
  var items=slugs.map(function(s){return TOOLS.filter(function(t){return t.slug===s;})[0];}).filter(Boolean);
  el.innerHTML=items.length?items.map(function(t){
   return '<a class="shelf-chip" href="'+toolUrl(t.slug)+'"><strong>'+t.name+'</strong><span>'+t.desc+'</span></a>';}).join('')
   :'<p class="small">'+empty+'</p>';}
 function renderShelves(){
  shelf(document.getElementById('fav-shelf'),lsGet('favTools',[]),'Tap ☆ on any tool to pin it here.');
  shelf(document.getElementById('recent-shelf'),lsGet('recentTools',[]),'Tools you open will appear here — stored only on this device.');
  var day=document.getElementById('tool-of-day');
  if(day){var now=new Date(),seed=now.getFullYear()*372+(now.getMonth()+1)*31+now.getDate();
   var t=TOOLS[seed%TOOLS.length];
   day.innerHTML='<a class="shelf-chip spotlight" href="'+toolUrl(t.slug)+'"><span class="tag">Tool of the day</span><strong>'+t.name+'</strong><span>'+t.desc+' →</span></a>';}}
 renderShelves();
 document.querySelectorAll('[data-copy-link]').forEach(function(btn){btn.addEventListener('click',function(){copyText(btn.dataset.copyLink,btn);});});
 document.querySelectorAll('[data-count]').forEach(function(el){
  var target=+el.dataset.count,start=null;
  var step=function(ts){if(!start)start=ts;var p=Math.min(1,(ts-start)/900);
   el.textContent=Math.round(target*p);if(p<1)requestAnimationFrame(step);};
  requestAnimationFrame(step);});
 var footer=document.querySelector('footer');
 if(footer&&!footer.querySelector('.footer-art')){
  var art=document.createElement('div');art.className='footer-art';art.setAttribute('aria-hidden','true');
  art.innerHTML='<svg viewBox="0 0 1200 150" preserveAspectRatio="xMidYMax slice" role="presentation">'
   +'<path class="fa-mtn" d="M0 150 L90 70 L150 105 L240 35 L320 95 L400 45 L480 110 L560 60 L640 150 Z"/>'
   +'<path class="fa-snow" d="M240 35 L262 56 L240 66 L220 54 Z M400 45 L420 64 L400 74 L382 62 Z"/>'
   +'<path class="fa-bridge" d="M640 132 Q800 55 960 132" fill="none"/>'
   +'<path class="fa-deck" d="M620 132 H1180"/>'
   +'<path class="fa-sail" d="M985 132 Q985 82 1015 62 Q1012 105 1030 132 Z M1035 132 Q1040 92 1068 76 Q1066 110 1080 132 Z M1085 132 Q1092 104 1112 94 Q1110 118 1120 132 Z"/>'
   +'</svg><p class="footer-art-caption">From the Himalayas to Sydney — made with care, private by design.</p>';
  footer.insertBefore(art,footer.firstChild);}
 var palette=null;
 function openPalette(){
  if(palette){palette.remove();palette=null;return;}
  palette=document.createElement('div');palette.className='palette-backdrop';
  palette.innerHTML='<div class="palette" role="dialog" aria-label="Search tools">'
   +'<input type="search" placeholder="Search tools… (Esc to close)" aria-label="Search tools">'
   +'<div class="palette-list" role="listbox"></div></div>';
  document.body.appendChild(palette);
  var input=palette.querySelector('input'),list=palette.querySelector('.palette-list'),sel=0,shown=TOOLS;
  function render(){shown=TOOLS.filter(function(t){
    return (t.name+' '+t.cat+' '+t.desc).toLowerCase().indexOf(input.value.trim().toLowerCase())>-1;});
   sel=Math.min(sel,Math.max(0,shown.length-1));
   list.innerHTML=shown.length?shown.map(function(t,i){
    return '<button type="button" role="option" aria-selected="'+(i===sel)+'" class="palette-item'+(i===sel?' sel':'')+'" data-slug="'+t.slug+'"><strong>'+t.name+(t.isNew?' <span class="new-badge">NEW</span>':'')+'</strong><span>'+t.cat+' · '+t.desc+'</span></button>';}).join('')
    :'<p class="small" style="padding:14px">No tools match.</p>';
   list.querySelectorAll('.palette-item').forEach(function(el){
    el.addEventListener('click',function(){location.href=toolUrl(el.dataset.slug);});});}
  input.addEventListener('input',function(){sel=0;render();});
  input.addEventListener('keydown',function(e){
   if(e.key==='ArrowDown'){e.preventDefault();sel=Math.min(sel+1,shown.length-1);render();}
   else if(e.key==='ArrowUp'){e.preventDefault();sel=Math.max(sel-1,0);render();}
   else if(e.key==='Enter'&&shown[sel]){location.href=toolUrl(shown[sel].slug);}});
  palette.addEventListener('click',function(e){if(e.target===palette){palette.remove();palette=null;}});
  render();input.focus();}
 var nav=document.querySelector('.top nav');
 if(nav){var kb=document.createElement('button');kb.type='button';kb.className='toggle kbd-btn';
  kb.textContent='⌘K Search';kb.setAttribute('aria-label','Search tools (Command K)');
  kb.addEventListener('click',openPalette);nav.appendChild(kb);}
 document.addEventListener('keydown',function(e){
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openPalette();}
  else if(e.key==='Escape'&&palette){palette.remove();palette=null;}});
 var overlay=document.createElement('div');overlay.className='drop-overlay hidden';
 overlay.innerHTML='<div class="drop-overlay-inner"><strong>Drop it — we\'ll route it</strong><span>PDF, image, JSON or text. Nothing is uploaded.</span></div>';
 document.body.appendChild(overlay);
 var dragDepth=0;
 document.addEventListener('dragenter',function(e){if(e.dataTransfer&&[].indexOf.call(e.dataTransfer.types,'Files')>-1){dragDepth++;overlay.classList.remove('hidden');}});
 document.addEventListener('dragleave',function(){dragDepth=Math.max(0,dragDepth-1);if(!dragDepth)overlay.classList.add('hidden');});
 document.addEventListener('dragover',function(e){e.preventDefault();});
 document.addEventListener('drop',function(e){
  dragDepth=0;overlay.classList.add('hidden');
  if(e.target.closest&&e.target.closest('.drop'))return;
  var files=[].slice.call(e.dataTransfer.files||[]);if(!files.length)return;
  e.preventDefault();routeFiles(files);});
 function routeFiles(files){
  var pdfs=files.filter(function(f){return f.type==='application/pdf'||/\.pdf$/i.test(f.name);});
  var imgs=files.filter(function(f){return /^image\//.test(f.type);});
  var texts=files.filter(function(f){return /^text\/|json/.test(f.type)||/\.(txt|json|md|csv)$/i.test(f.name);});
  var menu=document.createElement('div');menu.className='palette-backdrop';var opts=[];
  if(pdfs.length){opts.push(['pdf-splitter','✂️ Split / extract pages from this PDF']);
   opts.push(['pdf-editor','✏️ Edit / sign this PDF']);
   opts.push(['pdf-to-image','🖼 Convert PDF pages to images']);
   opts.push(['pdf-merger','🧩 Merge PDFs'+(pdfs.length>1?' ('+pdfs.length+' files)':'')]);}
  if(imgs.length){opts.push(['image-compressor','🗜 Compress image']);
   opts.push(['image-resizer','📐 Resize image']);opts.push(['images-to-pdf','🖼 Turn images into a PDF']);
   opts.push(['ocr','🔤 Extract text (OCR)']);opts.push(['colour-palette','🎨 Get colour palette']);}
  if(texts.length&&!pdfs.length&&!imgs.length){
   opts.push(['json-formatter','{ } Format JSON']);opts.push(['word-counter','🔤 Count words']);
   opts.push(['text-cleaner','✨ Clean / convert text']);}
  if(!opts.length){opts.push(['pdf-merger','Open PDF Merger']);opts.push(['image-compressor','Open Image Compressor']);}
  menu.innerHTML='<div class="palette" role="dialog" aria-label="Choose a tool for your file">'
   +'<p class="route-title">Where should <strong></strong> go?</p><div class="palette-list">'
   +opts.map(function(o){return '<button type="button" class="palette-item" data-slug="'+o[0]+'"><strong>'+o[1]+'</strong></button>';}).join('')
   +'</div><button type="button" class="btn secondary route-cancel">Cancel</button></div>';
  menu.querySelector('.route-title strong').textContent=files[0].name+(files.length>1?' +'+(files.length-1)+' more':'');
  document.body.appendChild(menu);
  menu.querySelector('.route-cancel').addEventListener('click',function(){menu.remove();});
  menu.addEventListener('click',function(e){if(e.target===menu)menu.remove();});
  menu.querySelectorAll('[data-slug]').forEach(function(btn){
   btn.addEventListener('click',function(){
    var slug=btn.dataset.slug;menu.remove();
    if(texts.length&&!pdfs.length&&!imgs.length){
     texts[0].text().then(function(t){try{sessionStorage.setItem('pendingText',t);}catch(e){}
      location.href=toolUrl(slug);});
    }else{goWithFiles(slug,pdfs.length?pdfs:(imgs.length?imgs:files));}});});}
 setTimeout(function(){
  idbTake().then(function(files){if(files&&files.length)injectFiles(files);});
  try{var pt=sessionStorage.getItem('pendingText');
   if(pt){sessionStorage.removeItem('pendingText');
    var ta=document.querySelector('textarea');if(ta){ta.value=pt;ta.dispatchEvent(new Event('input',{bubbles:true}));}}
  }catch(e){}
 },350);
});

/* Smooth pack + batch + remember + Nepali tool pages */
(function(){
'use strict';
var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function ready(fn){if(document.readyState!=='loading')fn();else document.addEventListener('DOMContentLoaded',fn);}
ready(function(){
 var inTools=/\/tools\//.test(location.pathname), prefix=inTools?'../':'';
 /* skeleton + progress */
 if(!reduced){var sk=document.createElement('div');sk.id='skeleton';sk.setAttribute('aria-hidden','true');
  sk.innerHTML='<div class="skel" style="height:54px"></div><div class="skel" style="height:180px"></div><div class="skel" style="height:120px"></div>';
  document.body.appendChild(sk);setTimeout(function(){sk.classList.add('done');setTimeout(function(){sk.remove();},400);},450);}
 var bar=document.createElement('div');bar.id='top-progress';document.body.appendChild(bar);
 window.setProgress=function(p){bar.style.opacity=p>0&&p<100?'1':'0';bar.style.width=Math.max(0,Math.min(100,p))+'%';};
 /* toast */
 var wrap=document.createElement('div');wrap.id='toast-wrap';document.body.appendChild(wrap);
 window.toast=function(msg){var t=document.createElement('div');t.className='toast';t.textContent=msg;wrap.appendChild(t);
  setTimeout(function(){t.classList.add('out');setTimeout(function(){t.remove();},320);},2600);};
 document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href$=".zip"],a[download]');if(a)window.toast('Done ✓ Download started');});
 /* image fade */
 document.querySelectorAll('img').forEach(function(im){if(im.complete)im.classList.add('img-loaded');else im.addEventListener('load',function(){im.classList.add('img-loaded');});});
 /* ripple */
 if(!reduced)document.addEventListener('pointerdown',function(e){var b=e.target.closest&&e.target.closest('.btn,button');if(!b)return;
  b.classList.add('ripple-host');var r=b.getBoundingClientRect(),s=Math.max(r.width,r.height),sp=document.createElement('span');
  sp.className='ripple';sp.style.width=sp.style.height=s+'px';sp.style.left=(e.clientX-r.left-s/2)+'px';sp.style.top=(e.clientY-r.top-s/2)+'px';
  b.appendChild(sp);setTimeout(function(){sp.remove();},600);});
 /* page transitions */
 if(!reduced)document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.target==='_blank'||e.metaKey||e.ctrlKey)return;
  var href=a.getAttribute('href');if(!href||href.charAt(0)==='#'||/^(https?:|mailto:|tel:)/.test(href)&&href.indexOf(location.host)<0)return;
  if(/\.html(#|$)/.test(href)||href==='../index.html'||href==='index.html'){e.preventDefault();window.setProgress(70);document.body.classList.add('page-leaving');
   setTimeout(function(){location.href=href;},170);}});
 /* mobile bottom nav */
 var nav=document.createElement('nav');nav.className='bottom-nav';nav.setAttribute('aria-label','Quick navigation');
 var items=[['🏠','Home',prefix+'index.html'],['🧰','Tools',prefix+'index.html#pdf-image'],['📅','Calendar',prefix+'tools/nepali-calendar.html'],['⭐','Favourites',prefix+'index.html']];
 nav.innerHTML=items.map(function(i){return '<a href="'+i[2]+'"><span>'+i[0]+'</span>'+i[1]+'</a>';}).join('');
 document.body.appendChild(nav);
 /* remember settings (per page, safe controls only) */
 var key='settings:'+location.pathname, saved={};
 try{saved=JSON.parse(localStorage.getItem(key)||'{}');}catch(e){}
 var controls=document.querySelectorAll('select[id],input[id][type="range"],input[id][type="number"],input[id][type="checkbox"],input[id][type="color"]');
 controls.forEach(function(c){if(c.id==='ba-range')return;
  if(saved[c.id]!==undefined){if(c.type==='checkbox')c.checked=!!saved[c.id];else c.value=saved[c.id];
   c.dispatchEvent(new Event('input',{bubbles:true}));c.dispatchEvent(new Event('change',{bubbles:true}));}
  c.addEventListener('change',function(){saved[c.id]=c.type==='checkbox'?c.checked:c.value;
   try{localStorage.setItem(key,JSON.stringify(saved));}catch(e){}});});
 /* Nepali toggle on tool pages */
 var H1={'pdf-merger':'PDF मर्जर','pdf-splitter':'PDF स्प्लिटर','pdf-editor':'PDF सम्पादक','images-to-pdf':'फोटोबाट PDF','image-compressor':'फोटो कम्प्रेसर','image-resizer':'फोटो साइज परिवर्तन','qr-code':'QR कोड बनाउने','word-counter':'शब्द गणना','text-cleaner':'पाठ सफा गर्ने','password-generator':'पासवर्ड बनाउने','json-formatter':'JSON फर्म्याटर','calculator':'क्याल्कुलेटर','nepali-date-converter':'नेपाली मिति परिवर्तन','pdf-to-image':'PDF बाट फोटो','ocr':'फोटोबाट पाठ (OCR)','colour-palette':'रङ प्यालेट','pdf-compressor':'PDF कम्प्रेसर','nepali-calendar':'नेपाली पात्रो २०८३','image-to-webp':'फोटो WebP मा','passport-photo':'पार्सपोर्ट फोटो','invoice-maker':'बिल / Invoice Maker','resume-builder':'रिज्युमे बनाउने'};
 var NAV={'All Tools':'सबै उपकरण','PDF & Image':'PDF र फोटो','Text':'पाठ','Generators':'जेनेरेटर','Privacy':'गोपनीयता'};
 var slug=(location.pathname.split('/').pop()||'').replace('.html','');
 var h1=document.querySelector('h1'), h1en=h1?h1.textContent.trim():'';
 function applyLang(lang){
  document.documentElement.lang=lang==='ne'?'ne':'en-AU';
  document.querySelectorAll('header nav a').forEach(function(a){var en=a.dataset.en||a.textContent.trim();a.dataset.en=en;
   if(NAV[en])a.textContent=lang==='ne'?NAV[en]:en;});
  if(h1&&H1[slug])h1.textContent=lang==='ne'?H1[slug]:h1en;
  document.querySelectorAll('h2').forEach(function(h){var en=h.dataset.en||h.textContent.trim();h.dataset.en=en;
   if(/^How to use/.test(en))h.textContent=lang==='ne'?'कसरी प्रयोग गर्ने':en;
   else if(/Frequently asked|FAQ/.test(en))h.textContent=lang==='ne'?'धेरै सोधिने प्रश्नहरू':en;
   else if(/^Share/.test(en))h.textContent=lang==='ne'?'Share गर्नुहोस्':en;});
  var b=document.querySelector('[data-lang-toggle]');if(b)b.textContent=lang==='ne'?'EN':'नेपाली';
  try{localStorage.setItem('lang',lang);}catch(e){}}
 if(inTools&&!document.querySelector('[data-lang-toggle]')){
  var btn=document.createElement('button');btn.className='toggle';btn.type='button';btn.setAttribute('data-lang-toggle','');
  btn.setAttribute('aria-label','Switch language English Nepali');btn.textContent='नेपाली';
  var navEl=document.querySelector('header nav');if(navEl)navEl.appendChild(btn);
  btn.addEventListener('click',function(){var cur='en';try{cur=localStorage.getItem('lang')||'en';}catch(e){}
   applyLang(cur==='ne'?'en':'ne');window.toast(cur==='ne'?'English':'नेपाली ✓');});
  var savedLang='en';try{savedLang=localStorage.getItem('lang')||'en';}catch(e){}
  if(savedLang==='ne')applyLang('ne');}
 /* Batch ZIP for compressor / resizer / webp */
 if(['image-compressor','image-resizer','image-to-webp'].indexOf(slug)<0)return;
 var main=document.querySelector('main')||document.body;
 var panel=document.createElement('section');panel.className='panel batch-panel';
 panel.innerHTML='<h2>Batch mode — many images → ZIP</h2><p class="small">Uses the settings above. Files stay on your device.</p>'
  +'<input type="file" id="batch-input" accept="image/*" multiple> '
  +'<button class="btn" type="button" id="batch-go">Process all &amp; download ZIP</button>'
  +'<div class="batch-progress hidden" id="batch-bar-wrap"><i id="batch-bar"></i></div>'
  +'<p class="small" id="batch-status" role="status"></p><ul class="small" id="batch-list"></ul>';
 main.appendChild(panel);
 function loadZip(){return new Promise(function(res,rej){if(window.JSZip)return res();
  var s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
  s.onload=res;s.onerror=rej;document.head.appendChild(s);});}
 function processOne(file){return new Promise(function(res,rej){
  var img=new Image(),url=URL.createObjectURL(file);
  img.onload=function(){URL.revokeObjectURL(url);
   var w=img.naturalWidth,h=img.naturalHeight,quality=.82,format='image/webp',ext='webp';
   if(slug==='image-compressor'){quality=(+((document.getElementById('quality')||{}).value||80))/100;
    var f=((document.getElementById('format')||{}).value||'webp').toLowerCase();
    format=f==='png'?'image/png':f==='jpeg'||f==='jpg'?'image/jpeg':'image/webp';ext=format.split('/')[1].replace('jpeg','jpg');}
   if(slug==='image-to-webp'){quality=(+((document.getElementById('quality')||{}).value||82))/100;
    var maxw=+((document.getElementById('maxw')||{}).value||0);if(maxw&&w>maxw){h=Math.round(h*maxw/w);w=maxw;}}
   if(slug==='image-resizer'){var tw=+((document.getElementById('w')||{}).value||0),th=+((document.getElementById('h')||{}).value||0);
    if(tw&&th){var sc=Math.min(tw/w,th/h);w=Math.round(w*sc);h=Math.round(h*sc);}
    else if(tw){h=Math.round(h*tw/w);w=tw;}else if(th){w=Math.round(w*th/h);h=th;}
    format=/png/i.test(file.type)?'image/png':'image/jpeg';ext=format==='image/png'?'png':'jpg';quality=.9;}
   var c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);
   c.toBlob(function(b){b?res({blob:b,ext:ext}):rej(new Error('convert failed'));},format,quality);};
  img.onerror=rej;img.src=url;});}
 panel.querySelector('#batch-go').addEventListener('click',function(){
  var files=[].slice.call(panel.querySelector('#batch-input').files||[]);
  var status=panel.querySelector('#batch-status'),list=panel.querySelector('#batch-list'),
      bw=panel.querySelector('#batch-bar-wrap'),barEl=panel.querySelector('#batch-bar');
  if(!files.length){window.toast('Choose images first');return;}
  bw.classList.remove('hidden');list.innerHTML='';
  loadZip().then(function(){var zip=new JSZip(),done=0;
   return files.reduce(function(p,file){return p.then(function(){return processOne(file).then(function(r){
     var name=file.name.replace(/\.[^.]+$/,'')+'-done.'+r.ext;zip.file(name,r.blob);done++;
     var pct=Math.round(done/files.length*100);barEl.style.width=pct+'%';window.setProgress(pct);
     status.textContent=done+' / '+files.length+' done';
     var li=document.createElement('li');li.textContent='✓ '+name+' ('+Math.round(r.blob.size/1024)+' KB)';list.appendChild(li);
    }).catch(function(){var li=document.createElement('li');li.textContent='✗ '+file.name+' failed';list.appendChild(li);});});
   },Promise.resolve()).then(function(){return zip.generateAsync({type:'blob'});});
  }).then(function(blob){var a=document.createElement('a');a.href=URL.createObjectURL(blob);
   a.download='batch-images.zip';a.click();setTimeout(function(){URL.revokeObjectURL(a.href);},4000);
   status.textContent='Done ✓ ZIP downloaded';window.toast('Done ✓ ZIP downloaded');window.setProgress(100);
  }).catch(function(){status.textContent='Batch failed — check files and try again.';window.toast('Batch failed');});});
});
})();
