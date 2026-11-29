# 2. 🌳 L'arbre dels números

[← Índex](../README.md) · Carpeta `jocs/arbre-numeros/` · Xifres

Es parteix un número en dues parts que sumin el mateix, i cada part en dues més, fins que totes les fulles són 1. Treballa la descomposició i la suma.

## Pantalla d'inici

- **Número:** del 2 al 20, o Sorpresa (entre 5 i 16).
- **Mode:**
  - 🌱 **Lliure:** es parteix com es vulgui.
  - 🏔️ **L'arbre més baixet:** cal fer l'arbre amb els mínims pisos possibles. Si un tall ho impedeix, surt un avís groc.
  - ✏️ **Completa l'arbre:** l'arbre ja és fet i hi falten entre 2 i 4 números.

## Com es juga

Cada número pendent té dos cercles buits a sota. Es toca un cercle, s'escriu «□ + □ = n» al teclat i OK ho comprova. Les dues parts han de ser 1 o més i sumar el número de dalt. Tocar un número ja partit el torna a ajuntar. Hi ha ↶ Desfer i 🗑 Tornar a començar.

Al segon error surt la pista: «Si una part és a, quant falta per arribar a n?».


Capçalera (v0.44.0): com la resta de jocs, una sola fila amb el títol de la partida en una píndola, els comptadors i «↺ Nova partida». Al mòbil vertical el títol s'amaga.

## Premi

Lliure: 3 estrelles. Arbre més baixet: 3 estrelles amb el mínim de pisos, 2 amb un pis més. Completa l'arbre: segons els errors.

## Contingut

No té fitxer de contingut: els números i els arbres es generen sols.

## Fitxa per imprimir (v0.56.3)

Botó «🖨️ Imprimir» a la pantalla d'opcions (`js/imprimir.js`, vegeu `documentacio/general.md`). `arbrePaper()` (SVG). Mode Completa: 2 arbres per fitxa, una columna; les caselles buides s'omplen. Full de solucions amb els números en verd. Amb passos per a «📘 Com es juga». Full de solucions a part.
