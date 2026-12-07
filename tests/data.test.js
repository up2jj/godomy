'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {ROOT,read,loadApp}=require('./helpers');

test('słowa mają unikalne, stałe identyfikatory i komplet pól',()=>{
 const words=loadApp().get('WORDS');
 assert.ok(words.length>2000);
 assert.equal(new Set(words.map(w=>w.id)).size,words.length,'powtórzone id');
 for(const w of words){
  assert.ok(Number.isInteger(w.id)&&w.id>=0,`id ${w.id}`);
  assert.ok(w.d.trim()&&w.p.trim(),`puste hasło ${w.id}`);
  assert.ok(w.answers.length&&w.answers.every(a=>a.trim()),`brak odpowiedzi ${w.id}`);
 }
});

test('lista plików offline w sw.js zgadza się z plikami strony',()=>{
 // sw.js uruchamiamy w atrapie service workera i bierzemy jego prawdziwą listę plików.
 const sandbox={URL,self:{registration:{scope:'https://example.test/godomy/'},addEventListener(){}}};
 vm.createContext(sandbox);vm.runInContext(read('sw.js'),sandbox);
 const files=vm.runInContext('FILES',sandbox);
 for(const f of files.filter(f=>f!=='./'))assert.ok(fs.existsSync(path.join(ROOT,f)),`sw.js wymienia brakujący plik ${f}`);
 // Wszystko, czego strona używa lokalnie, musi być dostępne offline.
 const used=new Set();
 for(const page of ['index.html','braki.html']){
  for(const m of read(page).matchAll(/(?:src|href)="([^"#:]+)"/g))used.add(m[1]);
 }
 for(const m of read('style.css').matchAll(/url\(([^)"':]+)\)/g))used.add(m[1]);
 for(const f of used){
  if(f==='assets/icons/apple-touch-icon.png')continue; // iOS pobiera ją przy instalacji, nie przy nauce
  if(f==='s/')continue; // spis słów powstaje przy publikacji i działa tylko z siecią
  assert.ok(files.includes(f),`plik ${f} jest używany, ale nie ma go na liście offline w sw.js`);
 }
});

test('manifest jest poprawny, a ikony istnieją',()=>{
 const manifest=JSON.parse(read('manifest.webmanifest'));
 assert.equal(manifest.start_url,'./');
 assert.ok(manifest.icons.some(i=>i.purpose==='maskable'));
 for(const i of manifest.icons)assert.ok(fs.existsSync(path.join(ROOT,i.src)),i.src);
});
