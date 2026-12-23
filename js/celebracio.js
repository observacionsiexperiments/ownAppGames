// Celebracions comunes a tots els jocs (sense dependències).
//
//   Celebracio.petita(element)      → esclat de confeti i estrelles des d'un element (encert intermedi)
//   Celebracio.gran({ titol, subtitol, estrelles: 1..3, emoji, enTancar, tornar, inici, extra })
//                                   → pantalla de premi: confeti, trofeu, estrelles i so (joc acabat).
//                                     Amb js/preferencies.js: afegeix el nom al títol i, si no es compten
//                                     errors, no mostra estrelles. Botons: "🔁 Tornar a jugar" (crida
//                                     `tornar` o, si no n'hi ha, prem #btn-comencar / #btn-nova del joc: mateixes
//                                     opcions), "⚙️ Opcions del joc" (v0.56.1: prem #btn-nova / #btn-nou, que torna a
//                                     la pantalla d'opcions; només si el joc en té) i "🏠 Anar a l'inici" (enllaç a
//                                     `inici`, per defecte ../../).
//
// Respecta "reduir moviment" del sistema (menys animació). El so es pot silenciar amb
// localStorage 'appjocs.so' = 'no'.

(function (global) {
  // Colors del confeti: la paleta de l'app (és la firma de celebració, com la franja del títol)
  const COLORS = ['#FFADAD', '#FFD6A5', '#FDFFB6', '#CAFFBF', '#9BF6FF', '#F2B56B', '#45D6E6'];
  const menysMoviment = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  function capa() {
    let c = document.getElementById('celebracio-capa');
    if (!c) {
      c = document.createElement('div');
      c.id = 'celebracio-capa';
      c.setAttribute('aria-hidden', 'true');
      document.body.appendChild(c);
    }
    return c;
  }

  // ---------- So curt de celebració (Web Audio, sense fitxers) ----------
  let audio = null;
  function so(tipus = 'petit') {
    try {
      if (localStorage.getItem('appjocs.so') === 'no') return;
    } catch {}
    try {
      audio = audio || new (global.AudioContext || global.webkitAudioContext)();
      if (audio.state === 'suspended') audio.resume();
      const notes = tipus === 'gran' ? [523, 659, 784, 1047, 784, 1047] : [659, 988];
      const pas = tipus === 'gran' ? 0.12 : 0.09;
      notes.forEach((f, i) => {
        const o = audio.createOscillator(), g = audio.createGain();
        const t = audio.currentTime + i * pas;
        o.type = 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + (tipus === 'gran' && i === notes.length - 1 ? 0.6 : 0.22));
        o.connect(g).connect(audio.destination);
        o.start(t); o.stop(t + 0.7);
      });
    } catch {}
  }

  // ---------- Petita: esclat des d'un element ----------
  function petita(element) {
    const r = element && element.getBoundingClientRect
      ? element.getBoundingClientRect()
      : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const c = capa();
    const n = menysMoviment() ? 6 : 22;
    for (let i = 0; i < n; i++) {
      const p = document.createElement('span');
      const estrella = i % 4 === 0;
      p.className = 'cel-particula' + (estrella ? ' cel-estrella' : '');
      if (estrella) p.textContent = '⭐';
      else p.style.background = COLORS[i % COLORS.length];
      const angle = (Math.PI * 2 * i) / n + Math.random() * 0.4;
      const dist = 60 + Math.random() * 70;
      p.style.left = x + 'px'; p.style.top = y + 'px';
      p.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
      p.style.setProperty('--dy', Math.sin(angle) * dist - 30 + 'px');
      p.style.setProperty('--gir', (Math.random() * 720 - 360) + 'deg');
      c.appendChild(p);
      setTimeout(() => p.remove(), 1000);
    }
    if (element && element.classList) {
      element.classList.remove('cel-bot'); void element.getBoundingClientRect(); element.classList.add('cel-bot');
      setTimeout(() => element.classList.remove('cel-bot'), 700);
    }
    so('petit');
  }

  // ---------- Gran: pantalla de premi ----------
  function gran(opcions = {}) {
    // extra (opcional, v0.58.4): { text, accio } → un botó groc més, a sobre dels altres (p. ex. «📝 Mirar-les amb un adult»).
    // La celebració no es tanca: l'acció pot obrir una finestra a sobre.
    let { titol = 'Molt bé!', subtitol = '', estrelles = 3, emoji = '🏆', enTancar, tornar, inici = '../../', extra } = opcions;
    // Preferències (js/preferencies.js): el nom al títol; sense comptar errors, no hi ha estrelles
    const P = global.Preferencies;
    if (P) titol = P.ambNom(titol);
    const ambEstrelles = !P || P.errors();
    // Ou de Pasqua: 3 partides seguides amb 3 estrelles (de qualsevol joc) → «Superestrella!» amb corona.
    // Les partides sense estrelles (2 jugadors, o sense comptar errors) no compten ni trenquen la ratxa.
    let superestrella = false;
    if (ambEstrelles && estrelles > 0) {
      let ratxa = 0;
      try { ratxa = Number(localStorage.getItem('appjocs.ratxa') || 0); } catch {}
      ratxa = estrelles === 3 ? ratxa + 1 : 0;
      try { localStorage.setItem('appjocs.ratxa', String(ratxa)); } catch {}
      if (ratxa > 0 && ratxa % 3 === 0) {
        superestrella = true;
        titol = P ? P.ambNom('Superestrella!') : 'Superestrella!';
        emoji = '👑';
        subtitol = `${ratxa} partides seguides amb 3 estrelles!` + (subtitol ? ` · ${subtitol}` : '');
      }
    }
    tancarGran();
    const fons = document.createElement('div');
    fons.className = 'cel-fons' + (superestrella ? ' cel-super' : '');
    fons.setAttribute('role', 'dialog');
    fons.setAttribute('aria-modal', 'true');
    fons.setAttribute('aria-label', titol);
    fons.innerHTML = `
      <canvas class="cel-confeti"></canvas>
      <div class="cel-targeta">
        <div class="cel-trofeu" aria-hidden="true"></div>
        <h2 class="cel-titol"></h2>
        ${ambEstrelles ? `<div class="cel-estrelles" aria-label="${estrelles} de 3 estrelles">
          ${[1, 2, 3].map(i => `<span class="cel-e ${i <= estrelles ? 'guanyada' : ''}" style="--i:${i}">⭐</span>`).join('')}
        </div>` : ''}
        <p class="cel-subtitol"></p>
        ${extra ? '<div class="cel-extra-fila"><button type="button" class="btn cel-extra"></button></div>' : ''}
        <div class="cel-botons">
          <button type="button" class="btn cel-boto cel-tornar">🔁 Tornar a jugar</button>
          ${botoOpcions() ? '<button type="button" class="cel-menu cel-opcions">⚙️ Opcions del joc</button>' : ''}
          <a class="cel-menu" href="${inici}">🏠 Anar a l'inici</a>
        </div>
      </div>`;
    fons.querySelector('.cel-trofeu').textContent = emoji;
    fons.querySelector('.cel-titol').textContent = titol;
    fons.querySelector('.cel-subtitol').textContent = subtitol;
    if (extra) fons.querySelector('.cel-extra').textContent = extra.text;
    document.body.appendChild(fons);
    const boto_ = fons.querySelector('.cel-tornar');
    // Tornar a jugar: amb les mateixes opcions (el botó "Comença" del joc, o "Nova partida" si no en té)
    // Protecció: els primers instants no es pot prémer (un toc o un Enter que encara venia de la
    // darrera resposta no ha de saltar-se la pantalla de premi)
    const obertA = performance.now();
    const massaAviat = () => performance.now() - obertA < 900;
    fons.querySelector('a.cel-menu').addEventListener('click', e => { if (massaAviat()) e.preventDefault(); });
    const bExtra = fons.querySelector('.cel-extra');
    if (bExtra) bExtra.addEventListener('click', () => { if (!massaAviat()) extra.accio(); });
    const bOpc = fons.querySelector('.cel-opcions');
    if (bOpc) bOpc.addEventListener('click', () => {
      if (massaAviat()) return;
      tancarGran(); enTancar && enTancar();
      const b = botoOpcions(); if (b) b.click();
    });
    boto_.addEventListener('click', () => {
      if (massaAviat()) return;
      tancarGran(); enTancar && enTancar();
      if (tornar) return tornar();
      const b = document.getElementById('btn-comencar') || document.getElementById('btn-nova');
      if (b) b.click();
    });
    setTimeout(() => boto_.focus(), 900);
    so('gran');
    if (!menysMoviment()) confeti(fons.querySelector('.cel-confeti'));
  }

  // El botó del joc que torna a la pantalla d'opcions (si el joc en té)
  function botoOpcions() {
    if (!document.querySelector('main .inici')) return null;
    return document.getElementById('btn-nova') || document.getElementById('btn-nou');
  }

  function tancarGran() {
    document.querySelectorAll('.cel-fons').forEach(f => { f._aturar && f._aturar(); f.remove(); });
  }

  // Confeti que cau per tota la pantalla durant uns segons
  function confeti(canvas) {
    const ctx = canvas.getContext('2d');
    const dpr = global.devicePixelRatio || 1;
    const W = innerWidth, H = innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr; ctx.scale(dpr, dpr);
    const peces = Array.from({ length: Math.min(180, Math.round(W / 6)) }, () => ({
      x: Math.random() * W, y: -20 - Math.random() * H * 0.6,
      w: 7 + Math.random() * 7, h: 10 + Math.random() * 8,
      vy: 2.2 + Math.random() * 3, vx: -1.2 + Math.random() * 2.4,
      rot: Math.random() * Math.PI, vr: -0.15 + Math.random() * 0.3,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
    const inici = performance.now();
    let viu = true;
    canvas.parentElement._aturar = () => { viu = false; };
    (function marc(t) {
      if (!viu) return;
      const temps = t - inici;
      ctx.clearRect(0, 0, W, H);
      for (const p of peces) {
        p.x += p.vx + Math.sin((t / 400) + p.y / 60) * 0.6; p.y += p.vy; p.rot += p.vr;
        if (p.y > H + 20 && temps < 2600) { p.y = -20; p.x = Math.random() * W; }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.color; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (temps < 6000) requestAnimationFrame(marc); else ctx.clearRect(0, 0, W, H);
    })(inici);
  }

  global.Celebracio = { petita, gran, tancar: tancarGran };
})(window);
