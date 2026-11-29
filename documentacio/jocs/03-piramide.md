# 3. 🔺 La piràmide de números

[← Índex](../README.md) · Carpeta `jocs/piramide/` · Xifres

Cada maó és la suma dels dos que té a sota. Cal omplir la piràmide sumant (i, de vegades, restant).

## Pantalla d'inici

- **Pisos:** de 3 a 6.
- **Dificultat** (números de la base): Fàcil de l'1 al 9, Mitjà del 5 al 20, Difícil del 10 al 50.
- **Mode:**
  - ⬆️ **Suma cap amunt:** es dona la base i es puja.
  - 🔍 **Troba els que falten:** falten maons a qualsevol lloc, també a la base; cal restar («el de dalt menys el del costat»).

## Com es juga

Només es poden omplir els maons que ja es poden deduir (vora blava discontínua). Es toca el maó i s'escriu el número amb el teclat de l'app.

Pistes en groc: «suma els dos de sota» o «el de dalt menys el del costat».


Capçalera (v0.44.0): com la resta de jocs, una sola fila amb el títol de la partida en una píndola, els comptadors i «↺ Nova partida». Al mòbil vertical el títol s'amaga.

## Premi

3 estrelles sense errors, 2 amb 2 errors o menys, 1 si no.

## Contingut

No té fitxer de contingut: la piràmide es genera sola i el joc comprova que sempre es pugui resoldre pas a pas.

## Fitxa per imprimir (v0.56.0)

Botó «🖨️ Fitxa per imprimir» a la pantalla d'opcions (`js/imprimir.js`, vegeu `documentacio/general.md`): 4 piràmides (6 si són de 3 pisos) amb els pisos, la dificultat i el mode triats; els maons buits són caselles per escriure (`piramidePaper()`, classes `.fp-`). Full de solucions a part.

Canvis v0.56.3: passos de «Com es juga», requadre per exercici, fins a 20 fitxes de cop i exercicis per full (vegeu `general.md`).

Canvis v0.56.4: fitxa amb `creix: false` i maons fins a 36 mm (amb 1 o 2 per full surten molt més grans).
