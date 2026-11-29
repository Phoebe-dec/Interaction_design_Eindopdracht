/**
 * Inhoud van elke module op de modulepagina: een theorie- en een labo-gedeelte.
 * Sleutel = "<vak-slug>/<week>", bv. "ux-design/3".
 */

export type ModuleContent = {
  theory: {
    /** Wat je in de les leert */
    text: string
    /** Onderwerpen van de les */
    topics: string[]
  }
  lab: {
    /** Wat je in het labo doet */
    text: string
    /** Stappen van de labo-opdracht */
    steps: string[]
    /** Wat je aan het einde hebt / indient */
    result: string
  }
}

const content: Record<string, ModuleContent> = {
  /* ---------- UX Design ---------- */
  'ux-design/1': {
    theory: {
      text: 'Je ontdekt wat user experience is, waarom het verder gaat dan een mooi scherm en hoe het ontwerpproces eruitziet.',
      topics: ['Usability, UX en UI', 'Het double-diamondmodel', 'Voorbeelden van goede en slechte UX'],
    },
    lab: {
      text: 'Je analyseert een bestaande app en zoekt waar gebruikers vastlopen.',
      steps: ['Kies een app die je dagelijks gebruikt', 'Voer drie taken uit en noteer elke hindernis', 'Stel per hindernis een verbetering voor'],
      result: 'Een korte analyse (1 pagina) met screenshots',
    },
  },
  'ux-design/3': {
    theory: {
      text: 'Je leert hoe je een interview voorbereidt en afneemt, en hoe je de resultaten samenvat in persona’s.',
      topics: ['Open vragen stellen', 'Interviews analyseren met affinity mapping', 'Een persona opbouwen'],
    },
    lab: {
      text: 'Je neemt twee interviews af met studenten over hoe zij hun week plannen.',
      steps: ['Schrijf een interviewgids van 8 vragen', 'Neem twee interviews af en noteer citaten', 'Groepeer de inzichten op post-its'],
      result: 'Interviewnotities + een affinity map',
    },
  },
  'ux-design/5': {
    theory: {
      text: 'Je brengt de volledige ervaring van een gebruiker in kaart en ordent de inhoud van je product.',
      topics: ['Customer journey map', 'Pijnpunten en kansen', 'Kaartsortering en sitemap'],
    },
    lab: {
      text: 'Je tekent de klantreis van een student die een deadline moet halen.',
      steps: ['Bepaal de fasen van de reis', 'Vul per fase acties, gedachten en gevoelens in', 'Markeer de drie grootste pijnpunten'],
      result: 'Een klantreis (A3) en een eerste sitemap',
    },
  },
  'ux-design/7': {
    theory: {
      text: 'Je leert schetsen en wireframen: snel ideeën uitwerken zonder je druk te maken over kleuren.',
      topics: ['Low- en mid-fidelity wireframes', 'Lay-outpatronen', 'Annoteren van een wireframe'],
    },
    lab: {
      text: 'Je zet de belangrijkste schermen van je studiedashboard om in wireframes.',
      steps: ['Schets 3 varianten op papier', 'Kies de sterkste en werk ze uit in Figma', 'Voeg notities toe bij elke interactie'],
      result: 'Wireframes van 4 schermen in Figma',
    },
  },
  'ux-design/9': {
    theory: {
      text: 'Je maakt van je wireframes een klikbaar prototype en leert werken met componenten en varianten.',
      topics: ['Componenten en varianten', 'Auto layout', 'Prototype-verbindingen en overlays'],
    },
    lab: {
      text: 'Je bouwt een klikbaar prototype van je dashboard dat je volgende week test.',
      steps: ['Maak componenten voor knoppen en kaarten', 'Verbind de schermen tot één flow', 'Test de flow zelf op je gsm'],
      result: 'Een klikbaar prototype (Figma-link)',
    },
  },
  'ux-design/11': {
    theory: {
      text: 'Je leert een usability test opzetten, afnemen en de resultaten omzetten in verbeteringen.',
      topics: ['Testtaken formuleren', 'Hardop-denken', 'Problemen prioriteren'],
    },
    lab: {
      text: 'Je test je prototype met vijf gebruikers.',
      steps: ['Schrijf vijf testtaken', 'Neem de tests af en noteer waar mensen twijfelen', 'Zet de problemen in een tabel met ernst en oplossing'],
      result: 'Een testrapport met verbeterpunten',
    },
  },

  /* ---------- Frontend Development ---------- */
  'frontend-development/1': {
    theory: {
      text: 'Je leert de juiste HTML-elementen kiezen, zodat je pagina’s ook werken voor schermlezers en zoekmachines.',
      topics: ['Semantische elementen', 'Koppen en landmarks', 'Formulieren en labels'],
    },
    lab: {
      text: 'Je bouwt een toegankelijke contactpagina zonder één regel CSS.',
      steps: ['Zet de structuur op met header, main en footer', 'Maak een formulier met correcte labels', 'Test de pagina met de toetsenbord en een schermlezer'],
      result: 'Een HTML-pagina die de validator haalt',
    },
  },
  'frontend-development/3': {
    theory: {
      text: 'Je leert lay-outs bouwen met flexbox en grid, en wanneer je welke gebruikt.',
      topics: ['Box model', 'Flexbox', 'CSS grid en grid-areas'],
    },
    lab: {
      text: 'Je bouwt de lay-out van een nieuwssite na.',
      steps: ['Maak de header met flexbox', 'Zet de artikels in een grid', 'Voeg een sidebar toe met grid-areas'],
      result: 'Een nieuwspagina in HTML en CSS',
    },
  },
  'frontend-development/5': {
    theory: {
      text: 'Je maakt pagina’s die er goed uitzien op elk scherm, van gsm tot breedbeeld.',
      topics: ['Mobile first', 'Media queries', 'Vloeiende typografie met clamp()'],
    },
    lab: {
      text: 'Je maakt de nieuwssite van vorige week responsive.',
      steps: ['Begin bij de kleinste schermbreedte', 'Voeg breekpunten toe waar de lay-out breekt', 'Test op drie toestellen'],
      result: 'Een responsive nieuwssite',
    },
  },
  'frontend-development/7': {
    theory: {
      text: 'Je leert met JavaScript elementen opzoeken, aanpassen en laten reageren op de gebruiker.',
      topics: ['querySelector', 'Events', 'Elementen maken en verwijderen'],
    },
    lab: {
      text: 'Je bouwt een takenlijst waarin je taken kan toevoegen en afvinken.',
      steps: ['Maak een formulier om een taak toe te voegen', 'Toon de taken in een lijst', 'Vink taken af en bewaar ze in localStorage'],
      result: 'Een werkende takenlijst',
    },
  },
  'frontend-development/9': {
    theory: {
      text: 'Je haalt data op van een API en toont die op je pagina.',
      topics: ['fetch en promises', 'async / await', 'Laad- en foutmeldingen tonen'],
    },
    lab: {
      text: 'Je maakt een weer-app die de verwachting voor Kortrijk toont.',
      steps: ['Vraag een gratis API-sleutel aan', 'Haal de weersverwachting op met fetch', 'Toon een laadstatus en een foutmelding'],
      result: 'Een weer-app (ZIP of GitHub-link)',
    },
  },
  'frontend-development/11': {
    theory: {
      text: 'Je zet je website online en leert wat er gebeurt tussen je code en de browser van de bezoeker.',
      topics: ['Git en GitHub', 'Hosting met Netlify of GitHub Pages', 'Performantie meten met Lighthouse'],
    },
    lab: {
      text: 'Je publiceert je portfolio-website.',
      steps: ['Zet je project in een GitHub-repo', 'Koppel de repo aan Netlify', 'Haal minstens 90 op Lighthouse'],
      result: 'Een live link naar je portfolio',
    },
  },

  /* ---------- Data Analysis ---------- */
  'data-analysis/1': {
    theory: {
      text: 'Je maakt kennis met Python en Jupyter notebooks, de tools die je de rest van het semester gebruikt.',
      topics: ['Variabelen en lijsten', 'Werken in een notebook', 'Een CSV-bestand inlezen'],
    },
    lab: {
      text: 'Je leest een eerste dataset in en beantwoordt eenvoudige vragen.',
      steps: ['Installeer Anaconda', 'Lees de dataset in met pandas', 'Bereken het gemiddelde en de mediaan van drie kolommen'],
      result: 'Een notebook (.ipynb)',
    },
  },
  'data-analysis/3': {
    theory: {
      text: 'Echte data is rommelig. Je leert ontbrekende en foute waarden opsporen en oplossen.',
      topics: ['Ontbrekende waarden', 'Datatypes omzetten', 'Dubbele rijen verwijderen'],
    },
    lab: {
      text: 'Je kuist de dataset over fietsgebruik in Kortrijk op.',
      steps: ['Zoek alle kolommen met ontbrekende waarden', 'Zet datums om naar het juiste type', 'Verwijder dubbele en onmogelijke metingen'],
      result: 'Een opgekuiste dataset + notebook',
    },
  },
  'data-analysis/5': {
    theory: {
      text: 'Je vat data samen met kerncijfers en leert wat die cijfers wel en niet zeggen.',
      topics: ['Gemiddelde, mediaan en modus', 'Spreiding en standaardafwijking', 'Groeperen met groupby'],
    },
    lab: {
      text: 'Je zoekt uit wanneer en waar er het meest gefietst wordt.',
      steps: ['Groepeer de ritten per uur en per weekdag', 'Bereken de drukste locaties', 'Schrijf drie conclusies in gewone taal'],
      result: 'Een notebook met tabellen en conclusies',
    },
  },
  'data-analysis/7': {
    theory: {
      text: 'Je kiest de juiste grafiek voor je vraag en maakt ze duidelijk en eerlijk.',
      topics: ['Staaf-, lijn- en spreidingsdiagram', 'Assen en labels', 'Misleidende grafieken herkennen'],
    },
    lab: {
      text: 'Je maakt een visueel verslag van het fietsgebruik.',
      steps: ['Maak vier grafieken met matplotlib', 'Geef elke grafiek een titel die de conclusie vertelt', 'Verwijder alles wat niet helpt'],
      result: 'Een notebook met vier grafieken',
    },
  },
  'data-analysis/9': {
    theory: {
      text: 'Je voorspelt een waarde op basis van andere waarden met lineaire regressie.',
      topics: ['Correlatie', 'Lineaire regressie', 'Het model beoordelen met R²'],
    },
    lab: {
      text: 'Je voorspelt het aantal ritten op basis van het weer.',
      steps: ['Voeg de weerdata toe aan je dataset', 'Bouw een regressiemodel', 'Bespreek hoe goed het model werkt'],
      result: 'Een notebook met model en bespreking',
    },
  },
  'data-analysis/11': {
    theory: {
      text: 'Je leert je analyse helder rapporteren voor iemand die geen data-expert is.',
      topics: ['Structuur van een rapport', 'Van resultaat naar aanbeveling', 'Beperkingen eerlijk benoemen'],
    },
    lab: {
      text: 'Je schrijft een advies voor de stad over nieuwe fietsenstallingen.',
      steps: ['Kies je drie sterkste inzichten', 'Onderbouw elk advies met een grafiek', 'Vat alles samen op één pagina'],
      result: 'Een adviesrapport (PDF)',
    },
  },

  /* ---------- Interaction Design ---------- */
  'interaction-design/1': {
    theory: {
      text: 'Je leert de basisprincipes die een interface begrijpelijk maken.',
      topics: ['Feedback en affordance', 'De wetten van Fitts en Hick', 'Consistentie'],
    },
    lab: {
      text: 'Je beoordeelt drie websites met de principes uit de les.',
      steps: ['Kies drie websites uit hetzelfde domein', 'Scoor elk principe van 1 tot 5', 'Stel per website één verbetering voor'],
      result: 'Een vergelijkende analyse',
    },
  },
  'interaction-design/3': {
    theory: {
      text: 'Je bouwt een design system op: variabelen, tekststijlen en componenten die overal hetzelfde werken.',
      topics: ['Design tokens', 'Componenten met varianten', 'Documentatie'],
    },
    lab: {
      text: 'Je zet de basis van het design system voor je eindopdracht op in Figma.',
      steps: ['Maak kleur- en spacingvariabelen', 'Maak tekststijlen', 'Bouw knop, invoerveld en kaart als component'],
      result: 'Een Figma-bestand met je design system',
    },
  },
  'interaction-design/5': {
    theory: {
      text: 'Kleine animaties en reacties maken een interface levendig en duidelijk.',
      topics: ['Trigger, regels, feedback, loops', 'Timing en easing', 'Reduced motion'],
    },
    lab: {
      text: 'Je ontwerpt drie microinteracties voor je studiedashboard.',
      steps: ['Kies drie momenten (bv. afvinken, verslepen, melding)', 'Werk ze uit met Smart Animate', 'Beschrijf de timing in milliseconden'],
      result: 'Een prototype met drie microinteracties',
    },
  },
  'interaction-design/7': {
    theory: {
      text: 'Je vertaalt je Figma-ontwerp naar herbruikbare componenten in code.',
      topics: ['Van tokens naar CSS-variabelen', 'Componenten in React', 'Toegankelijke interacties'],
    },
    lab: {
      text: 'Je bouwt drie componenten uit je design system in React.',
      steps: ['Zet je variabelen om naar CSS', 'Bouw de knop, het invoerveld en de kaart', 'Test ze met het toetsenbord'],
      result: 'Een GitHub-repo met je componenten',
    },
  },
  'interaction-design/9': {
    theory: {
      text: 'Begeleide sessie: je bespreekt de stand van je eindopdracht met je coach.',
      topics: ['Feedback geven en krijgen', 'Prioriteiten stellen voor de laatste weken'],
    },
    lab: {
      text: 'Je werkt verder aan je eindopdracht en verwerkt de feedback.',
      steps: ['Noteer de feedback van je coach', 'Maak een planning tot de deadline', 'Werk de drie belangrijkste punten af'],
      result: 'Een bijgewerkte versie van je eindopdracht',
    },
  },

  /* ---------- Project Management ---------- */
  'project-management/1': {
    theory: {
      text: 'Je leert wat een project is en welke rollen er in een projectteam zijn.',
      topics: ['Project versus routinewerk', 'Rollen in een team', 'De projectdriehoek: tijd, geld, kwaliteit'],
    },
    lab: {
      text: 'Je stelt met je team een projectcharter op.',
      steps: ['Beschrijf het doel en de scope', 'Verdeel de rollen', 'Spreek af hoe jullie communiceren'],
      result: 'Een projectcharter (1 pagina)',
    },
  },
  'project-management/3': {
    theory: {
      text: 'Je deelt een project op in taken en zet ze in een realistische planning.',
      topics: ['Work breakdown structure', 'Mijlpalen', 'Gantt-planning'],
    },
    lab: {
      text: 'Je maakt de planning van jullie teamproject.',
      steps: ['Splits het project op in taken', 'Schat de tijd per taak', 'Zet alles in een Gantt-chart'],
      result: 'Een projectplanning',
    },
  },
  'project-management/5': {
    theory: {
      text: 'Je leert werken in korte sprints met Scrum.',
      topics: ['Product backlog en user stories', 'Sprint planning', 'Stand-up, review en retro'],
    },
    lab: {
      text: 'Je zet jullie backlog op en plant de eerste sprint.',
      steps: ['Schrijf tien user stories', 'Schat ze met planning poker', 'Kies wat in sprint 1 past'],
      result: 'Een backlog in een Scrum-bord',
    },
  },
  'project-management/7': {
    theory: {
      text: 'Je leert risico’s vroeg zien en bespreekbaar maken.',
      topics: ['Risico’s identificeren', 'Kans × impact', 'Maatregelen en communicatie'],
    },
    lab: {
      text: 'Je maakt een risicoregister voor jullie project.',
      steps: ['Benoem minstens acht risico’s', 'Scoor kans en impact', 'Bedenk een maatregel voor de vijf grootste'],
      result: 'Een risicoregister',
    },
  },
}

const fallback = (title: string): ModuleContent => ({
  theory: { text: `In deze les behandelen we ${title.toLowerCase()}.`, topics: [] },
  lab: { text: `Je past ${title.toLowerCase()} toe in een korte oefening.`, steps: [], result: 'Zie de opgave' },
})

export const moduleContent = (slug: string, week: number, title: string) =>
  content[`${slug}/${week}`] ?? fallback(title)
