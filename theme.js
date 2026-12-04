'use strict';
(()=>{
 const KEY='godomy-theme:'+new URL('.',window.location.href).pathname,root=document.documentElement;
 const system=window.matchMedia('(prefers-color-scheme: dark)');
 const valid=value=>value==='light'||value==='dark';
 function stored(){try{const value=localStorage.getItem(KEY);return valid(value)?value:null;}catch{return null;}}
 let choice=stored();
 function apply(){
  const dark=choice?choice==='dark':system.matches;
  root.dataset.theme=dark?'dark':'light';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#171c18':'#f7f5ef');
  document.querySelectorAll('[data-theme-toggle]').forEach(button=>{
   const label=dark?'Włącz tryb jasny':'Włącz tryb ciemny';
   button.setAttribute('aria-label',label);button.setAttribute('title',label);button.setAttribute('aria-pressed',String(dark));
   button.querySelector('.theme-icon').textContent=dark?'☀':'☾';
   button.querySelector('.theme-label').textContent=dark?'Tryb jasny':'Tryb ciemny';
  });
 }
 apply();
 function ready(){apply();document.querySelectorAll('[data-theme-toggle]').forEach(button=>button.addEventListener('click',()=>{
  choice=root.dataset.theme==='dark'?'light':'dark';
  try{localStorage.setItem(KEY,choice);}catch{}
  apply();
 }));}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
 system.addEventListener('change',()=>{if(!choice)apply();});
 window.addEventListener('storage',event=>{if(event.key===KEY||event.key===null){choice=stored();apply();}});
})();
