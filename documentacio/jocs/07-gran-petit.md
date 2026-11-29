# 7. ⚖️ Gran o petit?

[← Índex](../README.md) · Carpeta `jocs/gran-petit/` · Xifres

Uns quants números i una pregunta: quin és el més gran? O el més petit? Cal comparar mirant les xifres abans que s'acabi el temps.

## Pantalla d'inici

- **Números de:** 1 xifra, 2 xifres (per defecte) o 3 xifres.
- **Quants números:** 2, 3 o 4.
- **Què es busca:** ⬆️ El més gran, ⬇️ El més petit o 🔀 Barrejat.
- **Temps:** 5 s, 10 s (per defecte), 15 s o sense temps.

## Com es juga

10 preguntes i un sol intent per pregunta. Els números s'assemblen (mateixes desenes, xifres girades…) perquè calgui mirar bé. Si s'erra, surt l'explicació en rosa i la bona en verd. Si s'acaba el temps, el missatge surt en groc.

## Premi i rècord

3 estrelles amb 10 encerts, 2 amb 8 o 9, 1 si no. Rècord d'encerts per a cada combinació d'opcions.

## Contingut

No té fitxer de contingut: els números es generen sols.

## Fitxa per imprimir (v0.56.3)

Botó «🖨️ Imprimir» a la pantalla d'opcions (`js/imprimir.js`, vegeu `documentacio/general.md`). `preguntaPaper()`: 10 preguntes, una columna en files (`.fg-files`), s'encercla el número. Amb passos per a «📘 Com es juga». Full de solucions a part.
