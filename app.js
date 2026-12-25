const __swUrl=(function(){try{return new URL('sw.js',document.currentScript.src).href;}catch(e){return '/sw.js';}})();

(function(){const s=localStorage.getItem('theme');if(s)document.documentElement.dataset.theme=s;
document.addEventListener('DOMContentLoaded',()=>{const b=document.querySelector('[data-theme-toggle]');
if(b){const sync=()=>b.textContent=document.documentElement.dataset.theme==='dark'?'☀ Light':'☾ Dark';sync();
b.addEventListener('click',()=>{const n=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=n;localStorage.setItem('theme',n);sync();});}});})();
window.downloadBlob=(blob,name)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);};
window.fmtBytes=n=>n<1024?n+' B':n<1048576?(n/1024).toFixed(1)+' KB':(n/1048576).toFixed(2)+' MB';
window.setupDrop=(el,input,onFiles)=>{el.addEventListener('click',()=>input.click());
['dragover','dragenter'].forEach(e=>el.addEventListener(e,ev=>{ev.preventDefault();el.classList.add('drag')}));
['dragleave','drop'].forEach(e=>el.addEventListener(e,ev=>{ev.preventDefault();el.classList.remove('drag')}));
el.addEventListener('drop',ev=>onFiles([...ev.dataTransfer.files]));input.addEventListener('change',()=>onFiles([...input.files]));};
window.copyText=async(t,btn)=>{await navigator.clipboard.writeText(t);if(btn){const o=btn.textContent;btn.textContent='Copied!';setTimeout(()=>btn.textContent=o,1600);}};

document.addEventListener('DOMContentLoaded',()=>{
 const bar=document.createElement('div');bar.id='scroll-progress';document.body.appendChild(bar);
 const onScroll=()=>{const h=document.documentElement;const max=h.scrollHeight-h.clientHeight;bar.style.width=(max>0?(h.scrollTop/max)*100:0)+'%';
  document.querySelectorAll('.orb').forEach((o,i)=>{o.style.transform=`translateY(${h.scrollTop*(0.08+i*0.05)}px)`;});};
 addEventListener('scroll',onScroll,{passive:true});onScroll();
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
 document.querySelectorAll('.reveal,.panel').forEach(el=>{el.classList.add('reveal');io.observe(el);});
});

if ('serviceWorker' in navigator && window.isSecureContext) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(__swUrl).catch(() => {});
  });
}
