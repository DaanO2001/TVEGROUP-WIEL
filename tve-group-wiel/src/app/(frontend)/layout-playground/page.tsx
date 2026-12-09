import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { getPayload } from 'payload'

import config from '@payload-config'
import { HomepageRenderer } from '@/components/homepage/HomepageRenderer'
import type { HomepageBlock } from '@/components/homepage/types'
import type { SalesBlockData } from '@/components/sales/SalesBlock'
import type { Media } from '@/payload-types'

export const metadata: Metadata = {
  title: 'Layout Playground',
  robots: { index: false, follow: false },
}

const localMedia = [
  { url: '/rad/achtergrond.jpg', width: 1920, height: 1080, alt: 'Achtergrond uit het TVE Rad' },
  { url: '/rad/logo.png', width: 517, height: 209, alt: 'TVE Group-beeldmerk' },
  {
    url: '/admin-previews/magazine.svg',
    width: 160,
    height: 94,
    alt: 'Voorbeeld van een magazine-indeling',
  },
  {
    url: '/admin-previews/devices.svg',
    width: 160,
    height: 94,
    alt: 'Schematische laptop- en tabletcompositie',
  },
].map((image, index): Media => ({
  ...image,
  id: -index - 1,
  createdAt: '2026-12-09',
  updatedAt: '2026-12-09',
}))

export default async function LayoutPlayground({
  searchParams,
}: {
  searchParams: Promise<{ blok?: string }>
}) {
  await connection()
  if (
    process.env.VERCEL_ENV === 'production' ||
    (process.env.NODE_ENV === 'production' && process.env.TVE_LAYOUT_PLAYGROUND !== '1')
  )
    notFound()

  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'media',
    depth: 0,
    limit: 6,
    overrideAccess: false,
    where: { mimeType: { like: 'image/%' } },
  })
  const sample = [...docs.filter(({ url }) => url), ...localMedia]
  const [main, second, third, fourth] = sample
  const blocks: { label: string; block: SalesBlockData }[] = [
    {
      label: 'Split screen',
      block: {
        blockType: 'splitScreen',
        eyebrow: 'Winkelconcept',
        heading: 'Een ontvangst die het merk voelbaar maakt',
        subtitle: 'Van gevel tot interieur',
        body: 'Eén lijn in kleur, materiaal en belettering begeleidt bezoekers van buiten naar binnen.',
        image: main,
        linkURL: '#layout-playground',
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
  const { blok } = await searchParams
  const layout: HomepageBlock[] = blocks
    .filter(({ block }) => !blok || block.blockType === blok)
    .map(({ block }) => ({ ...block, id: block.blockType }))

  return (
    <>
      <nav id="layout-playground" className="sales-playground" aria-label="Layout Playground">
        <h1>Layout Playground</h1>
        <p>Lokale voorbeelden met fictieve projectteksten en resultaten.</p>
        <a aria-current={!blok ? 'page' : undefined} href="/layout-playground">
          Alle blokken
        </a>
        {blocks.map(({ label, block }) => (
          <a
            key={block.blockType}
            aria-current={blok === block.blockType ? 'page' : undefined}
            href={`/layout-playground?blok=${block.blockType}`}
          >
            {label}
          </a>
        ))}
      </nav>
      <HomepageRenderer homepage={{ layout }} />
    </>
  )
}
