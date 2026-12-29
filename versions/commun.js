/* Contenu commun aux quatre versions : films, textes, fiche détaillée. */
const M = document.documentElement.dataset.m || '';
const viz = 'Réalisation, cadre, montage et étalonnage';
const F = [
  { id: 'pied-de-biche', t: "Pied d'biche", a: 'Altaïr', type: 'Clip, 2026', c: viz, g: [120, 150, 190], r: 4 / 3,
    p: "J'ai suivi Altaïr dans la rue pendant que whyactingfool le filmait au caméscope. Un clip dans le clip.",
    img: [['pied-de-biche', 4 / 3, 'Altaïr de profil sous un ciel bleu, filmé au caméscope par whyactingfool'], ['pied-de-biche-4', 4 / 3, 'Altaïr en capuche dans les transports, filmé au caméscope'], ['pied-de-biche-5', 4 / 3, "Gros plan sur l'écran du caméscope"], ['pied-de-biche-1', 4 / 3, 'Altaïr rappe face au caméscope, devant un mur de graffitis'], ['pied-de-biche-2', 4 / 3, 'Altaïr vu par le caméscope, immeubles et ciel derrière lui'], ['pied-de-biche-3', 4 / 3, 'Altaïr en plan taille, immeubles flous derrière lui']],
    k: 'Sony A6500, Sigma 18-50 mm f/2.8, lumière naturelle. Caméscope : whyactingfool.', l: 'https://www.youtube.com/watch?v=9c0VNxxMUEM', w: 'Voir le clip' },
  { id: 'past', t: 'past', a: 'whyactingfool', type: 'Clip, 2026', c: 'Cadre et étalonnage', g: [120, 95, 190], r: 16 / 9, p: '',
    img: [['past', 16 / 9, 'Homme debout la nuit devant des gradins couverts de graffitis, entouré de silhouettes floues'], ['past-3', 16 / 9, 'Homme de profil contre un mur la nuit, bras levés'], ['past-1', 16 / 9, "Ombre d'un homme projetée sur un mur de parpaings"], ['past-2', 16 / 9, 'Homme de dos en veste en jean, dans la pénombre']],
    k: "Sony A6500, Sigma 18-50 mm f/2.8. On était deux au cadre ; réalisation et étalonnage sur mes plans.", l: 'https://www.youtube.com/watch?v=gGz_gMx-mIo', w: 'Voir le clip' },
  { id: 'quete-du-graal', t: 'Quête du graal', a: 'Altaïr', type: 'Visualizer', c: viz, g: [140, 175, 60], r: 16 / 9, v: 1, p: '',
    img: [['quete-du-graal', 16 / 9, 'Altaïr devant un saule et un mur en ruine'], ['quete-du-graal-foret', 16 / 9, "Altaïr de profil au bord d'un étang, en forêt"]], l: 'https://www.instagram.com/reel/Ddy8lc4RhjK/', w: 'Voir sur Instagram' },
  { id: 'condamne', t: 'Condamné', a: 'Altaïr', type: 'Visualizer', c: viz, g: [60, 150, 135], r: 16 / 9, v: 1, p: '',
    img: [['condamne', 16 / 9, 'Altaïr au micro dans un salon, un guitariste derrière lui'], ['condamne-salon', 16 / 9, "Altaïr assis sur un tapis, vu de haut, entouré d'une guitare et d'une platine"]], l: 'https://www.instagram.com/reel/DfxbttyKEw9/', w: 'Voir sur Instagram' },
  { id: 'lezard', t: 'Lézard', a: 'Altaïr', type: 'Visualizer', c: viz, g: [215, 175, 95], r: 16 / 9, v: 1, p: '',
    img: [['lezard', 16 / 9, 'Altaïr assis sur un mur, bras levé'], ['lezard-station', 16 / 9, "Altaïr sous l'auvent d'une station-service abandonnée"]], l: 'https://www.instagram.com/p/Dd6_AEPMahS/', w: 'Voir sur Instagram' },
  { id: 'larme-de-ghast', t: 'Larme de Ghast', a: 'Altaïr feat. AÏXI', type: 'Visualizer', c: viz, g: [225, 135, 85], r: 4 / 3, v: 1, p: '',
    img: [['larme-de-ghast', 4 / 3, "Cage d'escalier vue de haut, un homme de chaque côté de la rampe"]], l: 'https://www.instagram.com/reel/DemfYjfNLxd/', w: 'Voir sur Instagram' },
  { id: 'au-fond-dmon-cachot', t: "Au fond d'mon cachot", a: 'Altaïr feat. Mobwakeup', type: 'Visualizer', c: viz, g: [85, 110, 185], r: 16 / 9, v: 1, p: '',
    img: [['au-fond-dmon-cachot', 16 / 9, 'Altaïr et Mobwakeup devant un ciel bleu nuit']], l: 'https://www.instagram.com/reel/DfkioJzMgbd/', w: 'Voir sur Instagram' },
  { id: 'limen', t: 'Limen', a: 'Équipe Valinor', type: 'Fiction, juillet 2026', c: 'Premier assistant caméra', g: [200, 90, 40], r: 16 / 9,
    p: '48h Festival. Un huis clos tourné en 48 heures, bientôt en ligne.',
    img: [['limen-tournage', 16 / 9, 'Axel fait le point dans la pénombre, face à un moniteur, sur le tournage de Limen']] }
];
const APROPOS = `<p>Lillois, je réalise mes propres projets : des clips et des visualizers, à petite échelle. J'assiste aussi à la caméra sur de plus gros tournages, et je me développe vers le cinéma.</p>
<p>Je viens du rap, que je pratique toujours avec le collectif BARZ RECORDS. En musique comme à l'image, je cherche la même chose : transmettre une émotion et provoquer une réaction.</p>`;
const ROLES = `<dl><div><dt>Chef opérateur</dt><dd>Lumière, cadre et étalonnage.</dd></div><div><dt>Assistant caméra</dt><dd>Sur de plus gros tournages : point, optiques et préparation du matériel.</dd></div><div><dt>Réalisateur</dt><dd>Sur mes propres projets, à petite échelle, du concept au montage.</dd></div></dl>`;
const CONTACT = `<p class="mail"><a href="mailto:axelcauchy1@gmail.com">axelcauchy1@gmail.com</a></p><p><a href="https://www.instagram.com/cauchy.axel/" target="_blank" rel="noopener">Instagram, @cauchy.axel</a></p><p class="petit">Basé à Lille. Portrait : AllyVisions. © 2026 Axel</p>`;

const src = n => `${M}images/${n}.jpg`;
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Image ou extrait vidéo muet, toujours au format d'origine. */
const media = (f, attr = '') => f.v
  ? `<video ${attr} src="${M}videos/${f.id}.mp4" poster="${src(f.id)}" muted loop playsinline preload="none" aria-label="${f.img[0][2]}" style="aspect-ratio:${f.r}"></video>`
  : `<img ${attr} src="${src(f.img[0][0])}" alt="${f.img[0][2]}" style="aspect-ratio:${f.r}" draggable="false">`;
function jouer(v, oui) {
  if (!v || v.tagName !== 'VIDEO') return;
  if (oui && !calme) { const p = v.play(); if (p) p.catch(() => {}); } else v.pause();
}

/* Fiche d'un film : toutes ses images entières, ses crédits, son lien. */
const fiche = document.createElement('dialog');
fiche.className = 'fiche';
fiche.setAttribute('aria-label', 'Détails du film');
document.body.append(fiche);
function ouvrir(id) {
  const f = F.find(x => x.id === id);
  fiche.innerHTML = `<button class="fermer" type="button">Fermer</button>
  <header><h2>${f.t}</h2><div><p>${f.a}. ${f.type}.</p><p>${f.c}.</p>${f.p ? `<p>${f.p}</p>` : ''}${f.k ? `<p class="petit">${f.k}</p>` : ''}${f.l ? `<p><a class="lien" href="${f.l}" target="_blank" rel="noopener">${f.w}</a></p>` : ''}</div></header>
  <div class="vues">${f.v ? media(f, 'class="grande"') : ''}${f.img.slice(f.v && f.img.length > 1 ? 1 : 0, f.v && f.img.length < 2 ? 0 : 99).map((i, n) => `<img src="${src(i[0])}" alt="${i[2]}" style="aspect-ratio:${i[1]}"${n === 0 || f.v ? ' class="grande"' : ''}>`).join('')}</div>`;
  fiche.showModal(); fiche.scrollTop = 0;
  jouer(fiche.querySelector('video'), true);
}
fiche.addEventListener('click', e => { if (e.target === fiche || e.target.closest('.fermer')) fiche.close(); });
fiche.addEventListener('close', () => { fiche.innerHTML = ''; });
document.addEventListener('click', e => { const b = e.target.closest('[data-film]'); if (b) ouvrir(b.dataset.film); });
