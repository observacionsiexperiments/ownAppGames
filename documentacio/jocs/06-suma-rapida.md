# 6. ⚡ Suma ràpida

[← Índex](../README.md) · Carpeta `jocs/suma-rapida/` · Xifres

Hi ha un número objectiu i unes quantes fitxes. Cal tocar les fitxes que, sumades, fan l'objectiu, tan ràpid com es pugui.

## Pantalla d'inici

1. **Nivell** (mida de l'objectiu): 🌱 Molt fàcil (fins a 20), Fàcil (fins a 50), Mitjà (fins a 100), Difícil (fins a 100 amb fitxes trampa molt properes a les bones).
2. **Amb quants números sumes:** 2, 3, 4–5 o 6–7.
3. **Quantes fitxes surten:** 4, 6, 8 o 10.
4. **Cadenes** (sumes seguides): 3, 5 o 10.
5. **Números rodons:** No, Alguns o Tots (de 5 en 5; al Molt fàcil, objectiu 10 o 20).

## Com es juga

Les fitxes triades es posen blaves i, dins de la caixa del missatge (a dalt, en gran), surt «a + b + … = ?»; només hi ha una caixa de missatge (v0.44.0). El missatge inicial ja no repeteix «Cadena 1 de 5», que és al comptador. OK comprova que la suma i el nombre de fitxes siguin correctes. Primer error en rosa; segon, pista en groc: «et falten X» o «t'has passat de X».

## Premi i rècord

3 estrelles sense errors, 2 amb 2 errors o menys. El rècord de temps es guarda per a cada combinació d'opcions.

## Contingut

No té fitxer de contingut: els objectius i les fitxes es generen sols. La configuració de nivells és al principi del codi (`NIVELLS` i `SUMANDS`).

## Fitxa per imprimir (v0.56.3)

Botó «🖨️ Imprimir» a la pantalla d'opcions (`js/imprimir.js`, vegeu `documentacio/general.md`). `cadenaPaper()`: les cadenes de la partida (`config.cadenes`), una columna; nota al full de solucions (`notaSolucions`). Amb passos per a «📘 Com es juga». Full de solucions a part.
