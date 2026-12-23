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

## Baardagaam, korenslang en wandelende tak (18 dec 2026)
Drie extra dieren, naast de twee gekko's. Data in `data_ex.js` (`DIER_EXTRA`), spel in `dier.js` (tekenen, acties, nacht-simulatie). `game.js` schakelt via `D.gen` naar `dier.js`. Opslag: `baard.v1`, `slang.v1`, `tak.v1`. Beelden: `art/xb_*` (baardagaam), `art/xs_*` (slang), `art/xt_*` (tak), `art/xi_*` (spullen); bronnen in `art/bron/x/`.
- Baardagaam: overdag actief, spot + UVB, groente elke dag, insecten (jong vaak, volwassen weinig).
- Korenslang: 's nachts actief, warmtemat + thermostaat, slot op de bak, ontdooide muis (eerst klein, later groter), vervellen in de vochtige schuilplaats.
- Wandelende tak: bladeren van braam/eik/klimop in een dicht potje, een paar keer per week sproeien, eitjes zonder mannetje. Eitjes weggooien = vriezer en restafval, nooit buiten.

## Waar staat het terrarium?
Na het terrarium kies je de kamer (`S.kamer`: koud/warm/woon/raam, `stapKamer` en `kamerNacht` in `dier.js`). Een ongestookte slaapkamer geeft in de winter (nov-mrt, echte datum) nachten van 12-15 °C, met gevolgen per soort. Voor het raam: te heet.


## Beeld en bediening (v24)

- `bak.js`: de binnenkant van de bak. Eén veld van 936 x 830 voor alle dieren: plek en maat van de spullen (`BAK`), waar het dier zit (`plek`), schaduw, licht en avond. Verplaatste spullen staan in `S.plek`; oude `S.pos` wordt omgerekend.
- `ui.js`: naamkaart, ronde meters, de vier knoppen (`GROEP`), de balk onderaan en het startscherm.
- `beeld.js`: iconen in de tekst. `hand.js`: de hand in de bak en "Hoe voelt dat?".
- `art/p_*` achtergrond per dier (dag en `_n` nacht), `art/w_*` bodems, `art/n_*` spullen en `art/u_*` onderdelen van de bediening. `p_*`, `n_*`, `u_*` en `held.webp` zijn gemaakt uit Jaspers voorbeeldfoto (22 dec 2026).
- `iconen.js`: iconen uit Phosphor Icons (MIT-licentie, https://phosphoricons.com).
- `art/hand.webp` is gerenderd van het handmodel uit WebXR Input Profiles (MIT-licentie). `art/f_*` en `art/ic_*` zijn zelf gemaakte 3D-beelden.

## Zelf doen, Zorgproef en fotoboek (v26)

- `doe.js`: verzorgen met je vinger: sproeien (vegen), poep (tikken), water (vasthouden), schrobben (wrijven), voeren met de pincet. Ook de geluiden (in code, aan/uit in Instellingen, `gekko.geluid`).
- `proef.js`: `S.echt` = per echte dag wat nodig was en gedaan is (doorklikken telt niet), `S.proef` = Zorgproef van 14 of 30 goede dagen met diploma, `S.album` = fotoboek met momenten.

## Filmpjes (v27)
`film.js`: lijst `FILMS`. 's Avonds inzoomen (zaklamp) speelt na een paar tellen een filmpje af (eerste keer altijd, daarna soms, hooguit 1x per speeldag). Gezien = `S.films`, terug te kijken in het fotoboek. Nieuw filmpje: mp4 zonder geluid in `art/`, regel in `FILMS`, en in `FILES` van `sw.js`. Bronnen in `art/bron/film/`.

## Levende dieren, Op jacht en reservekopie (v29)
- `levend.js`: de foto's bewegen (WebGL2). Tabel `RIG` = punten per foto; bij een nieuwe dierfoto punten toevoegen. Zonder WebGL of met `?stil` staat gewoon de foto er.
- `gedrag.js`: eigen gedrag per soort (`GEDRAG`, ontdekt in `S.gedrag`), stof en druppels. `zelf.js`: zelf wegen, meten en voer mengen (`handNu`).
- Op jacht: `jachtdier.js` bouwt het 3D-dier (`JDIER` vorm, `JKLEUR` kleuren), `jachtwereld.js` de vijf werelden (`JWERELD`) en al het voer (`JVOER`), `jacht.js` de spelregels en teksten (`JSPEL`). `lib/three.min.js` (MIT) laadt pas bij het openen. Hoogste ronde: `S.best.jacht`. Bodems `art/j_*` en kaarten `art/jk_*` zijn zelf gemaakt.
- `seizoen.js`: vragen en kerstlichtjes op de echte datum (`S.sz`, hooguit een per dag). Testen met `?test&dag=12-25`.
- `bewaar.js`: tweede kopie in IndexedDB (`gekko`) en de gekkocode (`GEKKO1.`), knop "Dier meenemen".

## Zoek mij en mooier lopen (v30)
- `zoek.js`: camouflagespel. Knop Spelletjes opent `spelKeuze()` (Op jacht of Zoek mij). `zPlaat()` bouwt elke zoekplaat uit losse foto's (`ZWERELD`), meet hoeveel van het dier te zien is (`zicht`) en verschuift of vult aan tot het eerlijk is: minstens ongeveer 27% van het lijf en de kop deels zichtbaar. Teksten in `ZSPEL`. Vanaf plaat 3 soms een dubbelganger met een andere kleur.
- Velden: `S.best.zoek` (hoogste plaat), `S.t.zoekster` (1 ster per dag), `S.zoekW` (weetjes).
- `levend.js`: `maakReis`/`reisStap` = kijken, omdraaien (via de foto van voren), lopen langs een gebogen pad met korte stops, springen (wimper) en landen. Voeten schuiven op de grond even hard naar achteren als het lijf vooruit gaat.
- Tests: `testtools/zoek.js`, `zoek2.js` en `reis.js`.

## Altijd vooruit (v31)
- `levend.js`: een foto van opzij kan niet omdraaien, dus een dier loopt alleen vooruit. Ligt de nieuwe plek recht voor hem, dan loopt hij erheen; anders loopt hij uit beeld en komt hij terug van de kant waarvan hij aankomt (`maakReis`, `reisStap`). De wimpergekko springt van en naar takken, de wandelende tak verdwijnt tussen de bladeren.
- De slang (`maakKronkel`, `tekenKronkel`) wordt in plakjes van `art/xs_strook.webp` langs een kronkelend spoor getekend. Strook gemaakt met `beeldtools/slang-strook.py`.
- Met de pincet in beeld blijft het dier op zijn plek (`LEVEND.thuis`). Een nieuwe plek tijdens een reis wacht tot de reis klaar is, behalve bij jagen.
- Tests: `testtools/reis2.js` en `reis3.js`.
