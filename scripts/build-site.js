'use strict';
// Składa do jednego katalogu to, co trafia na GitHub Pages: pliki strony i strony s/<słowo>/.
// Testy, skrypty i README zostają w repozytorium. Nowy plik strony dopisz do FILES.
// Użycie: node scripts/build-site.js [katalog wyjściowy, domyślnie _site]
const fs=require('node:fs'),path=require('node:path');
const share=require('./build-share-pages.js');
const ROOT=path.join(__dirname,'..');
const FILES=['index.html','braki.html','style.css','theme.js','words.js','slug.js','progress.js','app.js','sw.js',
 'manifest.webmanifest','favicon.svg','koziolki.svg','wielkopolska-outline.svg','.nojekyll',
 'assets','licenses','regional-art-credits.txt'];

function build(outDir){
 fs.rmSync(outDir,{recursive:true,force:true});
 for(const f of FILES)fs.cpSync(path.join(ROOT,f),path.join(outDir,f),{recursive:true});
 return share.build(path.join(outDir,'s'));
}

if(require.main===module){
 const out=path.resolve(process.argv[2]||path.join(ROOT,'_site'));
 console.log(`Zapisano stronę i ${build(out)} stron słów w ${out}`);
}
module.exports={build,FILES};
