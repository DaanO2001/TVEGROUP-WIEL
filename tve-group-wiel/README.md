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

Ga naar **`/admin`** om **Pagina’s** te openen. Gebruik het plusje onder de paginalijst om een pagina aan te maken of klik op een bestaande pagina. Voeg blokken toe, sleep ze in de juiste volgorde en pas teksten, afbeeldingen en links per blok aan. Via de drie puntjes op een blok zet je de zichtbaarheid aan of uit. Upload beelden en video's via **Mediabibliotheek → Mediabestanden**. Klik op **Publiceer wijzigingen** om de wijzigingen zichtbaar te maken. Concepten blijven in het CMS.

De nieuwe database begint leeg. De Figma Make-ZIP bevat het schema en de code. De ingevulde blokken en uploads uit Figma kun je via het bestaande CMS terughalen en in het nieuwe CMS invoeren. Upload de bestanden in Media en selecteer ze daarna in de bijbehorende blokken.

## Rad en pagina’s

De tool opent met het rad. Zet in de pagina-editor **Tonen op het rad** aan om de pagina na publicatie te tonen. Via **Rad** kun je de volgorde en de getoonde woorden aanpassen. Onder **Rad-instellingen** regel je de draaisnelheid met een slider. De oorspronkelijke **Startpagina** staat ook onder **Pagina’s**. Vanuit elke CMS-pagina kun je terug naar het rad.

## Accounts en rechten

Klik op je e-mailadres om je rol te zien. Via **Beheerders** kunnen admins accounts toevoegen, iemand admin maken of een redacteur apart toegang geven tot **Rad**. Redacteuren kunnen pagina’s en mediabestanden beheren. Nieuwe accounts krijgen standaard de rol **Redacteur**. Bestaande accounts behouden bij de migratie hun adminrechten. Op een lege database wordt het eerste account admin.

## Lokaal draaien of de eerste beheerder aanmaken

1. Gebruik Node.js 26 en pnpm 10. Kopieer `.env.example` naar `.env.local` en vul `DATABASE_URL` en `PAYLOAD_SECRET` in. Voor een lokale test zonder Blob worden uploads lokaal opgeslagen.
2. Voer `pnpm install --frozen-lockfile`, `pnpm payload migrate` en daarna `pnpm dev` uit.
3. Ga naar `http://localhost:3000/admin`. Voor de eerste productiebeheerder gebruik je tijdelijk de productiedatabase in je lokale configuratie en maak je alleen het account aan. Daarna kun je de productieomgeving deployen en breng je wijzigingen aan in het gehoste CMS.

[Payload op Vercel](https://payloadcms.com/docs/production/deployment) · [Vercel Blob](https://vercel.com/docs/vercel-blob) · [Supabase PostgreSQL verbinden](https://supabase.com/docs/guides/database/connecting-to-postgres)

## Interactieve presentatieblokken

Open een pagina in **Pagina’s → Voeg Blok toe**. Naast de bestaande blokken vind je drie nieuwe groepen.
Klik op een miniatuur om het blok direct toe te voegen. Elke nieuwe pagina begint met een **Presentatiekop** waarin je de ondertitel kunt invullen. Gebruik **Bewaar concept** of **Publiceer wijzigingen** om een nieuwe pagina voor het eerst op te slaan.

- **Presentatie & introductie** — Split screen, Fullscreen hero, Editorial grid en Gelaagde projectcase.
- **Interactief & visueel** — Beeldcarrousel, Voor & na slider, Interactieve hotspots en Beeldgalerij.
- **Informatie & resultaten** — Interactieve tijdlijn en Impact in cijfers.

Vul eerst de tekst en beelden in. Gebruik **Weergave aanpassen** voor de beeldverhouding, uitsnede en andere opties. Bij Editorial grid en Gelaagde projectcase kies je de indeling aan de hand van miniaturen. Klik in de focuspunt-editor op het belangrijkste onderdeel van de foto.

- Open **Afbeeldingen finetunen** om lagen van een projectcase te slepen, vergroten, draaien of stapelen. Met **Herstel compositie** keer je terug naar de gekozen voorinstelling.
- Open **Afbeeldingen uitlijnen** om de twee vergelijkingsbeelden apart te verschuiven en in te zoomen.
- Kies de hoofdafbeelding en klik op **Hotspot toevoegen**. Klik op de foto om een punt te plaatsen. Sleep het daarna waar nodig. Via **Test hotspots** kun je het informatiepaneel aantikken zoals op de presentatiepagina.
- In **Beeldgalerij** kies je desgewenst meerdere bestanden tegelijk. Klik op **Voeg selectie toe aan bewerkbare beelden** om die beelden te sorteren of een eigen titel, formaat of focuspunt te geven.

Publiceer via **Publiceer wijzigingen**. Open op de iPad het rad terwijl je online bent en kies **Presentatie offline opslaan**. Wacht tot de app bevestigt dat de presentatie offline beschikbaar is. Na het publiceren van wijzigingen werk je de lokale kopie bij via **Offline versie vernieuwen**. Die kopie is per browser of geïnstalleerde webapp. Sla haar daarom op vanuit de versie die je tijdens het gesprek gebruikt. Voor externe websites achter een link blijft internet nodig.

Kies **TESTPAGINA** op het rad om voorbeelden van alle vijftien blokken te bekijken. De beelden komen uit bestaande gepubliceerde pagina’s en de resultaatcijfers zijn fictief.

Open lokaal **`/layout-playground`** om de tien nieuwe blokken tegelijk of afzonderlijk te bekijken. Gebruik bij een lokale productiebuild `TVE_LAYOUT_PLAYGROUND=1` om de route te openen. De Playground is op Vercel-productie afgeschermd.
