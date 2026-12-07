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


### 2. Opdracht indienen → papieren vliegtuigje (vakpagina)

Bij het indienen vouwt de kaart zich op tot een papieren vliegtuigje dat
wegvliegt.

### Extra

De actieve achtergrond in de navigatie schuift naar het nieuwe item en
verandert onderweg van vorm, de Dag / Week / Maand-schakelaar heeft een
schuivende "thumb", en studieblokken kun je verslepen in de kalender.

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

### Duur en easing

| Overgang | Oud (verdwijnt) | Nieuw (verschijnt) | Waar |
| --- | --- | --- | --- |
| Dag / Week / Maand en Vandaag | 0,2s `ease-out` | 0,4s `--ease-out`, start na 0,05s | [`calendar-transition.css` r. 26-32](app/styles/features/calendar-transition.css#L26-L32) |
| Vorige / volgende | 0,22s `ease-in` | 0,4s `--ease-out`, start na 0,06s | [`calendar-transition.css` r. 36-54](app/styles/features/calendar-transition.css#L36-L54) |
| Tussen pagina's | 0,16s `ease-out` | 0,32s `--ease-out`, start na 0,04s | [`page-transition.css` r. 26-32](app/styles/layout/page-transition.css#L26-L32) |
| Tabbladen op de vakpagina | 0,22s `ease-in` | 0,4s `--ease-out`, start na 0,06s | [`page-transition.css` r. 116-122](app/styles/layout/page-transition.css#L116-L122) |

De variabelen staan in [`tokens.css` r. 214-218](app/styles/tokens.css#L214-L218):
`--duration-exit` (0,22s), `--duration-enter` (0,4s), `--ease-in` (`ease-in`)
en `--ease-out` (`cubic-bezier(0.22, 1, 0.36, 1)`: start snel en remt zacht
af). De andere tijden (0,2s, 0,16s, 0,32s en de vertragingen) en de gewone
`ease-out` staan rechtstreeks in de CSS-regel zelf.

Bij `prefers-reduced-motion: reduce` worden alle overgangen overgeslagen.


## Lettertype en alternatief

Het lettertype is **Sama Latin**, ingeladen via Adobe Fonts
([`root.tsx` r. 16-18](app/root.tsx#L16-L18)). Lukt dat niet, dan neemt de
browser het volgende lettertype uit de lijst `--family-sama`
([`tokens.css` r. 65-66](app/styles/tokens.css#L65-L66)):

1. `"sama-latin"`: de versie van Adobe Fonts.
2. `"Sama Latin"`: als het lettertype op de computer zelf staat.
3. `ui-sans-serif`, `system-ui`: het standaardlettertype van het toestel
   (Windows: Segoe UI, Mac en iPhone: San Francisco, Android: meestal Roboto).
4. `sans-serif`: het schreefloze lettertype van de browser, als laatste redmiddel.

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
