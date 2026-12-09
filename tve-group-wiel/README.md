# TVE Group Wiel op Vercel

De site draait op Next.js met een zelfstandige Payload CMS-installatie. De homepageblokken en hun bewerkvelden staan in `src/blocks/homepage.ts`. Payload slaat de inhoud op in Supabase PostgreSQL en de geüploade bestanden in Vercel Blob.

## Deployen

1. Open je Vercel-project en controleer of GitHub-repository `TVEGROUP-WIEL` gekoppeld is aan branch `main`.
2. Kies in Vercel **Next.js** en gebruik `tve-group-wiel` als **Root Directory**. De build draait via `pnpm run build` op Node.js 26. Laat de Output Directory op de standaardwaarde staan.
3. Maak een Supabase-project aan voor deze site. Open het project en kies **Connect → Session pooler** (poort 5432). Kopieer de PostgreSQL-URI en vervang de wachtwoordplaceholder door je databasewachtwoord. Gebruik URL-codering voor speciale tekens in het wachtwoord. Voeg `?sslmode=require` toe als de URI nog geen queryparameters heeft, of `&sslmode=require` als die er al wel zijn. De Vercel-build past de Payload-migraties toe in het schema `payload`.
4. Maak in Vercel Storage een **Public Blob**-store aan en verbind die met je project. Bestanden in Media zijn bedoeld voor gebruik op de publieke site.
5. Voeg onder **Settings → Environment Variables** de volgende waarden toe voor Production. Gebruik voor Preview een aparte database en Blob-store als je preview-deployments gebruikt.

| Variabele | Waarde |
| --- | --- |
| `DATABASE_URL` | PostgreSQL-URI uit **Supabase → Connect → Session pooler** |
| `PAYLOAD_SECRET` | Een vaste willekeurige sleutel. Genereer er een met `openssl rand -hex 32`. |
| `BLOB_READ_WRITE_TOKEN` | Wordt toegevoegd wanneer je de Blob-store aan je project koppelt. |
| `NEXT_PUBLIC_SITE_URL` | Optioneel. Het volledige productieadres, bijvoorbeeld `https://www.jouwdomein.nl`. |

6. Deploy opnieuw nadat de variabelen zijn opgeslagen. Beperk tijdens de eerste installatie de toegang met Vercel Deployment Protection, of maak de eerste beheerder lokaal aan zoals hieronder beschreven. Op een lege database toont Payload een formulier waarmee de eerste bezoeker van `/admin` een beheerder kan registreren.

Op Vercel gebruiken de build en de site de Supabase Transaction pooler op poort 6543. Een ingestelde Supabase Session pooler-URI op poort 5432 wordt op Vercel automatisch omgezet naar poort 6543 op dezelfde host. Buiten Vercel gebruikt Payload de opgegeven poort.

## Blokken bewerken

Ga naar **`/admin`** om **Pagina’s** te openen. Gebruik het plusje onder de paginalijst om een pagina aan te maken of klik op een bestaande pagina. Voeg blokken toe, sleep ze in de juiste volgorde en pas teksten, afbeeldingen en links per blok aan. Via de drie puntjes op een blok open je **Blokinstellingen**. Upload beelden en video's via **Beheer → Mediabibliotheek → Mediabestanden**. Klik op **Publiceer wijzigingen** om de wijzigingen zichtbaar te maken. Concepten blijven in het CMS.

De nieuwe database begint leeg. De Figma Make-ZIP bevat het schema en de code. De ingevulde blokken en uploads uit Figma kun je via het bestaande CMS terughalen en in het nieuwe CMS invoeren. Upload de bestanden in Media en selecteer ze daarna in de bijbehorende blokken.

## Rad en pagina’s

De tool opent met het rad. Zet in de pagina-editor **Automatisch toevoegen aan het rad** aan om de pagina na publicatie te tonen. Via **Beheer → Rad** kun je ook handmatig een pagina aan een woord koppelen. Het gedeelde logo voor het rad en alle presentatiekoppen stel je in via **Beheer → Rad → Uiterlijk**. De oorspronkelijke **Startpagina** staat ook onder **Pagina’s**. Vanuit elke CMS-pagina kun je terug naar het rad.

## Accounts en rechten

Klik op je e-mailadres om je rol te zien. Via **Beheerders** kunnen admins accounts toevoegen, iemand admin maken of een redacteur apart toegang geven tot **Rad**. Redacteuren kunnen pagina’s en mediabestanden beheren. Nieuwe accounts krijgen standaard de rol **Redacteur**. Bestaande accounts behouden bij de migratie hun adminrechten. Op een lege database wordt het eerste account admin.

## Lokaal draaien of de eerste beheerder aanmaken

1. Gebruik Node.js 26 en pnpm 10. Kopieer `.env.example` naar `.env.local` en vul `DATABASE_URL` en `PAYLOAD_SECRET` in. Voor een lokale test zonder Blob worden uploads lokaal opgeslagen.
2. Voer `pnpm install --frozen-lockfile`, `pnpm payload migrate` en daarna `pnpm dev` uit.
3. Ga naar `http://localhost:3000/admin`. Voor de eerste productiebeheerder gebruik je tijdelijk de productiedatabase in je lokale configuratie en maak je alleen het account aan. Daarna kun je de productieomgeving deployen en breng je wijzigingen aan in het gehoste CMS.

[Payload op Vercel](https://payloadcms.com/docs/production/deployment) · [Vercel Blob](https://vercel.com/docs/vercel-blob) · [Supabase PostgreSQL verbinden](https://supabase.com/docs/guides/database/connecting-to-postgres)
