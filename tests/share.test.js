'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {loadApp}=require('./helpers');
const {wordSlugs}=require('../slug.js');
const {build}=require('../scripts/build-share-pages.js');

test('każde słowo ma unikalny adres z samych małych liter, cyfr i myślników',()=>{
 const words=loadApp().get('WORDS'),slugs=wordSlugs(words);
 assert.equal(new Set(slugs.values()).size,words.length);
 for(const s of slugs.values())assert.match(s,/^[a-z0-9]+(-[a-z0-9]+)*$/);
 // Udostępnione linki muszą działać dalej: te adresy nie mogą się zmienić.
 const by=d=>slugs.get(words.find(w=>w.d===d).id);
 assert.equal(by('wuchta'),'wuchta');
 assert.equal(by('łeb'),'leb');
 assert.equal(by('szneka z glancem'),'szneka-z-glancem');
});

test('strony do udostępniania mają podgląd linku i prowadzą do słowa',()=>{
 const out=fs.mkdtempSync(path.join(os.tmpdir(),'godomy-share-'));
 try{
  assert.ok(build(out)>2000);
  const html=fs.readFileSync(path.join(out,'wuchta','index.html'),'utf8');
  assert.match(html,/<meta property="og:title" content="„wuchta” po wielkopolsku">/);
  assert.match(html,/og:description" content="wuchta — duża ilość, mnóstwo\./);
  assert.match(html,/og:image" content="https:\/\/up2jj\.github\.io\/godomy\/assets\/og-image\.png"/);
  assert.match(html,/<h1>wuchta<\/h1>\s*<p class="meaning">duża ilość, mnóstwo<\/p>/);
  assert.match(html,/<a class="primary" href="\.\.\/\.\.\/#slowo\/wuchta">/);
  assert.match(html,/<link rel="canonical" href="https:\/\/up2jj\.github\.io\/godomy\/s\/wuchta\/">/);
  // Bez automatycznego przekierowania: inaczej wyszukiwarki pomijają treść hasła.
  assert.doesNotMatch(html,/http-equiv="refresh"|location\.replace/);
  const ld=JSON.parse(/<script type="application\/ld\+json">(.*?)<\/script>/.exec(html)[1]);
  assert.equal(ld['@type'],'DefinedTerm');assert.equal(ld.name,'wuchta');
  // Sąsiednie hasła i spis prowadzą do istniejących stron.
  for(const m of html.matchAll(/href="\.\.\/([a-z0-9-]+)\/"/g))assert.ok(fs.existsSync(path.join(out,m[1],'index.html')),m[1]);
  const index=fs.readFileSync(path.join(out,'index.html'),'utf8');
  assert.match(index,/<li><a href="wuchta\/">wuchta<\/a> — duża ilość, mnóstwo<\/li>/);
  assert.equal([...index.matchAll(/<li><a href="/g)].length,build(out));
  const tricky=fs.readFileSync(path.join(out,'tej-ojciec-szklorz-matka-szklanka','index.html'),'utf8');
  assert.doesNotMatch(tricky,/content="[^"]*"[^ >]*"/,'cudzysłowy w treści muszą być zakodowane');
 }finally{fs.rmSync(out,{recursive:true,force:true});}
});

test('link #slowo/… otwiera słownik z wyróżnionym słowem',()=>{
 const app=loadApp();
 app.run(`window.location.hash='#slowo/szneka-z-glancem';openFromHash()`);
 assert.equal(app.run('view'),'dictionary');
 assert.equal(app.run('query'),'szneka z glancem');
 assert.match(app.main.innerHTML,/class="dict-entry highlight" data-entry="\d+"><div><h3>szneka z glancem<\/h3>/);
 app.run(`window.location.hash='#slowo/nie-ma-takiego';openFromHash()`);
 assert.equal(app.run('query'),'nie ma takiego');
 assert.equal(app.run('highlighted'),null);
});
