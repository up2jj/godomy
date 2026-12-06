'use strict';
// Uruchamia skrypty strony w Node, bez przeglądarki: DOM jest atrapą, a localStorage i zegar są pod kontrolą testu.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const ROOT=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(ROOT,f),'utf8');

function element(){
 return new Proxy(function(){},{
  get:(target,key)=>key===Symbol.toPrimitive?()=>'':key in target?target[key]:element(),
  set:(target,key,value)=>{target[key]=value;return true;},
  apply:()=>element(),
 });
}

// clock: {now} w milisekundach; store: wspólny obiekt, żeby „przeładować” stronę z tym samym zapisem.
function loadApp({store={},clock={now:new Date(2026,11,5,20,30).getTime()}}={}){
 const RealDate=Date;
 class FakeDate extends RealDate{constructor(...args){args.length?super(...args):super(clock.now);}static now(){return clock.now;}}
 const main={innerHTML:''};
 const context={
  Date:FakeDate,URL,console,performance,crypto:require('node:crypto').webcrypto,
  document:{querySelector:q=>q==='#main'?main:q==='dialog[open]'?null:element(),querySelectorAll:()=>[],addEventListener(){}},
  localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=String(v);},removeItem:k=>{delete store[k];}},
  location:{href:'https://example.test/godomy/',pathname:'/godomy/',search:'',hash:''},history:{replaceState(){}},scrollTo(){},addEventListener(){},
 };
 context.window=context;
 vm.createContext(context);
 for(const file of ['words.js','slug.js','progress.js','app.js'])vm.runInContext(read(file),context,{filename:file});
 const run=code=>vm.runInContext(code,context);
 return {run,main,store,clock,
  // Wartości z kontekstu strony przenosimy przez JSON, żeby assert.deepStrictEqual porównywał zwykłe obiekty.
  get:code=>JSON.parse(run(`JSON.stringify(${code})`)),
  day(n){clock.now+=n*864e5;},
 };
}

module.exports={ROOT,read,loadApp};
