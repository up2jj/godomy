'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {loadApp}=require('./helpers');

test('odmiana liczebników',()=>{
 const app=loadApp();
 const words=[0,1,2,4,5,12,14,22,25,102,112].map(n=>n+' '+app.run(`plural(${n},'hasło','hasła','haseł')`));
 assert.deepEqual(words,['0 haseł','1 hasło','2 hasła','4 hasła','5 haseł','12 haseł','14 haseł','22 hasła','25 haseł','102 hasła','112 haseł']);
});

test('wyszukiwanie stawia dokładne trafienie na początku',()=>{
 const app=loadApp();
 for(const q of ['ino','tej','pyra'])assert.equal(app.run(`query=${JSON.stringify(q)};filteredWords()[0].d`),q);
 assert.equal(app.run(`query='głowa';filteredWords().length>5`),true);
});

test('ustawienia ćwiczeń są zapamiętane, a błędne lub puste wracają do domyślnych',()=>{
 const store={};
 const app=loadApp({store});
 app.run(`mode='flash';direction='mix';set='basic';start()`);
 assert.deepEqual(loadApp({store}).get('{mode,direction,set}'),{mode:'flash',direction:'mix',set:'basic'});
 const key=Object.keys(store).find(k=>k.startsWith('godomy-settings'));
 store[key]='{"mode":"type","direction":5,"set":"review"}';
 assert.deepEqual(loadApp({store}).get('{mode,direction,set}'),{mode:'quiz',direction:'gp',set:'all'});
 store[key]='{zepsute';
 assert.deepEqual(loadApp({store}).get('{mode,direction,set}'),{mode:'quiz',direction:'gp',set:'all'});
});

test('baner jest tylko dla nowych osób',()=>{
 const store={};
 const app=loadApp({store});
 app.run(`view='learn';render()`);
 assert.match(app.main.innerHTML,/class="hero"/);
 app.run(`while(!session.finished){record(true,'x');next();}start()`);
 assert.doesNotMatch(app.main.innerHTML,/class="hero"/);
 const back=loadApp({store});back.run(`view='learn';render()`);
 assert.doesNotMatch(back.main.innerHTML,/class="hero"/);
});

test('zgłoszenie słowa wpisuje szukane słowo do formularza',()=>{
 const app=loadApp();
 const html=app.run(`reportLink('pyra & "x"')`);
 assert.match(html,/entry\.379527625=pyra%20%26%20%22x%22/);
 assert.doesNotMatch(html,/"x"/,'cudzysłów musi być zakodowany');
});

test('zepsuty zapis postępu nie psuje strony',()=>{
 for(const raw of ['{zepsute','null','[]','{"attempts":{"abc":1,"5-gp":{"total":-1}},"history":[{"mode":"x"}],"favorites":["a",-1,99999]}']){
  const store={'godomy-static-v1:/godomy/':raw};
  assert.deepEqual(loadApp({store}).get('{a:saved.attempts,f:saved.favorites,h:saved.history}'),{a:{},f:[],h:[]},raw);
 }
});
