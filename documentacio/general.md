# Com funciona l'app

[← Índex](README.md)

«Juguem?» (abans AppJocs) és una PWA (una web que es pot instal·lar com una app) feta només amb HTML, CSS i JavaScript. No hi ha cap pas de compilació: el que hi ha a la carpeta és el que es publica.

## Estructura de carpetes

| Ruta                                             | Què és                                                          |
| ------------------------------------------------ | --------------------------------------------------------------- |
| `index.html` + `js/app.js`                       | Pantalla d'inici (llançadora) amb les targetes dels jocs        |
| `manual.html`                                    | Manual d'ús per a famílies i mestres (botó a ⚙️ Opcions)        |
| `css/styles.css`                                 | Estils comuns i colors                                          |
| `sw.js`                                          | Service worker: fa que l'app funcioni sense connexió            |
| `manifest.webmanifest`, `icons/`                 | Dades i icones per instal·lar l'app                             |
| `js/preferencies.js`                             | Opcions generals (nom, temporitzador, comptar errors)           |
| `js/celebracio.js`                               | Celebracions (petita en encertar i gran en acabar la partida)   |
| `js/pantalla.js`                                 | Avís d'orientació i càlculs de mida de pantalla                 |
| `js/entrada-numero.js`, `js/finestra-entrada.js` | Teclat per escriure números (i la finestra gran al mòbil)       |
| `jocs/jocs.json`                                 | Llista de jocs que surten a la pantalla d'inici                 |
| `jocs/<id>/`                                     | Cada joc a la seva carpeta (`index.html` i, si en té, els JSON) |
| `documentacio/`                                  | Aquesta documentació (no es publica)                            |

## La pantalla d'inici i `jocs/jocs.json`

La pantalla d'inici llegeix `jocs/jocs.json` i pinta una targeta per joc, ordenades pel número. Cada entrada té:

| Camp         | Exemple              | Per a què serveix                                           |
| ------------ | -------------------- | ----------------------------------------------------------- |
| `id`         | `"intrus"`           | Nom de la carpeta del joc (`jocs/intrus/`)                  |
| `num`        | `19`                 | Número gran de la targeta; també es pot buscar escrivint-lo |
| `nom`        | `"Busca l'intrús"`   | Títol de la targeta (surt en majúscules)                    |
| `icona`      | `"🕵️‍♀️"`               | Emoji de la targeta                                         |
| `descripcio` | `"Quatre dibuixos…"` | Text curt de la targeta                                     |
| `objectiu`   | `"Trobar l'intrús…"` | Es fa servir per al buscador                                |
| `categories` | `["lletres"]`        | Filtre de la pantalla d'inici: `xifres` o `lletres`         |
| `estat`      | `"actiu"`            | `actiu`, `properament` (targeta grisa) o `ocult` (no surt)  |

La pantalla d'inici és pensada per a tauleta: 3 targetes per fila en horitzontal i 2 en vertical. Si no hi caben totes, llisca cap avall. El buscador troba per nom, per descripció o pel número del joc.

### Altres elements de la pantalla d'inici (v0.45.0)

- **🕘 Hi vas jugar fa poc:** sota el buscador, els 3 últims jocs on s'ha començat una partida. `js/pantalla.js` desa l'`id` del joc a `appjocs.recents` (llista JSON, el més recent primer, màxim 3) cada vegada que es prem `#btn-comencar`; `pintarRecents()` d'`app.js` la llegeix. La fila no surt si no hi ha historial, ni mentre es busca o hi ha un filtre. Al mòbil, cada joc és una targeta petita amb la icona i el nom en dues línies.
- **⚙️ Opcions:** a la tauleta i a l'ordinador el botó diu «⚙️ Opcions»; al mòbil només hi ha la icona.
- **📖 Manual d'ús:** botó al peu, sobre el número de versió.
- **Ou de Pasqua (v0.46.0):** tocant 5 cops seguits el títol «🧩 Juguem?» (menys de 1,2 s entre tocs), els números grans de les targetes fan un degradat de lila fluix a rosa fluix (`html.ou-pasqua`, amb una petita animació). 5 tocs més el treuen. Es recorda a `appjocs.ou-pasqua`. No surt al manual: és una sorpresa.
- **Ou de Pasqua de la versió (v0.47.0):** dos tocs seguits (menys de 0,45 s) al número de versió del peu: surt ❤️ durant 3 s, després un gat negre 🐈‍⬛ durant 1 s, i torna la versió. Mentre dura no es pot tornar a engegar; l'alçada del peu no canvia. Tampoc surt al manual.
- **Ou de Pasqua del gat (v0.54.0):** escrivint «gat» a la pantalla d'inici (al buscador o amb el teclat a qualsevol lloc), un gat negre petit (dibuix SVG propi des de v0.54.3: l'emoji 🐈‍⬛ mira a un costat diferent segons el sistema i anava d'esquenes; en mode fosc porta un contorn clar) surt a dalt a l'esquerra (v0.54.2), avança saltant un tros (fins al 15 % de l'amplada, sense arribar al títol), s'atura a dir «miau!», es gira i torna de cara saltant fins a desaparèixer (`gatPasseja()` a `js/app.js`, `.gat-passeja` a `css/styles.css`). Sense moviment si el dispositiu ho demana.
- **Ou de Pasqua del rellotge (v0.54.0):** buscant «hora» (o «quina hora és», «rellotge»), en lloc dels jocs surt un rellotge d'agulles que es mou i l'hora en números («Són les 10:25»), que ajuda a aprendre a llegir l'hora (`pintarRellotge()`).
- **Ou de Pasqua de la superestrella (v0.54.0):** a `js/celebracio.js`, tres partides seguides amb 3 estrelles (de qualsevol joc) fan una celebració especial: «Superestrella!», corona 👑, vora groga i «3 partides seguides amb 3 estrelles!» (també a les 6, 9…). Ratxa a `appjocs.ratxa`; les partides sense estrelles (dos jugadors o jugadores, o sense comptar errors) no compten ni la trenquen. Cap d'aquests tres surt al manual.

## Opcions generals (⚙️)

Les guarda `js/preferencies.js` al dispositiu (`localStorage`, clau `appjocs.preferencies`) i les fan servir tots els jocs:

- **Nom:** surt en algunes felicitacions («Molt bé, Anna!») i a la celebració final.
- **Temporitzador Sí/No:** amb «No», els jocs amaguen l'opció de temps i es juga sense temps.
- **Comptar errors i intents Sí/No:** amb «No», no hi ha comptadors, rècords ni estrelles; els errors continuen sortint en rosa.
- **Aparença Automàtic/Clar/Fosc (v0.42.0):** `Preferencies.aparenca()` i `Preferencies.aplicarAparenca()`. «Clar» i «Fosc» es posen a `<html data-tema="…">`; «Automàtic» no posa res i mana el dispositiu (`prefers-color-scheme`). Cada pàgina té, al `<head>` abans del CSS, un script d'una línia que llegeix la preferència i posa `data-tema` de seguida (perquè no parpellegi en clar).

### Mode fosc: com està fet

- Les variables de `css/styles.css` canvien en fosc: `--fons`, `--superficie`, `--vora`, `--text`, `--text-suau`, `--ombra`. Els cinc colors de la paleta **no** canvien.
- **`--tinta`** és el text que va sobre els colors pastel: sempre fosc (#3B3355). Tota regla que pinta un fons amb un color de la paleta (o un `color-mix` de més del 45 %) ha de dur `color: var(--tinta)`; si no, en fosc el text sortiria clar sobre el pastel.
- Els tints suaus (`color-mix(in srgb, var(--c-…) 25%, var(--superficie))`) es barregen amb la superfície, no amb `white`: en clar queden igual i en fosc queden foscos (text normal, `var(--text)`).
- No escriure colors a mà (`white`, `#fff`…) als jocs: fer servir sempre les variables.

## Coses comunes a tots els jocs

- **Colors amb funció:** verd = encert; rosa = error o esborrar; groc = pista o temps que s'acaba; blau = seleccionat o informació; préssec = acció (botons generals).
- **Pistes progressives:** primer error en rosa; segon error, pista en groc que orienta sense donar la resposta; tercer error, es mostra la resposta. Amb temps, normalment hi ha un sol intent.
- **Tot ha de cabre a la pantalla sense lliscar** (menys la pantalla d'inici). Es prova a 13 mides: 1366×768, 1440×768, 1024×690, 1180×740, 1280×720, 1366×950, 768×1024, 820×1180, 390×844, 360×740, 375×667, 844×390 i 740×360.
- **Ratolí i teclat:** es juga molt amb Chromebook sense pantalla tàctil. Tot es pot fer amb el ratolí (arrossegar o clic-clic) i, on s'escriu, amb el teclat. No hi ha dreceres numèriques per triar targetes: la resposta es dona clicant la targeta.
- **Rècords:** cada joc els guarda a `localStorage` amb claus `appjocs.<joc>.record.…`.
- **Final de partida:** celebració amb estrelles i els botons «🔁 Tornar a jugar» i «🏠 Menú principal».

## Com es reparteix la pantalla (criteri comú, v0.39.0)

Per aprofitar bé les pantalles de Chromebook, portàtil i tauleta, els jocs s'apunten a un criteri comú posant `<main class="joc ple">`. Les regles són a `css/styles.css` (bloc «Criteri comú de pantalla») i valen per a tauleta i portàtil; el mòbil es queda com estava.

- **Tres franges:** a dalt, els comptadors i «Nova partida»; al mig, la zona de joc, que creix i omple tota l'alçada que queda; a baix, una franja (`.franja`) amb el missatge a l'esquerra i els botons d'acció (pista, ⌫, OK, Comprova…) a la dreta.
- **Res centrat en vertical amb buits:** el joc comença just sota la capçalera.
- **Amplada màxima d'uns 1400 px** (Laptop L). Les targetes, els números i la lletra creixen amb l'espai, amb un límit (`clamp()` amb `vw` i `vh`).
- **El panell va on sobra lloc:** a sota gairebé sempre; si el tauler és més alt que ample (Encreuat de números), el panell va al costat i s'ajusta la mida de les caselles.
- **El missatge no repeteix el que ja diuen els comptadors** (res de «Frase 3 de 10» si dalt ja ho diu).
- **Les pantalles d'opcions** també creixen: targetes i lletra més grans.
- **Pregunta i respostes (v0.39.1):** el que s'ha de mirar va dins una safata crema discontínua (classe `.safata-pregunta`, no es clica); les targetes per respondre porten la classe `.opcio-resposta`: fons préssec suau i vora préssec (color d'acció), vora blava en passar-hi el ratolí. Un cop respost, manen els colors de sempre: verd encert, rosa error, groc pista.
- **Mides de tall** (preajustos de l'eina d'inspecció de Chrome): mòbil fins a 425 px, tauleta 768 px, portàtil a partir de 1024 px i Laptop L 1440 px com a referència gran. A CSS, «tauleta o portàtil» és `(min-width: 601px) and (min-height: 501px)`.

Des de la v0.40.0 **tots els jocs** segueixen el criteri. Detalls que cal saber per tocar-los:

- Cada joc té, al final del seu `<style>`, un bloc `@media (min-width: 601px) and (min-height: 501px)` amb les mides «grans» (lletra i peces amb `clamp()` en `vw`/`vh`). Els jocs que calculen la mida del tauler per JS (Paraula amagada, Pica paraules, Sinònims, Petit o gros?, Dibuix secret, L'arbre, La piràmide, El quadre numèric, Anagrames, Encreuat) hi tenen una variable `gran` que en aquestes pantalles deixa créixer més les caselles.
- El panell lateral antic (missatge i botons a la dreta) només queda per al **mòbil apaïsat** (`max-height: 500px`).
- Jocs amb tauler (L'arbre, La piràmide, El quadre numèric, Dibuix secret, Encreuat de números, Endevina el número): el teclat o les fitxes van al costat en horitzontal, perquè el tauler és més alt que ample o quadrat.
- Pantalla d'opcions: els grups (`.grup`) es reparteixen l'alçada i els botons creixen fins a un límit (regles comunes `main.joc.ple .inici …`).
- **Pantalla d'opcions al mòbil vertical (v0.55.0):** cada grup fa la seva alçada natural (abans tenia un màxim de 130 px i, amb la lletra del sistema més gran, el contingut sortia del grup i se solapava amb el següent). L'espai que sobra el reparteix `ajustarOpcions()` de `js/pantalla.js`: els botons de cada fila creixen fins a `--op-max` (124 px; 160 px a les llistes) i, si encara en sobra, els grups se separen (`--op-sep`, fins a 36 px). «Comença!» queda a baix (`margin-top: auto`). Es torna a calcular en girar la pantalla, en tornar a les opcions i quan canvien els grups (observador de `hidden`/`class`/fills).
- **Una sola pregunta** (Endevina el número, La recta numèrica, Rima que rima): l'`.opcions` porta la classe `llista`; al mòbil vertical, files grans d'amplada completa (títol a l'esquerra, explicació a la dreta) i, al mòbil apaïsat, el grup ocupa tota l'amplada. A la Recta, amb «A mida» torna als 4 botons en fila.
- **Grups de dues opcions** (MAJÚSCULA / minúscula, Sense veu / Amb veu…): al mòbil vertical, dues columnes (`.opcions:has(> button:nth-child(2):last-child)`). Frases desordenades: els 6 temes en 2 columnes × 3 files.
- **Cap text de botó tallat (v0.55.0):** a totes les mides, si una paraula no cap dins un botó d'opcions («MAJÚSCULA», «Contrarellotge», «Augmentatiu»…), `ajustarOpcions()` li redueix la lletra fins que hi cap (com a molt fins al 60 %).
- **Mòbil apaïsat (v0.55.1):** `ajustarOpcions()` també fa créixer els botons (mesura l'alçada natural del contingut i busca el creixement més gran que hi cap; `--op-max` 116 px, 170 px a les llistes). Dos grups l'un al costat de l'altre fan la mateixa alçada (`align-items: stretch` i els botons s'estiren), p. ex. Quin número falta? o Pensa i resol. Llegeix i tria: síl·labes en 3 × 2; Frases: temes en 3 × 2; Block Numbers: tipus en 2 × 2; La piràmide: pisos en una fila.
- **Avís de girar la pantalla al mòbil (v0.55.1):** ja no va dins la pantalla d'opcions (treia una franja sencera i en alguns jocs «Comença!» quedava fora); `Pantalla.avisOrientacio` el posa a la barra del joc com una píndola curta («📱↻ Millor en vertical · D'acord»), abans del ❓. A tauleta continua com abans.
- **Grups de temps (v0.55.1):** Veritat o mentida, Gran o petit i Busca l'intrús: el títol porta «(segons)» i els botons només el número (`aria-label` «10 segons»), tots en una fila (`.opcions.segons`, 4 columnes).
- **Llançadora (v0.55.1):** els jocs recents van dins un plafó blau suau (`.recents`) i, a sota, el títol «🧩 Tots els jocs» amb una línia (`.titol-jocs`, només quan hi ha recents). Al mòbil apaïsat, targetes compactes de 4 o 5 per fila, sense descripció.
- **Mòbils molt petits (v0.55.2):** si la pantalla d'opcions no hi cap (p. ex. 360×640 o 640×360), `ajustarOpcions()` posa `data-compacte="1"` a `.inici` (s'amaga l'`.explica`) i, si encara no hi cap, `data-compacte="2"` (s'amaguen els textos petits dels botons). És un atribut i no una classe perquè l'observador no el vigila (si no, es tornaria a calcular sense parar).
- **Mides provades (v0.55.2):** les 13 de sempre + 390×664 (iPhone amb barres), 360×640, 667×375 (iPhone SE apaïsat) i 640×360, amb l'avís de girar visible, pantalla d'opcions i pantalla de joc.
- **Llançadora (v0.55.2):** si una paraula del nom no cap dins la targeta («DESORDENADES» a 360 px), `ajustarNomsTargetes()` (`js/app.js`) li encongeix la lletra. Rellotge (ou de Pasqua) al mòbil apaïsat: al costat del text i limitat per l'alçada.
- **Marges de seguretat (v0.55.0):** illa o notch de la càmera i barra de baix. El `body` porta `env(safe-area-inset-*)` als quatre costats (en horitzontal la càmera queda a un lateral), i també les finestres fixes (Com es juga, Opcions, celebració) i el gat. Totes les pàgines tenen `viewport-fit=cover`.
- Missatges: ja no repeteixen el comptador («Frase 3 de 10», «Paraula 1 de 10», «Pregunta 1 de 10», «Número 1 de 5»…).
- **Mòbil vertical (v0.41.0):** també segueix el criteri. El joc comença sota la capçalera i omple l'alçada; a la franja de sota, el missatge a l'esquerra i els botons a la dreta, en una sola línia. El botó de pista té dos textos (`<span class="txt-llarg">Vull una pista</span><span class="txt-curt">Pista</span>`): al mòbil vertical només es veu el curt. Cada joc té al final un bloc `@media (orientation: portrait) and (max-width: 600px)` amb les mides. El mòbil apaïsat continua amb el panell al costat.
- **Tauleta vertical:** cada joc pot tenir un bloc `@media (orientation: portrait) and (min-width: 601px) and (min-height: 501px)` on la lletra es calcula també per l'alçada.
- **Mesures de JS:** mentre `Pantalla.dalt/sota` mesuren, la classe `sense-centrar` desactiva el creixement (`flex-grow: 0`) dins de `main.joc.ple`; si no, el tauler estirat fa que el càlcul de «què hi ha a sota» sigui circular i surti diminut.

## Navegació i ajuda dins dels jocs (v0.43.0)

Tot això ho fa `js/pantalla.js` sol, quan la pàgina és dins de `jocs/<id>/`. Els jocs no han de fer res.

- **Botó ❓ a la barra.** Obre una finestra amb el «Com es juga» d'aquell joc. És `manual.html?dins=1#joc-<id>` dins d'un iframe; amb `?dins=1` el manual amaga la barra i la resta de seccions.
- **Confirmar abans de sortir.** «← Inici» i «↺ Nova partida» pregunten «Vols deixar aquesta partida?» si l'infant ja ha tocat alguna cosa del joc. Si no ha tocat res, o la partida ja s'ha acabat (hi ha la celebració), no pregunten. Esc o «Continuo jugant» tanquen la finestra.
- **«↺ Nova partida».** Tots els jocs fan servir aquest text (`#btn-nova`, o `#btn-nou` a l'arbre). El botó té un estil neutre, perquè no competeixi amb les accions del joc.

### Després d'un error: `Pantalla.despres(fn, ms, ambExplicacio)`

- Si encerta, el joc passa sol a la pregunta següent, com abans. És un `setTimeout` normal.
- Si s'equivoca i el joc ensenya una explicació, no passa sol: apareix un botó «Següent ▶» al missatge i l'infant decideix quan continua. Així té temps de llegir l'explicació.
- Retorna un identificador que `clearTimeout` entén: si el joc el cancel·la (per exemple, amb Nova partida), el botó desapareix.
- Famílies, Busca l'intrús i Pensa i resol ja tenien el seu propi «Següent ▶» i no el fan servir.
- **L'error no es queda enganxat (v0.49.4):** després d'una errada el missatge surt en rosa; en quant l'infant torna a tocar el joc (treu o posa una fitxa, escriu, tria una altra targeta), el missatge torna al color normal. Ho fa `js/pantalla.js` per a tots els jocs (escolta `pointerdown` i `keydown` en fase de captura i treu `es-error` dels elements de `main`); si torna a fallar, el joc el torna a posar en rosa. Mentre s'espera «Següent ▶» no es toca.

### Mode fosc: botons desactivats

En fosc, un botó desactivat queda transparent amb la vora discontínua. Així no es confon amb un botó actiu de color pastel.

## Afegir un joc nou

1. Crea `jocs/<id>/index.html` (es pot partir de `jocs/_plantilla/` o d'un joc semblant). Ha de carregar `../../js/pantalla.js`, `../../js/preferencies.js` i `../../js/celebracio.js`. Ha de seguir el criteri comú de pantalla: `<main class="joc ple">` i el missatge amb els botons dins d'una `.franja`.
2. Afegeix-lo a `jocs/jocs.json` amb el número següent (`num`) i la categoria.
3. Afegeix una fila a la taula de jocs de `manual.html` i actualitza el nombre de jocs del text.
4. Prova les 11 mides de pantalla, i la pantalla d'inici amb el joc nou.
5. Puja la versió a `sw.js` i a `js/app.js`.
6. Escriu el seu document en aquesta carpeta i enllaça'l a l'índex.

Un fitxer nou a l'arrel del projecte (fora de `jocs/`) també s'ha d'afegir a la línia `cp -r …` de `.github/workflows/deploy.yml`, o no es publicarà.

## Publicar

Cada `push` a la branca `main` publica l'app a https://observacionsiexperiments.github.io/ownAppGames/ (GitHub Actions). Els commits es fan amb el correu noreply de GitHub.

## Fitxes per imprimir (v0.56.0)

Alguns jocs es poden fer en paper. Disseny aprovat: https://claude.ai/artifact/VV44FQgivEsxdqTkwnPrzD

- **Quins jocs (16):** 2 L'arbre (mode Completa), 3 La piràmide, 4 El quadre numèric, 9 Anagrames, 10 Quin número falta?, 11 Encreuat, 12 Paraula amagada, 13 Dibuix secret, 14 Pensa i resol, 15 Pica paraules, 16 Sinònims i antònims, 17 Petit o gros?, 18 Paraules compostes, 21 La recta numèrica, 22 Frases desordenades i 25 Block Numbers. Els altres 9 no (depenen de la pantalla: temps, veu, resposta al moment, arrossegar, o en paper queden massa simples).
- **Fet (tanda 1, v0.56.0):** la base comuna + La piràmide, Quin número falta?, La recta numèrica i Block Numbers. Pendent: tanda 2 (Arbre, Quadre, Encreuat, Dibuix secret, Pensa i resol) i tanda 3 (Anagrames, Paraula amagada, Frases, Pica paraules, Sinònims, Petit o gros, Compostes).
- **Decisions:** una partida per fitxa (la piràmide: 4 piràmides, 6 si són de 3 pisos); autoavaluació = una cara amb ulls i sense boca perquè l'infant hi dibuixi la boca; solucions en un full a part; el botó només a tauleta i ordinador; emojis permesos; colors de l'app (sempre en mode clar); sense temps, veu ni pistes.
- **Canvis v0.56.1 (petició 28/11/2026):** el botó és a la barra de dalt (`#btn-imprimir`, «🖨️ Imprimir», abans del ❓) i només es veu amb la pantalla d'opcions (un observador de `hidden`; només canvia l'atribut si cal, si no l'observador es crida a si mateix sense parar). Abans d'obrir la vista, una multiplicació per a persones adultes (11–19 × 3–9, finestra `.fv-adult`; si l'encerta no es torna a preguntar fins que es recarrega la pàgina). A la vista, «📄 Full de solucions» (`.fv-sol`, `aria-pressed`; `.sense-solucions` amaga el full de solucions a la pantalla i a la impressió; `appjocs.fitxa.solucions` = `si`/`no`). Enunciat en flex (la llegenda de Block Numbers queda alineada).
- **Com funciona (`js/imprimir.js`):** el joc carrega l'script i crida `Imprimir.preparar({ joc, titol, icona, enunciat, opcions, generar })`. `enunciat` pot ser text o funció; `opcions()` torna el text de les opcions triades per a la capçalera; `generar()` torna `{ exercicis: [html], solucions: [html], columnes }` fent servir **el mateix generador que el joc** amb la `config` de la pantalla d'opcions. Surt el botó `#btn-imprimir` («🖨️ Fitxa per imprimir») després de `#btn-comencar`. La vista prèvia (`.fitxa-vista`) té «🖨️ Imprimeix», «🔄 Una altra» i «✕ Tanca» (també Esc).
- **El full (`css/styles.css`, «Fitxes per imprimir»):** `.full` A4 (210 × 297 mm) amb els tokens clars forçats; capçalera `.fu-cap` (títol, opcions, Nom i Data), `.fu-enunciat` (blau suau), `.fu-exercicis` (graella; les files es reparteixen l'alçada; `.fu-cos` és un *container* per mesurar amb `cqi`), `.fu-peu` (cara + observacions). Peces comunes: `.fu-casella` (per escriure: blanca, vora blava discontínua; a les solucions verda), `.fu-carta`, `.fu-fila`, `.fu-tria` + `.fu-op` (opcions per encerclar, préssec; la bona encerclada en verd a les solucions). Si no hi cap, `encabir()` redueix la graella amb `zoom` (fins al 55 %). A la impressió: `@page { size: A4; margin: 0 }`, només els fulls (`html.amb-fitxa`), un per pàgina.
- **Cada joc** posa al seu `<style>` les classes pròpies de la fitxa amb prefix (`.fp-` piràmide, `.fb-` Block Numbers) i colors escrits (el full és sempre clar).

## Tornar enrere (v0.56.2)

- **Botó de dalt a l'esquerra (`js/pantalla.js`, `dinsDelJoc()`):** si el joc té pantalla d'opcions (`main .inici`) i botó `#btn-nova`/`#btn-nou`, durant la partida diu «← Opcions» i fa el mateix que «↺ Nova partida» (torna a les opcions); a les opcions diu «← Inici» i va a la pantalla d'inici. Si hi ha una partida començada, la confirmació «Vols deixar aquesta partida?» porta a les opcions, no a l'inici. El text canvia amb un observador de `hidden` (només si cal).
- **Final de partida (`js/celebracio.js`):** «🔁 Tornar a jugar» (mateixes opcions), «⚙️ Opcions del joc» (prem `#btn-nova`/`#btn-nou`; només si el joc té opcions) i «🏠 Anar a l'inici» (abans «🏠 Menú principal»). En pantalles baixes (`max-height: 500px`) el trofeu és més petit i els tres botons van en una fila.

## Fitxes per imprimir: tots els jocs (v0.56.3)

Petició 28/11/2026: «…i tota la resta, també fem versió imprimible». Ara **els 25 jocs** tenen fitxa (el «quins jocs (16)» de v0.56.0 queda superat). Els que depenen de la pantalla es fan d'una altra manera en paper: Endevina el número = endevinalles de números amb pistes; Parelles de càlcul = uneix cada operació amb el resultat.

- **Barra de la vista prèvia:**
  - **Fitxes** (`.fv-copies`, `appjocs.fitxa.copies`): 1, 3, 5, 10 o 20 fitxes de cop, totes diferents (una col·lecció per a diversos dies). Ordre dels fulls: «Com es juga» (un sol cop), les N fitxes i, al final, els N fulls de solucions en el mateix ordre. Cada full porta el número (`.fu-n`, «2/5»). A la impressió, el darrer full de fitxa (`.darrera`) no fa salt si no hi ha solucions.
  - **Exercicis per full** (`.fv-perfull`, `appjocs.fitxa.quants`): la partida sencera, 6, 4, 2 o 1 (només els valors més petits que la partida). Com menys n'hi ha, més grans (accessibilitat visual); amb 1 o 2, una sola columna.
  - **📘 Com es juga** (`.fv-exp`, `appjocs.fitxa.explicacio`, per defecte no): un full al principi amb `passos` i un exemple (el mateix exercici sense fer ⬇ fet, sempre un a sobre de l'altre) i `consell` opcional.
  - **📄 Full de solucions**, **🖨️ Imprimeix**, **🔄 Una altra**, **✕ Tanca** (també Esc). El text d'ajuda diu quants fulls sortiran.
- **`Imprimir.preparar()` (camps nous):** `passos` (array o funció), `consell`, `notaSolucions`. L'enunciat es calcula just després de cada `generar()` (pot dependre dels exercicis: Paraula amagada). L'exemple de «Com es juga» es genera abans de les fitxes.
- **Cada exercici dins el seu requadre** (`.fu-ex`, vora i fons suaus, insígnia `.fu-num`): separa bé els exercicis quan hi ha dues columnes.
- **Mida (`encabir()`):** cerca binària de la mida més gran (de 0,05 en 0,05) entre el 55 % i el 250 % amb què la graella hi cap; l'exemple de «Com es juga» creix fins al 160 %. Cada fitxa i les seves solucions, a la mateixa mida (la més petita). Es mesura quan les lletres són a punt (`document.fonts`); als 700 ms es torna a mirar i només es refà si algun full no hi cap (dibuixos que acaben de carregar). Abans es feia pas a pas i tres vegades: 20 fitxes d'Encreuat passen de 6,5 s a menys d'1 s.
- **`Imprimir.uneix(esq, dre, bona, sol, { maj })`** (comú als jocs d'unir: Sinònims, Petit o gros, Compostes, Parelles): graella de 3 columnes (40 mm al mig amb els punts), totes les files de la mateixa alçada (`grid-auto-rows: 1fr`), cada peça amb `grid-area`. Al full de solucions, **les mateixes posicions** que a la fitxa i les línies (creuades) en un SVG que ocupa la columna del mig (sense `position: absolute`, que a la impressió amb zoom es descol·locava).
- **Columnes:** una sola columna quan els exercicis són files llargues (Llegeix i tria, Veritat o mentida, Gran o petit, Quin número falta?, Pensa i resol, Pica paraules, Intrús de paraules, Famílies, Frases, Parelles); dues quan són peces compactes (Quadre, Recta, Block Numbers, Anagrames, Rima, Endevina, Intrús amb dibuixos, Compostes visual).
- **Decidit (28/11/2026):** a les dades hi ha ⚽ pilota, futbol, 🏀 bàsquet i 📺 televisor/televisió (Paraula amagada, Intrús, Famílies, Anagrames). De moment es queden com estan.

## Canvis de les fitxes (v0.56.4)

Petició 28/11/2026: «les caixes… haurien de ser igual d'amples» i «un camp d'entrada lliure, igual vull 3».

- **Camp «Altre»** (`.fv-altre`, `campAltre()`) a «Fitxes» (1–30, `MAX_COPIES`) i a «Exercicis per full» (de 1 a la partida). Camp de text numèric (sense fletxetes); s'aplica amb Enter o en sortir del camp; si el nombre no és vàlid, torna al d'abans. Es marca en blau quan el valor triat no és cap dels botons.
- **Uneix amb línies (`Imprimir.uneix`):** cada columna fa l'amplada de la peça més llarga (`max-content`) i totes les peces d'un costat són igual d'amples; les operacions no es parteixen en dues línies (`white-space: nowrap`).
- **Block Numbers:** totes les caselles fan 18 × 13 mm (`.fb-cas`) i el requadre per dibuixar ocupa tota l'amplada de l'exercici.
- **Quin número falta?:** l'operació no es parteix (`.fq-files .fu-fila { flex-wrap: nowrap }`).
- **Mida (`encabir()`) amb pocs exercicis per full:** també compta com a «no hi cap» si una peça surt del seu requadre, si dues peces es trepitgen o si un text és més ample que la seva columna (`desquadrat()`). Abans, amb 2 per full, el «Sí» de Veritat o mentida trepitjava la frase i les opcions de Petit o gros sortien de la caixa.
- **`creix: false`** (resultat de `generar()`): Piràmide, Quadre i Encreuat mesuren les peces amb l'amplada de la columna (`cqi`); si la fitxa s'amplia, només creixen els marges i el número i les peces es fan més petites. Aquests jocs només s'encongeixen si no hi caben. El topall de les peces puja (Piràmide 36 mm, Quadre 34 mm, Encreuat 26 mm), i amb 1 o 2 per full surten molt més grans; amb la partida sencera queden igual.

## Canvis de les fitxes (v0.56.5)

Petició 28/11/2026: «estàs solapant elements, no inventis disposicions… les caixes dins d'una fitxa haurien de tenir una distribució correcta i no tenir-ne de diferents mides» i «exercicis per full… vull fer 5 per full i no perdre els darrers 5».

- **Exercicis per full = repartir, no retallar.** La partida es reparteix en fulls de N exercicis i el darrer porta els que queden (10 a 3 per full → 3 + 3 + 3 + 1; 10 a 5 → 5 + 5). La numeració continua d'un full a l'altre (el 2n full comença pel 4). Etiqueta a la capçalera: «full 2/4» (i «1/3 · full 2/4» si es fan diverses fitxes). El darrer full té les mateixes files que els altres (`grid-template-rows`), de manera que les caixes no s'estiren. Tots els fulls d'una fitxa i les seves solucions tenen la mateixa mida. Botons: Tots, 6, 5, 4, 3, 2, 1 i «Altre».
- **Solucions amb el peu invisible** (`.fu-peu-buit`): així les caixes fan la mateixa mida que a la fitxa.
- **Disposicions de columnes fixes** (la mateixa estructura a totes les files; res no salta de línia ni es pot trepitjar):
  - `.fu-tria.igual` (comú): les opcions en columnes iguals (`--n`), totes de la mateixa amplada; `.vertical` = una sota l'altra.
  - Veritat o mentida: dibuix · frase · resposta (Sí/No 34 mm; Veritat/Mentida 52 mm).
  - Sinònims (Fàcil): rètol a sobre de la paraula (40 mm) · 4 opcions iguals.
  - Petit o gros: 🐭 · opcions · PARAULA (o PARAULA · opcions · 🐘), amb les opcions una al costat de l'altra; amb «els dos», 🐭 · opcions · PARAULA · opcions · 🐘 i les opcions una sota l'altra.
  - `Imprimir.uneix`: totes les peces de la mateixa amplada a tots els taulers (`minmax(0,1fr) 34mm minmax(0,1fr)`, fins a 150 mm).
- **`desquadrat()`:** el contingut ha de quedar dins de l'espai de l'exercici (`.fu-cos`). Abans, una peça que en sortia per l'esquerra trepitjava el número i no es detectava. No es comproven els elements en línia, que poden sobresortir unes dècimes sense trepitjar res.
- **Prova** (`/tmp/solap.py`): busca peces fora de lloc, textos més amples que la seva columna i peces que es trepitgen, a la pantalla i en mode impressió, als 25 jocs, amb la partida sencera i amb 3 per full. També amb la lletra eixamplada expressament (`/tmp/solapW.py`), per si la lletra de l'ordinador és més ampla.

## Icones sense repetir (v0.56.6)

Petició 29/11/2026: «tenim icones iguals per alguns jocs». Cada joc té una icona diferent, i 🧩 queda només per al logo de «Juguem?». Canvis: 4 El quadre numèric 🧩 → 💯 · 18 Paraules compostes 🧩 → 🔗 · 22 Frases desordenades 🧱 → 💬 (🧱 queda per a Block Numbers) · 7 Gran o petit? 🔎 → ⚖️ (es confonia amb la 🔍 de Paraula amagada). S'han canviat a `jocs.json`, al títol del joc, al botó «Comença!», a la celebració final, a la fitxa per imprimir, al manual i a la documentació. **En afegir un joc, comprovar que la icona no la fa servir cap altre joc.**

## Joc 26: La flor de lletres (v0.57.0)

Joc nou de lletres: `jocs/flor/` (vegeu `documentacio/jocs/26-flor.md`). Té el seu propi diccionari (`diccionari.json`) i les flors es fan en el moment, no hi ha cap llista de flors. Durant la partida, la pàgina fa just l'alçada de la pantalla (`body:has(#pantalla-joc:not([hidden]))`) i la llista de paraules es desplaça per dins quan n'hi ha moltes.

## La flor de lletres amb flors preparades (v0.58.0)

Les flors ja no es fan en el moment: són a `jocs/flor/flors-facil.json`, `flors-mitja.json` i `flors-dificil.json` (130, 80 i 50 flors de 5, 6 i 7 lletres), fetes amb `documentacio/eines/flors.py` a partir del diccionari infantil `documentacio/eines/diccionari-infantil.json` (les paraules que compten; fins a la v0.58.1 era `jocs/flor/diccionari.json`) i del DISC (les extra ⭐). El joc només carrega el fitxer del nivell triat. Les paraules que el joc no coneix es guarden a l'aparell (`appjocs.flor.pendents`) i un adult les accepta (`appjocs.flor.aprovades`) o no (`appjocs.flor.rebutjades`) des del botó 📝. Detall a `documentacio/jocs/26-flor.md`.

## Celebració amb un botó extra (v0.58.4)

`Celebracio.gran({ …, extra: { text, accio } })` afegeix un botó groc a sobre dels altres. La celebració no es tanca en prémer-lo: l'acció pot obrir una finestra a sobre (un `<dialog>` amb `showModal()` queda per damunt). Ho fa servir La flor de lletres: «📝 Mirar les N paraules amb un adult» obre la finestra de revisió (abans la celebració deia «toca el botó 📝», però el botó quedava tapat).

## Singular i plural als missatges (v0.59.0)

Revisió de tots els textos amb un número: quan el número pot ser 1, el text concorda («Te'n falta 1», «Falta una barra de 10», «1 intent», «1 cèntim», «El 12 té 1 desena i 2 unitats»). Arreglat a La flor de lletres, Paraules en família, Block Numbers (també l'etiqueta per a lectors de pantalla), Dibuix secret, Endevina el número, Pensa i resol i Suma ràpida. Norma per a textos nous: si el número pot ser 1, escriure les dues formes (`n === 1 ? 'falta 1' : \`falten ${n}\``).
