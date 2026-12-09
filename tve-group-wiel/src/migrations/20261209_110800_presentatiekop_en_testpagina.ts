import { type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

import { getTestPageLayout, testPageKey, testPageTitle } from '../lib/layout-examples'

function collectImages(value: unknown, images: Set<number>) {
  if (value === null || typeof value !== 'object' || images.size >= 4) return
  if (Array.isArray(value)) {
    value.forEach((item) => collectImages(item, images))
    return
  }
  if ('enabled' in value && value.enabled === false) return
  if (
    'id' in value &&
    typeof value.id === 'number' &&
    'mimeType' in value &&
    typeof value.mimeType === 'string' &&
    value.mimeType.startsWith('image/') &&
    'url' in value &&
    value.url
  ) {
    images.add(value.id)
    return
  }
  Object.values(value).forEach((item) => collectImages(item, images))
}

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    INSERT INTO "payload"."pages_blocks_presentation_header" ("_order", "_parent_id", "_path", "id")
    SELECT 0, page."id", 'layout', LEFT(MD5('page-presentation-header-' || page."id"), 24)
    FROM "payload"."pages" AS page
    WHERE NOT EXISTS (
      SELECT 1 FROM "payload"."pages_blocks_presentation_header" AS header
      WHERE header."_parent_id" = page."id"
    );

    INSERT INTO "payload"."_pages_v_blocks_presentation_header"
      ("_order", "_parent_id", "_path", "_uuid", "enabled", "descriptor", "back_label", "back_u_r_l")
    SELECT 0, version."id", 'layout',
      COALESCE(header."id", LEFT(MD5('version-presentation-header-' || version."id"), 24)),
      COALESCE(header."enabled", true), header."descriptor", header."back_label", header."back_u_r_l"
    FROM "payload"."_pages_v" AS version
    LEFT JOIN LATERAL (
      SELECT page_header.*
      FROM "payload"."pages_blocks_presentation_header" AS page_header
      WHERE page_header."_parent_id" = version."parent_id"
      ORDER BY page_header."_order"
      LIMIT 1
    ) AS header ON TRUE
    WHERE version."latest" = true AND NOT EXISTS (
      SELECT 1 FROM "payload"."_pages_v_blocks_presentation_header" AS version_header
      WHERE version_header."_parent_id" = version."id"
    );
  `)

  const existing = await payload.find({
    collection: 'pages',
    depth: 0,
    limit: 1,
    req,
    overrideAccess: true,
    where: { or: [{ legacyKey: { equals: testPageKey } }, { title: { equals: testPageTitle } }] },
  })
  if (existing.docs.length) return

  const {
    docs: [preferred],
  } = await payload.find({
    collection: 'pages',
    depth: 2,
    limit: 1,
    req,
    where: { _status: { equals: 'published' }, title: { equals: 'Conceptontwikkeling' } },
    select: { layout: true },
  })
  const recent = await payload.find({
    collection: 'pages',
    depth: 2,
    limit: 10,
    req,
    sort: '-id',
    where: { _status: { equals: 'published' } },
    select: { title: true, layout: true },
  })
  const images = new Set<number>()
  collectImages(preferred?.layout, images)
  recent.docs.forEach((page) => collectImages(page.layout, images))
  const chosen = [...images]
  await payload.create({
    collection: 'pages',
    req,
    overrideAccess: true,
    data: {
      title: testPageTitle,
      legacyKey: testPageKey,
      addToWheel: true,
      _status: 'published',
      layout: getTestPageLayout(
        chosen.length ? Array.from({ length: 4 }, (_, index) => chosen[index % chosen.length]) : [],
      ),
    },
  })
}

export async function down(): Promise<void> {
  // Presentation headers and the example page are editable content.
}
