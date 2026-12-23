# Juguem? (AppJocs)

PWA amb una pàgina principal que fa de llançadora de minijocs. Es publica a GitHub Pages amb GitHub Actions.

📚 **Documentació de cada joc:** [documentacio/README.md](documentacio/README.md)

## Estructura

```
index.html              Llançadora (pàgina principal)
manifest.webmanifest    Manifest de la PWA
sw.js                   Service worker (ús sense connexió)
css/styles.css          Estils comuns
js/app.js               Lògica de la llançadora
icons/                  Icones de l'app
jocs/jocs.json          Registre de minijocs
jocs/<id>/index.html    Cada minijoc a la seva carpeta
documentacio/           Com funciona cada joc i els seus JSON (no es publica)
.github/workflows/      Desplegament automàtic
```

## Afegir un minijoc

1. Copia `jocs/_plantilla/` a `jocs/<id-nou>/`.
2. Afegeix una entrada a `jocs/jocs.json`:
   ```json
   { "id": "id-nou", "num": 20, "nom": "Nom", "icona": "🎯",
     "descripcio": "Què és", "objectiu": "Què s'ha d'aconseguir",
     "categories": ["lletres"], "estat": "actiu" }
   ```
   `num` és el número següent (surt gran a la targeta) i `categories` pot ser `xifres` o `lletres`.
   `estat` pot ser `actiu`, `properament` (targeta visible però desactivada) o `ocult`.
3. Puja `VERSIO` a `sw.js` perquè els clients rebin l'actualització.

## Crèdits i fonts: el diccionari de paraules

🌼 **La flor de lletres** valida les paraules amb el **DISC**, el *Diccionari Informatitzat de l'Scrabble en Català*, de Joan Montané (versió 2.18.25, 22/01/2025). Llicència dual **GPLv3 o CC-BY-SA 3.0**, a triar.

- Web: <https://diccionari.totescrable.cat/> · Baixades: <https://diccionari.totescrable.cat/baixades/>
- Llista de paraules en text (la que fem servir): <https://diccionari.totescrable.cat/versio/DISC2-LP.zip> → `DISC2-LP.txt`, una forma per línia, en majúscules i sense accents (584.095 formes, amb plurals, femenins i verbs conjugats).
- En PDF: <https://diccionari.totescrable.cat/versio/DISC2-Compacte.pdf>

**Com el fem servir:** el DISC no va al repositori. L'eina `documentacio/eines/flors.py` el llegeix un sol cop i genera `jocs/flor/flors-facil.json`, `flors-mitja.json` i `flors-dificil.json`: per a cada flor, les paraules que compten (del diccionari infantil `documentacio/eines/diccionari-infantil.json`), les **extra** (la resta de formes del DISC que es poden fer amb aquelles lletres) i les **per parlar-ne** (paraulotes, paraules sexistes o que fan mal, violència, armes, drogues, alcohol i tabac: el joc no les dona per bones i les revisa un adult). Per refer les flors:

```
python3 documentacio/eines/flors.py /camí/a/DISC2-LP.txt
```

Detall a [`documentacio/jocs/26-flor.md`](documentacio/jocs/26-flor.md).

## Desplegament

1. Al repositori: **Settings → Pages → Source: GitHub Actions**.
2. Cada `push` a `main` publica l'app a `https://<usuari>.github.io/<repo>/`.

Totes les rutes són relatives, per això funciona dins la subcarpeta del repositori.

## Provar en local

```
python -m http.server 8000
```
Obre `http://localhost:8000`.
