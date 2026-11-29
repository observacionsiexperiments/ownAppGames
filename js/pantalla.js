// Utilitats de pantalla comunes a tots els jocs.
//
// Pantalla.dalt(el): posició vertical d'un element com si el joc no estigués centrat a la pantalla.
//   Els jocs que calculen la mida del tauler segons l'alçada disponible l'han de fer servir: si no,
//   com més petit el tauler, més avall queda (centrat) i cada redibuix l'encongiria una mica més.
//
// Pantalla.sota(el): alçada del contingut que hi ha per sota de l'element (per calcular l'espai del tauler).
//
// Pantalla.avisOrientacio(joc, {dins, abans, mobil, tauleta}): franja blava "Aquest joc es veu millor
//   en horitzontal/vertical" quan el dispositiu està en l'orientació que pitjor li va.
//   Per defecte: mòbil → vertical, tauleta i ordinador → horitzontal. Es pot tancar ("Entesos") i
//   aleshores no torna a sortir per a aquell joc. Si es gira el dispositiu, s'actualitza sola.

(function (global) {
  function dalt(el) {
    const h = document.documentElement;
    h.classList.add('sense-centrar');
    const t = el.getBoundingClientRect().top + window.scrollY;
    h.classList.remove('sense-centrar');
    return t;
  }

  // Alçada del contingut de la pàgina que queda per sota d'un element (sense el centrat)
  function sota(el) {
    const h = document.documentElement;
    h.classList.add('sense-centrar');
    const main = el.closest('main') || document.body;
    const r = el.getBoundingClientRect();
    let fons = r.bottom;
    // Només compten els elements que es veuen: no el que queda amagat dins d'una caixa amb desplaçament
    const retallat = new Map();
    const dinsRetall = x => {
      for (let p = x.parentElement; p && p !== main; p = p.parentElement) {
        if (!retallat.has(p)) retallat.set(p, getComputedStyle(p).overflowY !== 'visible');
        if (retallat.get(p)) return true;
      }
      return false;
    };
    for (const x of main.querySelectorAll('*')) {
      if (x === el || el.contains(x) || dinsRetall(x)) continue;
      const b = x.getBoundingClientRect();
      if (b.height && b.bottom > fons) fons = b.bottom;
    }
    h.classList.remove('sense-centrar');
    return Math.max(0, fons - r.bottom);
  }

  const esMobil = () => Math.min(screen.width, screen.height) < 600;
  const MQ_HORITZONTAL = matchMedia('(orientation: landscape)');

  function avisOrientacio(joc, op = {}) {
    const clau = `appjocs.avis-orientacio.${joc}`;
    try { if (localStorage.getItem(clau) === '1') return; } catch {}
    const millor = esMobil() ? (op.mobil || 'vertical') : (op.tauleta || 'horitzontal');

    const avis = document.createElement('div');
    avis.className = 'avis-orientacio';
    avis.setAttribute('role', 'note');
    avis.innerHTML = `<span class="ao-icona" aria-hidden="true">📱↻</span>
      <span class="ao-text">Aquest joc es veu millor en <b>${millor}</b>. Gira la ${esMobil() ? 'pantalla' : 'tauleta'} 🙂</span>
      <button type="button" class="ao-tancar">Entesos</button>`;
    // Al mòbil (v0.55.1) l'avís va a la barra de dalt, curt, com una píndola: no treu alçada a la pantalla d'opcions
    const barra = esMobil() && document.querySelector('nav.barra-joc');
    if (barra) {
      avis.classList.add('ao-barra');
      avis.title = `Aquest joc es veu millor en ${millor}`;
      avis.querySelector('.ao-text').innerHTML = `Millor en <b>${millor}</b>`;
      avis.querySelector('.ao-tancar').textContent = 'D\'acord';
      const ajuda = barra.querySelector('.ajuda-joc');
      if (ajuda) ajuda.before(avis); else barra.appendChild(avis);
    } else if (op.abans) op.abans.before(avis); else (op.dins || document.querySelector('main')).prepend(avis);

    const pintar = () => {
      const ara = MQ_HORITZONTAL.matches ? 'horitzontal' : 'vertical';
      avis.hidden = ara === millor;
    };
    const canvi = () => pintar();
    MQ_HORITZONTAL.addEventListener ? MQ_HORITZONTAL.addEventListener('change', canvi) : MQ_HORITZONTAL.addListener(canvi);
    avis.querySelector('.ao-tancar').addEventListener('click', () => {
      avis.remove();
      try { localStorage.setItem(clau, '1'); } catch {}
    });
    pintar();
  }

  // ─── Dins de cada joc (v0.43.0) ───
  // · Botó «❓» a la barra de dalt: obre el «Com es juga» d'aquest joc (del manual) en una finestra, sense sortir del joc.
  // · Abans de deixar una partida començada («↺ Nova partida», «← Inici») es pregunta si de debò es vol deixar.
  //   Una partida és «començada» quan ja s'ha tocat alguna cosa a la pantalla de joc i encara no s'ha acabat
  //   (quan surt la celebració final ja no es pregunta).
  function finestra(classe, html) {
    const fons = document.createElement('div');
    fons.className = 'fj-fons ' + classe; fons.hidden = true;
    fons.innerHTML = html;
    document.body.appendChild(fons);
    let tornar = null;
    const obrir = () => { tornar = document.activeElement; fons.hidden = false; document.documentElement.classList.add('fe-oberta');
      const f = fons.querySelector('[data-focus]'); if (f) setTimeout(() => f.focus(), 30); };
    const tancar = () => { fons.hidden = true; document.documentElement.classList.remove('fe-oberta'); if (tornar && tornar.focus) tornar.focus(); };
    fons.addEventListener('click', e => { if (e.target === fons) tancar(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !fons.hidden) { e.stopPropagation(); tancar(); } }, true);
    return { fons, obrir, tancar };
  }

  // Darrers jocs on s'ha començat una partida (els mostra la pantalla d'inici: «Hi vas jugar fa poc»)
  function desaRecent(id) {
    try {
      const k = 'appjocs.recents';
      let r = JSON.parse(localStorage.getItem(k) || '[]');
      if (!Array.isArray(r)) r = [];
      localStorage.setItem(k, JSON.stringify([id, ...r.filter(x => x !== id)].slice(0, 3)));
    } catch {}
  }

  function dinsDelJoc() {
    const barra = document.querySelector('nav.barra-joc');
    if (!barra || !/\/jocs\/[^/]+\/(index\.html)?$/.test(location.pathname)) return;
    const id = location.pathname.replace(/index\.html$/, '').split('/').filter(Boolean).pop();

    // ❓ Com es juga
    const ajuda = document.createElement('button');
    ajuda.type = 'button'; ajuda.className = 'ajuda-joc'; ajuda.title = 'Com es juga';
    ajuda.setAttribute('aria-label', 'Com es juga a aquest joc'); ajuda.textContent = '❓';
    barra.appendChild(ajuda);
    const fa = finestra('fj-ajuda', `<div class="fj-finestra fj-gran" role="dialog" aria-modal="true" aria-label="Com es juga">
        <div class="fj-cap"><b>❓ Com es juga</b><button type="button" class="fj-tanca" data-focus>✕ Tanca</button></div>
        <iframe title="Com es juga" loading="lazy"></iframe></div>`);
    fa.fons.querySelector('.fj-tanca').addEventListener('click', fa.tancar);
    ajuda.addEventListener('click', () => {
      const fr = fa.fons.querySelector('iframe');
      if (!fr.src) fr.src = `../../manual.html?dins=1#joc-${id}`;
      fa.obrir();
    });

    // Sortir d'una partida començada
    const zona = () => document.getElementById('pantalla-joc') || document.querySelector('main');
    let tocat = false;
    const visible = el => el && !el.hidden && !el.closest('[hidden]');
    document.addEventListener('pointerdown', e => {
      const z = zona();
      if (visible(z) && z.contains(e.target) && !e.target.closest('#btn-nova, #btn-nou')) tocat = true;
    }, true);
    document.addEventListener('keydown', e => {
      const z = zona();
      if (visible(z) && z.contains(e.target) && !e.target.closest('#btn-nova, #btn-nou') && !['Tab', 'Shift', 'Escape'].includes(e.key)) tocat = true;
    }, true);
    const acabada = () => !!document.querySelector('.cel-fons');
    const enCurs = () => tocat && visible(zona()) && !acabada();
    const fs = finestra('fj-sortir', `<div class="fj-finestra" role="alertdialog" aria-modal="true" aria-labelledby="fj-sortir-t">
        <h2 id="fj-sortir-t">Vols deixar aquesta partida?</h2>
        <p>Si la deixes, es perd el que portes fet.</p>
        <div class="fj-botons"><button type="button" class="fj-segueix" data-focus>Continuo jugant</button><button type="button" class="fj-deixa">Sí, la deixo</button></div></div>`);
    let pendent = null;
    fs.fons.querySelector('.fj-segueix').addEventListener('click', () => { pendent = null; fs.tancar(); });
    fs.fons.querySelector('.fj-deixa').addEventListener('click', () => {
      const el = pendent; pendent = null; tocat = false; fs.tancar();
      if (!el) return;
      if (el.tagName === 'A') location.href = el.href; else el.click();
    });
    // «← Inici» de dalt (v0.56.1): durant la partida torna a les opcions del joc («← Opcions», fa el mateix que
    // «↺ Nova partida»); des de les opcions, a la pantalla d'inici.
    const enllac = barra.querySelector('a');
    const opcions = document.querySelector('main .inici');
    const nova = () => document.getElementById('btn-nova') || document.getElementById('btn-nou');
    const aLaPartida = () => !!(opcions && nova() && !visible(opcions));
    if (enllac && opcions && nova()) {
      const textInici = enllac.textContent;
      const posarText = () => {
        const t = aLaPartida() ? '← Opcions' : textInici;
        if (enllac.textContent !== t) enllac.textContent = t;
        enllac.title = aLaPartida() ? 'Torna a les opcions del joc' : 'Torna a la pantalla d\'inici';
      };
      posarText();
      new MutationObserver(posarText).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
    }
    document.addEventListener('click', e => {
      const el = e.target.closest('#btn-nova, #btn-nou, nav.barra-joc a');
      if (!el) return;
      if (el.matches('#btn-nova, #btn-nou') && !el.closest('#pantalla-joc, main')) return;
      const desti = el === enllac && aLaPartida() ? nova() : el;
      if (!enCurs()) {
        tocat = false;
        if (desti !== el) { e.preventDefault(); e.stopImmediatePropagation(); desti.click(); }
        return;
      }
      e.preventDefault(); e.stopImmediatePropagation();
      pendent = desti; fs.obrir();
    }, true);
    // Començar una partida nova: encara no s'ha tocat res
    document.addEventListener('click', e => { if (e.target.closest('#btn-comencar')) { tocat = false; desaRecent(id); } }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', dinsDelJoc); else dinsDelJoc();

  // ─── Passar a la següent (v0.43.0) ───
  // Pantalla.despres(fn, ms, ambExplicacio): si hi ha una explicació per llegir (normalment, després d'un error),
  // surt el botó «Següent ▶» al missatge i s'espera que l'infant el premi; si no, passa sol al cap de ms.
  // Torna un identificador que el joc pot aturar amb clearTimeout(), com sempre.
  let espera = null;
  const clearOriginal = global.clearTimeout.bind(global);
  global.clearTimeout = id => { if (espera && id === espera.id) cancelarEspera(); clearOriginal(id); };
  function cancelarEspera() { if (!espera) return; espera.boto.remove(); clearOriginal(espera.id); espera = null; }
  function despres(fn, ms, ambExplicacio) {
    if (!ambExplicacio) return setTimeout(fn, ms);
    cancelarEspera();
    const lloc = document.getElementById('missatge') || document.querySelector('main');
    const boto = document.createElement('button');
    boto.type = 'button'; boto.className = 'btn btn-seguent-auto'; boto.textContent = 'Següent ▶';
    const id = setTimeout(() => {}, 2147483000);
    espera = { id, boto };
    boto.addEventListener('click', () => { if (!espera || espera.boto !== boto) return; cancelarEspera(); fn(); });
    lloc.appendChild(boto);
    setTimeout(() => { if (espera && espera.boto === boto) boto.focus({ preventScroll: true }); }, 50);
    return id;
  }
  // Nova partida, Inici o Comença: el botó «Següent» pendent desapareix
  document.addEventListener('click', e => { if (e.target.closest('#btn-nova, #btn-nou, #btn-comencar')) setTimeout(() => { if (espera && !espera.boto.isConnected) espera = null; }, 0); }, true);

  // ─── L'error no es queda enganxat (v0.49.4) ───
  // Després d'una errada el missatge surt en rosa. En quant l'infant torna a tocar el joc (treu o posa una fitxa,
  // escriu, tria una altra targeta…), el missatge torna al color normal: si ho torna a fer malament, el joc el
  // tornarà a posar en rosa (aquest avís va abans, en fase de captura). Mentre s'espera «Següent ▶» no es toca.
  function calmarErrors(e) {
    if (espera) return;
    if (e.target.closest && e.target.closest('#celebracio-capa, .fj-fons, dialog')) return;
    document.querySelectorAll('main .es-error').forEach(m => { if (!m.contains(e.target)) m.classList.remove('es-error'); });
  }
  document.addEventListener('pointerdown', calmarErrors, true);
  document.addEventListener('keydown', e => { if (!['Tab', 'Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) calmarErrors(e); }, true);

  // ─── Pantalla d'opcions (v0.55.0) ───
  // 1. Cap text de botó no queda tallat: si una paraula no hi cap («MAJÚSCULA», «Contrarellotge»…), la lletra
  //    d'aquell botó s'encongeix una mica (fins al 60 %), com els títols dels jocs.
  // 2. Al mòbil (vertical i apaïsat, v0.55.1) s'aprofita l'alçada: l'espai que sobra fa créixer els botons (fins a --op-max cada fila) i,
  //    si encara en sobra, separa els grups. «Comença!» queda a baix (css: margin-top auto).
  const MQ_MOBIL_V = matchMedia('(orientation: portrait) and (max-width: 600px)');
  const MQ_MOBIL_H = matchMedia('(orientation: landscape) and (max-height: 500px)');
  function ajustarOpcions() {
    document.querySelectorAll('[data-op-ajust]').forEach(b => { b.style.minHeight = ''; b.style.fontSize = ''; b.removeAttribute('data-op-ajust'); });
    document.querySelectorAll('.inici').forEach(i => { i.style.removeProperty('--op-sep'); i.removeAttribute('data-compacte'); });
    const ini = document.querySelector('main.joc.ple > .inici:not([hidden])');
    if (!ini || !ini.offsetParent) return;
    const botons = [...ini.querySelectorAll('.grup:not([hidden]) button')].filter(b => b.offsetParent);
    // 1. Text que no hi cap
    for (const b of botons) {
      if (b.scrollWidth <= b.clientWidth + 1) continue;
      const base = parseFloat(getComputedStyle(b).fontSize);
      b.setAttribute('data-op-ajust', '');
      for (let f = .94; f >= .6 && b.scrollWidth > b.clientWidth + 1; f -= .06) b.style.fontSize = (base * f).toFixed(1) + 'px';
    }
    if (!MQ_MOBIL_V.matches && !MQ_MOBIL_H.matches) return;
    // Espai lliure: alçada de la finestra menys l'alçada natural del contingut (sense estirar main ni body)
    const main = ini.closest('main');
    const lliure = () => {
      main.style.flex = 'none'; document.body.style.minHeight = '0'; ini.style.flex = 'none';
      const h = document.body.offsetHeight;
      main.style.flex = ''; document.body.style.minHeight = ''; ini.style.flex = '';
      return innerHeight - h;
    };
    let espai = lliure();
    // Mòbils molt petits (v0.55.2): si no hi cap, primer s'amaga l'explicació i després els textos petits dels botons
    // (atribut data-compacte, no classe: l'observador no el mira i no torna a començar)
    if (espai < 0) { ini.setAttribute('data-compacte', '1'); espai = lliure(); }
    if (espai < 0) { ini.setAttribute('data-compacte', '2'); espai = lliure(); }
    if (espai <= 4) return;
    // Files de botons: els d'una mateixa graella a la mateixa alçada
    const files = new Map();
    for (const b of botons) {
      const k = b.parentElement;
      if (!files.has(k)) files.set(k, new Map());
      const top = Math.round(b.offsetTop), m = files.get(k);
      if (!m.has(top)) m.set(top, []);
      m.get(top).push(b);
    }
    const max = parseFloat(getComputedStyle(ini).getPropertyValue('--op-max')) || 104;
    const llista = [];
    files.forEach(m => m.forEach(bs => { const h = Math.max(...bs.map(b => b.offsetHeight)); llista.push({ bs, h, marge: Math.max(0, max - h) }); }));
    if (!llista.length) return;
    const aplicar = e => llista.forEach(f => f.bs.forEach(b => { b.setAttribute('data-op-ajust', ''); b.style.minHeight = (f.h + Math.min(e, f.marge)) + 'px'; }));
    // Cerca del creixement més gran que encara hi cap (mesurant de debò: en horitzontal hi ha dues columnes)
    let lo = 0, hi = Math.max(...llista.map(f => f.marge));
    for (let i = 0; i < 12 && hi - lo > 1; i++) { const mig = (lo + hi) / 2; aplicar(mig); if (lliure() >= 6) lo = mig; else hi = mig; }
    aplicar(Math.floor(lo));
    // Al mòbil vertical, el que encara sobra separa els grups (amb un límit); la resta queda sobre «Comença!»
    if (!MQ_MOBIL_V.matches) return;
    const grups = ini.querySelectorAll(':scope > .grup:not([hidden]), :scope > .explica').length;
    espai = lliure();
    if (espai > 8 && grups > 1) ini.style.setProperty('--op-sep', Math.min(36, Math.floor((espai - 8) / grups)) + 'px');
  }
  let opPendent = 0;
  function ajustarOpcionsAviat() { cancelAnimationFrame(opPendent); opPendent = requestAnimationFrame(ajustarOpcions); }
  function iniciarOpcions() {
    if (!document.querySelector('.inici')) return;
    ajustarOpcionsAviat();
    addEventListener('resize', ajustarOpcionsAviat);
    addEventListener('load', ajustarOpcionsAviat);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustarOpcionsAviat);
    // Quan torna la pantalla d'opcions, quan canvien els grups (Recta «A mida») o quan arriben els temes (Anagrames)
    new MutationObserver(ajustarOpcionsAviat).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden', 'class'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciarOpcions); else iniciarOpcions();

  global.Pantalla = { dalt, sota, avisOrientacio, despres };
})(window);
