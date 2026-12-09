import type { SalesBlockData } from '@/components/sales/SalesBlock'
import type { Media, Page } from '@/payload-types'

export const testPageTitle = 'TESTPAGINA'
export const testPageKey = 'tve-layout-demonstratie'

export function getSalesExamples(
  [main, second, third, fourth]: Array<Media | number>,
  linkURL = '/rad',
): {
  label: string
  block: SalesBlockData
}[] {
  return [
    {
      label: 'Split screen',
      block: {
        blockType: 'splitScreen',
        eyebrow: 'Winkelconcept',
        heading: 'Een ontvangst die het merk voelbaar maakt',
        subtitle: 'Van gevel tot interieur',
        body: 'Eén lijn in kleur, materiaal en belettering begeleidt bezoekers van buiten naar binnen.',
        image: main,
        linkURL,
      },
    },
    {
      label: 'Fullscreen hero',
      block: {
        blockType: 'fullscreenHero',
        eyebrow: 'Ruimtelijke communicatie',
        heading: 'Een plek met een eigen verhaal',
        body: 'Van een eerste ontwerp tot montage op locatie. Elk onderdeel krijgt een herkenbare plek.',
        image: second,
      },
    },
    {
      label: 'Editorial grid',
      block: {
        blockType: 'editorialGrid',
        eyebrow: 'Beeldverhaal',
        heading: 'Van totaalbeeld tot materiaal',
        body: 'Bekijk de samenhang tussen het hoofdbeeld, de grafische details en de afwerking.',
        variant: 'magazine',
        main: { image: main },
        second: { image: second },
        third: { image: third },
      },
    },
    {
      label: 'Gelaagde projectcase',
      block: {
        blockType: 'layeredCase',
        heading: 'Eén campagne op meerdere schermen',
        body: 'Laat het totaalconcept en de uitwerkingen per formaat naast elkaar zien.',
        composition: 'devices',
        main: { image: main },
        second: { image: second },
        third: { image: third },
      },
    },
    {
      label: 'Beeldcarrousel',
      block: {
        blockType: 'imageCarousel',
        eyebrow: 'Projectselectie',
        heading: 'Vier toepassingen om doorheen te bladeren',
        items: [
          { title: 'Gevelbeeld', description: 'Herkenning vanaf de straat.', image: main },
          { title: 'Signalisatie', description: 'De route door de ruimte.', image: second },
          { title: 'Campagnebeeld', description: 'De boodschap op locatie.', image: third },
          { title: 'Productie', description: 'De afwerking van dichtbij.', image: fourth },
        ],
      },
    },
    {
      label: 'Voor & na slider',
      block: {
        blockType: 'beforeAfter',
        heading: 'Bekijk de verandering',
        body: 'Schuif over het beeld om de twee voorbeelden te vergelijken.',
        before: main,
        after: second,
      },
    },
    {
      label: 'Interactieve hotspots',
      block: {
        blockType: 'hotspotImage',
        heading: 'Ontdek de projectdetails',
        body: 'Tik op de punten voor uitleg per onderdeel.',
        image: main,
        items: [
          {
            displayTitle: 'Zicht vanaf de entree',
            description: 'Hier komt het merkbeeld voor het eerst in zicht.',
            x: 27,
            y: 33,
            image: second,
          },
          {
            displayTitle: 'Detailafwerking',
            description: 'Materiaal en kleur komen samen in dit onderdeel.',
            x: 72,
            y: 58,
            icon: 'info',
            image: third,
          },
        ],
      },
    },
    {
      label: 'Beeldgalerij',
      block: {
        blockType: 'imageGallery',
        heading: 'Bekijk het werk van dichtbij',
        items: [
          { title: 'Overzicht', size: 'large', image: main },
          { title: 'Detail', size: 'medium', image: second },
          { title: 'Merkbeeld', size: 'small', image: third },
          { title: 'Compositie', size: 'large', image: fourth },
        ],
      },
    },
    {
      label: 'Interactieve tijdlijn',
      block: {
        blockType: 'interactiveTimeline',
        heading: 'Van strategie naar groei',
        items: [
          {
            title: 'Strategie',
            description: 'Inventariseer de locatie, doelgroep en doelen.',
            image: main,
          },
          {
            title: 'Ontwerp',
            description: 'Werk het concept en de materialen uit.',
            image: second,
          },
          { title: 'Realisatie', description: 'Produceer en monteer op locatie.', image: third },
          {
            title: 'Groei',
            description: 'Evalueer en werk verder aan de presentatie.',
            image: fourth,
          },
        ],
      },
    },
    {
      label: 'Impact in cijfers',
      block: {
        blockType: 'impactStats',
        eyebrow: 'Voorbeeldcijfers · fictief',
        heading: 'Resultaten helder in beeld',
        countUp: true,
        items: [
          { amount: 12, title: 'Locaties' },
          { amount: 48, title: 'Uitingen' },
          { amount: 95, suffix: '%', title: 'Hergebruikt materiaal' },
        ],
      },
    },
  ]
}

export function getTestPageLayout(images: number[]): NonNullable<Page['layout']> {
  const [main, second, third, fourth] = images
  return [
    { blockType: 'presentationHeader', descriptor: 'Voorbeeld van alle paginablokken' },
    {
      blockType: 'intro',
      eyebrow: 'TVE Group',
      heading: 'TESTPAGINA',
      body: 'Bekijk hoe je een dienst, project of klantverhaal kunt presenteren met de blokken uit de editor. De teksten en resultaatcijfers zijn voorbeelden.',
      image: main,
    },
    {
      blockType: 'textImage',
      eyebrow: 'Van idee tot uitvoering',
      heading: 'Vertel het verhaal achter het beeld',
      body: 'Gebruik dit blok voor een toelichting en plaats het beeld links of rechts.',
      image: second,
      imageSide: 'right',
    },
    {
      blockType: 'expertise',
      heading: 'Van concept naar realisatie',
      items: [
        {
          title: 'Ontwerp',
          description: 'Laat het ontwerp en de keuzes erachter zien.',
          image: main,
          accentColor: '#EA6611',
        },
        {
          title: 'Productie',
          description: 'Maak zichtbaar hoe het idee wordt gerealiseerd.',
          image: second,
        },
        { title: 'Montage', description: 'Sluit af met het werk op locatie.', image: third },
      ],
    },
    {
      blockType: 'projects',
      heading: 'Voorbeelden uitlichten',
      items: [
        { title: 'Projectbeeld openen', image: third, modalImage: main, interactionType: 'modal' },
        {
          title: 'Detailbeeld openen',
          image: fourth,
          modalImage: second,
          interactionType: 'modal',
        },
      ],
    },
    ...getSalesExamples(images).map(({ block }) => block),
  ]
}
