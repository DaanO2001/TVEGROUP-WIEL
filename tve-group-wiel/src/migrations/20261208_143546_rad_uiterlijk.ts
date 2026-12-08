import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "payload"."rad" ADD COLUMN "background_id" integer;
  ALTER TABLE "payload"."rad" ADD COLUMN "logo_id" integer;
  ALTER TABLE "payload"."rad" ADD COLUMN "background_color" varchar DEFAULT '#233059';
  ALTER TABLE "payload"."rad" ADD COLUMN "text_color" varchar DEFAULT '#FFFFFF';
  ALTER TABLE "payload"."rad" ADD COLUMN "muted_text_color" varchar DEFAULT '#99A1B8';
  ALTER TABLE "payload"."rad" ADD COLUMN "wheel_radius" numeric DEFAULT 430;
  ALTER TABLE "payload"."rad" ADD COLUMN "label_size" numeric DEFAULT 60;
  ALTER TABLE "payload"."rad" ADD COLUMN "logo_width" numeric DEFAULT 340;
  ALTER TABLE "payload"."_rad_v" ADD COLUMN "version_background_id" integer;
  ALTER TABLE "payload"."_rad_v" ADD COLUMN "version_logo_id" integer;
  ALTER TABLE "payload"."_rad_v" ADD COLUMN "version_background_color" varchar DEFAULT '#233059';
  ALTER TABLE "payload"."_rad_v" ADD COLUMN "version_text_color" varchar DEFAULT '#FFFFFF';
  ALTER TABLE "payload"."_rad_v" ADD COLUMN "version_muted_text_color" varchar DEFAULT '#99A1B8';
  ALTER TABLE "payload"."_rad_v" ADD COLUMN "version_wheel_radius" numeric DEFAULT 430;
  ALTER TABLE "payload"."_rad_v" ADD COLUMN "version_label_size" numeric DEFAULT 60;
  ALTER TABLE "payload"."_rad_v" ADD COLUMN "version_logo_width" numeric DEFAULT 340;
  ALTER TABLE "payload"."rad" ADD CONSTRAINT "rad_background_id_media_id_fk" FOREIGN KEY ("background_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."rad" ADD CONSTRAINT "rad_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_rad_v" ADD CONSTRAINT "_rad_v_version_background_id_media_id_fk" FOREIGN KEY ("version_background_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_rad_v" ADD CONSTRAINT "_rad_v_version_logo_id_media_id_fk" FOREIGN KEY ("version_logo_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "rad_background_idx" ON "payload"."rad" USING btree ("background_id");
  CREATE INDEX "rad_logo_idx" ON "payload"."rad" USING btree ("logo_id");
  CREATE INDEX "_rad_v_version_version_background_idx" ON "payload"."_rad_v" USING btree ("version_background_id");
  CREATE INDEX "_rad_v_version_version_logo_idx" ON "payload"."_rad_v" USING btree ("version_logo_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "payload"."rad" DROP CONSTRAINT "rad_background_id_media_id_fk";
  ALTER TABLE "payload"."rad" DROP CONSTRAINT "rad_logo_id_media_id_fk";
  ALTER TABLE "payload"."_rad_v" DROP CONSTRAINT "_rad_v_version_background_id_media_id_fk";
  ALTER TABLE "payload"."_rad_v" DROP CONSTRAINT "_rad_v_version_logo_id_media_id_fk";
  DROP INDEX "payload"."rad_background_idx";
  DROP INDEX "payload"."rad_logo_idx";
  DROP INDEX "payload"."_rad_v_version_version_background_idx";
  DROP INDEX "payload"."_rad_v_version_version_logo_idx";
  ALTER TABLE "payload"."rad" DROP COLUMN "background_id";
  ALTER TABLE "payload"."rad" DROP COLUMN "logo_id";
  ALTER TABLE "payload"."rad" DROP COLUMN "background_color";
  ALTER TABLE "payload"."rad" DROP COLUMN "text_color";
  ALTER TABLE "payload"."rad" DROP COLUMN "muted_text_color";
  ALTER TABLE "payload"."rad" DROP COLUMN "wheel_radius";
  ALTER TABLE "payload"."rad" DROP COLUMN "label_size";
  ALTER TABLE "payload"."rad" DROP COLUMN "logo_width";
  ALTER TABLE "payload"."_rad_v" DROP COLUMN "version_background_id";
  ALTER TABLE "payload"."_rad_v" DROP COLUMN "version_logo_id";
  ALTER TABLE "payload"."_rad_v" DROP COLUMN "version_background_color";
  ALTER TABLE "payload"."_rad_v" DROP COLUMN "version_text_color";
  ALTER TABLE "payload"."_rad_v" DROP COLUMN "version_muted_text_color";
  ALTER TABLE "payload"."_rad_v" DROP COLUMN "version_wheel_radius";
  ALTER TABLE "payload"."_rad_v" DROP COLUMN "version_label_size";
  ALTER TABLE "payload"."_rad_v" DROP COLUMN "version_logo_width";`)
}
