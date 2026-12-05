'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {loadApp}=require('./helpers');

// Odpowiada na jedno słowo (id 5) w kierunku gwara → polski.
function answer(app,ok){
 app.run(`mode='quiz';direction='gp';set='all';start([WORDS[5]]);record(${ok},'x')`);
 return app.get(`{returns:current().returns??null,attempt:saved.attempts['5-gp'],due:isDue(WORDS[5])}`);
}
const midnight=(app,days)=>app.get(`dayStart(${days})`);

test('pomyłka wraca od razu, a dobre odpowiedzi po 1, 3, 7 i 21 dniach',()=>{
 const app=loadApp();
 assert.equal(answer(app,false).due,true);
 for(const days of [1,3,7,21]){
  const r=answer(app,true);
  assert.equal(r.due,false);
  assert.equal(r.attempt.due,midnight(app,days),`powinno wrócić za ${days} dni`);
  app.day(days);
  assert.equal(app.get('isDue(WORDS[5])'),true,`po ${days} dniach słowo czeka na powtórkę`);
 }
 const last=answer(app,true);
 assert.equal(last.returns,'never');
 app.day(365);
 assert.equal(app.get('isDue(WORDS[5])'),false,'opanowane słowo nie wraca');
});

test('dobra odpowiedź przed terminem nie przesuwa powtórki, pomyłka zaczyna od nowa',()=>{
 const app=loadApp();
 answer(app,false);answer(app,true);
 const planned=app.get(`saved.attempts['5-gp']`);
 assert.deepEqual(answer(app,true).attempt.due,planned.due);
 app.day(1);answer(app,true);
 const wrong=answer(app,false);
 assert.equal(wrong.attempt.box,0);
 assert.equal(wrong.due,true);
});

test('harmonogram przetrwa przeładowanie, a stary zapis pomyłek trafia do powtórek',()=>{
 const store={};
 const first=loadApp({store});
 answer(first,false);answer(first,true);
 const again=loadApp({store,clock:first.clock});
 assert.equal(again.get(`saved.attempts['5-gp'].box`),1);
 const key=Object.keys(store).find(k=>k.startsWith('godomy-static-v1'));
 store[key]=JSON.stringify({favorites:[],history:[],roundsTotal:0,attempts:{'7-gp':{total:2,correct:1,last:false},'8-pg':{total:1,correct:1,last:true}}});
 const legacy=loadApp({store});
 assert.equal(legacy.get('isDue(WORDS[7])'),true);
 assert.equal(legacy.get('isDue(WORDS[8])'),false);
});

test('powtórka pyta w kierunku, w którym była pomyłka',()=>{
 for(const mode of ['quiz','flash'])for(const missed of [['gp'],['pg'],['gp','pg']])for(const direction of ['gp','pg','mix']){
  const app=loadApp();
  app.run(`mode='${mode}';saved.attempts={};for(const id of [5,11,40])for(const d of ${JSON.stringify(missed)})saved.attempts[id+'-'+d]={total:1,correct:0,last:false,box:0,due:0};set='review';direction='${direction}'`);
  const rounds=app.run(`(()=>{let rounds=0;while(WORDS.some(isDue)&&rounds<6){start();while(!session.finished){record(true,'x');if(mode!=='flash')next();}rounds++;}return WORDS.some(isDue)?-1:rounds})()`);
  assert.ok(rounds>0&&rounds<=missed.length,`${mode}, pomyłki ${missed}, wybrany kierunek ${direction}: ${rounds}`);
 }
});

test('„Powtórz pomyłki” po rundzie w obie strony czyści wszystkie pomyłki',()=>{
 const app=loadApp();
 const leftovers=app.run(`(()=>{set='all';mode='quiz';direction='mix';let stuck=0;for(let i=0;i<30;i++){saved.attempts={};start();while(!session.finished){record(false,'x');next();}start([...new Map(session.missed.map(w=>[w.id,w])).values()]);while(!session.finished){record(true,'x');next();}if(WORDS.some(isDue))stuck++;}return stuck})()`);
 assert.equal(leftovers,0);
});
