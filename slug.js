'use strict';
// Adresy słów do udostępniania: s/<slug>/ i #slowo/<slug>. Slug to hasło bez polskich znaków,
// a przy powtórce dostaje id słowa. Nie zmieniaj tej funkcji, bo udostępnione linki przestaną działać.
function wordSlugs(words){
 const slugs=new Map(),used=new Set();
 for(const w of [...words].sort((a,b)=>a.id-b.id)){
  let slug=w.d.toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||'slowo';
  if(used.has(slug))slug+='-'+w.id;
  used.add(slug);slugs.set(w.id,slug);
 }
 return slugs;
}
if(typeof module!=='undefined')module.exports={wordSlugs};
