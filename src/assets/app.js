const $ = (s, r = document) => r.querySelector(s);
const nb = n => n.toLocaleString('fr-FR');

// Jours écoulés depuis la fin du monde annulée du 21 décembre 2012
const compteur = $('[data-compteur]');
if (compteur) compteur.textContent = nb(Math.floor((Date.now() - Date.UTC(2012, 11, 21)) / 864e5));

// Flûte de pan
const flute = $('.flute');
if (flute) {
  const freqs = [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77, 1046.5];
  const tuyaux = [...flute.querySelectorAll('button')];
  let ctx;
  const joue = (i, duree = 0.7) => {
    ctx ??= new AudioContext();
    ctx.resume();
    const t = ctx.currentTime, sortie = ctx.createGain();
    sortie.gain.setValueAtTime(0, t);
    sortie.gain.linearRampToValueAtTime(0.25, t + 0.05);
    sortie.gain.exponentialRampToValueAtTime(0.001, t + duree);
    sortie.connect(ctx.destination);
    [[1, 1], [2, 0.12], [3, 0.08]].forEach(([h, v]) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = freqs[i] * h; g.gain.value = v;
      o.connect(g).connect(sortie); o.start(t); o.stop(t + duree);
    });
    // Le souffle dans le tuyau
    const buf = ctx.createBuffer(1, ctx.sampleRate * duree, ctx.sampleRate), d = buf.getChannelData(0);
    for (let k = 0; k < d.length; k++) d[k] = Math.random() * 2 - 1;
    const bruit = ctx.createBufferSource(), filtre = ctx.createBiquadFilter(), gb = ctx.createGain();
    bruit.buffer = buf; filtre.type = 'bandpass'; filtre.frequency.value = freqs[i]; filtre.Q.value = 6; gb.gain.value = 0.5;
    bruit.connect(filtre).connect(gb).connect(sortie); bruit.start(t);
    tuyaux[i].classList.add('joue');
    setTimeout(() => tuyaux[i].classList.remove('joue'), 220);
  };
  tuyaux.forEach((b, i) => {
    b.addEventListener('pointerdown', e => { b.releasePointerCapture?.(e.pointerId); joue(i); });
    b.addEventListener('pointerenter', e => { if (e.buttons) joue(i); });
    b.addEventListener('click', e => { if (e.detail === 0) joue(i); }); // clavier et lecteurs d'écran
  });
  addEventListener('keydown', e => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    const i = +e.key - 1;
    if (i >= 0 && i < 8) joue(i);
  });
  const demo = $('#demo');
  demo.addEventListener('click', () => {
    demo.disabled = true;
    const air = [[4, 1], [2, 1], [4, 1], [7, 2], [6, 1], [4, 1], [5, 2], [4, 1], [2, 1], [1, 1], [0, 3]];
    let t = 0;
    for (const [n, d] of air) { setTimeout(() => joue(n, 0.35 * d + 0.4), t); t += 300 * d; }
    setTimeout(() => { demo.disabled = false; }, t + 300);
  });
}

// Certificat de sacre
const sacre = $('#sacre');
if (sacre) {
  const c = $('#certificat'), x = c.getContext('2d');
  const serif = getComputedStyle(document.documentElement).getPropertyValue('--lecture');
  const ligne = (t, y, taille, gras = '') => {
    do { x.font = `${gras} ${taille}px ${serif}`; taille -= 2; } while (x.measureText(t).width > 1000 && taille > 16);
    x.fillText(t, 600, y);
  };
  const dessine = () => {
    const nom = sacre.elements.nom.value.trim() || 'Votre nom ici';
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, 1200, 850);
    x.strokeStyle = '#8e1230'; x.lineWidth = 6; x.strokeRect(34, 34, 1132, 782);
    x.lineWidth = 1.5; x.strokeRect(48, 48, 1104, 754);
    ['#8e1230', '#e98a15', '#f6bd2c'].forEach((c, i) => { x.fillStyle = c; x.fillRect(480, 118 + i * 16, 240, 16); });
    x.fillStyle = '#1c1518'; x.textAlign = 'center';
    ligne('Certificat de sacre à domicile', 262, 46);
    ligne(nom, 385, 92, 'bold');
    ligne('règne désormais, sans partage et sans budget, sur', 465, 34);
    ligne(sacre.elements.royaume.value, 540, 54, 'bold');
    ligne(`Sacre célébré le ${new Date().toLocaleDateString('fr-FR', { dateStyle: 'long' })}`, 640, 30);
    ligne('Valable dans toutes les galaxies qui en ont été informées.', 685, 30);
    ligne('Document parodique, sans valeur juridique ni cosmique.', 760, 24);
  };
  sacre.addEventListener('input', dessine);
  sacre.addEventListener('submit', e => {
    e.preventDefault(); dessine();
    c.toBlob(b => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(b); a.download = 'certificat-de-sacre.png'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
  });
  dessine();
}
