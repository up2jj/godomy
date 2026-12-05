'use strict';
// Only local browser storage; this module makes no network requests.
window.GodomyProgress=(()=>{
 const KEY='godomy-static-v1:'+new URL('.',window.location.href).pathname;
 const clone=value=>JSON.parse(JSON.stringify(value));
 const empty=()=>({favorites:[],attempts:{},history:[],roundsTotal:0});
 let available=true,state=empty();
 function normalize(value){
  const out=empty();if(!value||typeof value!=='object')return out;
  out.favorites=[...new Set((Array.isArray(value.favorites)?value.favorites:[]).filter(id=>Number.isInteger(id)&&id>=0&&id<WORDS.length))];
  for(const [key,a] of Object.entries(value.attempts||{})){
   const match=/^(\d+)-(gp|pg)$/.exec(key);
   if(!match||Number(match[1])>=WORDS.length||!a||!Number.isSafeInteger(a.total)||a.total<1||!Number.isSafeInteger(a.correct)||a.correct<0||a.correct>a.total)continue;
   out.attempts[key]={total:a.total,correct:a.correct,last:a.last===true};
   if(Number.isInteger(a.box)&&a.box>=0&&a.box<=10)out.attempts[key].box=a.box;
   if(Number.isFinite(a.due))out.attempts[key].due=a.due;
   else if(a.last===false&&a.box===undefined){out.attempts[key].box=0;out.attempts[key].due=0;} // dawny zapis: pomyłka czeka na powtórkę
  }
  out.history=(Array.isArray(value.history)?value.history:[]).filter(h=>h&&['quiz','flash','type'].includes(h.mode)&&['gp','pg','mix'].includes(h.direction)&&Number.isInteger(h.total)&&h.total>=1&&h.total<=10&&Number.isInteger(h.correct)&&h.correct>=0&&h.correct<=h.total&&Number.isFinite(Date.parse(h.date))).slice(0,50).map(h=>({id:typeof h.id==='string'?h.id:crypto.randomUUID(),mode:h.mode,direction:h.direction,total:h.total,correct:h.correct,date:h.date}));
  out.roundsTotal=Math.max(out.history.length,Number.isSafeInteger(value.roundsTotal)&&value.roundsTotal>=0?value.roundsTotal:0);
  return out;
 }
 function note(){return available?'Postęp i ulubione zapisują się w tej przeglądarce. Usunięcie jej danych usuwa zapis.':'Zapis w przeglądarce jest niedostępny. Postęp zostaje tylko na czas tej wizyty.';}
 function status(){
  const noteElement=document.querySelector('.local-note');
  if(noteElement){noteElement.textContent=available?'Postęp zapisany w tej przeglądarce':'Zapis lokalny niedostępny';noteElement.title=note();}
 }
 try{
  const probe=KEY+':probe';localStorage.setItem(probe,'1');localStorage.removeItem(probe);
  const raw=localStorage.getItem(KEY);if(raw){try{state=normalize(JSON.parse(raw));}catch{state=empty();}}
 }catch{available=false;}
 function save(next){state=normalize(next);try{localStorage.setItem(KEY,JSON.stringify(state));available=true;}catch{available=false;}status();return available;}
 function reset(){
  const next={...empty(),favorites:[...state.favorites]};
  try{localStorage.setItem(KEY,JSON.stringify(next));}catch{available=false;status();throw new Error('Nie udało się wyczyścić zapisu w przeglądarce. Sprawdź jej ustawienia i spróbuj ponownie.');}
  state=next;available=true;status();return clone(state);
 }
 return {load(){status();return clone(state);},save,reset,note};
})();
