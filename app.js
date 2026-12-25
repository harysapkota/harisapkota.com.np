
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
