# RZL interactief

Statische cursussite in gewone JavaScript en CSS. `node build.js` bundelt `src/` tot één `dist/index.html`. GitHub Actions publiceert na elke push naar main.

- Elke les is een map `src/l1` tot `src/l10`. `src/examen` is het oefendeel. Titels staan in `COURSE` in `src/core.js`.
- Een pagina maak je met `pagina(les, id, titel, bron, lead, html, kern)`, de vragen met `begrip(les, groepen)`. Zie `src/les.js`.
- Figuren teken je met `tekening`, `doos`, `pijl` en `label` uit `src/figuren.js`, hoogstens 430 breed.

## Inhoud

- Enkel leerstof die te kennen is: slides, wat in de les gezegd is, en de teksten voor zover ze dat uitleggen. Wat niet in de les zat, krijgt `nietles`.
- Controleer elk feit en elk tijdstip in `bron` met de opname. Zeg het als een analyse een eigen toepassing is.
- De repo is openbaar. Zet er geen slides, pdf's, opnames, transcripties, voorbeeldvragen van Toledo of persoonlijke gegevens in, en schrijf alles in eigen woorden.

## Stijl

- Belgisch Nederlands, korte actieve zinnen, ‘je kan’, enkele aanhalingstekens.
- Doorlopende tekst waarin elke alinea op de vorige volgt. Weinig vet, weinig kaders, geen demo's of quizzen in de lessen.
- Leg een term uit voor je hem gebruikt.

## Voor je pusht

`node build.js` en `node test/paginas.js` moeten in orde zijn. Bekijk gewijzigde pagina's op 1280 en 390 breed.
