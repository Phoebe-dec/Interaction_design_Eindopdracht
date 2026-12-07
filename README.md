# Studieplanner — Eindopdracht Interaction Design

Dashboard voor studenten: lessenrooster (dag / week / maand), deadlines,
studietijd, vakken, inbox en profiel. Gebouwd met React Router (React 19)
en gewone CSS met design tokens. Alle mock data staat in [`app/data/`](app/data/)
(`seed.ts`, `courseDetails.ts`, `moduleContent.ts`, `scores.ts`) en wordt via
React components gerenderd.

## Opstarten

```bash
npm install
npm run dev
```

De app draait op <http://localhost:5173>.

Productiebuild: `npm run build` en daarna `npm run start`.

## De 2 interacties

### 1. Studieblok afvinken → de grafiek groeit mee (dashboard)

Als je een studieblok afvinkt, groeit de staaf "Gestudeerd" vloeiend mee.

1. **Klik:** "Markeer als gedaan" stuurt de actie `block/toggleDone`, die `done`
   van het blok omdraait ([`plannerReducer.ts`](app/features/planner/plannerReducer.ts#L86)).
2. **Uren:** `studyWeek()` telt per dag de uren op van alle blokken die `done`
   zijn ([`selectors.ts`](app/features/planner/selectors.ts#L89)).
3. **Hoogte:** uren × 30px per uur. Die hoogte gaat als CSS-variabele
   (`--bar-h`, `--bar-y`) naar een SVG `<rect>`
   ([`StudyBar.tsx`](app/features/study-time/StudyBar.tsx#L21)).
4. **Animatie:** een `transition` van 0,5s op `y` en `height`
   ([`study-time.css`](app/styles/features/study-time.css#L46)).

**Bij het laden** groeien de staven vanaf 0 dankzij `@starting-style`, dat de
beginwaarde van een nieuw element bepaalt
([`study-time.css`](app/styles/features/study-time.css#L55)).

### 2. Opdracht indienen → papieren vliegtuigje (vakpagina)

Bij het indienen vouwt de kaart zich op tot een papieren vliegtuigje dat
wegvliegt.

Dit gebeurt met de Web Animations API op een **kopie** van de kaart
(`cloneNode`); de echte kaart is intussen verborgen
([`paperPlane.ts`](app/lib/paperPlane.ts#L65)).

1. **Krimpen:** de kaart wordt een blaadje van 64px, de inhoud vervaagt
   ([`animate()`](app/lib/paperPlane.ts#L96)).
2. **Vouwen:** de bovenhoeken vouwen naar binnen met `rotate3d`, `clip-path`
   snijdt de hoeken weg ([`rotate3d`](app/lib/paperPlane.ts#L113)).
3. **Dichtklappen:** het blaadje draait dicht en verdwijnt, het
   SVG-vliegtuigje verschijnt ([`rotateY`](app/lib/paperPlane.ts#L143)).
4. **Vliegen:** het vliegtuigje volgt een boog (`offset-path`),
   `offsetDistance` gaat van 0 naar 100%
   ([`offsetDistance`](app/lib/paperPlane.ts#L152)).

- **Volgorde:** `await` wacht tot een stap klaar is (`.finished`).
- **Meedraaien:** `offset-rotate: auto` richt de neus volgens de boog
  ([`paper-plane.css`](app/styles/features/paper-plane.css#L51)).
- **Stippellijn:** een SVG-masker maakt ze geleidelijk zichtbaar via
  `stroke-dashoffset` ([`maskPath`](app/lib/paperPlane.ts#L164)).
- **Status:** na het vouwen zet `onFolded` de opdracht op "ingediend"
  ([`CoursePage.tsx`](app/features/courses/CoursePage.tsx#L256)).

### Extra

De actieve achtergrond in de navigatie schuift naar het nieuwe item en
verandert onderweg van vorm, de Dag / Week / Maand-schakelaar heeft een
schuivende "thumb", en studieblokken kun je verslepen in de kalender.

### Micro-interacties bij het wegklikken

Wat je wegklikt, verdwijnt niet meteen maar beweegt eerst weg
([`exitAnimation.ts`](app/lib/exitAnimation.ts),
[`exit-motion.css`](app/styles/ui/exit-motion.css)):

- **Melding onderaan** ("Nu bezig", volgende les …): zakt terug naar beneden.
- **Roostermelding rechtsboven**: gaat terug omhoog (omgekeerde van hoe ze
  binnenkomt).
- **Banner boven de kalender** (bv. lessen gewijzigd): schuift omhoog weg en
  klapt dicht, de kalender schuift vloeiend mee omhoog.
- **Indienen-lijst op het dashboard**: een te late of ingediende opdracht
  schuift omhoog weg, daarna klapt haar plek dicht en schuiven de opdrachten
  eronder vloeiend op.

`playExit()` zet een class op het element, wacht tot de CSS-animatie klaar is
en haalt het element pas dan echt weg.

### Beweging: één set variabelen

Alle snelheden en curves staan in [`tokens.css`](app/styles/tokens.css)
(`--duration-fast`, `--duration-exit`, `--duration-enter`, `--ease-out`,
`--ease-in`, `--motion-shift`, `--motion-lift`) en worden overal hergebruikt:
hovers, kalender, paginawissel, tabbladen en het wegklikken.

## De 2 nieuwe CSS features

### 1. `:has()`

Met `:has()` style ik een element op basis van wat erin zit, zonder JavaScript.

- **Deadline:** is er een kruisje, dan krijgt de tekst rechts ruimte
  ([`deadlines.css`](app/styles/features/deadlines.css#L117)).
- **Scrollen:** bevat de app een pagina met `.page--body-scroll`, dan scrolt de
  body ([`app-shell.css`](app/styles/layout/app-shell.css#L29)).
- **Navigatie:** is er nog geen schuivende indicator, dan kleurt het actieve
  item zelf ([`side-nav.css`](app/styles/layout/side-nav.css#L119)).
- **Bestand kiezen:** heeft het verborgen inputveld ernaast focus, dan krijgt
  het zichtbare vak een focusrand
  ([`file-input.css`](app/styles/ui/file-input.css#L19)).

### 2. `oklch()` + `color-mix()`

Hiermee krijgen mijn grijzen een klein beetje groen en werkt één hoverkleur in
licht én donker.

- **`oklch(lichtheid chroma tint)`:** 183 is de tint van mijn groen. De chroma
  (kleurkracht) is heel laag, dus het blijft grijs. De lichtheid, en dus het
  contrast, blijft zo goed als gelijk ([`tokens.css`](app/styles/tokens.css#L9)).
- **`color-mix()`:** mengt 8% van de tekstkleur met transparant. De tekst is
  donker in het lichte thema en licht in het donkere, dus de hover past zich
  vanzelf aan ([`tokens.css`](app/styles/tokens.css#L111)).

Ook gebruikt (niet als een van de 2 meegeteld): `light-dark()` voor het thema
en `@starting-style` om de staven van de grafiek te laten groeien bij het
verschijnen.

## View transitions

- **Kalender** ([`calendarTransition.ts`](app/lib/calendarTransition.ts),
  [`calendar-transition.css`](app/styles/features/calendar-transition.css)):
  bij het wisselen tussen Dag / Week / Maand vloeit het raster in elkaar over;
  bij *vorige / volgende* schuift het raster opzij. Enkel het kalenderraster
  animeert (`view-transition-name: calendar-grid`).
- **Tussen pagina's** ([`page-transition.css`](app/styles/layout/page-transition.css)):
  de links in de navigatie hebben `viewTransition`, de pagina vervaagt zacht.
  De zijbalk doet niet mee zodat je de indicator ziet schuiven.
- **Tabbladen op de vakpagina** (Overzicht / Modules / Opdrachten /
  Bestanden): enkel de inhoud onder de tabbladen schuift zacht opzij, in de
  richting van het gekozen tabblad (`view-transition-name: tab-content`).
  Zelfde beweging (`view-slide-in` / `view-slide-out`) als vorige / volgende
  in de kalender. Kalender en tabbladen gebruiken dezelfde helper
  [`viewTransition.ts`](app/lib/viewTransition.ts); de gedeelde regels staan
  in [`page-transition.css`](app/styles/layout/page-transition.css).

Bij `prefers-reduced-motion: reduce` worden alle overgangen overgeslagen.

## Scrollen

Het dashboard is één vast scherm: elk paneel (kalender, Indienen) scrolt zelf.
De andere lange pagina's (Studietijd, vakpagina + module, Profiel en
Voorlopig behaalde scores) hebben `.page--body-scroll`: daar scrolt de
**body**, met de gewone scrollbalk rechts van het venster, en blijft de
zijbalk staan (`position: sticky`). Zie
[`app-shell.css`](app/styles/layout/app-shell.css).


## Afwijkingen van het design (Figma)

- **Grijswaarden**: iets naar het groen getrokken (zie hierboven), lichtheid
  ongewijzigd. In het donkere thema zijn *meta-tekst* en *randen (hoog)* een
  tikje lichter om aan het contrast te voldoen.
- **Grafiek**: de lichte staaf "Gepland" (en het blokje in de legende) heeft
  een dunne rand in de hoofdkleur, zodat hij 3:1 contrast heeft met de
  achtergrond.
- **Teller-badge** in de navigatie: 12px in plaats van 11px (minimum
  tekstgrootte).

- **Mobiele versie**: in figma is er geen mobiele versie. Zelf uitgewerkt in
  [`mobile.css`](app/styles/layout/mobile.css) (onder 960px): navigatie als
  balk onderaan, alles in één kolom, de kalender start in de dagweergave
  (week scrolt horizontaal, maand toont icoontjes) en in de inbox vervangt
  een geopende melding de lijst.
