# Documentació de «Juguem?» (abans AppJocs)

«Juguem?» (abans AppJocs) és un recull de 26 minijocs en català per a primària (HTML, CSS i JavaScript, sense compilar), publicat a GitHub Pages. Aquesta carpeta explica com funciona cada joc i, quan en té, com són els seus fitxers de contingut (JSON) i com fer-los créixer.

Aquesta carpeta no es publica amb l'app: només és al repositori.

## General

- [Com funciona l'app](general.md): pantalla d'inici, `jocs.json`, opcions ⚙️, colors, mides de pantalla i com afegir un joc nou.

## Jocs

| Núm. | Joc                                                 | Tipus   | Contingut en JSON                       |
| ---- | --------------------------------------------------- | ------- | --------------------------------------- |
| 1    | [🔢 Endevina el número](jocs/01-endevina-numero.md) | Xifres  | No                                      |
| 2    | [🌳 L'arbre dels números](jocs/02-arbre-numeros.md) | Xifres  | No                                      |
| 3    | [🔺 La piràmide de números](jocs/03-piramide.md)    | Xifres  | No                                      |
| 4    | [💯 El quadre numèric](jocs/04-quadre-numeric.md)   | Xifres  | No                                      |
| 5    | [📖 Llegeix i tria](jocs/05-paraules.md)            | Lletres | Llista dins `index.html`                |
| 6    | [⚡ Suma ràpida](jocs/06-suma-rapida.md)            | Xifres  | No                                      |
| 7    | [⚖️ Gran o petit?](jocs/07-gran-petit.md)           | Xifres  | No                                      |
| 8    | [✅ Veritat o mentida?](jocs/08-veritat-mentida.md) | Lletres | `temes.json` + `temes/*.json`           |
| 9    | [🔀 Anagrames](jocs/09-anagrames.md)                | Lletres | `temes.json` + `temes/*.json`           |
| 10   | [🧮 Quin número falta?](jocs/10-quin-numero.md)     | Xifres  | No                                      |
| 11   | [#️⃣ Encreuat de números](jocs/11-encreuat.md)       | Xifres  | No                                      |
| 12   | [🔍 Paraula amagada](jocs/12-paraula-amagada.md)    | Lletres | `dades.json`                            |
| 13   | [🎨 Dibuix secret](jocs/13-dibuix-secret.md)        | Xifres  | `dibuixos.json`                         |
| 14   | [🤔 Pensa i resol](jocs/14-pensa-resol.md)          | Xifres  | `problemes.json`                        |
| 15   | [👏 Pica paraules](jocs/15-pica-paraules.md)        | Lletres | `paraules.json`                         |
| 16   | [🔁 Sinònims i antònims](jocs/16-sinonims.md)       | Lletres | `paraules.json`                         |
| 17   | [🐭 Petit o gros?](jocs/17-petit-gros.md)           | Lletres | `paraules.json`                         |
| 18   | [🔗 Paraules compostes](jocs/18-compostes.md)       | Lletres | `paraules.json` + `imatges/`            |
| 19   | [🕵️‍♀️ Busca l'intrús](jocs/19-intrus.md)              | Lletres | `paraules.json` (+ dades d'altres jocs) |
| 20   | [🗂️ Paraules en família](jocs/20-families.md)       | Lletres | `paraules.json`                         |
| 21   | [📏 La recta numèrica](jocs/21-recta-numerica.md)   | Xifres  | No                                      |
| 22   | [💬 Frases desordenades](jocs/22-frases.md)         | Lletres | `frases.json`                           |
| 23   | [🎵 Rima que rima](jocs/23-rima.md)                 | Lletres | `rimes.json`                            |
| 24   | [🧠 Parelles de càlcul](jocs/24-parelles.md)        | Xifres  | (sense JSON: es generen)                |
| 25   | [🧱 Block Numbers](jocs/25-block-numbers.md)         | Xifres  | (sense JSON: es generen)                |
| 26   | [🌼 La flor de lletres](jocs/26-flor.md)             | Lletres | `flors-<nivell>.json`                   |

## Normes de contingut (per a tots els jocs)

- **Contingut infantil:** res bèl·lic ni violent, sexista o amb estereotips de gènere, insults o despectius, ni alcohol.
- **Sense pantalles ni pilota:** res de jugar a pilota o a futbol, televisió, videojocs ni ordinador. Sense rols de gènere: les feines de casa i la cuina es reparteixen, i les mares (i les dones en general) també surten fent coses actives i positives.
- **Persones reals i personatges:** els jocs són per a infants de 1r i 2n de primària: només persones i personatges que coneguin (Miró, Gaudí, Rodoreda, el Tatano…), i sense un passat polític complicat (Dalí no). Res de sèries de televisió (Merlí) ni de llibres per a grans (Mecanoscrit del segon origen). Llegendes conegudes sí (el drac de Sant Jordi, el Marraco de Lleida).
- **Parlar de casa:** «padrí», «padrina» i «padrins» (no «avi», «iaia»). Són benvingudes les referències de Sant Feliu de Llobregat i de la ludoteca.
- **Paritat en les paraules de persona:** si surt una paraula de persona en masculí, també ha de sortir en femení, i a l'inrevés (alumne i alumna, mestre i mestra, rei i reina, casteller i castellera, metge i metgessa…).
- **Llenguatge inclusiu:** «infants», «nens i nenes», «canalla», «amics i amigues», «jugadors i jugadores», «sol o sola», no «nens» ni «jugadors» com a genèric (v0.55.3: sempre les dues formes, o una paraula neutra: «qui juga», «la colla»). **Emojis i icones de persona:** també nens i nenes; si la paraula és masculina o femenina, l'emoji hi concorda i surt la parella (mestre 👨‍🏫 / mestra 👩‍🏫); la icona del joc 19 és 🕵️‍♀️.
- **Ortografia normativa** (DIEC, Optimot), amb la reforma del 2016. Revisió de tots els JSON el 27/11/2026 (v0.48.3). Formes triades: «cruasan» (no «cruassant» ni «croissant»), «pirulí» (no «piruleta»), «gira-sol» i «para-sol» amb guionet (on el joc no admet guionets, s'ha canviat la paraula), «mànega» (no «manguera»), «canyeta» per beure (no «palla»), «hèlixs» (plural d'«hèlix»), «Camps Elisis», «capgròs» (però la peça és «gros») i les cometes «» en lloc de "".
- **Després de canviar qualsevol fitxer**, cal pujar la versió a `sw.js` (`VERSIO`) i a `js/app.js` (`VERSIO_APP`). Si no, les tauletes i els mòbils amb l'app instal·lada continuaran veient la versió antiga.
