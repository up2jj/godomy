'use strict';
// Tworzy s/<slug>/index.html dla każdego słowa: podgląd linku w komunikatorach (Open Graph)
// i natychmiastowe przejście do słowa w aplikacji. Uruchamiany przy publikacji; wynik nie trafia do gita.
// Użycie: node scripts/build-share-pages.js [katalog wyjściowy, domyślnie s]
const fs=require('node:fs'),path=require('node:path');
const {wordSlugs}=require('../slug.js');
const ROOT=path.join(__dirname,'..');
const SITE='https://up2jj.github.io/godomy/';
const WORDS=new Function(fs.readFileSync(path.join(ROOT,'words.js'),'utf8')+';return WORDS')();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function page(w,slug){
 const target=`../../#slowo/${slug}`,url=`${SITE}s/${slug}/`;
 const title=`„${w.d}” po wielkopolsku`,description=`${w.d} — ${w.p}. Poznaj więcej słów gwary wielkopolskiej w Godomy!`;
 return `<!doctype html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} — Godomy!</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(url)}">
<meta property="og:type" content="website"><meta property="og:locale" content="pl_PL"><meta property="og:site_name" content="Godomy!">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${SITE}assets/og-image.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta http-equiv="refresh" content="0;url=${esc(target)}">
<script>location.replace(${JSON.stringify(target)});</script>
</head><body><p><a href="${esc(target)}">${esc(w.d)} — ${esc(w.p)}</a></p></body></html>
`;
}

function build(outDir){
 const slugs=wordSlugs(WORDS);
 fs.rmSync(outDir,{recursive:true,force:true});
 for(const w of WORDS){
  const slug=slugs.get(w.id),dir=path.join(outDir,slug);
  fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,'index.html'),page(w,slug));
 }
 return WORDS.length;
}

if(require.main===module){
 const out=path.resolve(process.argv[2]||path.join(ROOT,'s'));
 console.log(`Zapisano ${build(out)} stron w ${out}`);
}
module.exports={build,page};
