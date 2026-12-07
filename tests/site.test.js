'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),vm=require('node:vm');
const {build}=require('../scripts/build-site.js');

test('publikowany katalog ma wszystko, czego strona używa, i nic poza tym',()=>{
 const out=fs.mkdtempSync(path.join(os.tmpdir(),'godomy-site-'));
 try{
  build(out);
  const read=f=>fs.readFileSync(path.join(out,f),'utf8');
  const has=f=>fs.existsSync(path.join(out,f));
  const used=new Set(['assets/og-image.png','s/wuchta/index.html']);
  for(const page of ['index.html','braki.html'])for(const m of read(page).matchAll(/(?:src|href)="([^"#:]+)"/g))used.add(m[1]);
  for(const m of read('style.css').matchAll(/url\(['"]?([^)"':]+)['"]?\)/g))used.add(m[1]);
  for(const i of JSON.parse(read('manifest.webmanifest')).icons)used.add(i.src);
  const sandbox={URL,self:{registration:{scope:'https://example.test/godomy/'},addEventListener(){}}};
  vm.createContext(sandbox);vm.runInContext(read('sw.js'),sandbox);
  for(const f of vm.runInContext('FILES',sandbox))if(f!=='./')used.add(f);
  const sitemap=read('sitemap.xml');
  assert.match(sitemap,/<loc>https:\/\/up2jj\.github\.io\/godomy\/s\/wuchta\/<\/loc>/);
  for(const m of sitemap.matchAll(/<loc>https:\/\/up2jj\.github\.io\/godomy\/([^<]*)<\/loc>/g))assert.ok(has(m[1]+'index.html'),`sitemap.xml wskazuje brakującą stronę ${m[1]}`);
  for(const f of used)assert.ok(has(f),`brak ${f} w publikowanym katalogu (dopisz go do FILES w scripts/build-site.js)`);
  for(const f of ['tests','scripts','README.md','.github','.gitignore'])assert.ok(!has(f),`${f} nie powinien być publikowany`);
 }finally{fs.rmSync(out,{recursive:true,force:true});}
});
