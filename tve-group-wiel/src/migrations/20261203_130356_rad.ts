import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "payload"."enum_rad_items_destination" AS ENUM('homepage', 'link');
  CREATE TYPE "payload"."enum__rad_v_version_items_destination" AS ENUM('homepage', 'link');
  CREATE TABLE "payload"."rad_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar,
    "destination" "payload"."enum_rad_items_destination",
    "url" varchar
  );

  CREATE TABLE "payload"."rad" (
    "id" serial PRIMARY KEY NOT NULL,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "payload"."rad_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "admins_id" integer
  );

  CREATE TABLE "payload"."_rad_v_version_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar,
    "destination" "payload"."enum__rad_v_version_items_destination",
    "url" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "payload"."_rad_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload"."_rad_v_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "admins_id" integer
  );

  ALTER TABLE "payload"."rad_items" ADD CONSTRAINT "rad_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."rad"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."rad_rels" ADD CONSTRAINT "rad_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."rad"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."rad_rels" ADD CONSTRAINT "rad_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "payload"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_rad_v_version_items" ADD CONSTRAINT "_rad_v_version_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_rad_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_rad_v_rels" ADD CONSTRAINT "_rad_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."_rad_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_rad_v_rels" ADD CONSTRAINT "_rad_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "payload"."admins"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "rad_items_order_idx" ON "payload"."rad_items" USING btree ("_order");
  CREATE INDEX "rad_items_parent_id_idx" ON "payload"."rad_items" USING btree ("_parent_id");
  CREATE INDEX "rad_rels_order_idx" ON "payload"."rad_rels" USING btree ("order");
  CREATE INDEX "rad_rels_parent_idx" ON "payload"."rad_rels" USING btree ("parent_id");
  CREATE INDEX "rad_rels_path_idx" ON "payload"."rad_rels" USING btree ("path");
  CREATE INDEX "rad_rels_admins_id_idx" ON "payload"."rad_rels" USING btree ("admins_id");
  CREATE INDEX "_rad_v_version_items_order_idx" ON "payload"."_rad_v_version_items" USING btree ("_order");
  CREATE INDEX "_rad_v_version_items_parent_id_idx" ON "payload"."_rad_v_version_items" USING btree ("_parent_id");
  CREATE INDEX "_rad_v_created_at_idx" ON "payload"."_rad_v" USING btree ("created_at");
  CREATE INDEX "_rad_v_updated_at_idx" ON "payload"."_rad_v" USING btree ("updated_at");
  CREATE INDEX "_rad_v_rels_order_idx" ON "payload"."_rad_v_rels" USING btree ("order");
  CREATE INDEX "_rad_v_rels_parent_idx" ON "payload"."_rad_v_rels" USING btree ("parent_id");
  CREATE INDEX "_rad_v_rels_path_idx" ON "payload"."_rad_v_rels" USING btree ("path");
  CREATE INDEX "_rad_v_rels_admins_id_idx" ON "payload"."_rad_v_rels" USING btree ("admins_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "payload"."rad_items" CASCADE;
  DROP TABLE "payload"."rad" CASCADE;
  DROP TABLE "payload"."rad_rels" CASCADE;
  DROP TABLE "payload"."_rad_v_version_items" CASCADE;
  DROP TABLE "payload"."_rad_v" CASCADE;
  DROP TABLE "payload"."_rad_v_rels" CASCADE;
  DROP TYPE "payload"."enum_rad_items_destination";
  DROP TYPE "payload"."enum__rad_v_version_items_destination";`)
}
