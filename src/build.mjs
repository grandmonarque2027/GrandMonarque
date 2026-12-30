import { mkdirSync, rmSync, writeFileSync, copyFileSync, cpSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import cfg from './config.mjs';
import pages from './pages.mjs';

const menu = ['/', '/programme/', '/services/', '/photos/', '/avis/', '/don/'];

const src = dirname(fileURLToPath(import.meta.url)), out = join(src, '..', 'dist');
const base = cfg.siteUrl.replace(/\/$/, '');
// Sur GitHub Pages, le site peut vivre dans un sous-dossier (/nom-du-depot)
const prefixe = base ? new URL(base).pathname.replace(/\/$/, '') : '';
const prefixer = h => h.replace(/(href|src)="\/(?!\/)/g, `$1="${prefixe}/`);
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const ecrit = (f, c) => { const p = join(out, f); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, c); };
// Espaces insécables de la typographie française
const typo = t => t.replace(/« /g, '«\u00a0').replace(/ ([»?!:;%])/g, '\u00a0$1');
const liste = pages(cfg).map(p => ({ ...p, corps: typo(p.corps) }));
const v = Date.now().toString(36);

// Données structurées : WebSite/WebPage signalés comme parodie.
// Pas de LocalBusiness ni de Review : les services et les avis sont inventés.
const jsonld = p => JSON.stringify({ '@context': 'https://schema.org', '@graph': [
  { '@type': 'WebSite', name: 'Le Grand Monarque (parodie)', inLanguage: 'fr', genre: 'Parodie', ...(base && { url: base + '/' }) },
  { '@type': p.url === '/parodie/' ? 'AboutPage' : 'WebPage', name: p.titre, description: p.desc, genre: 'Parodie', ...(base && { url: base + p.url }) },
  ...(base && p.url !== '/' ? [{ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Accueil', item: base + '/' }, { '@type': 'ListItem', position: 2, name: p.nom, item: base + p.url }] }] : []),
] }).replace(/</g, '\\u003c');

const page = p => prefixer(`<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.titre)}</title>
<meta name="description" content="${esc(p.desc)}">
${p.noindex ? '<meta name="robots" content="noindex">' : base ? `<link rel="canonical" href="${base}${p.url}">` : ''}
<meta name="theme-color" content="#140d11"><meta name="color-scheme" content="light">
<meta property="og:type" content="website"><meta property="og:locale" content="fr_FR"><meta property="og:site_name" content="Le Grand Monarque (parodie)">
<meta property="og:title" content="${esc(p.titre)}"><meta property="og:description" content="${esc(p.desc)}">
${base ? `<meta property="og:url" content="${base}${p.url}"><meta property="og:image" content="${base}/partage.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Sylvain Durif sur un plateau, avec le titre « Je suis le Grand Monarque, autobiographie parodique »"><meta name="twitter:card" content="summary_large_image">` : ''}
<link rel="icon" href="/favicon.ico" sizes="32x32"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/style.css?v=${v}"><script src="/app.js?v=${v}" type="module"></script>
<script type="application/ld+json">${jsonld(p)}</script></head><body>
<a class="saut" href="#contenu">Aller au contenu</a>
<div class="barre"><div class="cadre"><a class="marque" href="/">Le Grand Monarque</a>
<nav aria-label="Navigation principale"><ul>${menu.map(u => liste.find(q => q.url === u)).map(q => `<li><a href="${q.url}"${q.url === p.url ? ' aria-current="page"' : ''}${q.url === '/don/' ? ' class="don"' : ''}>${q.nom}</a></li>`).join('')}</ul></nav></div></div>
<main id="contenu">${p.corps}</main>
<div class="rayures"></div><footer class="pied"><div class="cadre"><div><p class="marque">Le Grand Monarque</p><p>Site parodique, sans lien avec Sylvain Durif ni sa campagne.</p></div>
<ul>${liste.map(q => `<li><a href="${q.url}">${q.nom}</a></li>`).join('')}</ul></div></footer></body></html>`);

rmSync(out, { recursive: true, force: true });
for (const p of liste) ecrit(join(p.url, 'index.html'), page(p));
ecrit('404.html', page({ url: '/404', noindex: true, nom: '404', titre: 'Page dématérialisée (404) | Parodie', desc: 'Cette page a changé de plan d’existence.',
  corps: '<header class="titre"><div class="cadre"><h1>Cette page s’est dématérialisée</h1><p>Elle a rejoint un autre plan d’existence, ou l’adresse contient une faute de frappe.</p><p><a class="bouton" href="/">Revenir sur Terre</a></p></div></header>' }));
for (const f of ['style.css', 'app.js', 'partage.jpg', 'favicon.svg', 'favicon.ico', 'apple-touch-icon.png']) copyFileSync(join(src, 'assets', f), join(out, f));
cpSync(join(src, 'assets', 'photos'), join(out, 'photos'), { recursive: true });
ecrit('robots.txt', `User-agent: *\nAllow: /\n${base ? `Sitemap: ${base}/sitemap.xml\n` : ''}`);
if (base) ecrit('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${liste.map(p => `<url><loc>${base}${p.url}</loc></url>`).join('')}</urlset>\n`);
console.log(`${liste.length} pages dans dist/`);
if (!base) console.warn('siteUrl est vide : canonical, sitemap et image de partage absents.');
