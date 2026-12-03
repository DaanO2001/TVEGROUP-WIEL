import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

import { defaultWheelItems, LEGACY_HOMEPAGE_KEY } from '../lib/wheel'
import type { Homepage } from '../payload-types'

function copyLayout(layout: Homepage['layout']): Homepage['layout'] {
  return (layout ?? []).map(({ id: _blockID, ...block }) => {
    if (block.blockType === 'expertise') {
      return { ...block, items: block.items?.map(({ id: _itemID, ...item }) => item) }
    }
    if (block.blockType === 'projects') {
      return { ...block, items: block.items?.map(({ id: _itemID, ...item }) => item) }
    }
    return block
  })
}

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "payload"."pages" ADD COLUMN "legacy_key" varchar;
    ALTER TABLE "payload"."_pages_v" ADD COLUMN "version_legacy_key" varchar;
    CREATE UNIQUE INDEX "pages_legacy_key_idx" ON "payload"."pages" USING btree ("legacy_key");
    CREATE INDEX "_pages_v_version_version_legacy_key_idx" ON "payload"."_pages_v" USING btree ("version_legacy_key");
  `)

  const legacyQuery = { slug: 'homepage', depth: 0, overrideAccess: true, req } as const
  const published = await payload.findGlobal({ ...legacyQuery, draft: false })
  const latest = await payload.findGlobal({ ...legacyQuery, draft: true })
  const wasPublished = published._status === 'published'
  const source = wasPublished ? published : latest
  const page = source.id
    ? await payload.create({
        collection: 'pages',
        draft: !wasPublished,
        overrideAccess: true,
        req,
        data: {
          title: 'Startpagina',
          legacyKey: LEGACY_HOMEPAGE_KEY,
          _status: wasPublished ? 'published' : 'draft',
          layout: copyLayout(source.layout),
        },
      })
    : null

  if (page && wasPublished && latest._status === 'draft') {
    await payload.update({
      collection: 'pages',
      id: page.id,
      draft: true,
      overrideAccess: true,
      req,
      data: { _status: 'draft', layout: copyLayout(latest.layout) },
    })
  }

  const pageID = page?.id ?? null
  const destination = page ? 'page' : null
  await db.execute(sql`
    UPDATE "payload"."rad_items"
    SET "destination" = ${destination}, "page_id" = ${pageID}
    WHERE "destination" = 'homepage'
  `)
  await db.execute(sql`
    UPDATE "payload"."_rad_v_version_items"
    SET "destination" = ${destination}, "page_id" = ${pageID}
    WHERE "destination" = 'homepage'
  `)

  await db.execute(sql`
    ALTER TABLE "payload"."rad_items" ALTER COLUMN "destination" SET DATA TYPE text;
    DROP TYPE "payload"."enum_rad_items_destination";
    CREATE TYPE "payload"."enum_rad_items_destination" AS ENUM('page', 'link');
    ALTER TABLE "payload"."rad_items" ALTER COLUMN "destination" SET DATA TYPE "payload"."enum_rad_items_destination" USING "destination"::"payload"."enum_rad_items_destination";
    ALTER TABLE "payload"."_rad_v_version_items" ALTER COLUMN "destination" SET DATA TYPE text;
    DROP TYPE "payload"."enum__rad_v_version_items_destination";
    CREATE TYPE "payload"."enum__rad_v_version_items_destination" AS ENUM('page', 'link');
    ALTER TABLE "payload"."_rad_v_version_items" ALTER COLUMN "destination" SET DATA TYPE "payload"."enum__rad_v_version_items_destination" USING "destination"::"payload"."enum__rad_v_version_items_destination";
  `)

  if (!page) return
  const wheel = await payload.findGlobal({ slug: 'rad', depth: 0, overrideAccess: true, req })
  if (wheel.id) return

  // Store the initial selection even when the imported page still needs publishing.
  await payload.updateGlobal({
    slug: 'rad',
    data: { items: defaultWheelItems },
    overrideAccess: true,
    req,
  })
  await db.execute(sql`
    UPDATE "payload"."rad_items" SET "destination" = 'page', "page_id" = ${page.id}
    WHERE "label" = 'Online' AND "destination" IS NULL
  `)
  await db.execute(sql`
    UPDATE "payload"."_rad_v_version_items" SET "destination" = 'page', "page_id" = ${page.id}
    WHERE "label" = 'Online' AND "destination" IS NULL
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "payload"."rad_items" ALTER COLUMN "destination" SET DATA TYPE text;
    ALTER TABLE "payload"."_rad_v_version_items" ALTER COLUMN "destination" SET DATA TYPE text;

    UPDATE "payload"."rad_items" SET "destination" = 'homepage', "page_id" = NULL
    WHERE "destination" = 'page' AND "page_id" IN (SELECT "id" FROM "payload"."pages" WHERE "legacy_key" = 'homepage');
    UPDATE "payload"."_rad_v_version_items" SET "destination" = 'homepage', "page_id" = NULL
    WHERE "destination" = 'page' AND "page_id" IN (SELECT "id" FROM "payload"."pages" WHERE "legacy_key" = 'homepage');

    DROP TYPE "payload"."enum_rad_items_destination";
    CREATE TYPE "payload"."enum_rad_items_destination" AS ENUM('homepage', 'page', 'link');
    ALTER TABLE "payload"."rad_items" ALTER COLUMN "destination" SET DATA TYPE "payload"."enum_rad_items_destination" USING "destination"::"payload"."enum_rad_items_destination";
    DROP TYPE "payload"."enum__rad_v_version_items_destination";
    CREATE TYPE "payload"."enum__rad_v_version_items_destination" AS ENUM('homepage', 'page', 'link');
    ALTER TABLE "payload"."_rad_v_version_items" ALTER COLUMN "destination" SET DATA TYPE "payload"."enum__rad_v_version_items_destination" USING "destination"::"payload"."enum__rad_v_version_items_destination";

    ALTER TABLE "payload"."pages" DROP COLUMN "legacy_key";
    ALTER TABLE "payload"."_pages_v" DROP COLUMN "version_legacy_key";
  `)
}
