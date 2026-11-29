// Fitxes per imprimir (v0.56.0)
// Un joc que es pot fer en paper crida Imprimir.preparar({...}) i surt el botó «🖨️ Imprimir» a la barra de dalt, al
// costat del ❓, mentre es veu la pantalla d'opcions (només a tauleta i ordinador: css/styles.css). Abans de res es fa
// una pregunta per comprovar que és una persona adulta (v0.56.1). Després, una vista prèvia amb dos fulls A4:
//   1. la fitxa: capçalera (joc, opcions triades, Nom i Data), què s'ha de fer, els exercicis i «Com ha anat?»
//      (una cara amb ulls i sense boca: l'infant hi dibuixa la boca);
//   2. les solucions, en un full a part («📄 Full de solucions» a la barra de la vista: es pot treure; es recorda);
// «Exercicis per full» (v0.56.3): la partida sencera, 6, 4, 2 o 1. Com menys n'hi ha, més grans surten (per a infants
// amb dificultats visuals). Els exercicis sempre creixen fins a omplir el full (com a molt el 250 %).
//   0. opcional, abans de tot: «📘 Com es juga» (v0.56.3): els passos del joc i un exemple (el mateix exercici sense
//      fer i fet), per a l'infant o per a l'adult que l'acompanya. També es recorda.
// «Fitxes» (v0.56.3): 1, 3, 5, 10 o 20 fitxes de cop, totes diferents (una col·lecció per a diversos dies); els fulls
// de solucions van al final, en el mateix ordre. Es recorda.
// «Una altra» torna a generar els exercicis amb les mateixes opcions. Colors de l'app, sempre en mode clar.
//
// El joc dona:
//   joc: 'piramide', titol: 'La piràmide de números', icona: '🔺',
//   enunciat: 'A cada maó hi va la suma dels dos de sota.',   // o una funció, si depèn de les opcions
//   opcions: () => 'Fàcil · 4 pisos',                      // text de la capçalera (opcions triades)
//   generar: () => ({ exercicis: [html…], solucions: [html…], columnes: 2 }),
//   notaSolucions: 'Hi pot haver més d\'una manera de fer-ho.',  // opcional: només al full de solucions
//   passos: ['Mira…', 'Escriu…'],                                  // la pàgina «Com es juga» (si no n'hi ha, l'enunciat)
//   consell: 'Per a l\'adult: …'                                    // opcional, al peu de «Com es juga»
(function (global) {
  let def = null, capa = null;

  const CARA = `<svg class="fu-cara" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="#FFFBE0" stroke="#3B3355" stroke-width="3"/>
      <circle cx="35" cy="40" r="5.5" fill="#3B3355"/><circle cx="65" cy="40" r="5.5" fill="#3B3355"/></svg>`;
  const BOQUES = `<svg class="fu-boques" viewBox="0 0 96 20" aria-hidden="true" fill="none" stroke="#6B6385" stroke-width="2.5" stroke-linecap="round">
      <path d="M4 6 Q16 18 28 6"/><path d="M38 11 H58"/><path d="M68 15 Q80 3 92 15"/></svg>`;

  const CLAU_SOL = 'appjocs.fitxa.solucions', CLAU_EXP = 'appjocs.fitxa.explicacio', CLAU_QUANTS = 'appjocs.fitxa.quants', CLAU_COPIES = 'appjocs.fitxa.copies';
  const COPIES = [1, 3, 5, 10, 20];   // quantes fitxes es fan de cop (botons)
  const MAX_COPIES = 30;              // el màxim que es pot escriure a «Altre»
  // Exercicis per full: la partida sencera o menys (i més grans). Amb menys, la partida es reparteix en diversos fulls
  // (v0.56.5: 10 exercicis a 3 per full → 3 + 3 + 3 + 1; no se'n perd cap)
  const QUANTS = ['tots', 6, 5, 4, 3, 2, 1];
  let adultOk = false;   // un cop respost bé, no es torna a preguntar fins que es torna a carregar la pàgina

  function preparar(d) {
    def = d;
    const barra = document.querySelector('nav.barra-joc');
    if (!barra) return;
    const b = document.createElement('button');
    b.type = 'button'; b.id = 'btn-imprimir'; b.className = 'btn-imprimir';
    b.title = 'Fitxa per imprimir'; b.setAttribute('aria-label', 'Fitxa per imprimir');
    b.innerHTML = '🖨️ <span>Imprimir</span>';
    const ajuda = barra.querySelector('.ajuda-joc');
    if (ajuda) ajuda.before(b); else barra.appendChild(b);
    b.addEventListener('click', () => adultOk ? obrir() : preguntaAdult());
    // Només mentre es veu la pantalla d'opcions (la fitxa es fa amb aquestes opcions)
    const ini = document.querySelector('main .inici');
    if (ini) {
      // Només es toca si canvia: posar hidden (encara que sigui el mateix valor) és un canvi que l'observador tornaria a veure
      const mirar = () => { const amagat = ini.hidden || !!ini.closest('[hidden]'); if (b.hidden !== amagat) b.hidden = amagat; };
      mirar();
      new MutationObserver(mirar).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
    }
  }

  // ---------------- Comprovació: només una persona adulta pot fer una fitxa ----------------
  function preguntaAdult() {
    const a = 11 + Math.floor(Math.random() * 9), b = 3 + Math.floor(Math.random() * 7);
    let fons = document.querySelector('.fv-adult');
    if (!fons) {
      fons = document.createElement('div');
      fons.className = 'fv-adult';
      fons.innerHTML = `<form class="fv-adult-caixa" role="dialog" aria-modal="true" aria-labelledby="fv-adult-titol">
          <h2 id="fv-adult-titol">🔒 Per a persones adultes</h2>
          <p>Per fer una fitxa per imprimir, respon aquesta operació:</p>
          <label class="fv-adult-op"><span></span> = <input type="text" inputmode="numeric" autocomplete="off" maxlength="4" aria-label="Resultat"></label>
          <p class="fv-adult-avis" aria-live="polite"></p>
          <div class="fv-adult-botons"><button type="submit" class="btn">Continua</button><button type="button" class="fv-adult-cancel">Cancel·la</button></div>
        </form>`;
      document.body.appendChild(fons);
      fons.querySelector('.fv-adult-cancel').addEventListener('click', () => { fons.hidden = true; });
      fons.addEventListener('keydown', e => { if (e.key === 'Escape') fons.hidden = true; });
      fons.querySelector('form').addEventListener('submit', e => {
        e.preventDefault();
        const inp = fons.querySelector('input');
        if (Number(inp.value.trim()) === Number(fons.dataset.r)) { adultOk = true; fons.hidden = true; obrir(); }
        else { fons.querySelector('.fv-adult-avis').textContent = 'No és correcte. Prova amb aquesta altra.'; nova(); }
      });
    }
    function nova() {
      const x = 11 + Math.floor(Math.random() * 9), y = 3 + Math.floor(Math.random() * 7);
      fons.dataset.r = x * y;
      fons.querySelector('.fv-adult-op span').textContent = `${x} × ${y}`;
      const inp = fons.querySelector('input'); inp.value = ''; inp.focus();
    }
    fons.querySelector('.fv-adult-avis').textContent = '';
    fons.hidden = false;
    fons.dataset.r = a * b;
    fons.querySelector('.fv-adult-op span').textContent = `${a} × ${b}`;
    const inp = fons.querySelector('input'); inp.value = ''; setTimeout(() => inp.focus(), 30);
  }

  // sol: false (fitxa) · true (solucions) · 'explica' (com es juga)
  // enunc: l'enunciat d'aquesta fitxa (pot dependre dels exercicis) · num: «3/10» quan se'n fan diverses
  function capcalera(sol, enunc, num) {
    const opc = def.opcions ? def.opcions() : '';
    const enunciat = enunc !== undefined ? enunc : (typeof def.enunciat === 'function' ? def.enunciat() : def.enunciat);
    const n = num ? ` <span class="fu-n">${num}</span>` : '';
    if (sol === 'explica') return `<header class="fu-cap">
        <div class="fu-titol"><span class="fu-icona">${def.icona || ''}</span> ${def.titol} <span class="fu-exp">· Com es juga</span></div>
        ${opc ? `<div class="fu-opcions">${opc}</div>` : ''}</header>`;
    return `<header class="fu-cap">
        <div class="fu-titol"><span class="fu-icona">${def.icona || ''}</span> ${def.titol}${sol ? ' <span class="fu-sol">· Solucions</span>' : ''}${n}</div>
        ${opc ? `<div class="fu-opcions">${opc}</div>` : ''}
        ${sol ? '' : '<div class="fu-nom"><span>Nom: <i></i></span><span>Data: <i></i></span></div>'}
      </header>
      ${enunciat ? `<p class="fu-enunciat">${enunciat}</p>` : ''}
      ${sol && def.notaSolucions ? `<p class="fu-nota">${def.notaSolucions}</p>` : ''}`;
  }

  // creix === false: el joc mesura les peces amb l'amplada de la columna (cqi); fer-les créixer amb zoom només
  // engrandiria els marges i el número i les peces quedarien més petites. Llavors només s'encongeix si no hi cap.
  // inici: el número del primer exercici (els fulls d'una mateixa fitxa segueixen la numeració) · files: les files d'un full
  // sencer, perquè el darrer full (amb menys exercicis) tingui les caixes de la mateixa mida i no les estiri
  function graella(llista, cols, classe, creix, inici = 0, files = 0) {
    return `<div class="fu-exercicis ${classe || ''}" style="--cols:${cols}${files ? `;grid-template-rows:repeat(${files}, minmax(min-content, 1fr))` : ''}"${creix === false ? ' data-creix="no"' : ''}>` +
      llista.map((h, i) => `<div class="fu-ex"><span class="fu-num">${inici + i + 1}</span><div class="fu-cos">${h}</div></div>`).join('') +
      '</div>';
  }

  function pintar() {
    // Exemple per a «Com es juga»: un altre exercici, sense fer i fet. Es genera abans que la fitxa, perquè un joc
    // pot deixar dades per a l'enunciat (Paraula amagada: l'abecedari de la fitxa)
    const ex = def.generar();
    const enunciatDe = () => typeof def.enunciat === 'function' ? def.enunciat() : def.enunciat;
    // Quantes fitxes i quants exercicis per full
    let quants = 'tots', copies = 1;
    try {
      const q = localStorage.getItem(CLAU_QUANTS); if (q) quants = q === 'tots' ? 'tots' : Number(q);
      const c = Number(localStorage.getItem(CLAU_COPIES)); if (c >= 1 && c <= MAX_COPIES) copies = Math.round(c);
    } catch {}
    let total = 0, nFulls = 1;
    const fitxes = Array.from({ length: copies }, () => {
      const r = def.generar();
      r.enunc = enunciatDe();   // just després de generar: l'enunciat pot dependre dels exercicis
      total = r.exercicis.length;
      // La partida es reparteix en fulls de n exercicis (el darrer, amb els que quedin)
      const n = quants === 'tots' ? total : Math.max(1, Math.min(quants, total));
      r.cols = n <= 2 ? 1 : Math.min(r.columnes || 2, n);
      r.files = Math.ceil(n / r.cols);
      r.fulls = [];
      for (let i = 0; i < total; i += n) r.fulls.push({ inici: i, ex: r.exercicis.slice(i, i + n), sol: r.solucions.slice(i, i + n) });
      nFulls = r.fulls.length;
      return r;
    });
    capa.dataset.copies = copies; capa.dataset.fulls = nFulls;
    pintarQuants(total, quants);
    pintarCopies(copies);
    const fulls = capa.querySelector('.fv-fulls');
    const enunciat = fitxes[0].enunc;
    const passos = def.passos ? (typeof def.passos === 'function' ? def.passos() : def.passos) : [enunciat];
    const apilat = true;   // l'exemple sempre un a sobre de l'altre (així té tota l'amplada)
    fulls.innerHTML = `
      <section class="full fu-explica">
        ${capcalera('explica')}
        <div class="fu-bloc"><h3>Què s'ha de fer</h3><ol class="fu-passos">${passos.map(p => `<li>${p}</li>`).join('')}</ol></div>
        <div class="fu-bloc fu-exemple"><h3>Un exemple</h3>
          <div class="fu-ab${apilat ? ' apilat' : ''}">
            <div class="fu-ab-q"><span class="fu-ab-t">Així surt</span><div class="fu-cos">${ex.exercicis[0]}</div></div>
            <div class="fu-ab-fletxa" aria-hidden="true">${apilat ? '⬇' : '➜'}</div>
            <div class="fu-ab-q amb-solucions"><span class="fu-ab-t">Així es fa</span><div class="fu-cos">${ex.solucions[0]}</div></div>
          </div>
        </div>
        ${def.consell ? `<p class="fu-consell">💡 ${def.consell}</p>` : ''}
        <div class="fu-marca">🧩 Juguem?</div>
      </section>
` + fitxes.map((r, k) => r.fulls.map((f, p) => `
      <section class="full fu-fitxa ${r.classe || ''}${k === copies - 1 && p === r.fulls.length - 1 ? ' darrera' : ''}" data-k="${k}">
        ${capcalera(false, r.enunc, etiqueta(k, copies, p, r.fulls.length))}
        ${graella(f.ex, r.cols, '', r.creix, f.inici, r.fulls.length > 1 ? r.files : 0)}
        <footer class="fu-peu">
          <div class="fu-com"><b>Com ha anat?</b><span>Dibuixa-hi la boca</span>${BOQUES}</div>
          ${CARA}
          <div class="fu-obs">Observacions:<i></i><i></i></div>
        </footer>
        <div class="fu-marca">🧩 Juguem?</div>
      </section>`).join('')).join('') + fitxes.map((r, k) => r.fulls.map((f, p) => `
      <section class="full fu-solucions ${r.classe || ''}" data-k="${k}">
        ${capcalera(true, r.enunc, etiqueta(k, copies, p, r.fulls.length))}
        ${graella(f.sol, r.cols, 'amb-solucions', r.creix, f.inici, r.fulls.length > 1 ? r.files : 0)}
        <footer class="fu-peu fu-peu-buit" aria-hidden="true"><div class="fu-com"><b>Com ha anat?</b><span>Dibuixa-hi la boca</span>${BOQUES}</div>${CARA}<div class="fu-obs">Observacions:<i></i><i></i></div></footer>
        <div class="fu-marca">🧩 Juguem?</div>
      </section>`).join('')).join('');
    textAjuda();
    // Es mesura quan les lletres i els emojis ja són a punt; si després encara canvia alguna cosa (un dibuix que
    // acaba de carregar), es torna a mirar, però només es refà si algun full no hi cap
    const fer = () => requestAnimationFrame(encabir);
    if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(fer); else fer();
    clearTimeout(pintar.t);
    pintar.t = setTimeout(() => { if ([...capa.querySelectorAll('.full')].some(f => f.offsetParent && noHiCap(f))) encabir(); }, 700);
  }

  // El full (o la seva graella d'exercicis) desborda?
  function noHiCap(full) {
    const ex = full.querySelector('.fu-exercicis') || full.querySelector('.fu-exemple');
    if (!ex) return false;
    if (ex.scrollHeight > ex.clientHeight + 1 || ex.scrollWidth > ex.clientWidth + 1 || full.scrollHeight > full.clientHeight + 1) return true;
    return [...ex.querySelectorAll('.fu-ex, .fu-ab > div')].some(desquadrat);
  }
  // Quan es fa molt gran, una peça pot sortir de la seva caixa o trepitjar-ne una altra sense que la graella desbordi
  // (v0.56.4: el «Sí» sobre la frase, opcions fora del requadre). Això també compta com a «no hi cap».
  function desquadrat(caixa) {
    // El contingut ha de quedar dins de l'espai de l'exercici (.fu-cos), no només dins del requadre: si en surt per
    // l'esquerra, trepitja el número (i això el scrollWidth no ho veu)
    const cos = caixa.querySelector(':scope > .fu-cos');
    const c = (cos || caixa).getBoundingClientRect();
    const dins = r => r.width === 0 || (r.left >= c.left - 1 && r.right <= c.right + 1 && r.top >= c.top - 1 && r.bottom <= c.bottom + 1);
    for (const el of (cos || caixa).querySelectorAll('*')) {
      if (el.closest('svg') && el.tagName.toLowerCase() !== 'svg') continue;
      const d = getComputedStyle(el).display;
      // (els elements en línia amb farciment poden sobresortir unes dècimes per dalt i per baix sense trepitjar res)
      if (d !== 'inline' && !dins(el.getBoundingClientRect())) return true;
      // Text més ample que la seva columna (una paraula que no cap i en surt per sobre del costat)
      if (d !== 'inline' && el.clientWidth && el.scrollWidth > el.clientWidth + 1 && el.tagName.toLowerCase() !== 'svg') return true;
      if (!/flex|grid/.test(d)) continue;
      const fills = [...el.children].filter(f => f.tagName.toLowerCase() !== 'svg' && getComputedStyle(f).position !== 'absolute').map(f => f.getBoundingClientRect()).filter(r => r.width && r.height);
      for (let i = 0; i < fills.length; i++) for (let j = i + 1; j < fills.length; j++) {
        const A = fills[i], B = fills[j];
        if (A.left < B.right - 1 && B.left < A.right - 1 && A.top < B.bottom - 1 && B.top < A.bottom - 1) return true;
      }
    }
    return false;
  }
  // La mida més gran (de .05 en .05, entre min i max) amb què hi cap: cerca binària (són poques mesures)
  function mesMida(el, full, min, max) {
    let lo = Math.round(min * 20), hi = Math.round(max * 20);
    el.style.zoom = lo / 20;
    if (noHiCap(full)) return lo / 20;
    while (lo < hi) {
      const mig = Math.ceil((lo + hi) / 2);
      el.style.zoom = mig / 20;
      if (noHiCap(full)) hi = mig - 1; else lo = mig;
    }
    el.style.zoom = lo / 20;
    return lo / 20;
  }

  // Si els exercicis no hi caben en un full, s'encongeixen una mica (zoom) fins que hi caben
  function encabir() {
    capa.querySelectorAll('.full').forEach(full => {
      const ex = full.querySelector('.fu-exercicis') || full.querySelector('.fu-exemple');
      if (!ex || !full.offsetParent) return;
      ex.style.zoom = '';
      if (ex.classList.contains('fu-exercicis')) {
        // Els exercicis: tan grans com hi càpiguen (del 55 % al 250 %)
        mesMida(ex, full, .55, ex.dataset.creix === 'no' ? 1 : 2.5);
      } else {
        // «Com es juga»: si no hi cap, s'encongeix tot l'exemple; si hi cap, l'exemple creix (fins al 160 %)
        const ab = ex.querySelector('.fu-ab'); ab.style.zoom = '';
        if (noHiCap(full)) mesMida(ex, full, .55, 1);
        else mesMida(ab, full, 1, 1.6);
      }
    });
    // Cada fitxa i les seves solucions, a la mateixa mida (la més petita de totes dues)
    capa.querySelectorAll('.fu-fitxa').forEach(f => {
      const graelles = [...capa.querySelectorAll(`.full[data-k="${f.dataset.k}"] .fu-exercicis`)];
      const zMin = Math.min(...graelles.map(g => parseFloat(g.style.zoom) || 1));
      graelles.forEach(g => { g.style.zoom = zMin.toFixed(2); });
    });
    ajustarVista();
  }

  // A la pantalla, el full es veu sencer encara que la finestra sigui estreta
  function ajustarVista() {
    if (!capa) return;
    const ample = capa.querySelector('.fv-fulls').clientWidth - 24;
    const z = Math.min(1, ample / (210 * 96 / 25.4));
    capa.style.setProperty('--fv-zoom', z.toFixed(3));
  }

  function obrir() {
    if (!capa) {
      capa = document.createElement('div');
      capa.className = 'fitxa-vista';
      capa.setAttribute('role', 'dialog');
      capa.setAttribute('aria-modal', 'true');
      capa.setAttribute('aria-label', 'Fitxa per imprimir');
      capa.innerHTML = `<div class="fv-barra">
          <b>🖨️ Fitxa per imprimir</b>
          <span class="fv-botons">
            <span class="fv-quants fv-copies" role="group" aria-label="Quantes fitxes"><span>Fitxes:</span></span>
            <span class="fv-quants fv-perfull" role="group" aria-label="Exercicis per full"><span>Exercicis per full:</span></span>
            <button type="button" class="fv-exp" aria-pressed="false">📘 Com es juga</button>
            <button type="button" class="fv-sol" aria-pressed="true">📄 Full de solucions</button>
            <button type="button" class="btn fv-imprimeix">🖨️ Imprimeix</button>
            <button type="button" class="fv-altra">🔄 Una altra</button>
            <button type="button" class="fv-tanca">✕ Tanca</button>
          </span>
        </div>
        <p class="fv-ajuda"></p>
        <div class="fv-fulls"></div>`;
      document.body.appendChild(capa);
      capa.querySelector('.fv-imprimeix').addEventListener('click', () => print());
      capa.querySelector('.fv-altra').addEventListener('click', pintar);
      capa.querySelector('.fv-tanca').addEventListener('click', tancar);
      capa.querySelector('.fv-sol').addEventListener('click', () => { posarSolucions(capa.classList.contains('sense-solucions')); });
      capa.querySelector('.fv-exp').addEventListener('click', () => { posarExplicacio(!capa.classList.contains('amb-explica')); });
      addEventListener('resize', ajustarVista);
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && capa && !capa.hidden) tancar(); });
    }
    capa.hidden = false;
    document.documentElement.classList.add('amb-fitxa');
    let sol = true, exp = false;
    try { sol = localStorage.getItem(CLAU_SOL) !== 'no'; exp = localStorage.getItem(CLAU_EXP) === 'si'; } catch {}
    capa.classList.toggle('amb-explica', exp); capa.querySelector('.fv-exp').setAttribute('aria-pressed', exp);
    posarSolucions(sol, true);
    pintar();
    capa.querySelector('.fv-imprimeix').focus();
  }

  // Amb o sense full de solucions i pàgina «Com es juga» (es recorda per a la propera vegada)
  function posarSolucions(amb, senseDesar) {
    capa.classList.toggle('sense-solucions', !amb);
    capa.querySelector('.fv-sol').setAttribute('aria-pressed', amb);
    textAjuda();
    if (!senseDesar) try { localStorage.setItem(CLAU_SOL, amb ? 'si' : 'no'); } catch {}
  }
  function posarExplicacio(amb) {
    capa.classList.toggle('amb-explica', amb);
    capa.querySelector('.fv-exp').setAttribute('aria-pressed', amb);
    textAjuda();
    try { localStorage.setItem(CLAU_EXP, amb ? 'si' : 'no'); } catch {}
    requestAnimationFrame(encabir);
  }
  // Botons «Exercicis per full»: només els que tenen sentit per a aquest joc (menys que la partida sencera)
  // Camp «Altre» d'un grup (v0.56.4): s'hi pot escriure qualsevol nombre (de min a max). Es marca en blau quan el
  // valor triat no és cap dels botons. Enter o sortir del camp l'aplica; si no és vàlid, torna al valor d'abans.
  function campAltre(g, valor, esBoto, min, max, desar, nom) {
    let inp = g.querySelector('.fv-altre');
    if (!inp) {
      inp = document.createElement('input');
      inp.className = 'fv-altre'; inp.type = 'text'; inp.inputMode = 'numeric'; inp.maxLength = 2;
      inp.placeholder = 'Altre'; inp.autocomplete = 'off';
      const aplicar = () => {
        const n = parseInt(inp.value, 10);
        if (Number.isFinite(n) && n >= inp._min && n <= inp._max) { desar(n); pintar(); }
        else inp.value = inp._ara;
      };
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); aplicar(); inp.blur(); } });
      inp.addEventListener('change', aplicar);
      inp.addEventListener('input', () => { inp.value = inp.value.replace(/\D/g, ''); });
      g.appendChild(inp);
    }
    inp._min = min; inp._max = max;
    inp.title = inp.ariaLabel = `${nom}: escriu un nombre de l'${min} al ${max}`;
    inp._ara = esBoto ? '' : String(valor);
    inp.value = inp._ara;
    inp.classList.toggle('actiu', !esBoto);
  }

  // Botons «Exercicis per full»: només els valors més petits que la partida, i «Altre» per escriure'n un
  function pintarQuants(total, actual) {
    const g = capa.querySelector('.fv-perfull');
    g.querySelectorAll('button').forEach(b => b.remove());
    const botons = QUANTS.filter(q => q === 'tots' || q < total);
    const altre = g.querySelector('.fv-altre');
    botons.forEach(q => {
      const b = document.createElement('button');
      b.type = 'button'; b.dataset.q = q; b.textContent = q === 'tots' ? `Tots (${total})` : q;
      b.setAttribute('aria-pressed', String(q === actual || (q === 'tots' && (actual === 'tots' || actual >= total))));
      b.addEventListener('click', () => { try { localStorage.setItem(CLAU_QUANTS, String(q)); } catch {} pintar(); });
      g.insertBefore(b, altre);
    });
    const esBoto = actual === 'tots' || actual >= total || botons.includes(actual);
    campAltre(g, actual, esBoto, 1, total, n => { try { localStorage.setItem(CLAU_QUANTS, n >= total ? 'tots' : String(n)); } catch {} }, 'Exercicis per full');
  }

  // Botons «Fitxes»: quantes se'n fan de cop, totes diferents; «Altre» fins a 30
  function pintarCopies(actual) {
    const g = capa.querySelector('.fv-copies');
    if (!g.querySelector('button')) COPIES.forEach(c => {
      const b = document.createElement('button');
      b.type = 'button'; b.dataset.c = c; b.textContent = c;
      b.addEventListener('click', () => { try { localStorage.setItem(CLAU_COPIES, String(c)); } catch {} pintar(); });
      g.appendChild(b);
    });
    g.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.c) === actual)));
    campAltre(g, actual, COPIES.includes(actual), 1, MAX_COPIES, n => { try { localStorage.setItem(CLAU_COPIES, String(n)); } catch {} }, 'Quantes fitxes');
  }

  // «2/5 · full 1/3»: quina fitxa és i, si la partida ocupa diversos fulls, quin full
  function etiqueta(k, copies, p, nFulls) {
    const parts = [];
    if (copies > 1) parts.push(`${k + 1}/${copies}`);
    if (nFulls > 1) parts.push(`full ${p + 1}/${nFulls}`);
    return parts.join(' · ');
  }

  function textAjuda() {
    const copies = Number(capa.dataset.copies) || 1, P = Number(capa.dataset.fulls) || 1;
    const exp = capa.classList.contains('amb-explica'), sol = !capa.classList.contains('sense-solucions');
    const parts = [];
    if (exp) parts.push('«Com es juga»');
    const enFulls = P > 1 ? ` (${P} fulls${copies > 1 ? ' cadascuna' : ''})` : '';
    parts.push((copies === 1 ? 'la fitxa' : `${copies} fitxes diferents`) + enFulls);
    if (sol) parts.push((copies === 1 ? 'les solucions' : 'les solucions de cada fitxa') + (P > 1 ? ` (${P} fulls${copies > 1 ? ' cadascuna' : ''})` : '') + (copies > 1 ? ', al final i en el mateix ordre' : ''));
    const n = (exp ? 1 : 0) + copies * P * (sol ? 2 : 1);
    const nom = ['', 'un', 'dos', 'tres'][n] || n;
    capa.querySelector('.fv-ajuda').textContent = `${n === 1 ? 'Surt un full' : `Surten ${nom} fulls`}: ` +
      (parts.length === 1 ? parts[0] : parts.slice(0, -1).join(', ') + ' i ' + parts[parts.length - 1]) + '. Si l\'impressora ho pregunta, tria A4 i «Gràfics de fons».';
  }

  function tancar() {
    capa.hidden = true;
    document.documentElement.classList.remove('amb-fitxa');
    const b = document.getElementById('btn-imprimir'); if (b) b.focus();
  }

  // Tauler d'«uneix amb una línia» (comú a tots els jocs): esq i dre són els textos de cada costat, tal com surten a la
  // fitxa; bona[i] és la posició a dre de la parella d'esq[i]. Al full de solucions, les mateixes posicions i les línies
  // (creuades) de punt a punt. Totes les files fan la mateixa alçada, perquè les línies caiguin al seu lloc.
  function uneix(esq, dre, bona, sol, opc = {}) {
    const n = esq.length;
    // Cada peça amb la seva cel·la (grid-area): les línies ocupen tota la columna del mig, per sobre dels punts
    // (sense position: absolute, que a la impressió amb zoom es descol·loca)
    const files = esq.map((e, i) => `<span class="fu-u-e" style="grid-area:${i + 1}/1"><b>${e}</b></span><span class="fu-u-mig" style="grid-area:${i + 1}/2"><i></i><i></i></span><span class="fu-u-d" style="grid-area:${i + 1}/3"><b>${dre[i]}</b></span>`).join('');
    const linies = sol ? `<svg class="fu-u-linies" style="grid-area:1/2/${n + 1}/3" viewBox="0 0 100 ${n * 10}" preserveAspectRatio="none" aria-hidden="true">` +
      esq.map((_, i) => `<line x1="7" y1="${i * 10 + 5}" x2="93" y2="${bona[i] * 10 + 5}"/>`).join('') + '</svg>' : '';
    return `<div class="fu-uneix${opc.maj ? ' maj' : ''}" style="--n:${n}">${files}${linies}</div>`;
  }

  global.Imprimir = { preparar, uneix };
})(window);
