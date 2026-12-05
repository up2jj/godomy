'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {loadApp}=require('./helpers');

test('każde pytanie ma 4 różne odpowiedzi i żadna błędna nie znaczy tego samego',()=>{
 const app=loadApp();
 const problems=app.get(`(()=>{const out=[];for(const d of ['gp','pg']){direction=d;for(const w of WORDS){const q=makeQuestion(w);
  if(q.options.length!==4||new Set(q.options.map(norm)).size!==4)out.push(w.d+': '+q.options.join(' | '));
  for(const o of q.options)if(o!==q.answer){const v=WORDS.find(x=>(d==='gp'?x.p:x.d)===o);if(sameMeaning(w,v))out.push(w.d+' ~ '+o);}}}return out})()`);
 assert.deepEqual(problems.slice(0,10),[]);
});

test('odpowiedzi nie da się zgadnąć po podobieństwie do pytania',()=>{
 const app=loadApp();
 for(const d of ['gp','pg']){
  const rate=app.run(`(()=>{direction='${d}';let hit=0,n=0;for(let i=0;i<WORDS.length;i+=3){const w=WORDS[i],q=makeQuestion(w),prompt=q.d==='gp'?w.d:w.p;
   const best=Math.max(...q.options.map(o=>similarity(prompt,o)));const top=q.options.filter(o=>similarity(prompt,o)===best);hit+=top.includes(q.answer)/top.length;n++;}return hit/n})()`);
  assert.ok(rate<0.35,`${d}: wybór najbardziej podobnej odpowiedzi trafia w ${Math.round(rate*100)}%`);
 }
});

test('zwykła runda trzyma się wybranego kierunku',()=>{
 const app=loadApp();
 for(const d of ['gp','pg'])assert.equal(app.run(`direction='${d}';set='all';start();session.questions.every(q=>q.d==='${d}')`),true);
});
