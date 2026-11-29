# 4. 💯 El quadre numèric

[← Índex](../README.md) · Carpeta `jocs/quadre-numeric/` · Xifres

Surt un tros de la taula de l'1 al 100. A partir d'un número, cal trobar els que té al voltant: amunt −10, avall +10, a l'esquerra −1, a la dreta +1 (i les diagonals ±9 i ±11).

## Pantalla d'inici

- **Forma:** ✚ Creu (5 caselles), ⬛ Quadrat 3×3 (9) o 🎲 Sorpresa (de 5 a 7 caselles connectades).

## Com es juga

Es toca una casella buida i s'escriu el número. Les caselles que quedarien fora de la taula surten bloquejades i ratllades. Es fan 5 números per ronda.

Al segon error, la pista dibuixa fletxes des del número que ja es dona.


Capçalera (v0.44.0): com la resta de jocs, una sola fila amb el títol de la partida en una píndola, els comptadors i «↺ Nova partida». Al mòbil vertical el títol s'amaga.

## Premi

3 estrelles sense errors, 2 amb 3 errors o menys, 1 si no.

## Contingut

No té fitxer de contingut: els números i les formes es generen sols.

## Fitxa per imprimir (v0.56.3)

Botó «🖨️ Imprimir» a la pantalla d'opcions (`js/imprimir.js`, vegeu `documentacio/general.md`). `figuraPaper()` i `quadrePaper()`: 6 figures en 2 columnes amb les caselles per escriure. Amb passos per a «📘 Com es juga». Full de solucions a part.

Canvis v0.56.4: fitxa amb `creix: false` i caselles fins a 34 mm.
