'use strict';
// Tworzy s/<slug>/index.html dla każdego słowa i spis s/index.html. Strona słowa pokazuje hasło i znaczenie
// (wyszukiwarki ją indeksują, komunikatory robią z niej podgląd linku) i prowadzi do ćwiczeń w aplikacji.
// Uruchamiany przy publikacji; wynik nie trafia do gita.
// Użycie: node scripts/build-share-pages.js [katalog wyjściowy, domyślnie s]
const fs=require('node:fs'),path=require('node:path');
const {wordSlugs}=require('../slug.js');
const ROOT=path.join(__dirname,'..');
const SITE='https://up2jj.github.io/godomy/';
const WORDS=new Function(fs.readFileSync(path.join(ROOT,'words.js'),'utf8')+';return WORDS')();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const json=o=>JSON.stringify(o).replace(/</g,'\\u003c');
const letterOf=w=>w.d.charAt(0).toLocaleUpperCase('pl');
const sorted=()=>[...WORDS].sort((a,b)=>a.d.localeCompare(b.d,'pl'));

const STYLE=`<style>body{max-width:760px;margin:auto;padding:40px 24px}body>main{padding:0;max-width:none;margin:0}section li a{font-weight:700}header{display:flex;justify-content:space-between;align-items:center;gap:20px;margin-bottom:60px}h1{font-size:clamp(38px,8vw,64px);overflow-wrap:anywhere}.meaning{font-size:clamp(20px,4vw,26px);line-height:1.5;margin:18px 0 34px}nav.near{display:flex;justify-content:space-between;gap:20px;margin:50px 0 20px;font-size:14px}.letters{display:flex;flex-wrap:wrap;gap:12px;margin:30px 0}.letters a,nav.near a,.all{font-weight:700}section h2{margin:40px 0 12px}section ul{list-style:none;padding:0;line-height:2}footer{padding:25px 0;margin-top:45px;font-size:13px}@media(max-width:550px){header{flex-wrap:wrap;margin-bottom:40px}.brand{font-size:30px}}</style>`;

function head({title,description,url,ogTitle,depth,extra=''}){
 const up='../'.repeat(depth);
 return `<!doctype html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f7f5ef">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(url)}"><link rel="icon" type="image/svg+xml" href="${up}favicon.svg">
<meta property="og:type" content="website"><meta property="og:locale" content="pl_PL"><meta property="og:site_name" content="Godomy!">
<meta property="og:title" content="${esc(ogTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${SITE}assets/og-image.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script src="${up}theme.js"></script><link rel="stylesheet" href="${up}style.css">${STYLE}${extra}
</head><body><header><a class="brand" href="${up}"><span class="brand-symbol">✳</span>godomy<span class="orange">!</span></a><div class="completion-actions"><button type="button" class="theme-toggle" data-theme-toggle aria-label="Włącz tryb ciemny" aria-pressed="false" title="Włącz tryb ciemny"><span class="theme-icon" aria-hidden="true">☾</span><span class="theme-label">Tryb ciemny</span></button></div></header>
`;
}

function page(w,slug,{prev,next}={}){
 const url=`${SITE}s/${slug}/`,target=`../../#slowo/${slug}`;
 const description=`${w.d} — ${w.p}. Poznaj więcej słów gwary wielkopolskiej w Godomy!`;
 const ld={'@context':'https://schema.org','@type':'DefinedTerm',name:w.d,description:w.p,url,inLanguage:'pl',
  inDefinedTermSet:{'@type':'DefinedTermSet',name:'Słownik gwary wielkopolskiej — Godomy!',url:`${SITE}s/`}};
 const link=(n,arrow)=>n?`<a href="../${esc(n.slug)}/">${arrow==='←'?'← ':''}${esc(n.w.d)}${arrow==='→'?' →':''}</a>`:'<span></span>';
 return head({title:`${w.d} — co znaczy w gwarze wielkopolskiej? | Godomy!`,description,url,ogTitle:`„${w.d}” po wielkopolsku`,depth:2,
  extra:`<script type="application/ld+json">${json(ld)}</script>`})
 +`<main><span class="eyebrow">GWARA WIELKOPOLSKA</span>
<h1>${esc(w.d)}</h1>
<p class="meaning">${esc(w.p)}</p>
<a class="primary" href="${esc(target)}">Ćwicz to słowo w Godomy! →</a>
<nav class="near" aria-label="Sąsiednie hasła">${link(prev,'←')}${link(next,'→')}</nav>
<a class="all" href="../#litera-${esc(letterOf(w))}">Wszystkie słowa na literę ${esc(letterOf(w))}</a></main>
<footer class="muted">Godomy! · Słownik gwary wielkopolskiej z quizem i fiszkami</footer></body></html>
`;
}

function indexPage(list,slugs){
 const letters=[...new Set(list.map(letterOf))];
 const ld={'@context':'https://schema.org','@type':'DefinedTermSet',name:'Słownik gwary wielkopolskiej — Godomy!',url:`${SITE}s/`,inLanguage:'pl'};
 return head({title:`Słownik gwary wielkopolskiej A–Ż (${list.length} słów) | Godomy!`,
  description:`Wszystkie ${list.length} słowa i zwroty gwary wielkopolskiej z Godomy! wraz ze znaczeniem. Sprawdź, co znaczy wuchta, szneka z glancem czy pyra.`,
  url:`${SITE}s/`,ogTitle:'Słownik gwary wielkopolskiej — Godomy!',depth:1,extra:`<script type="application/ld+json">${json(ld)}</script>`})
 +`<main><span class="eyebrow">SŁOWNIK A–Ż</span><h1>Gwara wielkopolska od A do Ż</h1>
<p class="meaning">${list.length} słów i zwrotów. Kliknij hasło, żeby zobaczyć znaczenie, albo <a href="../">ćwicz w Godomy!</a></p>
<nav class="letters" aria-label="Litery">${letters.map(l=>`<a href="#litera-${esc(l)}">${esc(l)}</a>`).join('')}</nav>
${letters.map(l=>`<section><h2 id="litera-${esc(l)}">${esc(l)}</h2><ul>${list.filter(w=>letterOf(w)===l).map(w=>`<li><a href="${esc(slugs.get(w.id))}/">${esc(w.d)}</a> — ${esc(w.p)}</li>`).join('')}</ul></section>`).join('\n')}
</main><footer class="muted">Godomy! · Słownik gwary wielkopolskiej z quizem i fiszkami</footer></body></html>
`;
}

// Adresy wszystkich publikowanych stron, do sitemap.xml.
function urls(){const slugs=wordSlugs(WORDS);return [SITE,`${SITE}s/`,...sorted().map(w=>`${SITE}s/${slugs.get(w.id)}/`)];}

function build(outDir){
 const slugs=wordSlugs(WORDS),list=sorted();
 fs.rmSync(outDir,{recursive:true,force:true});
 list.forEach((w,i)=>{
  const slug=slugs.get(w.id),dir=path.join(outDir,slug),near=n=>n&&{w:n,slug:slugs.get(n.id)};
  fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,'index.html'),page(w,slug,{prev:near(list[i-1]),next:near(list[i+1])}));
 });
 fs.writeFileSync(path.join(outDir,'index.html'),indexPage(list,slugs));
 return WORDS.length;
}

if(require.main===module){
 const out=path.resolve(process.argv[2]||path.join(ROOT,'s'));
 console.log(`Zapisano ${build(out)} stron w ${out}`);
}
module.exports={build,page,urls,SITE};
