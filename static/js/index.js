// Local-only behavior; the page remains readable with JavaScript disabled.
'use strict';
const tabSets=document.querySelectorAll('[data-tabs]');
tabSets.forEach(set=>{
 const buttons=[...set.querySelectorAll('[role="tab"]')];
 const panels=buttons.map(b=>document.getElementById(b.getAttribute('aria-controls')));
 function activate(index,focus=false){
  buttons.forEach((b,i)=>{const on=i===index;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;panels[i].hidden=!on;if(!on)panels[i].querySelectorAll('video').forEach(v=>v.pause());});
  if(focus)buttons[index].focus();
 }
 buttons.forEach((b,i)=>{b.addEventListener('click',()=>activate(i));b.addEventListener('keydown',ev=>{let next=i;if(ev.key==='ArrowRight')next=(i+1)%buttons.length;else if(ev.key==='ArrowLeft')next=(i-1+buttons.length)%buttons.length;else if(ev.key==='Home')next=0;else if(ev.key==='End')next=buttons.length-1;else return;ev.preventDefault();activate(next,true);});});
 activate(0);
});
document.querySelectorAll('[data-group-controls]').forEach(controls=>{
 const panel=controls.closest('.comparison-panel');const videos=[...panel.querySelectorAll('video')];const status=controls.querySelector('[role="status"]');
 const play=controls.querySelector('[data-play]');const pause=controls.querySelector('[data-pause]');const reset=controls.querySelector('[data-reset]');
 const tell=t=>{status.textContent=t};
 play.addEventListener('click',async()=>{videos.forEach(v=>{v.pause();v.currentTime=0});const results=await Promise.allSettled(videos.map(v=>v.play()));tell(results.every(r=>r.status==='fulfilled')?'Playing from the start.':'Use the individual player controls to play this clip.');});
 pause.addEventListener('click',()=>{videos.forEach(v=>v.pause());tell('All videos paused.');});
 reset.addEventListener('click',()=>{videos.forEach(v=>{v.pause();v.currentTime=0});tell('All videos reset to the start.');});
});
document.querySelectorAll('[data-copy]').forEach(button=>{
 button.addEventListener('click',async()=>{const text=document.getElementById(button.dataset.copy).textContent;const status=document.getElementById('copy-status');
 try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(text);else{const input=document.createElement('textarea');input.value=text;input.style.position='fixed';input.style.opacity='0';document.body.appendChild(input);input.select();const ok=document.execCommand('copy');input.remove();if(!ok)throw new Error('copy');}button.textContent='Copied';status.textContent='Citation copied to clipboard.';setTimeout(()=>button.textContent='Copy BibTeX',2200);}catch{status.textContent='Select and copy the citation below.';const range=document.createRange();range.selectNodeContents(document.getElementById(button.dataset.copy));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);}
 });
});
const topButton=document.querySelector('.top-button');
if(topButton){const update=()=>topButton.hidden=window.scrollY<650;window.addEventListener('scroll',update,{passive:true});update();topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));}
// Pause off-screen playback to avoid simultaneous audio and unnecessary decoding.
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(!entry.isIntersecting)entry.target.pause();});},{threshold:0});document.querySelectorAll('video').forEach(v=>observer.observe(v));}

// Empty resource URLs stay blank until the project links are supplied.
document.querySelectorAll("[data-empty-link]").forEach(link=>link.addEventListener("click",event=>event.preventDefault()));
