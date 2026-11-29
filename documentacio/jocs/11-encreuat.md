# 11. #️⃣ Encreuat de números

[← Índex](../README.md) · Carpeta `jocs/encreuat/` · Xifres

Operacions que es creuen en files i columnes i comparteixen números on es troben. Cal omplir els buits perquè totes quadrin.

## Pantalla d'inici

- **Forma:** ✚ Creu (2 operacions), 🪜 Escala (3 o 4), ⬜ Quadre (4) o 🪟 Finestra (7).
- **Dificultat:** Fàcil (fins a 10, taules del 2 al 5), Mitjà (fins a 20) o Difícil (fins a 100). Com més difícil, més buits.
- **Operacions:** + − × ÷.
- **Què s'omple:** només números, o números i signes.
- **Com s'omple:** 🧩 amb fitxes (tocar o arrossegar) o ✏️ escrivint amb el teclat de l'app.

## Com es juga

Quan una operació és plena, es comprova: verda i bloquejada si està bé; rosa si no (amb «no encaixa amb les altres» si quadra però no lliga). Al segon error a la mateixa operació, pista en groc. ↺ Treu el que no està bé.

## Premi

3 estrelles sense errors, 2 amb 2 errors o menys.

## Contingut

No té fitxer de contingut: el joc genera l'encreuat i comprova que es pugui resoldre pas a pas i que tingui una sola solució.

## Fitxa per imprimir (v0.56.3)

Botó «🖨️ Imprimir» a la pantalla d'opcions (`js/imprimir.js`, vegeu `documentacio/general.md`). `encreuatPaper()`: 4 encreuats (creu o quadre) o 2 (els grans), amb les fitxes de números a sota; 2 columnes si l'encreuat té 5 columnes o menys. Amb passos per a «📘 Com es juga». Full de solucions a part.

Canvis v0.56.4: fitxa amb `creix: false` i caselles fins a 26 mm.
