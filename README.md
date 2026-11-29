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

1. **Studieblok afvinken → de grafiek groeit mee** (dashboard)
   Klik op een studieblok in de kalender → *Markeer als gedaan*. De staaf
   "Gestudeerd" in *Studietijd deze week* groeit vloeiend naar de nieuwe
   hoogte. Ook op de pagina *Studietijd* groeien de staven bij het wisselen van
   week. De grafiek is een eigen SVG
   ([`StudyBar.tsx`](app/features/study-time/StudyBar.tsx),
   [`study-time.css`](app/styles/features/study-time.css)).
2. **Opdracht indienen → papieren vliegtuigje** (vakpagina)
   Bij het indienen van een opdracht vouwt de kaart zich op tot een papieren
   vliegtuigje dat met een boog wegvliegt
   ([`paperPlane.ts`](app/lib/paperPlane.ts),
   [`paper-plane.css`](app/styles/features/paper-plane.css)).

Extra: de actieve achtergrond in de navigatie schuift naar het nieuwe item en
verandert onderweg van vorm, de Dag / Week / Maand-schakelaar heeft een
schuivende "thumb", en studieblokken kun je verslepen in de kalender.

## De 2 nieuwe CSS features

1. **`:has()`**
   - [`side-nav.css`](app/styles/layout/side-nav.css): zolang de schuivende
     indicator nog niet bestaat (eerste render op de server), tonen de items
     zelf hun actieve kleur: `.side-nav:not(:has(.side-nav__indicator))`.
   - [`deadlines.css`](app/styles/features/deadlines.css): een deadline met een
     wegklik-knop krijgt rechts ruimte, zodat de titel niet onder het kruisje
     loopt: `.deadline-item:has(.deadline-item__dismiss)`.
   - [`file-input.css`](app/styles/ui/file-input.css): focusring op de zichtbare
     knop als het verborgen bestandsveld focus heeft.
2. **`oklch()` + `color-mix()`**
   - [`tokens.css`](app/styles/tokens.css): alle grijzen zijn
     `oklch(lichtheid chroma 183)`. Tint 183 is de tint van de hoofdkleur, met
     een heel kleine chroma: zo zit er een klein beetje van het groen in de
     grijswaarden, terwijl de lichtheid (en dus het contrast) gelijk blijft.
   - `--color-hover-tint: color-mix(in oklch, var(--color-text) 8%, transparent)`:
     één hoverkleur die werkt op een lichte én een donkere achtergrond.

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

Bij `prefers-reduced-motion: reduce` worden alle overgangen overgeslagen.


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
