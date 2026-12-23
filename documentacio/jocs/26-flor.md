# 26. 🌼 La flor de lletres

[← Índex](../README.md) · Carpeta `jocs/flor/` · Lletres

Una flor amb una lletra groga al centre i unes quantes lletres als pètals. Cal fer paraules amb aquestes lletres, i totes han de portar la del centre. Joc nou a la v0.57.0. Des de la v0.58.0, les flors són preparades (fitxers per nivell) i hi ha paraules ⭐ extra i la revisió 📝 d'un adult.

## Pantalla d'inici

Tres preguntes, quatre al Fàcil (es recorden a `appjocs.flor.opcions`). A l'ordinador i la tauleta apaïsada, Nivell i Lletra van a la mateixa fila, i a sota el tema (Fàcil) i què vols fer.

| Pregunta | Opcions |
| --- | --- |
| Nivell | 🌱 Fàcil: 5 lletres, 130 flors (de 8 a 24 paraules que compten) · Mitjà: 6 lletres, 80 flors (de 12 a 28) · Difícil: 7 lletres, 50 flors (de 27 a 40). Les lletres compten la del centre. |
| De quin tema? (només Fàcil, un o més) | 🌈 Tots · 🐾 Animals · 🧑 Persones i cos · 🏠 Casa i roba · 🍎 Menjar i fruita · 🌳 Natura · 🏫 Escola, ciutat i jocs. Surten les flors amb `temes` d'un dels triats (la paraula de la flor és d'aquell tema; l'eina agrupa els temes del diccionari infantil); si se n'acaben, qualsevol. Valen totes les paraules, i les del tema porten el seu emoji a la llista. Al Fàcil hi ha entre 12 i 23 flors de cada grup. Al mòbil, etiquetes curtes (`.curt`). |
| Què vols fer? | 🌼 Trobar-ne una · 🌻 Trobar-ne 5 (3 al Fàcil) · 🌺 Trobar-les totes (amb comptador «3 de 12» i una caixa buida per paraula, amb tantes ratlletes com lletres). Des de la v0.58.1 ja no hi ha la pregunta «Vols saber quantes paraules hi ha?». |
| Quantes flors? (v0.59.0) | 1 · 3 · 6 · 10. Es guarda per a cada «Què vols fer?» (`config.flors`, p. ex. `{ una: 6, cinc: 3, totes: 1 }`); en canviar de mode es marca el de la proposta (`FLORS_PROPOSTA`: 6, 3 i 1). A l'ordinador va a la mateixa fila que «Què vols fer?». La fitxa per imprimir fa servir el mateix nombre de flors. |
| Lletra | MAJÚSCULA · minúscula |

## Com es juga

- Es toquen els pètals i el centre (o s'escriu amb el teclat de l'ordinador). ⌫ esborra l'última lletra (també la tecla de retrocés), 🔀 barreja els pètals i «Comprova» (o Retorn) comprova la paraula. Les lletres es poden repetir.
- Una paraula ha de portar la lletra del centre i tenir 3 lletres o més (al Fàcil també valen les de 2 de la llista `curtes`). Aleshores pot ser:
  - **de les que compten** (`compten` de la flor): surt a la llista, compta per al comptador i les estrelles;
  - **⭐ extra** (`extra` de la flor, o aprovada per un adult): és una paraula bona. A Trobar-ne una i Trobar-ne 5 compta com una de trobada (`avancar()`): omple una caixa (amb ⭐) i fa avançar; si acaba la flor, «És una paraula de veritat. Molt bé!». A Trobar-les totes va a la safata ⭐ sota la llista i no compta per completar-la (v0.59.0; abans no feia avançar mai);
  - **per parlar-ne** (`parlar` de la flor): existeix, però el joc no la dona per bona (paraulotes, paraules que fan mal o sexistes, violència, armes, drogues, alcohol i tabac). «D'aquesta en parlareu amb un adult» (blau) i s'apunta a 📝: és una ocasió per a la conversa i la reflexió. Si l'adult diu ✓, a partir d'aleshores val com a ⭐ extra en aquell aparell;
  - **desconeguda**: «Aquesta no la conec» (blau, no és un error) i s'apunta per a un adult (📝). Si un adult ja ha dit que no val: ««X» no val» (rosa).
- No cal fer servir totes les lletres. La **paraula de la flor** (la que les fa servir totes) és un premi: surt «🌼 Has trobat la paraula de la flor!» i a la llista porta una 🌼.
- **Accents:** no compten per a les lletres (CAFÈ = C, A, F, E; la Ç és un pètal propi; L·L són dues L). Les paraules que només canvien per l'accent (net/nét, pati/patí, mes/més) són una sola paraula: s'escriu un cop i a la llista surten totes les formes («NET / NÉT»).
- **Missatges:** sense la lletra del centre, «Ha de portar la A del centre» (rosa, la paraula no s'esborra). Repetida: «Ja la tens!» i la paraula de la llista fa un bot. Lletra que no és a la flor (teclat): «La X no és a la flor».
- **🌼 Trobar-ne una:** amb la primera paraula bona, la flor següent arriba sola.
- **🌻 Trobar-ne 5:** la flor s'acaba quan se'n troben 5 (3 al Fàcil; menys si la flor en té menys), comptant-hi les ⭐ extra i les que diu la pista, o amb «Següent flor ▶» (surt quan n'hi ha almenys una). Comptador «🌻 2 de 5». Les estrelles, com a Trobar-ne una: 3 si totes les flors van sense pista (amb 6 flors o més, se'n perdona una), 2 si ho van la meitat.
- **🌺 Trobar-les totes:** una sola flor. S'acaba quan s'han trobat totes o amb «Ja n'hi ha prou ▶». Aleshores les que faltaven surten en gris (amb la 🌼 a la paraula de la flor).
- **💡 Pista:** sempre sobre la mateixa paraula (la més curta que falta, millor de 3 lletres o més). 1a: la primera lletra; 2a: les dues primeres (en una de 3 lletres, la primera i l'última); 3a: la paraula sencera, en groc, que no compta com a trobada (a Trobar-ne una, la flor s'acaba). Amb comptador, les lletres es veuen a la caixa de la paraula.
- Flors per partida: les de «Quantes flors?» (proposta: 6, 3 o 1), triades a l'atzar del fitxer del nivell, sense repetir-ne cap a la partida.
- **📝 Per mirar amb un adult:** botó groc «📝 N» a dalt durant la partida i «📝 Per mirar amb un adult N» sota «Comença!» (surt quan n'hi ha). Obre una finestra (`#finestra-adult`) amb cada paraula en gran, una per fila, i ✓ És bona / ✗ No. Es guarden en aquest aparell: `appjocs.flor.pendents` (per mirar), `appjocs.flor.aprovades` (valen com a ⭐ extra a totes les flors on es puguin fer) i `appjocs.flor.rebutjades`. «Esborrar el que s'ha decidit» buida les dues últimes. A la celebració final, si n'hi ha per mirar, un botó groc «📝 Mirar les N paraules amb un adult» que obre la finestra a sobre de la celebració (v0.58.4; abans només ho deia el text i el botó 📝 quedava tapat).
- **Estrelles:** Trobar-ne una, segons les flors sense pista (5 o 6: 3 estrelles; de 3 a 4: 2). Trobar-les totes, segons la part trobada de totes les paraules (≥ 80 %: 3; ≥ 50 %: 2).

## Com es fan les flors: `flors-<nivell>.json`

Les flors són preparades: `flors-facil.json`, `flors-mitja.json` i `flors-dificil.json` (132, 254 i 429 KB). El joc només carrega el del nivell triat.

```json
{ "_info": "…", "flors": [ { "c": "O", "p": "ABCR", "compten": ["bo", "or", "boca", "carbó", "mes/més", …], "extra": "ABOCA BROC BROCA …", "temes": ["natura"] }, … ] }
```

- `c` = lletra del centre; `p` = pètals; `compten` = paraules conegudes (les formes que només canvien per l'accent, juntes amb `/`); `extra` = la resta de paraules que es poden fer, separades per espais (en majúscules i sense accents, tal com són al DISC); `parlar` = les que el joc no dona per bones (vegeu més avall); `temes` = temes del Fàcil de la paraula de la flor; `g` = el tema de cada paraula de `compten`, en el mateix ordre («-» si no en té, `menjar,natura` si en té dos), per a l'emoji de la llista. El joc només carrega aquests fitxers.
- La **paraula de la flor** és la de `compten` que fa servir totes les lletres (en pot haver més d'una).
- Es fan amb `python3 documentacio/eines/flors.py <camí a DISC2-LP.txt>`, des de l'arrel. L'eina:
  1. Pren com a «compten» les paraules de `documentacio/eines/diccionari-infantil.json` (el diccionari infantil) i com a «extra» totes les formes del **DISC** (Diccionari Informatitzat de l'Scrabble en Català, de Joan Montané, llicència GPLv3 o CC-BY-SA 3.0; [baixades](https://diccionari.totescrable.cat/baixades/), fitxer `DISC2-LP.txt`, 584.095 formes; no va al repositori).
  2. Per a cada joc de lletres que és una paraula del diccionari infantil (5, 6 o 7 lletres diferents), prova cada lletra com a centre i es queda la que dona més paraules dins del marge del nivell (Fàcil 8–22 de 3 lletres o més, Mitjà 12–28, Difícil 18–40).
  3. En tria 130 / 80 / 50 procurant que no s'assemblin (poques lletres en comú) i que no tinguin sempre el mateix centre.
  4. Separa de les extra les paraules per parlar-ne (`perParlar()`: paraules senceres a `LLETGES` i arrels a `ARRELS`, amb totes les formes que en surten, menys les `EXCEPCIONS`): paraulotes, insults i paraules sexistes, violència i armes, drogues, alcohol i tabac. Van a `parlar`. Per afegir-n'hi, editeu aquestes llistes i torneu a fer les flors.
  5. Surt sempre el mateix (ordre fix). Si canvieu el diccionari infantil, torneu-la a executar.

Totes les paraules es comparen per la seva clau: majúscules, sense accents (la Ç es manté) i sense el punt volat.

## El diccionari infantil: `documentacio/eines/diccionari-infantil.json`

No el carrega el joc (des de la v0.58.2; abans era `jocs/flor/diccionari.json`): és el material amb què l'eina fa les flors, i per això és amb l'eina, fora de la web publicada.

```json
{
  "_info": "…",
  "curtes": ["ós", "os", "mà", "pa", "ou", "bo", "ja", "no", "sí", "el", "la", "un", "jo", "tu", "si", "te", "pi", "or", "so", "bé"],
  "temes": { "animals": ["gat", "gata", …], "persones": […], … }
}
```

- 2.458 paraules en 16 temes (animals, persones, cos, roba, casa, escola, menjar, fruita, natura, ciutat, transport, jocs, coses, adjectius, verbs, petites) i 20 curtes de 2 lletres, que només compten al Fàcil. A la v0.58.0 se n'hi van afegir 1.402 i es van comprovar contra el DISC (es van corregir coala, tireta; es van treure calçotet, requesó, frankfurt, sillí, kiwi).
- Són les paraules que **compten**: les que coneixen a 6–8 anys.
- **Normes:** noms només en singular; adjectius en singular, masculí i femení; verbs només en infinitiu; 3 lletres o més; les persones en parella (nen i nena, padrí i padrina); sense noms propis. Sense pilota, futbol, televisió ni videojocs. (Els plurals i els verbs conjugats ja valen com a ⭐ extra.)

### Com fer-lo créixer

Afegir paraules conegudes al tema que toqui, seguint les normes, i tornar a fer les flors amb l'eina. Les paraules que els infants escriuen i l'app no coneix (📝) són bones candidates.

## Pantalla (v0.58.3)

Sense frase d'enunciat a dalt (ho diu el missatge en començar). Ordinador i tauleta apaïsada: la flor gran a l'esquerra, amb la paraula que s'escriu i els botons ⌫ 🔀 Comprova a sota, i a la dreta un panell més estret amb l'objectiu. Tauleta vertical i mòbil vertical: la flor, la paraula i els botons, i a sota el panell. Mòbil apaïsat: la flor, al seu costat la paraula i els botons, i el panell a la dreta.

**El panell de l'objectiu:** a Trobar-ne una i Trobar-ne 5, tantes caixes grosses com paraules cal trobar (`pintarObjectiu()`, `.caixes` amb `--cols`), que s'omplen en verd per ordre; la pista ensenya les lletres a la primera caixa buida (P _ _). En acabar la flor amb «Següent flor ▶», «També hi havia:» i les altres paraules en petit. Al mòbil vertical, les caixes van en files de 3; a la tauleta vertical, en una fila; al mòbil apaïsat, en dues columnes. A Trobar-les totes, la llista de caixes petites amb tantes ratlletes com lletres. A sota, la safata ⭐ de les extra.

**Botons:** les files de botons que no omplen l'amplada (o que passen a dues línies) van centrades.

**Prova de solapaments:** a les 17 mides i als tres modes es comprova que la flor, la paraula, els botons, el panell, el missatge i els botons de sota no es toquin ni surtin del tauler, que cap botó surti de la seva fila ni tingui el text tallat i que les caixes no surtin del panell. Durant la partida la pàgina fa just l'alçada de la pantalla i la llista es desplaça per dins.

Els pètals es col·loquen amb `transform: rotate(var(--a)) translateY(-R)` i la lletra es gira al revés perquè quedi dreta. La mida de la flor és `--fl` (segons l'ample i l'alt de la pantalla).

## Fitxa per imprimir

Botó «🖨️ Imprimir» a la pantalla d'opcions (`js/imprimir.js`). `florPaper()`: la flor dibuixada i, a sota, ratlles per escriure-hi (Trobar-ne una: 2; Trobar-les totes: tantes com paraules si se'n vol saber quantes, fins a 8). Amb «quantes», «Hi ha N paraules». Al full de solucions, totes les paraules que compten per ordre alfabètic, amb la paraula de la flor subratllada. 6 flors, 2 columnes. Amb passos per a «📘 Com es juga».
