# Mijn Gekko

Verzorgspel voor Abel over een wimpergekko: terrarium inrichten, een baby-gekko kiezen en die verzorgen tot hij volwassen is.

- Speelt staand (portret), gemaakt voor de tablet.
- Eigen tempo: één knop "Het wordt avond" en "Slapen gaan" per dag.
- Opslag in de browser (localStorage `wimpergekko.v1`).
- Feiten: LICG-bijsluiter wimpergekko en Royal Veterinary College (2024).

## Bestanden
- `index.html`, `style.css`: schermen en opmaak.
- `data.js`: spullen, kleuren, weetjes en ziektes.
- `game.js`: spel en simulatie.
- `art/`: uitgesneden beelden (bron: Gemini, via Jasper, in `art/bron/`).
- `manifest.webmanifest`, `sw.js`, `icons/`: installeerbaar en offline. **Bij elke update `CACHE` in `sw.js` ophogen.**

## Online zetten
Repo openbaar maken en GitHub Pages aanzetten (Settings → Pages → branch). Daarna: https://erbi5000.github.io/gekko/

## Luipaardgekko (18 dec 2026)
Bij een nieuwe gekko kies je eerst de soort. De luipaardgekko heeft eigen data (`data_lp.js`) en eigen verzorging (`lp.js`): liggend terrarium, warmtelamp, vochtige schuilplaats, alleen levende insecten, vetstaart, poephoek, staart groeit terug. Beelden: `art/lp_*`, bronnen in `art/bron/lp/`.
Voor beide soorten: insecten zichtbaar jagen, gekko loopt 's avonds rond, kijkopdrachten (tik op de gekko) en wennen aan je hand (bijten bij schrikken).
