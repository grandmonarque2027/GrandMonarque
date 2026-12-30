import photos from './photos.mjs';

const image = (n, tot = false) => { const p = photos[n]; return `<img src="/photos/${n}.webp" width="${p.w}" height="${p.h}" alt="${p.alt}"${tot ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`; };
const photo = (n, cl = '') => `<figure class="photo ${cl}" style="--l:${photos[n].w}px">${image(n)}<figcaption>${photos[n].leg}</figcaption></figure>`;
const tete = (nom, h1, intro, parent = '') => `<header class="titre"><div class="cadre"><p class="fil"><a href="/">Qui je suis</a> / ${parent ? '<a href="/services/">Services</a> / ' : ''}${nom}</p><h1>${h1}</h1><p class="chapo">${intro}</p>${nom === 'Le vrai et le faux' ? '' : '<p class="signe">Page parodique, écrite sans Sylvain Durif. <a href="/parodie/">Le vrai et le faux</a></p>'}</div></header>`;
const appel = (titre, texte) => `<section class="bloc appel"><div class="cadre"><h2>${titre}</h2><p>${texte}</p><a class="bouton clair" href="/don/">Choisir un don</a></div></section>`;
const table = (tetes, lignes, cl = '') => `<div class="table"><table class="${cl}"><thead><tr>${tetes.map(t => `<th scope="col">${t}</th>`).join('')}</tr></thead><tbody>${lignes.map(l => `<tr>${l.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const mesures = l => table(['Ce qu’il propose', 'Notre commentaire'], l, 'mesures');
const notes = ['Do', 'Ré', 'Mi', 'Fa', 'Sol', 'La', 'Si', 'Do'];

const etape = (annee, lieu, texte, ph = '') => `<li${ph ? ' class="avec"' : ''}><div class="date"><b>${annee}</b><span>${lieu}</span></div><div class="recit"><p>${texte}</p>${ph}</div></li>`;

const avis = [
  ['Un goéland de la plage', 5, 'Je venais pour les frites. Je suis reparti duc.', 'Merci votre Grâce. Pour les frites, voir le restaurant d’à côté.'],
  ['Le vaisseau de 300 mètres', 4, 'Redorure impeccable. Une étoile en moins pour le parking, beaucoup trop petit.', 'Vous étiez garé sur tout le village. J’ai fait au mieux.'],
  ['Une voisine d’Aldébaran', 5, 'J’avais appelé il y a 65 ans. Il est arrivé pile à l’heure.', 'La lumière met 65 ans à faire le trajet. Je suis parti en même temps qu’elle.'],
  ['La fin du monde', 1, 'Rendez-vous pris pour le 21 décembre 2012. Je n’ai trouvé que des caméras.', 'Nous vous avons attendue toute la journée. Il y avait même de la musique.'],
  ['Une flûte de pan', 5, 'Enfin quelqu’un qui m’écoute.', 'C’est surtout l’inverse, mais je suis touché.'],
  ['Un touriste perdu', 3, 'Je cherchais la plage. On m’a posé une couronne sur la tête et facturé le tapis.', 'Le tapis est compris dans la formule Roi. Je vous rembourse la différence en prestige.'],
];
const unAvis = ([qui, n, texte, rep]) => `<li><p class="note"><b>${qui}</b><span>${n} étoile${n > 1 ? 's' : ''} sur 5</span></p><blockquote>${texte}</blockquote><p class="rep"><b>Ma réponse</b> ${rep}</p></li>`;

const dons = [
  ['1', 'Le Souffle', 'Paie une note de flûte de pan. Un do grave, sauf demande contraire.'],
  ['12', 'La Rayure', 'Remplace une rayure de mon gilet. Il a beaucoup donné en 2012.'],
  ['95', 'Le Plein', 'Fait avancer la BMW royale, papale et présidentielle de onze kilomètres.'],
  ['300', 'La Dorure', 'Redore un mètre de vaisseau. Il en mesure trois cents.'],
  ['750', 'Le Créneau', 'Réserve une place de stationnement sur le lac Titicaca.'],
  ['221 millions', 'Le Château', 'M’offre Fort Queyras. Je préviendrai pour la crémaillère.'],
];

export default cfg => [
{ url: '/', nom: 'Qui je suis', titre: 'Qui je suis : le Grand Monarque | Parodie de Sylvain Durif',
  desc: 'Roi, Christ cosmique, flûtiste et ancien d’IBM : l’autobiographie parodique du Grand Monarque, de Nantua à Toubab Dialao en passant par Aldébaran.',
  corps: `
<header class="hero">${image('plateau', true)}<div class="cadre"><p class="mention">Autobiographie parodique</p>
<h1>Je suis le Grand Monarque</h1>
<p class="chapo">Roi de Choisy-le-Roi, pape de Châteauneuf-du-Pape, grand rabbin, imam et Christ cosmique. Je cumule. J’ai aussi travaillé chez IBM, mais on m’en parle beaucoup moins.</p>
<div class="actions"><a class="bouton" href="/don/">Faire un don à la monarchie</a><a class="bouton vide" href="/programme/">Lire le programme</a></div></div></header>
<div class="rayures"></div>
<p class="avertir"><span class="cadre">Ce texte est écrit par des parodistes, pas par Sylvain Durif. Les dates viennent de sources publiques, les commentaires sont inventés. <a href="/parodie/">Le vrai et le faux</a></span></p>
<section class="bloc"><div class="cadre"><h2>Mon parcours</h2><ol class="parcours">
${etape('1969', 'Nantua, Ain', 'Je nais un 23 août. Les rois mages n’avaient pas prévu les travaux sur la route de Lyon et sont arrivés en septembre.')}
${etape('1974', 'Aldébaran', 'Première sortie scolaire, à 65 années-lumière de l’école. Personne n’avait pensé aux sandwichs.')}
${etape('1997', 'IBM', 'J’entre au développement commercial. J’y apprends à promettre une mise en service rapide, ce qui m’a beaucoup servi pour le paradis sur Terre.')}
${etape('2012', 'Bugarach, Aude', 'La planète attend la fin du monde au pied d’une montagne. Je viens avec une flûte de pan et un gilet à rayures. La planète est toujours là, le gilet aussi.', `<div class="duo">${photo('bugarach')}${photo('main-levee')}</div>`)}
${etape('2014', 'Arques, Aude', 'Sept voix aux municipales, soit 5,03 %. D’autres ont commencé avec douze apôtres. Il m’en manque cinq.')}
${etape('2017', 'Toubab Dialao, Sénégal', 'Candidat à l’Élysée, j’obtiens zéro parrainage. Je pars vivre près de neuf ans au bord de l’Atlantique, où personne ne me demande de signature.')}
${etape('2023', 'Au garage', 'Je restaure une BMW 750i de 1995. Elle est royale, papale et présidentielle, ce qui complique la carte grise.')}
${etape('2026', 'Paris', 'Candidat en août, invité de LEGEND en décembre. Pour le sacre, je cherche encore une salle.', `<div class="duo egal">${photo('legend')}${photo('clap')}</div>`)}
</ol></div></section>
<section class="chiffre"><div class="cadre"><p>Depuis mon passage à Bugarach, la Terre compte</p><strong data-compteur>5 122</strong><p>jours sans fin du monde. Un simple merci suffit, <a href="/don/">un don aussi</a>.</p></div></section>
<section class="bloc"><div class="cadre reliques"><div><h2>On parle de moi</h2><p>J’ai fait l’objet d’un livre et d’une figurine. Peu de candidats existent à la fois en papier et en plastique.</p><p><a href="/photos/">Voir toutes les photos</a></p></div>${photo('livre')}${photo('figurine')}</div></section>` },

{ url: '/programme/', nom: 'Programme', titre: 'Le programme présidentiel du Grand Monarque, commenté | Parodie',
  desc: 'Fin du wifi, ampoules LED interdites, téléportation : le programme présidentiel 2027 de Sylvain Durif résumé d’après son document, commenté par une parodie.',
  corps: `${tete('Programme', 'Le programme présidentiel du Grand Monarque', 'Ici, ce sont les auteurs de la parodie qui parlent, et pour une fois ils n’ont rien inventé. Les mesures viennent du document publié pour la candidature de Sylvain Durif en 2027, résumées avec nos mots. Les commentaires sont de nous.')}
<section class="bloc"><div class="cadre"><h2>Les grandes lignes pour 2027</h2>${mesures([
['Des cités de lumière où tester le bio, les énergies libres, la santé holistique et la téléportation', 'On garde quand même un abonnement de train.'],
['Une éducation cosmique, fondée sur l’esprit critique et reliée à la source akashique', 'Prévoir une rallonge.'],
['Un baromètre permanent de la satisfaction et du bien-être du peuple', 'Le goéland de la page Avis a déjà mis cinq étoiles.'],
['La suppression de certaines taxes, comme la TVA et la CSG', 'Les pièces d’or imaginaires étaient déjà hors taxes.'],
['Moins de démarches et de dispositifs inutiles', 'Le formulaire de simplification est à remplir en trois exemplaires.'],
['La prévention et la médiation avant la sanction', 'À tester d’abord avec le voisin du dessus.'],
['La paix intérieure comme moyen d’obtenir la paix extérieure', 'Commençons par le groupe WhatsApp de la famille.'],
])}</div></section>
<section class="bloc ciel"><div class="cadre"><h2>Le programme « zéro défaut »</h2><p>Une longue liste jointe au même document. Voici nos préférées.</p>${mesures([
['Interdire le wifi', 'Vous lisez peut-être cette page en toute illégalité.'],
['Interdire les ampoules LED', 'Les vaisseaux dorés passent à la bougie.'],
['Interdire les chaussures standards trop serrées', 'Enfin un candidat proche du terrain.'],
['Interdire les rasoirs à lames jetables', 'Une barbe de monarque, ça se mérite.'],
['Remplacer le pétrole par le vril', 'Aucune station-service n’a répondu à nos appels.'],
['Régler les embouteillages par l’ubiquité et la téléconférence', 'On pourra enfin être en retard à deux endroits à la fois.'],
['Enseigner le chauffage cellulaire', 'En attendant, prenez un pull.'],
['Réguler les horaires de sommeil, avec prise de terre', 'Couché à 22 h, branché à 22 h 05.'],
['Effacer les dettes, les impôts et les frontières', 'Le lundi. Le mardi, on range.'],
])}</div></section>
<section class="bloc"><div class="cadre deux"><div><h2>Anarchie ou monarchie ?</h2><p>Le manifeste de 2013, repris dans le document, défend une « Anarchie Absolue » où chaque voix compte autant qu’une autre. La fiche du candidat annonce, elle, une monarchie absolue de droit divin.</p><p>Nous proposons un compromis : tout le monde est roi, et personne ne range.</p></div>
<div><h2>Ce qui ne nous fait pas rire</h2><p>Le même document prévoit aussi d’interdire l’homosexualité et la transidentité, et y parle de vaccins « tueurs ». Nous le signalons parce que cacher ces points serait malhonnête, mais nous n’en faisons pas une blague : personne n’est un défaut à corriger, et les vaccins sauvent des vies.</p></div></div></section>
<section class="bloc sable"><div class="cadre"><h2>Vérifiez vous-même</h2><p>Lisez <a href="https://2027presidentielle.fr/uploads/candidates/documents/Programme_Sylvain_Pierre_Durif_2027Presidentielle.pdf">le document complet du candidat (PDF)</a>, <a href="https://2027presidentielle.fr/uploads/candidates/documents/programme-presidentiel-2027-sylvain-pierre-durif.png">l’affiche de son programme 2027</a> et <a href="https://2027presidentielle.fr/sylvain-pierre-durif">sa fiche sur 2027presidentielle.fr</a>, consultés le 30 décembre 2026. Ce site n’appelle à voter ni pour lui, ni contre lui.</p></div></section>` },

{ url: '/services/', nom: 'Services', titre: 'Mes services cosmiques à Toubab Dialao | Parodie du Grand Monarque',
  desc: 'Dépannage de vaisseau doré, cours de flûte de pan et sacre à domicile, à Toubab Dialao et jusqu’à Aldébaran. Services imaginaires d’un site parodique.',
  corps: `${tete('Services', 'Mes services cosmiques à Toubab Dialao', 'Un roi a des frais. Entre deux sacres, je dépanne, j’enseigne et je me déplace.')}
<section class="bloc"><div class="cadre"><h2>Ce que je propose</h2><ul class="liste">
<li><h3><a href="/depannage-vaisseau/">Dépannage de vaisseau doré</a></h3><p>Moteur, rayon tracteur, redorure complète. Jusqu’à 300 mètres de long, au-delà il faut prévenir la mairie.</p><span class="prix">40 pièces d’or</span></li>
<li><h3><a href="/flute-de-pan/">Cours de flûte de pan</a></h3><p>Huit tuyaux, une octave, aucun prérequis. La première leçon se joue en ligne.</p><span class="prix">12 pièces d’or</span></li>
<li><h3><a href="/sacre-a-domicile/">Sacre à domicile</a></h3><p>J’apporte la couronne, le tapis et le silence gêné. Vous fournissez les chaises.</p><span class="prix">90 pièces d’or</span></li></ul></div></section>
<section class="bloc gris"><div class="cadre colonnes"><div><h2>Où je me déplace</h2><p>Au départ de Toubab Dialao (on écrit aussi Toubab Dialaw), au sud de Dakar.</p></div>${table(['Secteur', 'Délai'], [['Toubab Dialao', '10 minutes à pied'], ['Popenguine et Yène', 'Dans la matinée'], ['Dakar', '1 heure, ou 4 avec les embouteillages'], ['Bugarach', 'Un vol, puis une départementale'], ['Lac Titicaca', 'Selon l’humeur des vaisseaux'], ['Aldébaran', '65 ans à la vitesse de la lumière']])}</div></section>
<section class="bloc"><div class="cadre colonnes"><h2>Questions fréquentes</h2><dl>
<dt>Faut-il prendre rendez-vous ?</dt><dd>Non. Si vous y pensez assez fort, c’est déjà noté.</dd>
<dt>Mon vaisseau est argenté, vous le prenez ?</dt><dd>Oui, avec un supplément dorure. J’ai un standing.</dd>
<dt>Puis-je payer en pièces normales ?</dt><dd>Peignez-les en jaune et n’en parlons plus.</dd>
<dt>Et si la fin du monde tombe pendant l’intervention ?</dt><dd>La main-d’œuvre est offerte. Les pièces détachées restent à votre charge.</dd></dl></div></section>` },

{ url: '/depannage-vaisseau/', nom: 'Dépannage de vaisseau', titre: 'Dépannage de vaisseau doré à Toubab Dialao | Parodie',
  desc: 'Rayon tracteur bloqué, dorure ternie, équipage introuvable : pannes courantes et tarifs du dépannage de vaisseau à Toubab Dialao. Page parodique.',
  corps: `${tete('Dépannage de vaisseau', 'Dépannage de vaisseau doré à Toubab Dialao', 'Toutes marques, toutes dimensions physiques. Je viens avec ma caisse à outils et une très grande échelle.', 1)}
<section class="bloc"><div class="cadre colonnes large">${photo('rivage')}<div><h2>Pannes courantes</h2>${table(['Symptôme', 'Cause probable', 'Pièces d’or'], [
['Le vaisseau n’apparaît que quand personne ne filme', 'Timidité du modèle, réglage d’usine', '25'],
['Le rayon tracteur attrape seulement des chèvres', 'Sélecteur resté sur « campagne »', '60'],
['La dorure part au lavage', 'C’était de la peinture', '300'],
['L’équipage parle en capitales', 'Touche majuscule coincée', '8'],
['Amerrissage impossible au lac Titicaca', 'Flotteurs restés à Bugarach', '45']])}</div></div></section>
<section class="bloc gris"><div class="cadre colonnes"><div><h2>Avant de m’appeler</h2><p>Ces quatre vérifications règlent la moitié des pannes.</p></div><ol>
<li>Le vaisseau est-il allumé ?</li><li>Est-ce bien le vôtre ?</li><li>Ne serait-ce pas la lune ?</li><li>Avez-vous essayé de le dématérialiser puis de le rematérialiser ?</li></ol></div></section>
${appel('La dorure coûte cher', 'Trois cents mètres de vaisseau, un mètre à la fois. Chaque don compte.')}` },

{ url: '/flute-de-pan/', nom: 'Flûte de pan', titre: 'Cours de flûte de pan à Toubab Dialao, à jouer en ligne | Parodie',
  desc: 'Jouez de la flûte de pan dans votre navigateur, au doigt ou au clavier, avec les conseils parodiques du Grand Monarque. Première leçon gratuite.',
  corps: `${tete('Flûte de pan', 'Cours de flûte de pan à Toubab Dialao', 'La première leçon est offerte et commence tout de suite. Prévenez vos collègues, ou pas.', 1)}
<section class="bloc"><div class="cadre colonnes large"><div><h2>Soufflez, ça joue</h2><p>Touchez un tuyau, glissez d’un bout à l’autre, ou utilisez les touches 1 à 8 du clavier.</p>
<div class="flute" role="group" aria-label="Flûte de pan à huit tuyaux">${notes.map((n, i) => `<button type="button" style="height:${100 - i * 7.5}%" aria-label="${n}${i === 7 ? ' aigu' : ''}, touche ${i + 1}">${n}</button>`).join('')}</div>
<button class="bouton" id="demo" type="button">Écouter l’air de la fin du monde</button></div>${photo('flute')}</div></section>
<section class="bloc gris"><div class="cadre colonnes"><h2>Le programme de l’année</h2><dl>
<dt>Premier trimestre : tenir l’instrument</dt><dd>Les grands tuyaux à gauche. Si rien ne sort, retournez la flûte. Si rien ne sort encore, c’est un radiateur.</dd>
<dt>Deuxième trimestre : jouer devant des caméras</dt><dd>Regard au loin, vent de face, montagne en arrière-plan. On peut jouer faux, mais avec conviction.</dd>
<dt>Troisième trimestre : faire venir un vaisseau</dt><dd>En général, il vient demander de jouer moins fort.</dd></dl></div></section>
${appel('La leçon vous a plu ?', 'Une pièce d’or imaginaire paie une note. Le do grave est le plus demandé.')}` },

{ url: '/sacre-a-domicile/', nom: 'Sacre à domicile', titre: 'Sacre à domicile à Toubab Dialao, certificat gratuit | Parodie',
  desc: 'Devenez monarque de votre canapé : formules de sacre à domicile et certificat à télécharger gratuitement, par le Grand Monarque de cette parodie.',
  corps: `${tete('Sacre à domicile', 'Sacre à domicile à Toubab Dialao et ailleurs', 'Le dernier sacre à Reims date de 1825. Moi, je peux passer jeudi.', 1)}
<section class="bloc"><div class="cadre colonnes"><form id="sacre"><h2>Votre certificat</h2><div class="champ"><label for="nom">Nom du nouveau monarque</label><input type="text" id="nom" name="nom" maxlength="40" autocomplete="off" enterkeyhint="done"></div>
<div class="champ"><label for="royaume">Royaume</label><select id="royaume" name="royaume"><option>le canapé du salon</option><option>la machine à café du bureau</option><option>la place de parking du fond</option><option>le groupe WhatsApp de la famille</option><option>Aldébaran et sa proche banlieue</option></select></div>
<button class="bouton">Télécharger le certificat</button><p class="petit">L’image est fabriquée dans votre navigateur, votre nom n’est envoyé nulle part.</p></form>
<canvas id="certificat" width="1200" height="850" role="img" aria-label="Aperçu du certificat de sacre"></canvas></div></section>
<section class="bloc gris"><div class="cadre colonnes large">${photo('portrait-officiel')}<div><h2>Mes formules</h2>${table(['Formule', 'Ce qui est compris', 'Pièces d’or'], [
['Duc', 'Une couronne en carton doré et une poignée de main ferme', '30'], ['Roi', 'Couronne en métal, tapis de 2 mètres, un figurant ému', '90'], ['Grand Monarque', 'Tapis de 300 mètres, flûte de pan en direct, survol par un vaisseau si la météo le permet', '221']])}</div></div></section>
${appel('Une date en tête ?', 'Évitez les 21 décembre, on m’a déjà fait le coup.')}` },

{ url: '/photos/', nom: 'Photos', titre: 'Photos du Grand Monarque, légendées par ses parodistes',
  desc: 'Bugarach, le plateau de LEGEND, le livre et la figurine : onze photos de Sylvain Durif, avec des légendes inventées. Page parodique.',
  corps: `${tete('Photos', 'Onze photos du Grand Monarque', 'Les images sont vraies, les légendes sont inventées.')}
<section class="bloc"><h2 class="cache">Galerie</h2><div class="cadre galerie">${['clap', 'bugarach', 'figurine', 'plateau', 'main-levee', 'legend', 'flute', 'video-personnalisee', 'livre', 'rivage', 'portrait-officiel'].map(n => photo(n)).join('')}</div></section>` },

{ url: '/avis/', nom: 'Avis', titre: 'Les avis sur le Grand Monarque, de la plage à Aldébaran | Parodie',
  desc: 'Un goéland, un vaisseau de 300 mètres et la fin du monde donnent leur avis sur le Grand Monarque. Avis entièrement inventés, page parodique.',
  corps: `${tete('Avis', 'Ce qu’on dit de moi à Toubab Dialao et au-delà', 'Tous ces avis sont inventés. Le goéland a refusé de confirmer le sien.')}
<section class="bloc"><h2 class="cache">Avis et réponses</h2><ul class="cadre avis">${avis.map(unAvis).join('')}</ul></section>
${appel('À votre tour', 'Un don laisse une meilleure impression qu’un commentaire.')}` },

{ url: '/don/', nom: 'Faire un don', titre: 'Faire un don à la monarchie cosmique | Parodie',
  desc: 'Une note de flûte, une rayure de gilet ou un château : choisissez votre don à la monarchie cosmique. Page parodique, aucun paiement réel.',
  corps: `${tete('Faire un don', 'Un don à la monarchie cosmique', 'Un royaume sans impôts vit de la générosité de ses sujets. Choisissez ce que vous m’offrez.')}
<section class="bloc"><div class="cadre"><h2 class="cache">Choisir un don</h2><ul class="dons">${dons.map(([prix, nom, texte]) => `<li><p class="montant">${prix}<span>${prix === '1' ? 'pièce d’or' : prix.includes('m') ? 'de pièces d’or' : 'pièces d’or'}</span></p><div><h3>${nom}</h3><p>${texte}</p></div><a class="bouton" href="${cfg.videoDon}" rel="noopener" aria-label="Faire ce don : ${nom}">Faire ce don</a></li>`).join('')}</ul>
<p class="petit">Les pièces d’or sont imaginaires. Aucun paiement n’a lieu, aucune coordonnée n’est demandée et rien n’est versé à un candidat.</p></div></section>
<section class="bloc gris"><div class="cadre colonnes"><div><h2>Où va votre argent</h2><p>Nulle part, puisqu’il n’y en a pas. C’est la comptabilité la plus transparente de la campagne.</p></div>${photo('clap')}</div></section>` },

{ url: '/parodie/', nom: 'Le vrai et le faux', titre: 'Le vrai et le faux sur le Grand Monarque | À propos de cette parodie',
  desc: 'Ce site est une parodie sans lien avec Sylvain Durif ni sa campagne. Ce qui est inventé, ce qui a vraiment été dit ou fait, avec les sources.',
  corps: `${tete('Le vrai et le faux', 'Le vrai et le faux sur le Grand Monarque', 'Ce site est une parodie. Sylvain Durif ne l’a ni écrit ni approuvé, et il n’a aucun lien avec sa campagne pour 2027.')}
<section class="bloc"><div class="cadre colonnes"><div><h2>Ce qui est inventé</h2><ul class="points">
<li>Tous les textes à la première personne. Ils sont écrits par les auteurs de la parodie, ce ne sont pas des citations de Sylvain Durif.</li><li>Les titres de grand rabbin et d’imam, ainsi que ses royaumes de Choisy-le-Roi et de Châteauneuf-du-Pape.</li><li>Les légendes des photos.</li><li>Les services, les tarifs, les avis et les dons. Aucun argent n’est demandé ni reçu, et les boutons de don ouvrent une vidéo.</li></ul></div>
<div><h2>Ce qui est documenté</h2><ul class="points">
<li>Le 21 décembre 2012, il a joué de la flûte de pan devant les caméras à Bugarach. Aux municipales de 2014 à Arques, il a obtenu 7 voix, soit 5,03 %. En 2017, il n’a reçu aucun parrainage. En novembre 2022, il a annoncé vouloir acheter le château de Fort Queyras pour 221 millions d’euros. Fin 2023, il a évoqué un vaisseau doré de 300 mètres. Il a vécu près de neuf ans à Toubab Dialaw. <a href="https://www.75secondes.fr/etudes/parcours/sylvain-durif-parcours-du-candidat-a-la-presidentielle">Parcours sur 75secondes</a></li>
<li>Sa naissance à Nantua en 1969, son enlèvement vers Aldébaran en 1974, son poste chez IBM en 1997, la BMW 750i « royale » et les titres de roi, de pape Pierre, de Christ cosmique et de Merlin l’enchanteur sont ses propres déclarations. <a href="https://2027presidentielle.fr/uploads/candidates/documents/Programme_Sylvain_Pierre_Durif_2027Presidentielle.pdf">Document du candidat (PDF)</a></li>
<li>Il parle de vaisseaux dorés au lac Titicaca. <a href="https://www.letribunaldunet.fr/insolite/sylvain-durif-christ-cosmique-legend-guillaume-pley-vierge-marie-titicaca.html">Le Tribunal du Net sur son passage chez LEGEND</a></li>
<li>Il se déclare candidat à la présidentielle de 2027. <a href="https://2027presidentielle.fr/sylvain-pierre-durif">Sa fiche sur 2027presidentielle.fr</a></li></ul></div></div></section>
<section class="bloc gris"><div class="cadre colonnes"><div><h2>Règles de la maison</h2><p>On se moque du grandiose, pas de la santé, de la famille ou du domicile de quelqu’un. Merci de ne harceler personne et de ne vous rendre chez personne.</p></div>
<div><h2>Mentions légales</h2><p>Les photos appartiennent à leurs auteurs. Pour une correction ou un retrait, <a href="${cfg.contact}">écrivez-nous sur GitHub</a>.</p><p>Aucun cookie, aucune mesure d’audience, aucune donnée collectée par nous. L’hébergeur peut enregistrer les adresses IP des visiteurs pour la sécurité de son service.</p><p>Hébergement : ${cfg.hebergeur}</p></div></div></section>` },
];
