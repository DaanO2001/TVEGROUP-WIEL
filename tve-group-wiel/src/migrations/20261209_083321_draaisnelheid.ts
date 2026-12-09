import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "payload"."rad" ADD COLUMN "rotation_speed" numeric DEFAULT 100;
    ALTER TABLE "payload"."_rad_v" ADD COLUMN "version_rotation_speed" numeric DEFAULT 100;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "payload"."rad" DROP COLUMN "rotation_speed";
    ALTER TABLE "payload"."_rad_v" DROP COLUMN "version_rotation_speed";
  `)
}
