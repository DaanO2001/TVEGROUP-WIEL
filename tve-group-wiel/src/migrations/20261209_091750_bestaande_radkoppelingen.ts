import { type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

import { getWheelLink, getWheelPageTarget, LEGACY_HOMEPAGE_KEY } from '../lib/wheel'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  const wheel = await payload.findGlobal({
    slug: 'rad',
    depth: 0,
    overrideAccess: true,
    req,
    select: { items: true },
  })

  const linkedPages = new Set<number>()
  let includesLegacyPage = false
  for (const item of wheel.items ?? []) {
    if (!item.label?.trim()) continue

    if (item.destination === 'page' && typeof item.page === 'number') {
      linkedPages.add(item.page)
    } else if (item.destination === 'link') {
      const url = getWheelLink(item.url)
      const target = url ? getWheelPageTarget(url) : undefined
      if (typeof target === 'number') linkedPages.add(target)
      if (target === LEGACY_HOMEPAGE_KEY) includesLegacyPage = true
    }
  }

  const linked = [...linkedPages].map((id) => sql`${id}`)
  if (!linked.length && !includesLegacyPage) return

  const condition = sql.join(
    [
      ...(linked.length ? [sql`"id" IN (${sql.join(linked, sql`, `)})`] : []),
      ...(includesLegacyPage ? [sql`"legacy_key" = ${LEGACY_HOMEPAGE_KEY}`] : []),
    ],
    sql` OR `,
  )

  await db.execute(sql`
    WITH linked AS (
      SELECT "id" FROM "payload"."pages" WHERE ${condition}
    ),
    updated AS (
      UPDATE "payload"."pages" SET "add_to_wheel" = true
      WHERE "id" IN (SELECT "id" FROM linked) AND "add_to_wheel" IS DISTINCT FROM true
    )
    UPDATE "payload"."_pages_v" SET "version_add_to_wheel" = true
    WHERE "parent_id" IN (SELECT "id" FROM linked) AND "latest" IS TRUE
      AND "version_add_to_wheel" IS DISTINCT FROM true;
  `)
}

export async function down(): Promise<void> {
  // Keep the visibility selections, including any edits made after this migration.
}
