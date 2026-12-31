/* harisapkota.com.np — shared app. No service worker is registered here:
   sw.js is a kill-switch that clears old caches and unregisters itself. */
(function(){try{var s=localStorage.getItem('theme');if(s==='dark'||s==='light')document.documentElement.dataset.theme=s;else document.documentElement.dataset.theme=(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';}catch(e){}})();
window.downloadBlob=function(blob,name){var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href);},2000);};
window.fmtBytes=function(n){return n<1024?n+' B':n<1048576?(n/1024).toFixed(1)+' KB':(n/1048576).toFixed(2)+' MB';};
window.setupDrop=function(el,input,onFiles){if(!el||!input)return;el.addEventListener('click',function(){input.click();});
el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();input.click();}});
['dragover','dragenter'].forEach(function(e){el.addEventListener(e,function(ev){ev.preventDefault();el.classList.add('drag');});});
['dragleave','drop'].forEach(function(e){el.addEventListener(e,function(ev){ev.preventDefault();el.classList.remove('drag');});});
el.addEventListener('drop',function(ev){onFiles([].slice.call(ev.dataTransfer.files));});
input.addEventListener('change',function(){var f=[].slice.call(input.files);input.value='';onFiles(f);});};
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
 {slug:'text-cleaner',name:'Text Case Converter',cat:'Text & Writing',desc:'Fix case, spacing and duplicates'},
 {slug:'qr-code',name:'QR Code Generator',cat:'Generators & Dev',desc:'QR codes for links, text and Wi-Fi'},
 {slug:'password-generator',name:'Password Generator',cat:'Generators & Dev',desc:'Secure passwords, generated locally'},
 {slug:'pdf-to-image',name:'PDF to Image',cat:'PDF & Image',desc:'Convert PDF pages to PNG or JPG',isNew:true},
 {slug:'colour-palette',name:'Colour Palette from Photo',cat:'PDF & Image',desc:'HEX colour palette from any photo',isNew:true},
 {slug:'pdf-editor',name:'PDF Editor',cat:'PDF & Image',desc:'Add text, draw, highlight and sign PDFs',isNew:true},
 {slug:'pdf-compressor',name:'PDF Compressor',cat:'PDF & Image',desc:'Shrink PDFs for email and forms',isNew:true},
 {slug:'file-compressor',name:'Smart File Compressor',cat:'PDF & Image',desc:'Images, PDFs and mixed files to exact KB, no upload',isNew:true},
 {slug:'nepali-calendar',name:'Nepali Calendar 2083',cat:'Calculators',desc:'BS patro with AD dates, today highlighted',isNew:true},
 {slug:'image-to-webp',name:'Image to WebP Converter',cat:'PDF & Image',desc:'Convert JPG/PNG to smaller WebP',isNew:true},
 {slug:'passport-photo',name:'Passport Photo Maker',cat:'PDF & Image',desc:'Nepal, DV Lottery, AU and Loksewa photos under 300 KB',isNew:true},
 {slug:'invoice-maker',name:'Invoice Maker',cat:'Generators & Dev',desc:'Nepal PAN/VAT and Australia ABN GST invoices',isNew:true},
 {slug:'resume-builder',name:'Resume Builder',cat:'Text & Writing',desc:'Australia ATS resume and Nepal CV builder',isNew:true},
 {slug:'ai-assistant',name:'AI Assistant',cat:'Text & Writing',desc:'Free browser AI summary, sentiment and EN-Nepali translation',isNew:true},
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
 if(b){var mode='system';try{var sv=localStorage.getItem('theme');if(sv==='dark'||sv==='light')mode=sv;}catch(e){}
  var applyMode=function(){var dark=mode==='dark'||(mode==='system'&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);
   document.documentElement.dataset.theme=dark?'dark':'light';
   b.textContent=mode==='system'?'◐ System':(mode==='dark'?'☾ Dark':'☀ Light');
   b.setAttribute('aria-label','Theme: '+mode+'. Tap to change theme');};
  applyMode();
  b.addEventListener('click',function(){mode=mode==='system'?'dark':(mode==='dark'?'light':'system');
   try{localStorage.setItem('theme',mode);}catch(e){}applyMode();});}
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
 overlay.innerHTML='<div class="drop-overlay-inner"><strong>Drop it — we\'ll route it</strong><span>PDF, image or text. Nothing is uploaded.</span></div>';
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
   opts.push(['file-compressor','🗜 Compress PDF to exact KB']);
   opts.push(['pdf-merger','🧩 Merge PDFs'+(pdfs.length>1?' ('+pdfs.length+' files)':'')]);}
  if(imgs.length){opts.push(['file-compressor','🗜 Compress to exact KB']);opts.push(['image-compressor','🗜 Compress image']);
   opts.push(['image-resizer','📐 Resize image']);opts.push(['images-to-pdf','🖼 Turn images into a PDF']);
   opts.push(['colour-palette','🎨 Get colour palette']);}
  if(texts.length&&!pdfs.length&&!imgs.length){
   opts.push(['text-cleaner','✨ Clean / convert text']);opts.push(['ai-assistant','🤖 Summarise with AI Assistant']);}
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
 var wrap=document.createElement('div');wrap.id='toast-wrap';wrap.setAttribute('aria-live','polite');wrap.setAttribute('role','status');document.body.appendChild(wrap);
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
 var items=[['🏠','Home',prefix+'index.html'],['🧰','Tools',prefix+'index.html#pdf-image']];
 var items2=[['📅','Patro',prefix+'tools/nepali-calendar.html'],['⭐','Favourites',prefix+'index.html']];
 nav.innerHTML=items.map(function(i){return '<a href="'+i[2]+'"><span>'+i[0]+'</span>'+i[1]+'</a>';}).join('')
  +'<button type="button" class="nav-centre" aria-label="Search tools">⌕</button>'
  +items2.map(function(i){return '<a href="'+i[2]+'"><span>'+i[0]+'</span>'+i[1]+'</a>';}).join('');
 document.body.appendChild(nav);
 nav.querySelector('.nav-centre').addEventListener('click',function(){
  var s=document.getElementById('search');
  if(s){s.scrollIntoView({behavior:'smooth',block:'center'});setTimeout(function(){s.focus({preventScroll:true});},350);}
  else location.href=prefix+'index.html';});
 /* mintday bento category cards -> existing filter pills */
 document.querySelectorAll('[data-bento-filter]').forEach(function(card){
  card.addEventListener('click',function(){
   var pill=document.querySelector('.pill[data-filter="'+card.dataset.bentoFilter+'"]');
   if(pill)pill.click();
   var grid=document.getElementById('pdf-image');
   if(grid)grid.scrollIntoView({behavior:'smooth'});});});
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
 var H1={'pdf-merger':'PDF मर्जर','pdf-splitter':'PDF स्प्लिटर','pdf-editor':'PDF सम्पादक','images-to-pdf':'फोटोबाट PDF','image-compressor':'फोटो कम्प्रेसर','image-resizer':'फोटो साइज परिवर्तन','qr-code':'QR कोड बनाउने','text-cleaner':'पाठ सफा गर्ने','password-generator':'पासवर्ड बनाउने','nepali-date-converter':'नेपाली मिति परिवर्तन','pdf-to-image':'PDF बाट फोटो','colour-palette':'रङ प्यालेट','pdf-compressor':'PDF कम्प्रेसर','file-compressor':'फाइल कम्प्रेसर','nepali-calendar':'नेपाली पात्रो २०८३','image-to-webp':'फोटो WebP मा','passport-photo':'पार्सपोर्ट फोटो','invoice-maker':'बिल / Invoice Maker','resume-builder':'रिज्युमे बनाउने','ai-assistant':'AI सहायक'};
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

/* ===== Master upgrade module: workflows + suite panels (client-side only) ===== */
(function(){
function ready(fn){if(document.readyState!=='loading')fn();else document.addEventListener('DOMContentLoaded',fn);}
ready(function(){
 var m=location.pathname.match(/\/tools\/([a-z0-9-]+)/); if(!m) return;
 var slug=m[1];
 var RELATED={'pdf-merger':['pdf-splitter','pdf-compressor','pdf-editor'],'pdf-splitter':['pdf-merger','pdf-compressor','pdf-to-image'],'pdf-editor':['pdf-splitter','pdf-compressor','pdf-to-image'],'images-to-pdf':['pdf-compressor','pdf-editor','image-compressor'],'pdf-to-image':['pdf-editor','image-compressor','image-resizer'],'pdf-compressor':['file-compressor','pdf-merger','pdf-editor'],'file-compressor':['pdf-compressor','image-compressor','images-to-pdf'],'image-compressor':['file-compressor','image-resizer','image-to-webp'],'image-resizer':['image-compressor','passport-photo','image-to-webp'],'image-to-webp':['image-compressor','colour-palette','image-resizer'],'colour-palette':['image-compressor','qr-code'],'passport-photo':['image-compressor','image-resizer'],'invoice-maker':['pdf-editor','qr-code','resume-builder'],'resume-builder':['invoice-maker','ai-assistant','text-cleaner'],'nepali-date-converter':['nepali-calendar'],'nepali-calendar':['nepali-date-converter'],'qr-code':['invoice-maker','password-generator'],'password-generator':['qr-code','invoice-maker'],'text-cleaner':['resume-builder','ai-assistant'],'ai-assistant':['text-cleaner','resume-builder'],};
 var names={}; (window.HARI_TOOLS||[]).forEach(function(t){names[t.slug]=t.name;});
 function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
 function ls(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}
 function setLs(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
 function panel(title,html){var s=document.createElement('section');s.className='panel upgrade-panel';s.innerHTML='<h2>'+title+'</h2>'+html;
  var guide=document.querySelector('.guide,.share-panel'); var main=document.querySelector('main')||document.body;
  if(guide&&guide.parentNode)guide.parentNode.insertBefore(s,guide);else main.appendChild(s);return s;}
 // session files (names only, this tab)
 document.addEventListener('change',function(e){if(e.target&&e.target.type==='file'&&e.target.files.length){
  var cur=[];try{cur=JSON.parse(sessionStorage.getItem('session-files')||'[]');}catch(x){}
  [].forEach.call(e.target.files,function(f){cur.unshift(f.name+' ('+window.fmtBytes(f.size)+')');});
  try{sessionStorage.setItem('session-files',JSON.stringify(cur.slice(0,8)));}catch(x){}}},true);
 // workflow + favourite
 var favs=ls('favourites',[]); var isFav=favs.indexOf(slug)>-1;
 var rel=(RELATED[slug]||[]).map(function(s){return '<a href="'+s+'.html">'+esc(names[s]||s)+' →</a>';}).join('');
 var sess=[];try{sess=JSON.parse(sessionStorage.getItem('session-files')||'[]');}catch(x){}
 var wp=panel('Continue your workflow','<p class="small">Move between related tools — files stay on your device. Press <kbd>Ctrl/⌘ K</kbd> to search all 20 tools.</p><div class="workflow-chips">'+rel+'</div>'+
  '<div class="row"><button class="btn secondary" type="button" id="favToggle">'+(isFav?'★ Favourited':'☆ Add to favourites')+'</button></div>'+
  (sess.length?'<p class="small"><strong>Files this session:</strong> '+esc(sess.join(', '))+'</p>':''));
 wp.querySelector('#favToggle').onclick=function(){var f=ls('favourites',[]);var i=f.indexOf(slug);
  if(i>-1)f.splice(i,1);else f.unshift(slug);setLs('favourites',f);this.textContent=i>-1?'☆ Add to favourites':'★ Favourited';
  if(window.toast)window.toast('Favourites updated ✓');};

 // Dev/general validation + export
 if(['qr-code','password-generator','text-cleaner'].indexOf(slug)>-1){
  var dp=panel('Validate & export','<p class="small">Check the current result and export it as a text file.</p><div class="row"><button class="btn secondary" type="button" id="dvCheck">Validate</button><button class="btn secondary" type="button" id="dvCopy">Copy result</button><button class="btn secondary" type="button" id="dvDl">Download result.txt</button></div><p class="small" id="dvMsg" role="status"></p>');
  function resultText(){var els=document.querySelectorAll('textarea,pre,output,.result,#result,#output');var parts=[];
   els.forEach(function(el){var v=(el.value!=null?el.value:el.textContent)||'';if(v.trim())parts.push(v.trim());});
   return parts.join('\n\n');}
  dp.querySelector('#dvCheck').onclick=function(){var t=resultText(),msg=dp.querySelector('#dvMsg');
   if(!t){msg.textContent='⚠ Nothing to validate yet — use the tool above first.';return;}
   if(slug==='password-generator'){var s=t.length>=16?'strong length':t.length>=12?'good length':'short — consider 16+ characters';msg.textContent='✓ Result present, '+t.length+' characters ('+s+'). Never reuse passwords.';return;}
   msg.textContent='✓ Result present ('+t.length+' characters, '+t.trim().split(/\s+/).length+' words).';};
  dp.querySelector('#dvCopy').onclick=function(e){var t=resultText();if(t&&window.copyText)window.copyText(t,e.target);};
  dp.querySelector('#dvDl').onclick=function(){var t=resultText();if(!t){dp.querySelector('#dvMsg').textContent='⚠ Nothing to download yet.';return;}
   window.downloadBlob(new Blob([t],{type:'text/plain'}),slug+'-result.txt');};
 }

 // Nepal date maths + fixed festivals
 if(false){ // patro1: built into calendar page, avoid duplicate panel
  var np=panel('Date difference, add/subtract & festivals',
   '<div class="row"><label>From (AD) <input type="date" id="ndFrom"></label><label>To (AD) <input type="date" id="ndTo"></label><button class="btn secondary" type="button" id="ndDiff">Difference</button></div>'+
   '<div class="row"><label>Date (AD) <input type="date" id="ndBase"></label><label>Days <input type="number" id="ndDays" value="30" style="width:6rem"></label><button class="btn secondary" type="button" id="ndAdd">Add</button><button class="btn secondary" type="button" id="ndSub">Subtract</button></div>'+
   '<p class="small" id="ndMsg" role="status"></p>'+
   '<h3>Fixed-date observances (BS)</h3><ul class="small"><li>1 Baisakh — Nepali New Year</li><li>11 Baisakh — Loktantra Diwas</li><li>15 Asar — Dhan Diwas</li><li>29 Bhadra — Constitution Day</li><li>1 Magh — Maghe Sankranti</li><li>16 Magh — Martyrs’ Day</li><li>7 Falgun — Democracy Day</li></ul>'+
   '<p class="small">Lunar festivals (Dashain, Tihar, Chhath…) change every year — check the official calendar. BS conversion uses the verified table BS 2000–2083; later years are refused, never guessed.</p>');
  function bs(d){try{var b=window.NepaliDate.adToBs(d);return b.day+' '+b.monthName+' '+b.year+' BS';}catch(e){return '(outside BS 2000–2083)';}}
  function val(id){var v=np.querySelector(id).value;return v?new Date(v+'T00:00:00'):null;}
  np.querySelector('#ndDiff').onclick=function(){var a=val('#ndFrom'),b=val('#ndTo'),el=np.querySelector('#ndMsg');
   if(!a||!b){el.textContent='⚠ Pick both dates.';return;}
   var days=Math.round((b-a)/86400000);el.textContent='Difference: '+Math.abs(days)+' days'+(days<0?' (To is before From)':'')+' · From = '+bs(a)+' · To = '+bs(b);};
  function shift(sign){var a=val('#ndBase'),n=parseInt(np.querySelector('#ndDays').value,10),el=np.querySelector('#ndMsg');
   if(!a||isNaN(n)){el.textContent='⚠ Pick a date and number of days.';return;}
   var r=new Date(a.getTime()+sign*n*86400000);el.textContent='Result: '+r.toLocaleDateString('en-AU',{weekday:'long',day:'numeric',month:'long',year:'numeric'})+' · '+bs(r);}
  np.querySelector('#ndAdd').onclick=function(){shift(1);};np.querySelector('#ndSub').onclick=function(){shift(-1);};
 }

 // Image before/after for WebP
 if(slug==='image-to-webp'){
  var ip=panel('Before / after compare','<p class="small">Pick one image to compare original vs WebP with a slider.</p><div class="row"><label class="btn secondary">Choose image <input class="hidden" type="file" id="baFile" accept="image/*"></label><label>Quality <input type="range" id="baQ" min="10" max="100" value="80"></label></div><div class="ba-compare" id="baWrap" hidden><img id="baAfter" alt="WebP result"><div class="ba-top" id="baTop"><img id="baBefore" alt="Original"></div></div><label class="small">Slider <input type="range" id="baSlider" min="0" max="100" value="50" style="width:100%"></label><p class="small" id="baMsg"></p>');
  ip.querySelector('#baFile').onchange=function(e){var f=e.target.files[0];if(!f)return;
   var url=URL.createObjectURL(f),img=new Image();img.onload=function(){
    var c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
    c.getContext('2d').drawImage(img,0,0);
    c.toBlob(function(b){var wrap=ip.querySelector('#baWrap');wrap.hidden=false;
     ip.querySelector('#baBefore').src=url;ip.querySelector('#baAfter').src=URL.createObjectURL(b);
     ip.querySelector('#baTop').style.width='50%';
     ip.querySelector('#baMsg').textContent='Original '+window.fmtBytes(f.size)+' → WebP '+window.fmtBytes(b.size)+'. Drag the slider to compare.';
    },'image/webp',(+ip.querySelector('#baQ').value)/100);};img.src=url;};
  ip.querySelector('#baSlider').oninput=function(){ip.querySelector('#baTop').style.width=this.value+'%';};
 }

 // Invoice business suite
 if(slug==='invoice-maker'){
  var bp=panel('Business suite: customers, catalogue, status & templates',
   '<div class="row"><label>Document <select id="bsDoc"><option>Invoice</option><option>Quotation / Estimate</option></select></label>'+
   '<label>Status <select id="bsStatus"><option>Draft</option><option>Sent</option><option>Paid</option><option>Overdue</option></select></label>'+
   '<label>Due date <input type="date" id="bsDue"></label><label>Terms <input type="text" id="bsTerms" placeholder="e.g. Net 14"></label>'+
   '<label>Template <select id="bsTpl"><option value="">Classic</option><option value="accent">Accent</option><option value="minimal">Minimal</option></select></label></div>'+
   '<div class="row"><button class="btn secondary" type="button" id="bsNum">Auto invoice number</button><button class="btn secondary" type="button" id="bsSaveCust">Save customer</button>'+
   '<label>Customer <select id="bsCust"><option value="">— saved customers —</option></select></label>'+
   '<button class="btn secondary" type="button" id="bsSaveInv">Save invoice</button><label>Saved <select id="bsSaved"><option value="">— saved invoices —</option></select></label></div>'+
   '<div class="row"><label>Catalogue item <input type="text" id="bsCatName" placeholder="Service / product"></label><label>Rate <input type="number" id="bsCatRate" min="0" step="any" style="width:7rem"></label>'+
   '<button class="btn secondary" type="button" id="bsCatSave">Save to catalogue</button><label>Catalogue <select id="bsCat"><option value="">— catalogue —</option></select></label><button class="btn secondary" type="button" id="bsCatAdd">Add to invoice</button></div>'+
   '<p class="small" id="bsMsg" role="status">Saved on this device only (localStorage). Recurring invoices: save one, then load and re-date it each cycle.</p>');
  function $(id){return document.getElementById(id);} function fire(el){if(el)el.dispatchEvent(new Event('input',{bubbles:true}));}
  function fillSel(sel,items,label){sel.innerHTML='<option value="">'+label+'</option>'+items.map(function(x,i){return '<option value="'+i+'">'+esc(x.name||x.buyer||('Item '+(i+1)))+'</option>';}).join('');}
  var custs=ls('invoice-customers',[]),cats=ls('invoice-catalogue',[]),saved=ls('invoice-saved',[]);
  fillSel(bp.querySelector('#bsCust'),custs,'— saved customers —');fillSel(bp.querySelector('#bsCat'),cats,'— catalogue —');fillSel(bp.querySelector('#bsSaved'),saved,'— saved invoices —');
  bp.querySelector('#bsNum').onclick=function(){var n=(ls('invoice-counter',0)+1);setLs('invoice-counter',n);
   var prefix=bp.querySelector('#bsDoc').value.indexOf('Quotation')===0?'QUO-':'INV-';
   $('invNo').value=prefix+String(n).padStart(4,'0');fire($('invNo'));bp.querySelector('#bsMsg').textContent='Number set: '+$('invNo').value;};
  bp.querySelector('#bsSaveCust').onclick=function(){if(!$('buyer').value.trim()){bp.querySelector('#bsMsg').textContent='⚠ Enter a customer name first.';return;}
   custs.push({name:$('buyer').value,id:$('buyerId').value});setLs('invoice-customers',custs);fillSel(bp.querySelector('#bsCust'),custs,'— saved customers —');
   bp.querySelector('#bsMsg').textContent='Customer saved on this device ✓';};
  bp.querySelector('#bsCust').onchange=function(){var c=custs[+this.value];if(!c)return;$('buyer').value=c.name;$('buyerId').value=c.id||'';fire($('buyer'));};
  bp.querySelector('#bsCatSave').onclick=function(){var name=bp.querySelector('#bsCatName').value.trim();if(!name)return;
   cats.push({name:name,rate:parseFloat(bp.querySelector('#bsCatRate').value)||0});setLs('invoice-catalogue',cats);fillSel(bp.querySelector('#bsCat'),cats,'— catalogue —');};
  bp.querySelector('#bsCatAdd').onclick=function(){var c=cats[+bp.querySelector('#bsCat').value];if(!c){bp.querySelector('#bsMsg').textContent='⚠ Pick a catalogue item first.';return;}
   $('addItem').click();var rows=document.querySelectorAll('.item-row'),last=rows[rows.length-1];
   last.querySelector('.it-desc').value=c.name;last.querySelector('.it-rate').value=c.rate;fire(last.querySelector('.it-desc'));};
  bp.querySelector('#bsSaveInv').onclick=function(){var items=[];document.querySelectorAll('.item-row').forEach(function(r){
    items.push({d:r.querySelector('.it-desc').value,q:r.querySelector('.it-qty').value,r:r.querySelector('.it-rate').value});});
   saved.unshift({name:($('invNo').value||'Invoice')+' · '+($('buyer').value||'Client'),mode:$('mode').value,invNo:$('invNo').value,buyer:$('buyer').value,buyerId:$('buyerId').value,discount:$('discount').value,items:items,
    doc:bp.querySelector('#bsDoc').value,status:bp.querySelector('#bsStatus').value,due:bp.querySelector('#bsDue').value,terms:bp.querySelector('#bsTerms').value});
   setLs('invoice-saved',saved.slice(0,30));saved=ls('invoice-saved',[]);fillSel(bp.querySelector('#bsSaved'),saved,'— saved invoices —');
   bp.querySelector('#bsMsg').textContent='Invoice saved on this device ✓ (status: '+bp.querySelector('#bsStatus').value+')';};
  bp.querySelector('#bsSaved').onchange=function(){var s=saved[+this.value];if(!s)return;
   $('mode').value=s.mode;$('invNo').value=s.invNo;$('buyer').value=s.buyer;$('buyerId').value=s.buyerId;$('discount').value=s.discount;
   bp.querySelector('#bsDoc').value=s.doc||'Invoice';bp.querySelector('#bsStatus').value=s.status||'Draft';
   bp.querySelector('#bsDue').value=s.due||'';bp.querySelector('#bsTerms').value=s.terms||'';
   document.querySelectorAll('.item-row').forEach(function(r){r.remove();});
   (s.items||[]).forEach(function(it){$('addItem').click();var rows=document.querySelectorAll('.item-row'),last=rows[rows.length-1];
    last.querySelector('.it-desc').value=it.d;last.querySelector('.it-qty').value=it.q;last.querySelector('.it-rate').value=it.r;});
   fire($('buyer'));applyMeta();bp.querySelector('#bsMsg').textContent='Loaded '+s.name;};
  function applyMeta(){var prev=$('invoicePreview');if(!prev)return;
   var meta=prev.querySelector('.bs-meta');if(!meta){meta=document.createElement('p');meta.className='bs-meta small';prev.appendChild(meta);}
   var bits=[bp.querySelector('#bsDoc').value,'Status: '+bp.querySelector('#bsStatus').value];
   if(bp.querySelector('#bsDue').value)bits.push('Due: '+bp.querySelector('#bsDue').value);
   if(bp.querySelector('#bsTerms').value)bits.push('Terms: '+bp.querySelector('#bsTerms').value);
   var txt=bits.join(' · ');if(meta.textContent!==txt)meta.textContent=txt;
   prev.style.borderTop=bp.querySelector('#bsTpl').value==='accent'?'6px solid #4f46e5':bp.querySelector('#bsTpl').value==='minimal'?'1px solid #ccc':'';}
  ['#bsDoc','#bsStatus','#bsDue','#bsTerms','#bsTpl'].forEach(function(id){bp.querySelector(id).addEventListener('change',applyMeta);});
  new MutationObserver(function(){applyMeta();}).observe($('invoicePreview'),{childList:true});
 }

 // Resume templates, cover letter, completeness
 if(slug==='resume-builder'){
  var rp=panel('Style, completeness & cover letter',
   '<div class="row"><label>Style <select id="rsStyle"><option value="">Classic</option><option value="modern">Modern accent</option><option value="compact">Compact</option></select></label>'+
   '<button class="btn secondary" type="button" id="rsCheck">Check completeness</button></div>'+
   '<div class="meter" aria-hidden="true"><div id="rsMeter" style="width:0%"></div></div><p class="small" id="rsMsg" role="status"></p>'+
   '<h3>Cover letter</h3><div class="row"><label>Job title <input type="text" id="clJob" placeholder="IT Support Officer"></label><label>Company <input type="text" id="clCo" placeholder="Company name"></label>'+
   '<button class="btn secondary" type="button" id="clGen">Generate from resume</button><button class="btn secondary" type="button" id="clDl">Download cover letter.txt</button></div>'+
   '<textarea id="clText" rows="10" style="width:100%" placeholder="Your cover letter will appear here — edit before sending."></textarea>');
  function g(id){var e=document.getElementById(id);return e?e.value.trim():'';}
  rp.querySelector('#rsStyle').onchange=function(){var p=document.getElementById('resumePreview');if(!p)return;
   p.style.borderTop=this.value==='modern'?'6px solid #4f46e5':'';p.style.fontSize=this.value==='compact'?'0.92em':'';p.style.lineHeight=this.value==='compact'?'1.35':'';};
  rp.querySelector('#rsCheck').onclick=function(){var checks=[['Name',g('name')],['Title',g('title')],['Email',g('email')],['Phone',g('phone')],['Summary',g('summary')],['Skills',g('skills')],['Experience',g('experience')],['Education',g('education')]];
   var done=checks.filter(function(c){return c[1];}),missing=checks.filter(function(c){return !c[1];}).map(function(c){return c[0];});
   var pct=Math.round(done.length/checks.length*100);rp.querySelector('#rsMeter').style.width=pct+'%';
   rp.querySelector('#rsMsg').textContent='Completeness '+pct+'%'+(missing.length?' — missing: '+missing.join(', ')+'.':' — all key sections present ✓')+
    (g('email')&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(g('email'))?' ⚠ Email format looks invalid.':'');};
  rp.querySelector('#clGen').onclick=function(){var name=g('name')||'Your Name',job=rp.querySelector('#clJob').value.trim()||g('title')||'the role',
    co=rp.querySelector('#clCo').value.trim()||'your organisation';
   rp.querySelector('#clText').value='Dear Hiring Manager,\n\nI am writing to apply for '+job+' at '+co+'. '+
    (g('summary')?g('summary')+' ':'')+'My key skills include '+(g('skills')?g('skills').split('\n').join(', '):'relevant experience for this role')+'.\n\n'+
    (g('experience')?'In my recent experience:\n'+g('experience')+'\n\n':'')+
    'I would welcome the opportunity to discuss how I can contribute to '+co+'. Thank you for your consideration.\n\nKind regards,\n'+name+
    (g('phone')?'\n'+g('phone'):'')+(g('email')?'\n'+g('email'):'')+(g('location')?'\n'+g('location'):'');};
  rp.querySelector('#clDl').onclick=function(){var t=rp.querySelector('#clText').value.trim();if(!t){rp.querySelector('#rsMsg').textContent='⚠ Generate the cover letter first.';return;}
   window.downloadBlob(new Blob([t],{type:'text/plain'}),'cover-letter.txt');};
 }
});
})();

/* ===== Advanced upgrade 28 Dec 2026: image edit, ATS, age, quality, QR, shortcuts, handoff ===== */
(function(){
function ready(fn){if(document.readyState!=='loading')fn();else document.addEventListener('DOMContentLoaded',fn);}
ready(function(){
 var m=location.pathname.match(/\/tools\/([a-z0-9-]+)/); var slug=m?m[1]:'';
 function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
 function panel(title,html){var s=document.createElement('section');s.className='panel upgrade-panel adv-panel no-print';s.innerHTML='<h2>'+title+'</h2>'+html;
  var guide=document.querySelector('.guide,.share-panel');var main=document.querySelector('main')||document.body;
  if(guide&&guide.parentNode)guide.parentNode.insertBefore(s,guide);else main.appendChild(s);return s;}
 function ls(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}
 function setLs(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}

 /* Global: tooltips + shortcuts + history */
 document.querySelectorAll('button.btn,a.btn').forEach(function(b){if(!b.title)b.title=b.textContent.trim();});
 var hist=ls('toolHistory',[]);
 if(slug){hist=hist.filter(function(h){return h.slug!==slug;});hist.unshift({slug:slug,at:Date.now()});setLs('toolHistory',hist.slice(0,12));}
 document.addEventListener('keydown',function(e){
  if(e.altKey&&e.key.toLowerCase()==='h'){e.preventDefault();location.href=slug?'../index.html':'index.html';}
  if(e.key==='?'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){
   if(window.toast)window.toast('Shortcuts: Ctrl/⌘K search · Alt+H home · ? help');}
 });
 if(slug){
  var hp=panel('Shortcuts & history','<p class="small"><kbd>Ctrl/⌘ K</kbd> search tools · <kbd>Alt H</kbd> home · <kbd>?</kbd> help. Recent tools: '+
   hist.filter(function(h){return (window.HARI_TOOLS||[]).some(function(t){return t.slug===h.slug;});}).slice(0,6).map(function(h){return '<a href="'+h.slug+'.html">'+esc(h.slug)+'</a>';}).join(' · ')+'</p>'+
   '<div class="row"><label>Send a file to another tool <input type="file" id="advHandoffFile"></label>'+
   '<select id="advHandoffDest" aria-label="Destination tool"><option value="image-compressor">Image Compressor</option><option value="image-resizer">Image Resizer</option><option value="images-to-pdf">Images to PDF</option><option value="pdf-compressor">PDF Compressor</option><option value="file-compressor">Smart File Compressor</option><option value="pdf-editor">PDF Editor</option><option value="pdf-merger">PDF Merger</option><option value="pdf-splitter">PDF Splitter</option><option value="pdf-to-image">PDF to Image</option></select>'+
   '<button class="btn secondary" type="button" id="advHandoffGo">Send →</button></div>'+
   '<p class="small" id="advHandoffMsg" role="status">File is handed over inside this browser session only — never uploaded.</p>');
  hp.querySelector('#advHandoffGo').onclick=function(){
   var f=hp.querySelector('#advHandoffFile').files[0],dest=hp.querySelector('#advHandoffDest').value;
   if(!f){hp.querySelector('#advHandoffMsg').textContent='⚠ Choose a file first.';return;}
   var req=indexedDB.open('hari-tools',1);
   req.onupgradeneeded=function(){req.result.createObjectStore('pending');};
   req.onsuccess=function(){var db=req.result,tx=db.transaction('pending','readwrite');
    tx.objectStore('pending').put([f],'files');
    tx.oncomplete=function(){location.href=dest+'.html';};
    tx.onerror=function(){hp.querySelector('#advHandoffMsg').textContent='⚠ Handoff failed in this browser — open the tool and choose the file there.';};};
   req.onerror=function(){hp.querySelector('#advHandoffMsg').textContent='⚠ Handoff unavailable in this browser.';};
  };
 }


 /* Image crop / rotate / enhance */
 if(['image-compressor','image-resizer','image-to-webp','passport-photo','colour-palette'].indexOf(slug)>-1){
  var ip=panel('Crop, rotate & enhance',
   '<div class="row"><label>Image <input type="file" id="ieFile" accept="image/*"></label>'+
   '<button class="btn secondary" type="button" id="ieRot">Rotate 90°</button>'+
   '<button class="btn secondary" type="button" id="ieFlip">Flip horizontal</button></div>'+
   '<div class="row"><label>Crop <select id="ieCrop"><option value="none">No crop</option><option value="1">Square 1:1 (centre)</option><option value="1.777">16:9 (centre)</option><option value="1.333">4:3 (centre)</option><option value="0.8">4:5 portrait (centre)</option></select></label>'+
   '<label>Brightness <input type="range" id="ieB" min="50" max="150" value="100"></label>'+
   '<label>Contrast <input type="range" id="ieC" min="50" max="150" value="100"></label>'+
   '<label>Saturation <input type="range" id="ieS" min="0" max="200" value="100"></label></div>'+
   '<canvas id="ieCanvas" style="max-width:100%;height:auto;border-radius:12px"></canvas>'+
   '<div class="row"><button class="btn" type="button" id="ieDlPng">Download PNG</button><button class="btn secondary" type="button" id="ieDlJpg">Download JPG</button></div>'+
   '<p class="small" id="ieMsg" role="status">Background removal is not included — free browser models are heavy and unreliable on phones; use a plain background (see Passport Photo guidance).</p>');
  var img=null,rot=0,flip=false;
  function draw(){if(!img)return;var cv=ip.querySelector('#ieCanvas'),ctx=cv.getContext('2d');
   var sw=img.naturalWidth,sh=img.naturalHeight,crop=ip.querySelector('#ieCrop').value;
   if(crop!=='none'){var r=parseFloat(crop);if(sw/sh>r)sw=Math.round(sh*r);else sh=Math.round(sw/r);}
   var sx=(img.naturalWidth-sw)/2,sy=(img.naturalHeight-sh)/2;
   var swap=rot%180!==0;cv.width=swap?sh:sw;cv.height=swap?sw:sh;
   ctx.save();ctx.filter='brightness('+ip.querySelector('#ieB').value+'%) contrast('+ip.querySelector('#ieC').value+'%) saturate('+ip.querySelector('#ieS').value+'%)';
   ctx.translate(cv.width/2,cv.height/2);ctx.rotate(rot*Math.PI/180);ctx.scale(flip?-1:1,1);
   ctx.drawImage(img,sx,sy,sw,sh,-sw/2,-sh/2,sw,sh);ctx.restore();
   ip.querySelector('#ieMsg').textContent='Output '+cv.width+'×'+cv.height+' px — processed on your device.';}
  ip.querySelector('#ieFile').onchange=function(){var f=this.files[0];if(!f)return;
   var url=URL.createObjectURL(f),im=new Image();
   im.onload=function(){img=im;rot=0;flip=false;draw();};im.onerror=function(){ip.querySelector('#ieMsg').textContent='⚠ Could not read that image.';};
   im.src=url;};
  ip.querySelector('#ieRot').onclick=function(){rot=(rot+90)%360;draw();};
  ip.querySelector('#ieFlip').onclick=function(){flip=!flip;draw();};
  ['ieCrop','ieB','ieC','ieS'].forEach(function(id){ip.querySelector('#'+id).addEventListener('input',draw);});
  function dl(type,name){if(!img){ip.querySelector('#ieMsg').textContent='⚠ Choose an image first.';return;}
   ip.querySelector('#ieCanvas').toBlob(function(b){window.downloadBlob(b,name);},type,0.92);}
  ip.querySelector('#ieDlPng').onclick=function(){dl('image/png','edited-image.png');};
  ip.querySelector('#ieDlJpg').onclick=function(){dl('image/jpeg','edited-image.jpg');};
 }

 /* Resume ATS keywords + Word export + versions */
 if(slug==='resume-builder'){
  var rp=panel('ATS keyword check, Word export & versions',
   '<label>Paste the job description<textarea id="atsJd" rows="6" style="width:100%" placeholder="Paste job ad text here — analysed only on your device"></textarea></label>'+
   '<div class="row"><button class="btn secondary" type="button" id="atsGo">Analyse keywords</button>'+
   '<button class="btn secondary" type="button" id="rsDoc">Download Word (.doc)</button></div>'+
   '<p class="small" id="atsMsg" role="status">Keyword match is a guide only — no tool can guarantee ATS or hiring outcomes. Only add keywords that are true for you.</p>'+
   '<div class="row"><label>Version name <input type="text" id="rsVerName" placeholder="e.g. IT Support v2"></label>'+
   '<button class="btn secondary" type="button" id="rsVerSave">Save version</button>'+
   '<select id="rsVerList" aria-label="Saved versions"></select>'+
   '<button class="btn secondary" type="button" id="rsVerLoad">Load</button>'+
   '<button class="btn secondary" type="button" id="rsVerDel">Delete</button></div>');
  var FIELDS=['template','name','title','email','phone','location','rights','summary','skills','experience','education','certs','refs'];
  function g(id){var e=document.getElementById(id);return e?e.value:'';}
  function resumeText(){return FIELDS.map(g).join(' ').toLowerCase();}
  var STOP='the and for with you your our are will this that from have has who can all any per job role work team years year experience skills ability including required requirements responsibilities candidate successful ideal strong excellent good using use used within across business support service services'.split(' ');
  rp.querySelector('#atsGo').onclick=function(){
   var jd=rp.querySelector('#atsJd').value.toLowerCase();
   if(jd.trim().length<80){rp.querySelector('#atsMsg').textContent='⚠ Paste a fuller job description first.';return;}
   var freq={};(jd.match(/[a-z][a-z0-9+#.-]{2,}/g)||[]).forEach(function(w){if(STOP.indexOf(w)<0)freq[w]=(freq[w]||0)+1;});
   var keys=Object.keys(freq).sort(function(a,b){return freq[b]-freq[a];}).slice(0,30);
   var rt=resumeText(),hit=keys.filter(function(k){return rt.indexOf(k)>-1;}),miss=keys.filter(function(k){return rt.indexOf(k)<0;});
   rp.querySelector('#atsMsg').innerHTML='Keyword match <strong>'+Math.round(hit.length/keys.length*100)+'%</strong> ('+hit.length+'/'+keys.length+' top terms).'+
    '<br>Present: '+esc(hit.join(', ')||'none')+'<br>Missing (add only if true): '+esc(miss.join(', ')||'none');};
  rp.querySelector('#rsDoc').onclick=function(){
   var prev=document.getElementById('resumePreview');
   var body=prev?prev.innerHTML:'<p>'+esc(resumeText())+'</p>';
   var html='<html xmlns:o="urn:schemas-microsoft-com:office:office"><head><meta charset="utf-8"><style>body{font-family:Calibri,Arial,sans-serif}</style></head><body>'+body+'</body></html>';
   window.downloadBlob(new Blob([html],{type:'application/msword'}),(g('name')||'resume').replace(/\s+/g,'-')+'.doc');
   rp.querySelector('#atsMsg').textContent='Word (.doc) downloaded — opens in Word/Google Docs. Print / Save PDF above remains the cleanest ATS copy.';};
  function refreshVers(){var v=ls('resumeVersions',{}),sel=rp.querySelector('#rsVerList');
   sel.innerHTML=Object.keys(v).map(function(k){return '<option>'+esc(k)+'</option>';}).join('')||'<option value="">No versions saved</option>';}
  refreshVers();
  rp.querySelector('#rsVerSave').onclick=function(){var name=rp.querySelector('#rsVerName').value.trim();
   if(!name){rp.querySelector('#atsMsg').textContent='⚠ Give the version a name first.';return;}
   var v=ls('resumeVersions',{}),snap={};FIELDS.forEach(function(f){snap[f]=g(f);});v[name]=snap;setLs('resumeVersions',v);refreshVers();
   rp.querySelector('#atsMsg').textContent='Version “'+name+'” saved in this browser only.';};
  rp.querySelector('#rsVerLoad').onclick=function(){var name=rp.querySelector('#rsVerList').value,v=ls('resumeVersions',{})[name];
   if(!v)return;FIELDS.forEach(function(f){var e=document.getElementById(f);if(e){e.value=v[f]||'';e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));}});
   rp.querySelector('#atsMsg').textContent='Version “'+name+'” loaded.';};
  rp.querySelector('#rsVerDel').onclick=function(){var name=rp.querySelector('#rsVerList').value,v=ls('resumeVersions',{});
   delete v[name];setLs('resumeVersions',v);refreshVers();};
 }

 /* Calendar age + print */
 if(slug==='nepali-calendar'||slug==='nepali-date-converter'){
  var cp=panel('Age calculator & print',
   '<div class="row"><label>Date of birth (AD) <input type="date" id="ageDob"></label>'+
   '<button class="btn secondary" type="button" id="ageGo">Calculate age</button>'+
   '<button class="btn secondary" type="button" id="calPrint">Print calendar</button></div>'+
   '<p class="small" id="ageMsg" role="status"></p>');
  cp.querySelector('#ageGo').onclick=function(){var v=cp.querySelector('#ageDob').value,el=cp.querySelector('#ageMsg');
   if(!v){el.textContent='⚠ Pick your date of birth.';return;}
   var dob=new Date(v+'T00:00:00'),now=new Date();
   if(dob>now){el.textContent='⚠ Date of birth is in the future.';return;}
   var y=now.getFullYear()-dob.getFullYear(),mo=now.getMonth()-dob.getMonth(),d=now.getDate()-dob.getDate();
   if(d<0){mo--;d+=new Date(now.getFullYear(),now.getMonth(),0).getDate();}
   if(mo<0){y--;mo+=12;}
   var bs='';try{var b=window.NepaliDate.adToBs(dob);bs=' Born '+b.day+' '+b.monthName+' '+b.year+' BS.';}catch(e){bs=' (BS birth date outside verified 2000–2083 table.)';}
   var next=new Date(now.getFullYear(),dob.getMonth(),dob.getDate());if(next<now)next.setFullYear(now.getFullYear()+1);
   el.textContent='Age: '+y+' years, '+mo+' months, '+d+' days.'+bs+' Next birthday in '+Math.ceil((next-now)/86400000)+' days.';};
  cp.querySelector('#calPrint').onclick=function(){window.print();};
 }

 /* PDF compressor quality presets */
 if(slug==='pdf-compressor'){
  var pp=panel('Compression quality preset',
   '<div class="row"><label>Preset <select id="pdfQ"><option value="max">Maximum shrink (rebuild + metadata + streams)</option><option value="bal">Balanced (rebuild + streams, keep metadata)</option><option value="light">Light (streams only, keep structure & metadata)</option></select></label></div>'+
   '<p class="small" id="pdfQMsg" role="status">Presets set the three options above. Photos inside the PDF are not re-compressed, and password-protected PDFs cannot be opened or unlocked here — pdf-lib cannot decrypt them; use the password in your PDF reader first.</p>');
  pp.querySelector('#pdfQ').onchange=function(){var v=this.value;
   var set=function(id,on){var e=document.getElementById(id);if(e)e.checked=on;};
   set('opt-rebuild',v!=='light');set('opt-meta',v==='max');set('opt-streams',true);
   pp.querySelector('#pdfQMsg').textContent='Preset applied — now compress above. If the result is bigger, keep your original.';};
 }

 /* Invoice payment QR from link */
 if(slug==='invoice-maker'){
  var qp=panel('Payment QR from link',
   '<div class="row"><label style="flex:1">Payment link (eSewa/Khalti/Fonepay/bank URL) <input type="url" id="invQrLink" placeholder="https://…" style="width:100%"></label>'+
   '<button class="btn secondary" type="button" id="invQrGo">Generate QR & add to invoice</button></div>'+
   '<div id="invQrOut"></div><p class="small" id="invQrMsg" role="status">QR is generated on your device and placed into the Payment QR field above. Check the link opens the right payment page before sending.</p>');
  qp.querySelector('#invQrGo').onclick=function(){
   var link=qp.querySelector('#invQrLink').value.trim(),msg=qp.querySelector('#invQrMsg');
   if(!/^https?:\/\//i.test(link)){msg.textContent='⚠ Paste a full https:// payment link.';return;}
   msg.textContent='Generating QR…';
   function make(){window.QRCode.toDataURL(link,{width:512,margin:2},function(err,url){
    if(err){msg.textContent='⚠ QR failed: '+err.message;return;}
    qp.querySelector('#invQrOut').innerHTML='<img alt="Payment QR code" src="'+url+'" width="160" height="160">';
    fetch(url).then(function(r){return r.blob();}).then(function(b){
     try{var file=new File([b],'payment-qr.png',{type:'image/png'});
      var input=document.getElementById('qr'),dt=new DataTransfer();dt.items.add(file);input.files=dt.files;
      input.dispatchEvent(new Event('change',{bubbles:true}));
      msg.textContent='✓ QR added to invoice — check the preview below.';}
     catch(e){msg.textContent='QR generated above — right-click/save it, then upload it in the Payment QR field.';}
    });});}
   if(window.QRCode&&window.QRCode.toDataURL)make();
   else{var s=document.createElement('script');
    s.src='https://cdn.jsdelivr.net/npm/qrcode@1.5.3/build/qrcode.min.js';
    s.onload=make;s.onerror=function(){msg.textContent='⚠ Could not load the free QR library — check connection and retry.';};
    document.head.appendChild(s);}
  };
 }
});
})();

/* ===== Premium SaaS UI v1: nav search, breadcrumbs, featured, two-col ===== */
(function(){
 function ready(f){document.readyState==='loading'?document.addEventListener('DOMContentLoaded',f):f();}
 ready(function(){
  var path=location.pathname,toolMatch=path.match(/\/tools\/([a-z0-9-]+)/);
  // Nav search button opens existing Cmd+K palette
  var nav=document.querySelector('.top nav');
  if(nav&&!nav.querySelector('.nav-search')){
    var b=document.createElement('button');b.type='button';b.className='nav-search';
    b.setAttribute('aria-label','Search tools');b.innerHTML='⌕ <span class="ns-label">Search tools</span> <kbd>⌘K</kbd>';
    b.addEventListener('click',function(){document.dispatchEvent(new KeyboardEvent('keydown',{key:'k',metaKey:true,bubbles:true}));});
    nav.insertBefore(b,nav.firstChild);
  }
  if(toolMatch){
    var wrap=document.querySelector('main .wrap, .wrap');
    var h1=document.querySelector('h1');
    if(wrap&&h1&&!wrap.querySelector('.breadcrumbs')){
      var name=h1.textContent.trim();
      var bc=document.createElement('nav');bc.className='breadcrumbs';bc.setAttribute('aria-label','Breadcrumb');
      bc.innerHTML='<a href="../index.html">Home</a><span class="sep">›</span><a href="../index.html#grid">All tools</a><span class="sep">›</span><span aria-current="page"></span>';
      bc.querySelector('[aria-current]').textContent=name;
      wrap.insertBefore(bc,wrap.firstChild);
      var back=document.createElement('a');back.className='back-tools';back.href='../index.html#grid';back.textContent='← Back to all tools';
      bc.after(back);
    }
    // Pair adjacent form + preview panels into two columns (desktop via CSS)
    var previews=document.querySelectorAll('.doc-preview');
    previews.forEach(function(pv){
      var prev=pv.previousElementSibling;
      if(prev&&prev.classList.contains('panel')&&!prev.parentElement.classList.contains('saas-two-col')){
        var grid=document.createElement('div');grid.className='saas-two-col';
        prev.parentNode.insertBefore(grid,prev);grid.appendChild(prev);grid.appendChild(pv);
      }
    });
  }
  // Homepage featured shelf
  if(!toolMatch&&document.getElementById('search')&&!document.querySelector('.featured-shelf')){
    var host=document.querySelector('main .wrap');
    if(host){
      var feat=[['📄','PDF Editor','Edit, sign & annotate PDFs','tools/pdf-editor'],
      ['🇳🇵','Nepali Calendar','पात्रो २०८३ + BS ⇄ AD','tools/nepali-calendar'],
      ['🪪','Passport Photo','Nepal / DV / Australia sizes','tools/passport-photo'],
      ['🤖','AI Assistant','Free, runs on your device','tools/ai-assistant']];
      var sec=document.createElement('section');sec.setAttribute('aria-label','Featured tools');
      sec.innerHTML='<h2 class="section-title">Featured tools</h2><div class="featured-shelf">'+feat.map(function(f){
        return '<a class="featured-card" href="'+f[3]+'"><span aria-hidden="true" style="font-size:1.6rem">'+f[0]+'</span><b>'+f[1]+'</b><span>'+f[2]+'</span></a>';}).join('')+'</div>';
      host.insertBefore(sec,host.firstChild);
    }
  }
 });
})();

/* improve1: accessibility + robustness for existing tools */
(function(){
 function labelFor(el){
  if(el.getAttribute('aria-label')||el.getAttribute('aria-labelledby'))return;
  var id=el.id,lab=id&&document.querySelector('label[for="'+id+'"]');
  var wrap=el.closest&&el.closest('label');
  var txt=(lab&&lab.textContent)||(wrap&&wrap.textContent)||el.placeholder||el.title||el.name||id;
  if(txt)el.setAttribute('aria-label',String(txt).replace(/\s+/g,' ').trim().slice(0,120));
 }
 function polish(root){
  (root||document).querySelectorAll('input,select,textarea').forEach(labelFor);
  (root||document).querySelectorAll('.status,.error,[id$="-status"],[id$="Status"]').forEach(function(el){
   if(!el.getAttribute('role'))el.setAttribute('role','status');
   el.setAttribute('aria-live','polite');
  });
  (root||document).querySelectorAll('a[target="_blank"]').forEach(function(a){
   var rel=(a.getAttribute('rel')||'').split(/\s+/);
   ['noopener','noreferrer'].forEach(function(r){if(rel.indexOf(r)<0)rel.push(r);});
   a.setAttribute('rel',rel.join(' ').trim());
  });
  (root||document).querySelectorAll('img').forEach(function(im){
   if(!im.hasAttribute('alt'))im.setAttribute('alt','');
   im.loading=im.loading||'lazy';im.decoding='async';
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){polish();});
 else polish();
 if('MutationObserver' in window){
  var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(function(){polish();},300);})
   .observe(document.documentElement,{childList:true,subtree:true});
 }
 /* Clipboard fallback (older Safari / insecure contexts) */
 var origCopy=window.copyText;
 window.copyText=async function(text,btn){
  try{await origCopy(text,btn);}
  catch(e){
   var ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';
   document.body.appendChild(ta);ta.select();
   try{document.execCommand('copy');if(window.toast)window.toast('Copied ✓');}
   catch(e2){if(window.toast)window.toast('Copy failed — select and copy manually');}
   ta.remove();
  }
 };
})();

/* ===== Professional improvement pro1 ===== */
(function(){
 // Accessible names for file inputs + drop zones keyboard activation
 document.querySelectorAll('input[type=file]').forEach(function(inp){
   if(!inp.getAttribute('aria-label')&&!inp.id) inp.setAttribute('aria-label','Choose file');
 });
 document.querySelectorAll('.drop').forEach(function(d){
   if(!d.hasAttribute('tabindex')) d.setAttribute('tabindex','0');
   if(!d.getAttribute('role')) d.setAttribute('role','button');
   d.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){var inp=d.querySelector('input[type=file]')||document.querySelector('input[type=file]');if(inp){e.preventDefault();inp.click();}}});
 });
 // Global error surface: never blank, offer recovery hint
 window.addEventListener('error',function(e){
   if(window.toast && e && e.message && !/ResizeObserver|Script error/.test(e.message)) window.toast('Something went wrong — check your input and try again.');
 });
 // Homepage search: announce result count politely
 var search=document.getElementById('search');
 if(search){
   var live=document.createElement('p');live.className='small';live.setAttribute('aria-live','polite');live.id='search-count';
   search.insertAdjacentElement('afterend',live);
   var announce=function(){
     var q=search.value.trim(); if(!q){live.textContent='';return;}
     var visible=[].filter.call(document.querySelectorAll('.tool-card'),function(c){return c.offsetParent!==null;}).length;
     live.textContent=visible?visible+' tool'+(visible===1?'':'s')+' found':'No tools found — try PDF, photo or date.';
   };
   search.addEventListener('input',function(){setTimeout(announce,60);});
 }
})();

/* comp1: spotlight + stagger index + nav aria-current (layout unchanged) */
(function(){
 var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.querySelectorAll('.tool-card,.mint-bento button,.panel').forEach(function(el,i){
   if(i<12)el.style.setProperty('--i',i%6);});
 if(!reduced&&window.matchMedia&&matchMedia('(hover:hover)').matches){
  var raf=0;
  document.addEventListener('pointermove',function(e){
   var el=e.target.closest&&e.target.closest('.tool-card,.mint-bento button');
   if(!el||raf)return;
   raf=requestAnimationFrame(function(){raf=0;var r=el.getBoundingClientRect();
    el.style.setProperty('--spot-x',((e.clientX-r.left)/r.width*100)+'%');
    el.style.setProperty('--spot-y',((e.clientY-r.top)/r.height*100)+'%');});
  },{passive:true});
 }
 document.querySelectorAll('.bottom-nav a').forEach(function(a){
  try{if(new URL(a.href).pathname===location.pathname){a.classList.add('active');a.setAttribute('aria-current','page');}}catch(e){}
 });
})();
