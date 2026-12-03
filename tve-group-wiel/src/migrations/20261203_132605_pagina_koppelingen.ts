import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "payload"."enum_pages_blocks_expertise_items_accent_color_preset" AS ENUM('licht-reclame', 'xieoe', 'reclamespecialisten', 'bergslot-tve-sport', 'tve-reclameproducties', 'forty-five', 'expocare', 'guyiday', 'van-doren', 'custom');
  CREATE TYPE "payload"."enum_pages_blocks_projects_items_visual_style" AS ENUM('cover', 'deviceGreen', 'deviceGold');
  CREATE TYPE "payload"."enum_pages_blocks_projects_items_interaction_type" AS ENUM('modal', 'link');
  CREATE TYPE "payload"."enum_pages_blocks_projects_items_modal_content_type" AS ENUM('image', 'video');
  CREATE TYPE "payload"."enum_pages_blocks_text_image_image_side" AS ENUM('left', 'right');
  CREATE TYPE "payload"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__pages_v_blocks_expertise_items_accent_color_preset" AS ENUM('licht-reclame', 'xieoe', 'reclamespecialisten', 'bergslot-tve-sport', 'tve-reclameproducties', 'forty-five', 'expocare', 'guyiday', 'van-doren', 'custom');
  CREATE TYPE "payload"."enum__pages_v_blocks_projects_items_visual_style" AS ENUM('cover', 'deviceGreen', 'deviceGold');
  CREATE TYPE "payload"."enum__pages_v_blocks_projects_items_interaction_type" AS ENUM('modal', 'link');
  CREATE TYPE "payload"."enum__pages_v_blocks_projects_items_modal_content_type" AS ENUM('image', 'video');
  CREATE TYPE "payload"."enum__pages_v_blocks_text_image_image_side" AS ENUM('left', 'right');
  CREATE TYPE "payload"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__pages_v_published_locale" AS ENUM('en');
  ALTER TYPE "payload"."enum_rad_items_destination" ADD VALUE 'page' BEFORE 'link';
  ALTER TYPE "payload"."enum__rad_v_version_items_destination" ADD VALUE 'page' BEFORE 'link';
  CREATE TABLE "payload"."pages_blocks_presentation_header" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "enabled" boolean DEFAULT true,
    "back_label" varchar,
    "back_u_r_l" varchar,
    "logo_id" integer,
    "descriptor" varchar,
    "block_name" varchar
  );

  CREATE TABLE "payload"."pages_blocks_intro" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "enabled" boolean DEFAULT true,
    "eyebrow" varchar,
    "heading" varchar,
    "body" varchar,
    "image_id" integer,
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false,
    "block_name" varchar
  );

  CREATE TABLE "payload"."pages_blocks_expertise_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "title" varchar,
    "compact_title" varchar,
    "description" varchar,
    "image_id" integer,
    "object_position" varchar DEFAULT 'center',
    "accent_color" varchar DEFAULT '#EA6611',
    "accent_color_preset" "payload"."enum_pages_blocks_expertise_items_accent_color_preset" DEFAULT 'custom',
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false
  );

  CREATE TABLE "payload"."pages_blocks_expertise" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "enabled" boolean DEFAULT true,
    "heading" varchar,
    "initially_active" numeric DEFAULT 1,
    "hint" varchar,
    "block_name" varchar
  );

  CREATE TABLE "payload"."pages_blocks_projects_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "title" varchar,
    "image_id" integer,
    "visual_style" "payload"."enum_pages_blocks_projects_items_visual_style" DEFAULT 'cover',
    "interaction_type" "payload"."enum_pages_blocks_projects_items_interaction_type" DEFAULT 'modal',
    "modal_content_type" "payload"."enum_pages_blocks_projects_items_modal_content_type" DEFAULT 'image',
    "modal_image_id" integer,
    "modal_video_id" integer,
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false
  );

  CREATE TABLE "payload"."pages_blocks_projects" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "enabled" boolean DEFAULT true,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "payload"."pages_blocks_text_image" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "enabled" boolean DEFAULT true,
    "eyebrow" varchar,
    "heading" varchar,
    "body" varchar,
    "image_id" integer,
    "image_side" "payload"."enum_pages_blocks_text_image_image_side" DEFAULT 'right',
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false,
    "block_name" varchar
  );

  CREATE TABLE "payload"."pages" (
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "payload"."enum_pages_status" DEFAULT 'draft'
  );

  CREATE TABLE "payload"."pages_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "admins_id" integer
  );

  CREATE TABLE "payload"."_pages_v_blocks_presentation_header" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "enabled" boolean DEFAULT true,
    "back_label" varchar,
    "back_u_r_l" varchar,
    "logo_id" integer,
    "descriptor" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "payload"."_pages_v_blocks_intro" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "enabled" boolean DEFAULT true,
    "eyebrow" varchar,
    "heading" varchar,
    "body" varchar,
    "image_id" integer,
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "payload"."_pages_v_blocks_expertise_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "compact_title" varchar,
    "description" varchar,
    "image_id" integer,
    "object_position" varchar DEFAULT 'center',
    "accent_color" varchar DEFAULT '#EA6611',
    "accent_color_preset" "payload"."enum__pages_v_blocks_expertise_items_accent_color_preset" DEFAULT 'custom',
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false,
    "_uuid" varchar
  );

  CREATE TABLE "payload"."_pages_v_blocks_expertise" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "enabled" boolean DEFAULT true,
    "heading" varchar,
    "initially_active" numeric DEFAULT 1,
    "hint" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "payload"."_pages_v_blocks_projects_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "image_id" integer,
    "visual_style" "payload"."enum__pages_v_blocks_projects_items_visual_style" DEFAULT 'cover',
    "interaction_type" "payload"."enum__pages_v_blocks_projects_items_interaction_type" DEFAULT 'modal',
    "modal_content_type" "payload"."enum__pages_v_blocks_projects_items_modal_content_type" DEFAULT 'image',
    "modal_image_id" integer,
    "modal_video_id" integer,
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false,
    "_uuid" varchar
  );

  CREATE TABLE "payload"."_pages_v_blocks_projects" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "enabled" boolean DEFAULT true,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "payload"."_pages_v_blocks_text_image" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "enabled" boolean DEFAULT true,
    "eyebrow" varchar,
    "heading" varchar,
    "body" varchar,
    "image_id" integer,
    "image_side" "payload"."enum__pages_v_blocks_text_image_image_side" DEFAULT 'right',
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "payload"."_pages_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_title" varchar,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "payload"."enum__pages_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "published_locale" "payload"."enum__pages_v_published_locale",
    "latest" boolean,
    "autosave" boolean
  );

  CREATE TABLE "payload"."_pages_v_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "admins_id" integer
  );

  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "pages_id" integer;
  ALTER TABLE "payload"."rad_items" ADD COLUMN "page_id" integer;
  ALTER TABLE "payload"."_rad_v_version_items" ADD COLUMN "page_id" integer;
  ALTER TABLE "payload"."pages_blocks_presentation_header" ADD CONSTRAINT "pages_blocks_presentation_header_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_presentation_header" ADD CONSTRAINT "pages_blocks_presentation_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_intro" ADD CONSTRAINT "pages_blocks_intro_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_intro" ADD CONSTRAINT "pages_blocks_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_expertise_items" ADD CONSTRAINT "pages_blocks_expertise_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_expertise_items" ADD CONSTRAINT "pages_blocks_expertise_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_expertise"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_expertise" ADD CONSTRAINT "pages_blocks_expertise_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_projects_items" ADD CONSTRAINT "pages_blocks_projects_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_projects_items" ADD CONSTRAINT "pages_blocks_projects_items_modal_image_id_media_id_fk" FOREIGN KEY ("modal_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_projects_items" ADD CONSTRAINT "pages_blocks_projects_items_modal_video_id_media_id_fk" FOREIGN KEY ("modal_video_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_projects_items" ADD CONSTRAINT "pages_blocks_projects_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_projects" ADD CONSTRAINT "pages_blocks_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_text_image" ADD CONSTRAINT "pages_blocks_text_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_text_image" ADD CONSTRAINT "pages_blocks_text_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_rels" ADD CONSTRAINT "pages_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "payload"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_presentation_header" ADD CONSTRAINT "_pages_v_blocks_presentation_header_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_presentation_header" ADD CONSTRAINT "_pages_v_blocks_presentation_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_intro" ADD CONSTRAINT "_pages_v_blocks_intro_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_intro" ADD CONSTRAINT "_pages_v_blocks_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_expertise_items" ADD CONSTRAINT "_pages_v_blocks_expertise_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_expertise_items" ADD CONSTRAINT "_pages_v_blocks_expertise_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_expertise"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_expertise" ADD CONSTRAINT "_pages_v_blocks_expertise_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_projects_items" ADD CONSTRAINT "_pages_v_blocks_projects_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_projects_items" ADD CONSTRAINT "_pages_v_blocks_projects_items_modal_image_id_media_id_fk" FOREIGN KEY ("modal_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_projects_items" ADD CONSTRAINT "_pages_v_blocks_projects_items_modal_video_id_media_id_fk" FOREIGN KEY ("modal_video_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_projects_items" ADD CONSTRAINT "_pages_v_blocks_projects_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_projects" ADD CONSTRAINT "_pages_v_blocks_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_text_image" ADD CONSTRAINT "_pages_v_blocks_text_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_text_image" ADD CONSTRAINT "_pages_v_blocks_text_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "payload"."admins"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_presentation_header_order_idx" ON "payload"."pages_blocks_presentation_header" USING btree ("_order");
  CREATE INDEX "pages_blocks_presentation_header_parent_id_idx" ON "payload"."pages_blocks_presentation_header" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_presentation_header_path_idx" ON "payload"."pages_blocks_presentation_header" USING btree ("_path");
  CREATE INDEX "pages_blocks_presentation_header_logo_idx" ON "payload"."pages_blocks_presentation_header" USING btree ("logo_id");
  CREATE INDEX "pages_blocks_intro_order_idx" ON "payload"."pages_blocks_intro" USING btree ("_order");
  CREATE INDEX "pages_blocks_intro_parent_id_idx" ON "payload"."pages_blocks_intro" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_intro_path_idx" ON "payload"."pages_blocks_intro" USING btree ("_path");
  CREATE INDEX "pages_blocks_intro_image_idx" ON "payload"."pages_blocks_intro" USING btree ("image_id");
  CREATE INDEX "pages_blocks_expertise_items_order_idx" ON "payload"."pages_blocks_expertise_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_expertise_items_parent_id_idx" ON "payload"."pages_blocks_expertise_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_expertise_items_image_idx" ON "payload"."pages_blocks_expertise_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_expertise_order_idx" ON "payload"."pages_blocks_expertise" USING btree ("_order");
  CREATE INDEX "pages_blocks_expertise_parent_id_idx" ON "payload"."pages_blocks_expertise" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_expertise_path_idx" ON "payload"."pages_blocks_expertise" USING btree ("_path");
  CREATE INDEX "pages_blocks_projects_items_order_idx" ON "payload"."pages_blocks_projects_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_projects_items_parent_id_idx" ON "payload"."pages_blocks_projects_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_projects_items_image_idx" ON "payload"."pages_blocks_projects_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_projects_items_modal_image_idx" ON "payload"."pages_blocks_projects_items" USING btree ("modal_image_id");
  CREATE INDEX "pages_blocks_projects_items_modal_video_idx" ON "payload"."pages_blocks_projects_items" USING btree ("modal_video_id");
  CREATE INDEX "pages_blocks_projects_order_idx" ON "payload"."pages_blocks_projects" USING btree ("_order");
  CREATE INDEX "pages_blocks_projects_parent_id_idx" ON "payload"."pages_blocks_projects" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_projects_path_idx" ON "payload"."pages_blocks_projects" USING btree ("_path");
  CREATE INDEX "pages_blocks_text_image_order_idx" ON "payload"."pages_blocks_text_image" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_image_parent_id_idx" ON "payload"."pages_blocks_text_image" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_image_path_idx" ON "payload"."pages_blocks_text_image" USING btree ("_path");
  CREATE INDEX "pages_blocks_text_image_image_idx" ON "payload"."pages_blocks_text_image" USING btree ("image_id");
  CREATE INDEX "pages_updated_at_idx" ON "payload"."pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "payload"."pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "payload"."pages" USING btree ("_status");
  CREATE INDEX "pages_rels_order_idx" ON "payload"."pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "payload"."pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "payload"."pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_admins_id_idx" ON "payload"."pages_rels" USING btree ("admins_id");
  CREATE INDEX "_pages_v_blocks_presentation_header_order_idx" ON "payload"."_pages_v_blocks_presentation_header" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_presentation_header_parent_id_idx" ON "payload"."_pages_v_blocks_presentation_header" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_presentation_header_path_idx" ON "payload"."_pages_v_blocks_presentation_header" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_presentation_header_logo_idx" ON "payload"."_pages_v_blocks_presentation_header" USING btree ("logo_id");
  CREATE INDEX "_pages_v_blocks_intro_order_idx" ON "payload"."_pages_v_blocks_intro" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_intro_parent_id_idx" ON "payload"."_pages_v_blocks_intro" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_intro_path_idx" ON "payload"."_pages_v_blocks_intro" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_intro_image_idx" ON "payload"."_pages_v_blocks_intro" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_expertise_items_order_idx" ON "payload"."_pages_v_blocks_expertise_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_expertise_items_parent_id_idx" ON "payload"."_pages_v_blocks_expertise_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_expertise_items_image_idx" ON "payload"."_pages_v_blocks_expertise_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_expertise_order_idx" ON "payload"."_pages_v_blocks_expertise" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_expertise_parent_id_idx" ON "payload"."_pages_v_blocks_expertise" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_expertise_path_idx" ON "payload"."_pages_v_blocks_expertise" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_projects_items_order_idx" ON "payload"."_pages_v_blocks_projects_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_projects_items_parent_id_idx" ON "payload"."_pages_v_blocks_projects_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_projects_items_image_idx" ON "payload"."_pages_v_blocks_projects_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_projects_items_modal_image_idx" ON "payload"."_pages_v_blocks_projects_items" USING btree ("modal_image_id");
  CREATE INDEX "_pages_v_blocks_projects_items_modal_video_idx" ON "payload"."_pages_v_blocks_projects_items" USING btree ("modal_video_id");
  CREATE INDEX "_pages_v_blocks_projects_order_idx" ON "payload"."_pages_v_blocks_projects" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_projects_parent_id_idx" ON "payload"."_pages_v_blocks_projects" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_projects_path_idx" ON "payload"."_pages_v_blocks_projects" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_text_image_order_idx" ON "payload"."_pages_v_blocks_text_image" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_image_parent_id_idx" ON "payload"."_pages_v_blocks_text_image" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_image_path_idx" ON "payload"."_pages_v_blocks_text_image" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_text_image_image_idx" ON "payload"."_pages_v_blocks_text_image" USING btree ("image_id");
  CREATE INDEX "_pages_v_parent_idx" ON "payload"."_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "payload"."_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "payload"."_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "payload"."_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "payload"."_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "payload"."_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_published_locale_idx" ON "payload"."_pages_v" USING btree ("published_locale");
  CREATE INDEX "_pages_v_latest_idx" ON "payload"."_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_autosave_idx" ON "payload"."_pages_v" USING btree ("autosave");
  CREATE INDEX "_pages_v_rels_order_idx" ON "payload"."_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "payload"."_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "payload"."_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_admins_id_idx" ON "payload"."_pages_v_rels" USING btree ("admins_id");
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."rad_items" ADD CONSTRAINT "rad_items_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "payload"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_rad_v_version_items" ADD CONSTRAINT "_rad_v_version_items_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "payload"."pages"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "rad_items_page_idx" ON "payload"."rad_items" USING btree ("page_id");
  CREATE INDEX "_rad_v_version_items_page_idx" ON "payload"."_rad_v_version_items" USING btree ("page_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."pages_blocks_presentation_header" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_intro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_expertise_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_expertise" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_projects_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_projects" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_text_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_presentation_header" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_intro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_expertise_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_expertise" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_projects_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_projects" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_text_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "payload"."pages_blocks_presentation_header" CASCADE;
  DROP TABLE "payload"."pages_blocks_intro" CASCADE;
  DROP TABLE "payload"."pages_blocks_expertise_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_expertise" CASCADE;
  DROP TABLE "payload"."pages_blocks_projects_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_projects" CASCADE;
  DROP TABLE "payload"."pages_blocks_text_image" CASCADE;
  DROP TABLE "payload"."pages" CASCADE;
  DROP TABLE "payload"."pages_rels" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_presentation_header" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_intro" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_expertise_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_expertise" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_projects_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_projects" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_text_image" CASCADE;
  DROP TABLE "payload"."_pages_v" CASCADE;
  DROP TABLE "payload"."_pages_v_rels" CASCADE;
  UPDATE "payload"."rad_items" SET "destination" = NULL WHERE "destination" = 'page';
  UPDATE "payload"."_rad_v_version_items" SET "destination" = NULL WHERE "destination" = 'page';
  ALTER TABLE "payload"."rad_items" ALTER COLUMN "destination" SET DATA TYPE text;
  DROP TYPE "payload"."enum_rad_items_destination";
  CREATE TYPE "payload"."enum_rad_items_destination" AS ENUM('homepage', 'link');
  ALTER TABLE "payload"."rad_items" ALTER COLUMN "destination" SET DATA TYPE "payload"."enum_rad_items_destination" USING "destination"::"payload"."enum_rad_items_destination";
  ALTER TABLE "payload"."_rad_v_version_items" ALTER COLUMN "destination" SET DATA TYPE text;
  DROP TYPE "payload"."enum__rad_v_version_items_destination";
  CREATE TYPE "payload"."enum__rad_v_version_items_destination" AS ENUM('homepage', 'link');
  ALTER TABLE "payload"."_rad_v_version_items" ALTER COLUMN "destination" SET DATA TYPE "payload"."enum__rad_v_version_items_destination" USING "destination"::"payload"."enum__rad_v_version_items_destination";
  DROP INDEX "payload"."payload_locked_documents_rels_pages_id_idx";
  DROP INDEX "payload"."rad_items_page_idx";
  DROP INDEX "payload"."_rad_v_version_items_page_idx";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "pages_id";
  ALTER TABLE "payload"."rad_items" DROP COLUMN "page_id";
  ALTER TABLE "payload"."_rad_v_version_items" DROP COLUMN "page_id";
  DROP TYPE "payload"."enum_pages_blocks_expertise_items_accent_color_preset";
  DROP TYPE "payload"."enum_pages_blocks_projects_items_visual_style";
  DROP TYPE "payload"."enum_pages_blocks_projects_items_interaction_type";
  DROP TYPE "payload"."enum_pages_blocks_projects_items_modal_content_type";
  DROP TYPE "payload"."enum_pages_blocks_text_image_image_side";
  DROP TYPE "payload"."enum_pages_status";
  DROP TYPE "payload"."enum__pages_v_blocks_expertise_items_accent_color_preset";
  DROP TYPE "payload"."enum__pages_v_blocks_projects_items_visual_style";
  DROP TYPE "payload"."enum__pages_v_blocks_projects_items_interaction_type";
  DROP TYPE "payload"."enum__pages_v_blocks_projects_items_modal_content_type";
  DROP TYPE "payload"."enum__pages_v_blocks_text_image_image_side";
  DROP TYPE "payload"."enum__pages_v_version_status";
  DROP TYPE "payload"."enum__pages_v_published_locale";`)
}
