import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  CREATE SCHEMA IF NOT EXISTS "payload";
  CREATE TYPE "payload"."_locales" AS ENUM('en');
  CREATE TYPE "payload"."enum_payload_llm_instructions_entity_type" AS ENUM('collection', 'global');
  CREATE TYPE "payload"."enum_homepage_blocks_expertise_items_accent_color_preset" AS ENUM('licht-reclame', 'xieoe', 'reclamespecialisten', 'bergslot-tve-sport', 'tve-reclameproducties', 'forty-five', 'expocare', 'guyiday', 'van-doren', 'custom');
  CREATE TYPE "payload"."enum_homepage_blocks_projects_items_visual_style" AS ENUM('cover', 'deviceGreen', 'deviceGold');
  CREATE TYPE "payload"."enum_homepage_blocks_projects_items_interaction_type" AS ENUM('modal', 'link');
  CREATE TYPE "payload"."enum_homepage_blocks_projects_items_modal_content_type" AS ENUM('image', 'video');
  CREATE TYPE "payload"."enum_homepage_blocks_text_image_image_side" AS ENUM('left', 'right');
  CREATE TYPE "payload"."enum_homepage_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__homepage_v_blocks_expertise_items_accent_color_preset" AS ENUM('licht-reclame', 'xieoe', 'reclamespecialisten', 'bergslot-tve-sport', 'tve-reclameproducties', 'forty-five', 'expocare', 'guyiday', 'van-doren', 'custom');
  CREATE TYPE "payload"."enum__homepage_v_blocks_projects_items_visual_style" AS ENUM('cover', 'deviceGreen', 'deviceGold');
  CREATE TYPE "payload"."enum__homepage_v_blocks_projects_items_interaction_type" AS ENUM('modal', 'link');
  CREATE TYPE "payload"."enum__homepage_v_blocks_projects_items_modal_content_type" AS ENUM('image', 'video');
  CREATE TYPE "payload"."enum__homepage_v_blocks_text_image_image_side" AS ENUM('left', 'right');
  CREATE TYPE "payload"."enum__homepage_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__homepage_v_published_locale" AS ENUM('en');
  CREATE TABLE "payload"."admins_sessions" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "created_at" timestamp(3) with time zone,
    "expires_at" timestamp(3) with time zone NOT NULL,
    "refresh_count" numeric,
    "refreshed_at" timestamp(3) with time zone,
    "label" varchar,
    "type" varchar,
    "metadata" jsonb
  );

  CREATE TABLE "payload"."admins" (
    "id" serial PRIMARY KEY NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "email" varchar NOT NULL,
    "reset_password_token" varchar,
    "reset_password_expiration" timestamp(3) with time zone,
    "salt" varchar,
    "hash" varchar,
    "reset_password_requested_at" timestamp(3) with time zone,
    "login_attempts" numeric DEFAULT 0,
    "lock_until" timestamp(3) with time zone
  );

  CREATE TABLE "payload"."admins_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "admins_id" integer
  );

  CREATE TABLE "payload"."media" (
    "id" serial PRIMARY KEY NOT NULL,
    "alt" varchar NOT NULL,
    "_h_folders_id" integer,
    "prefix" varchar DEFAULT '',
    "_objectkey" varchar,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "url" varchar,
    "thumbnail_u_r_l" varchar,
    "filename" varchar,
    "mime_type" varchar,
    "filesize" numeric,
    "width" numeric,
    "height" numeric,
    "_stored" boolean,
    "_transforms" jsonb,
    "original_filename" varchar,
    "original_url" varchar,
    "original_mime_type" varchar,
    "original_filesize" numeric,
    "original_width" numeric,
    "original_height" numeric,
    "original_prefix" varchar,
    "original__objectkey" varchar,
    "original__stored" boolean,
    "focal_x" numeric,
    "focal_y" numeric
  );

  CREATE TABLE "payload"."media_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "tags_id" integer,
    "admins_id" integer
  );

  CREATE TABLE "payload"."_media_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_alt" varchar NOT NULL,
    "version__h_folders_id" integer,
    "version_prefix" varchar DEFAULT '',
    "version__objectkey" varchar,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version_url" varchar,
    "version_thumbnail_u_r_l" varchar,
    "version_filename" varchar,
    "version_mime_type" varchar,
    "version_filesize" numeric,
    "version_width" numeric,
    "version_height" numeric,
    "version__stored" boolean,
    "version__transforms" jsonb,
    "version_original_filename" varchar,
    "version_original_url" varchar,
    "version_original_mime_type" varchar,
    "version_original_filesize" numeric,
    "version_original_width" numeric,
    "version_original_height" numeric,
    "version_original_prefix" varchar,
    "version_original__objectkey" varchar,
    "version_original__stored" boolean,
    "version_focal_x" numeric,
    "version_focal_y" numeric,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload"."_media_v_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "tags_id" integer,
    "admins_id" integer
  );

  CREATE TABLE "payload"."folders" (
    "id" serial PRIMARY KEY NOT NULL,
    "_h_folders_id" integer,
    "name" varchar NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload"."folders_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "admins_id" integer
  );

  CREATE TABLE "payload"."_folders_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version__h_folders_id" integer,
    "version_name" varchar NOT NULL,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload"."_folders_v_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "admins_id" integer
  );

  CREATE TABLE "payload"."tags" (
    "id" serial PRIMARY KEY NOT NULL,
    "_h_tags_id" integer,
    "name" varchar NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload"."tags_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "admins_id" integer
  );

  CREATE TABLE "payload"."_tags_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version__h_tags_id" integer,
    "version_name" varchar NOT NULL,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload"."_tags_v_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "admins_id" integer
  );

  CREATE TABLE "payload"."payload_kv" (
    "id" serial PRIMARY KEY NOT NULL,
    "key" varchar NOT NULL,
    "data" jsonb NOT NULL
  );

  CREATE TABLE "payload"."payload_locked_documents" (
    "id" serial PRIMARY KEY NOT NULL,
    "global_slug" varchar,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload"."payload_locked_documents_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "admins_id" integer,
    "media_id" integer,
    "folders_id" integer,
    "tags_id" integer
  );

  CREATE TABLE "payload"."payload_preferences" (
    "id" serial PRIMARY KEY NOT NULL,
    "key" varchar,
    "value" jsonb,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload"."payload_preferences_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "admins_id" integer
  );

  CREATE TABLE "payload"."payload_migrations" (
    "id" serial PRIMARY KEY NOT NULL,
    "name" varchar,
    "batch" numeric,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload"."payload_llm_instructions" (
    "id" varchar PRIMARY KEY NOT NULL,
    "entity_slug" varchar NOT NULL,
    "entity_type" "payload"."enum_payload_llm_instructions_entity_type" NOT NULL,
    "additional_instructions" jsonb,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload"."payload_llm_instructions_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" varchar NOT NULL,
    "path" varchar NOT NULL,
    "admins_id" integer
  );

  CREATE TABLE "payload"."homepage_blocks_presentation_header" (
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

  CREATE TABLE "payload"."homepage_blocks_intro" (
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

  CREATE TABLE "payload"."homepage_blocks_expertise_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "title" varchar,
    "compact_title" varchar,
    "description" varchar,
    "image_id" integer,
    "accent_color" varchar DEFAULT '#EA6611',
    "accent_color_preset" "payload"."enum_homepage_blocks_expertise_items_accent_color_preset" DEFAULT 'custom',
    "object_position" varchar DEFAULT 'center',
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false
  );

  CREATE TABLE "payload"."homepage_blocks_expertise" (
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

  CREATE TABLE "payload"."homepage_blocks_projects_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "title" varchar,
    "image_id" integer,
    "visual_style" "payload"."enum_homepage_blocks_projects_items_visual_style" DEFAULT 'cover',
    "interaction_type" "payload"."enum_homepage_blocks_projects_items_interaction_type" DEFAULT 'modal',
    "modal_content_type" "payload"."enum_homepage_blocks_projects_items_modal_content_type" DEFAULT 'image',
    "modal_image_id" integer,
    "modal_video_id" integer,
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false
  );

  CREATE TABLE "payload"."homepage_blocks_projects" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "enabled" boolean DEFAULT true,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "payload"."homepage_blocks_text_image" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "enabled" boolean DEFAULT true,
    "eyebrow" varchar,
    "heading" varchar,
    "body" varchar,
    "image_id" integer,
    "image_side" "payload"."enum_homepage_blocks_text_image_image_side" DEFAULT 'right',
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false,
    "block_name" varchar
  );

  CREATE TABLE "payload"."homepage" (
    "id" serial PRIMARY KEY NOT NULL,
    "_status" "payload"."enum_homepage_status" DEFAULT 'draft',
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "payload"."homepage_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "admins_id" integer
  );

  CREATE TABLE "payload"."_homepage_v_blocks_presentation_header" (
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

  CREATE TABLE "payload"."_homepage_v_blocks_intro" (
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

  CREATE TABLE "payload"."_homepage_v_blocks_expertise_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "compact_title" varchar,
    "description" varchar,
    "image_id" integer,
    "accent_color" varchar DEFAULT '#EA6611',
    "accent_color_preset" "payload"."enum__homepage_v_blocks_expertise_items_accent_color_preset" DEFAULT 'custom',
    "object_position" varchar DEFAULT 'center',
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false,
    "_uuid" varchar
  );

  CREATE TABLE "payload"."_homepage_v_blocks_expertise" (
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

  CREATE TABLE "payload"."_homepage_v_blocks_projects_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "image_id" integer,
    "visual_style" "payload"."enum__homepage_v_blocks_projects_items_visual_style" DEFAULT 'cover',
    "interaction_type" "payload"."enum__homepage_v_blocks_projects_items_interaction_type" DEFAULT 'modal',
    "modal_content_type" "payload"."enum__homepage_v_blocks_projects_items_modal_content_type" DEFAULT 'image',
    "modal_image_id" integer,
    "modal_video_id" integer,
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false,
    "_uuid" varchar
  );

  CREATE TABLE "payload"."_homepage_v_blocks_projects" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "enabled" boolean DEFAULT true,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "payload"."_homepage_v_blocks_text_image" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "enabled" boolean DEFAULT true,
    "eyebrow" varchar,
    "heading" varchar,
    "body" varchar,
    "image_id" integer,
    "image_side" "payload"."enum__homepage_v_blocks_text_image_image_side" DEFAULT 'right',
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "payload"."_homepage_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "version__status" "payload"."enum__homepage_v_version_status" DEFAULT 'draft',
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "published_locale" "payload"."enum__homepage_v_published_locale",
    "latest" boolean,
    "autosave" boolean
  );

  CREATE TABLE "payload"."_homepage_v_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "admins_id" integer
  );

  ALTER TABLE "payload"."admins_sessions" ADD CONSTRAINT "admins_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admins_rels" ADD CONSTRAINT "admins_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."admins_rels" ADD CONSTRAINT "admins_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "payload"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."media" ADD CONSTRAINT "media__h_folders_id_folders_id_fk" FOREIGN KEY ("_h_folders_id") REFERENCES "payload"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."media_rels" ADD CONSTRAINT "media_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."media_rels" ADD CONSTRAINT "media_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "payload"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."media_rels" ADD CONSTRAINT "media_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "payload"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_media_v" ADD CONSTRAINT "_media_v_parent_id_media_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_media_v" ADD CONSTRAINT "_media_v_version__h_folders_id_folders_id_fk" FOREIGN KEY ("version__h_folders_id") REFERENCES "payload"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_media_v_rels" ADD CONSTRAINT "_media_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."_media_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_media_v_rels" ADD CONSTRAINT "_media_v_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "payload"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_media_v_rels" ADD CONSTRAINT "_media_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "payload"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."folders" ADD CONSTRAINT "folders__h_folders_id_folders_id_fk" FOREIGN KEY ("_h_folders_id") REFERENCES "payload"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."folders_rels" ADD CONSTRAINT "folders_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."folders_rels" ADD CONSTRAINT "folders_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "payload"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_folders_v" ADD CONSTRAINT "_folders_v_parent_id_folders_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_folders_v" ADD CONSTRAINT "_folders_v_version__h_folders_id_folders_id_fk" FOREIGN KEY ("version__h_folders_id") REFERENCES "payload"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_folders_v_rels" ADD CONSTRAINT "_folders_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."_folders_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_folders_v_rels" ADD CONSTRAINT "_folders_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "payload"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."tags" ADD CONSTRAINT "tags__h_tags_id_tags_id_fk" FOREIGN KEY ("_h_tags_id") REFERENCES "payload"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."tags_rels" ADD CONSTRAINT "tags_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."tags_rels" ADD CONSTRAINT "tags_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "payload"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_tags_v" ADD CONSTRAINT "_tags_v_parent_id_tags_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_tags_v" ADD CONSTRAINT "_tags_v_version__h_tags_id_tags_id_fk" FOREIGN KEY ("version__h_tags_id") REFERENCES "payload"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_tags_v_rels" ADD CONSTRAINT "_tags_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."_tags_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_tags_v_rels" ADD CONSTRAINT "_tags_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "payload"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "payload"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "payload"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_folders_fk" FOREIGN KEY ("folders_id") REFERENCES "payload"."folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "payload"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "payload"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_llm_instructions_rels" ADD CONSTRAINT "payload_llm_instructions_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."payload_llm_instructions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_llm_instructions_rels" ADD CONSTRAINT "payload_llm_instructions_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "payload"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."homepage_blocks_presentation_header" ADD CONSTRAINT "homepage_blocks_presentation_header_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."homepage_blocks_presentation_header" ADD CONSTRAINT "homepage_blocks_presentation_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."homepage_blocks_intro" ADD CONSTRAINT "homepage_blocks_intro_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."homepage_blocks_intro" ADD CONSTRAINT "homepage_blocks_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."homepage_blocks_expertise_items" ADD CONSTRAINT "homepage_blocks_expertise_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."homepage_blocks_expertise_items" ADD CONSTRAINT "homepage_blocks_expertise_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."homepage_blocks_expertise"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."homepage_blocks_expertise" ADD CONSTRAINT "homepage_blocks_expertise_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."homepage_blocks_projects_items" ADD CONSTRAINT "homepage_blocks_projects_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."homepage_blocks_projects_items" ADD CONSTRAINT "homepage_blocks_projects_items_modal_image_id_media_id_fk" FOREIGN KEY ("modal_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."homepage_blocks_projects_items" ADD CONSTRAINT "homepage_blocks_projects_items_modal_video_id_media_id_fk" FOREIGN KEY ("modal_video_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."homepage_blocks_projects_items" ADD CONSTRAINT "homepage_blocks_projects_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."homepage_blocks_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."homepage_blocks_projects" ADD CONSTRAINT "homepage_blocks_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."homepage_blocks_text_image" ADD CONSTRAINT "homepage_blocks_text_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."homepage_blocks_text_image" ADD CONSTRAINT "homepage_blocks_text_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."homepage_rels" ADD CONSTRAINT "homepage_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."homepage_rels" ADD CONSTRAINT "homepage_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "payload"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_blocks_presentation_header" ADD CONSTRAINT "_homepage_v_blocks_presentation_header_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_blocks_presentation_header" ADD CONSTRAINT "_homepage_v_blocks_presentation_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_blocks_intro" ADD CONSTRAINT "_homepage_v_blocks_intro_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_blocks_intro" ADD CONSTRAINT "_homepage_v_blocks_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_blocks_expertise_items" ADD CONSTRAINT "_homepage_v_blocks_expertise_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_blocks_expertise_items" ADD CONSTRAINT "_homepage_v_blocks_expertise_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_homepage_v_blocks_expertise"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_blocks_expertise" ADD CONSTRAINT "_homepage_v_blocks_expertise_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_blocks_projects_items" ADD CONSTRAINT "_homepage_v_blocks_projects_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_blocks_projects_items" ADD CONSTRAINT "_homepage_v_blocks_projects_items_modal_image_id_media_id_fk" FOREIGN KEY ("modal_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_blocks_projects_items" ADD CONSTRAINT "_homepage_v_blocks_projects_items_modal_video_id_media_id_fk" FOREIGN KEY ("modal_video_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_blocks_projects_items" ADD CONSTRAINT "_homepage_v_blocks_projects_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_homepage_v_blocks_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_blocks_projects" ADD CONSTRAINT "_homepage_v_blocks_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_blocks_text_image" ADD CONSTRAINT "_homepage_v_blocks_text_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_blocks_text_image" ADD CONSTRAINT "_homepage_v_blocks_text_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_rels" ADD CONSTRAINT "_homepage_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_rels" ADD CONSTRAINT "_homepage_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "payload"."admins"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "admins_sessions_order_idx" ON "payload"."admins_sessions" USING btree ("_order");
  CREATE INDEX "admins_sessions_parent_id_idx" ON "payload"."admins_sessions" USING btree ("_parent_id");
  CREATE INDEX "admins_updated_at_idx" ON "payload"."admins" USING btree ("updated_at");
  CREATE INDEX "admins_created_at_idx" ON "payload"."admins" USING btree ("created_at");
  CREATE UNIQUE INDEX "admins_email_idx" ON "payload"."admins" USING btree ("email");
  CREATE INDEX "admins_rels_order_idx" ON "payload"."admins_rels" USING btree ("order");
  CREATE INDEX "admins_rels_parent_idx" ON "payload"."admins_rels" USING btree ("parent_id");
  CREATE INDEX "admins_rels_path_idx" ON "payload"."admins_rels" USING btree ("path");
  CREATE INDEX "admins_rels_admins_id_idx" ON "payload"."admins_rels" USING btree ("admins_id");
  CREATE INDEX "media__h_folders_idx" ON "payload"."media" USING btree ("_h_folders_id");
  CREATE INDEX "media_updated_at_idx" ON "payload"."media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "payload"."media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "payload"."media" USING btree ("filename");
  CREATE INDEX "media_original_original_filename_idx" ON "payload"."media" USING btree ("original_filename");
  CREATE INDEX "media_rels_order_idx" ON "payload"."media_rels" USING btree ("order");
  CREATE INDEX "media_rels_parent_idx" ON "payload"."media_rels" USING btree ("parent_id");
  CREATE INDEX "media_rels_path_idx" ON "payload"."media_rels" USING btree ("path");
  CREATE INDEX "media_rels_tags_id_idx" ON "payload"."media_rels" USING btree ("tags_id");
  CREATE INDEX "media_rels_admins_id_idx" ON "payload"."media_rels" USING btree ("admins_id");
  CREATE INDEX "_media_v_parent_idx" ON "payload"."_media_v" USING btree ("parent_id");
  CREATE INDEX "_media_v_version_version__h_folders_idx" ON "payload"."_media_v" USING btree ("version__h_folders_id");
  CREATE INDEX "_media_v_version_version_updated_at_idx" ON "payload"."_media_v" USING btree ("version_updated_at");
  CREATE INDEX "_media_v_version_version_created_at_idx" ON "payload"."_media_v" USING btree ("version_created_at");
  CREATE INDEX "_media_v_version_version_filename_idx" ON "payload"."_media_v" USING btree ("version_filename");
  CREATE INDEX "_media_v_version_original_version_original_filename_idx" ON "payload"."_media_v" USING btree ("version_original_filename");
  CREATE INDEX "_media_v_created_at_idx" ON "payload"."_media_v" USING btree ("created_at");
  CREATE INDEX "_media_v_updated_at_idx" ON "payload"."_media_v" USING btree ("updated_at");
  CREATE INDEX "_media_v_rels_order_idx" ON "payload"."_media_v_rels" USING btree ("order");
  CREATE INDEX "_media_v_rels_parent_idx" ON "payload"."_media_v_rels" USING btree ("parent_id");
  CREATE INDEX "_media_v_rels_path_idx" ON "payload"."_media_v_rels" USING btree ("path");
  CREATE INDEX "_media_v_rels_tags_id_idx" ON "payload"."_media_v_rels" USING btree ("tags_id");
  CREATE INDEX "_media_v_rels_admins_id_idx" ON "payload"."_media_v_rels" USING btree ("admins_id");
  CREATE INDEX "folders__h_folders_idx" ON "payload"."folders" USING btree ("_h_folders_id");
  CREATE INDEX "folders_updated_at_idx" ON "payload"."folders" USING btree ("updated_at");
  CREATE INDEX "folders_created_at_idx" ON "payload"."folders" USING btree ("created_at");
  CREATE INDEX "folders_rels_order_idx" ON "payload"."folders_rels" USING btree ("order");
  CREATE INDEX "folders_rels_parent_idx" ON "payload"."folders_rels" USING btree ("parent_id");
  CREATE INDEX "folders_rels_path_idx" ON "payload"."folders_rels" USING btree ("path");
  CREATE INDEX "folders_rels_admins_id_idx" ON "payload"."folders_rels" USING btree ("admins_id");
  CREATE INDEX "_folders_v_parent_idx" ON "payload"."_folders_v" USING btree ("parent_id");
  CREATE INDEX "_folders_v_version_version__h_folders_idx" ON "payload"."_folders_v" USING btree ("version__h_folders_id");
  CREATE INDEX "_folders_v_version_version_updated_at_idx" ON "payload"."_folders_v" USING btree ("version_updated_at");
  CREATE INDEX "_folders_v_version_version_created_at_idx" ON "payload"."_folders_v" USING btree ("version_created_at");
  CREATE INDEX "_folders_v_created_at_idx" ON "payload"."_folders_v" USING btree ("created_at");
  CREATE INDEX "_folders_v_updated_at_idx" ON "payload"."_folders_v" USING btree ("updated_at");
  CREATE INDEX "_folders_v_rels_order_idx" ON "payload"."_folders_v_rels" USING btree ("order");
  CREATE INDEX "_folders_v_rels_parent_idx" ON "payload"."_folders_v_rels" USING btree ("parent_id");
  CREATE INDEX "_folders_v_rels_path_idx" ON "payload"."_folders_v_rels" USING btree ("path");
  CREATE INDEX "_folders_v_rels_admins_id_idx" ON "payload"."_folders_v_rels" USING btree ("admins_id");
  CREATE INDEX "tags__h_tags_idx" ON "payload"."tags" USING btree ("_h_tags_id");
  CREATE INDEX "tags_updated_at_idx" ON "payload"."tags" USING btree ("updated_at");
  CREATE INDEX "tags_created_at_idx" ON "payload"."tags" USING btree ("created_at");
  CREATE INDEX "tags_rels_order_idx" ON "payload"."tags_rels" USING btree ("order");
  CREATE INDEX "tags_rels_parent_idx" ON "payload"."tags_rels" USING btree ("parent_id");
  CREATE INDEX "tags_rels_path_idx" ON "payload"."tags_rels" USING btree ("path");
  CREATE INDEX "tags_rels_admins_id_idx" ON "payload"."tags_rels" USING btree ("admins_id");
  CREATE INDEX "_tags_v_parent_idx" ON "payload"."_tags_v" USING btree ("parent_id");
  CREATE INDEX "_tags_v_version_version__h_tags_idx" ON "payload"."_tags_v" USING btree ("version__h_tags_id");
  CREATE INDEX "_tags_v_version_version_updated_at_idx" ON "payload"."_tags_v" USING btree ("version_updated_at");
  CREATE INDEX "_tags_v_version_version_created_at_idx" ON "payload"."_tags_v" USING btree ("version_created_at");
  CREATE INDEX "_tags_v_created_at_idx" ON "payload"."_tags_v" USING btree ("created_at");
  CREATE INDEX "_tags_v_updated_at_idx" ON "payload"."_tags_v" USING btree ("updated_at");
  CREATE INDEX "_tags_v_rels_order_idx" ON "payload"."_tags_v_rels" USING btree ("order");
  CREATE INDEX "_tags_v_rels_parent_idx" ON "payload"."_tags_v_rels" USING btree ("parent_id");
  CREATE INDEX "_tags_v_rels_path_idx" ON "payload"."_tags_v_rels" USING btree ("path");
  CREATE INDEX "_tags_v_rels_admins_id_idx" ON "payload"."_tags_v_rels" USING btree ("admins_id");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload"."payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload"."payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload"."payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload"."payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload"."payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload"."payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload"."payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_admins_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("admins_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_folders_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("folders_id");
  CREATE INDEX "payload_locked_documents_rels_tags_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("tags_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload"."payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload"."payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload"."payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload"."payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload"."payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload"."payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_admins_id_idx" ON "payload"."payload_preferences_rels" USING btree ("admins_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload"."payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload"."payload_migrations" USING btree ("created_at");
  CREATE INDEX "payload_llm_instructions_entity_slug_idx" ON "payload"."payload_llm_instructions" USING btree ("entity_slug");
  CREATE INDEX "payload_llm_instructions_updated_at_idx" ON "payload"."payload_llm_instructions" USING btree ("updated_at");
  CREATE INDEX "payload_llm_instructions_created_at_idx" ON "payload"."payload_llm_instructions" USING btree ("created_at");
  CREATE INDEX "payload_llm_instructions_rels_order_idx" ON "payload"."payload_llm_instructions_rels" USING btree ("order");
  CREATE INDEX "payload_llm_instructions_rels_parent_idx" ON "payload"."payload_llm_instructions_rels" USING btree ("parent_id");
  CREATE INDEX "payload_llm_instructions_rels_path_idx" ON "payload"."payload_llm_instructions_rels" USING btree ("path");
  CREATE INDEX "payload_llm_instructions_rels_admins_id_idx" ON "payload"."payload_llm_instructions_rels" USING btree ("admins_id");
  CREATE INDEX "homepage_blocks_presentation_header_order_idx" ON "payload"."homepage_blocks_presentation_header" USING btree ("_order");
  CREATE INDEX "homepage_blocks_presentation_header_parent_id_idx" ON "payload"."homepage_blocks_presentation_header" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_presentation_header_path_idx" ON "payload"."homepage_blocks_presentation_header" USING btree ("_path");
  CREATE INDEX "homepage_blocks_presentation_header_logo_idx" ON "payload"."homepage_blocks_presentation_header" USING btree ("logo_id");
  CREATE INDEX "homepage_blocks_intro_order_idx" ON "payload"."homepage_blocks_intro" USING btree ("_order");
  CREATE INDEX "homepage_blocks_intro_parent_id_idx" ON "payload"."homepage_blocks_intro" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_intro_path_idx" ON "payload"."homepage_blocks_intro" USING btree ("_path");
  CREATE INDEX "homepage_blocks_intro_image_idx" ON "payload"."homepage_blocks_intro" USING btree ("image_id");
  CREATE INDEX "homepage_blocks_expertise_items_order_idx" ON "payload"."homepage_blocks_expertise_items" USING btree ("_order");
  CREATE INDEX "homepage_blocks_expertise_items_parent_id_idx" ON "payload"."homepage_blocks_expertise_items" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_expertise_items_image_idx" ON "payload"."homepage_blocks_expertise_items" USING btree ("image_id");
  CREATE INDEX "homepage_blocks_expertise_order_idx" ON "payload"."homepage_blocks_expertise" USING btree ("_order");
  CREATE INDEX "homepage_blocks_expertise_parent_id_idx" ON "payload"."homepage_blocks_expertise" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_expertise_path_idx" ON "payload"."homepage_blocks_expertise" USING btree ("_path");
  CREATE INDEX "homepage_blocks_projects_items_order_idx" ON "payload"."homepage_blocks_projects_items" USING btree ("_order");
  CREATE INDEX "homepage_blocks_projects_items_parent_id_idx" ON "payload"."homepage_blocks_projects_items" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_projects_items_image_idx" ON "payload"."homepage_blocks_projects_items" USING btree ("image_id");
  CREATE INDEX "homepage_blocks_projects_items_modal_image_idx" ON "payload"."homepage_blocks_projects_items" USING btree ("modal_image_id");
  CREATE INDEX "homepage_blocks_projects_items_modal_video_idx" ON "payload"."homepage_blocks_projects_items" USING btree ("modal_video_id");
  CREATE INDEX "homepage_blocks_projects_order_idx" ON "payload"."homepage_blocks_projects" USING btree ("_order");
  CREATE INDEX "homepage_blocks_projects_parent_id_idx" ON "payload"."homepage_blocks_projects" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_projects_path_idx" ON "payload"."homepage_blocks_projects" USING btree ("_path");
  CREATE INDEX "homepage_blocks_text_image_order_idx" ON "payload"."homepage_blocks_text_image" USING btree ("_order");
  CREATE INDEX "homepage_blocks_text_image_parent_id_idx" ON "payload"."homepage_blocks_text_image" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_text_image_path_idx" ON "payload"."homepage_blocks_text_image" USING btree ("_path");
  CREATE INDEX "homepage_blocks_text_image_image_idx" ON "payload"."homepage_blocks_text_image" USING btree ("image_id");
  CREATE INDEX "homepage__status_idx" ON "payload"."homepage" USING btree ("_status");
  CREATE INDEX "homepage_rels_order_idx" ON "payload"."homepage_rels" USING btree ("order");
  CREATE INDEX "homepage_rels_parent_idx" ON "payload"."homepage_rels" USING btree ("parent_id");
  CREATE INDEX "homepage_rels_path_idx" ON "payload"."homepage_rels" USING btree ("path");
  CREATE INDEX "homepage_rels_admins_id_idx" ON "payload"."homepage_rels" USING btree ("admins_id");
  CREATE INDEX "_homepage_v_blocks_presentation_header_order_idx" ON "payload"."_homepage_v_blocks_presentation_header" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_presentation_header_parent_id_idx" ON "payload"."_homepage_v_blocks_presentation_header" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_presentation_header_path_idx" ON "payload"."_homepage_v_blocks_presentation_header" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_presentation_header_logo_idx" ON "payload"."_homepage_v_blocks_presentation_header" USING btree ("logo_id");
  CREATE INDEX "_homepage_v_blocks_intro_order_idx" ON "payload"."_homepage_v_blocks_intro" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_intro_parent_id_idx" ON "payload"."_homepage_v_blocks_intro" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_intro_path_idx" ON "payload"."_homepage_v_blocks_intro" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_intro_image_idx" ON "payload"."_homepage_v_blocks_intro" USING btree ("image_id");
  CREATE INDEX "_homepage_v_blocks_expertise_items_order_idx" ON "payload"."_homepage_v_blocks_expertise_items" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_expertise_items_parent_id_idx" ON "payload"."_homepage_v_blocks_expertise_items" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_expertise_items_image_idx" ON "payload"."_homepage_v_blocks_expertise_items" USING btree ("image_id");
  CREATE INDEX "_homepage_v_blocks_expertise_order_idx" ON "payload"."_homepage_v_blocks_expertise" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_expertise_parent_id_idx" ON "payload"."_homepage_v_blocks_expertise" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_expertise_path_idx" ON "payload"."_homepage_v_blocks_expertise" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_projects_items_order_idx" ON "payload"."_homepage_v_blocks_projects_items" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_projects_items_parent_id_idx" ON "payload"."_homepage_v_blocks_projects_items" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_projects_items_image_idx" ON "payload"."_homepage_v_blocks_projects_items" USING btree ("image_id");
  CREATE INDEX "_homepage_v_blocks_projects_items_modal_image_idx" ON "payload"."_homepage_v_blocks_projects_items" USING btree ("modal_image_id");
  CREATE INDEX "_homepage_v_blocks_projects_items_modal_video_idx" ON "payload"."_homepage_v_blocks_projects_items" USING btree ("modal_video_id");
  CREATE INDEX "_homepage_v_blocks_projects_order_idx" ON "payload"."_homepage_v_blocks_projects" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_projects_parent_id_idx" ON "payload"."_homepage_v_blocks_projects" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_projects_path_idx" ON "payload"."_homepage_v_blocks_projects" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_text_image_order_idx" ON "payload"."_homepage_v_blocks_text_image" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_text_image_parent_id_idx" ON "payload"."_homepage_v_blocks_text_image" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_text_image_path_idx" ON "payload"."_homepage_v_blocks_text_image" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_text_image_image_idx" ON "payload"."_homepage_v_blocks_text_image" USING btree ("image_id");
  CREATE INDEX "_homepage_v_version_version__status_idx" ON "payload"."_homepage_v" USING btree ("version__status");
  CREATE INDEX "_homepage_v_created_at_idx" ON "payload"."_homepage_v" USING btree ("created_at");
  CREATE INDEX "_homepage_v_updated_at_idx" ON "payload"."_homepage_v" USING btree ("updated_at");
  CREATE INDEX "_homepage_v_published_locale_idx" ON "payload"."_homepage_v" USING btree ("published_locale");
  CREATE INDEX "_homepage_v_latest_idx" ON "payload"."_homepage_v" USING btree ("latest");
  CREATE INDEX "_homepage_v_autosave_idx" ON "payload"."_homepage_v" USING btree ("autosave");
  CREATE INDEX "_homepage_v_rels_order_idx" ON "payload"."_homepage_v_rels" USING btree ("order");
  CREATE INDEX "_homepage_v_rels_parent_idx" ON "payload"."_homepage_v_rels" USING btree ("parent_id");
  CREATE INDEX "_homepage_v_rels_path_idx" ON "payload"."_homepage_v_rels" USING btree ("path");
  CREATE INDEX "_homepage_v_rels_admins_id_idx" ON "payload"."_homepage_v_rels" USING btree ("admins_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "payload"."admins_sessions" CASCADE;
  DROP TABLE "payload"."admins" CASCADE;
  DROP TABLE "payload"."admins_rels" CASCADE;
  DROP TABLE "payload"."media" CASCADE;
  DROP TABLE "payload"."media_rels" CASCADE;
  DROP TABLE "payload"."_media_v" CASCADE;
  DROP TABLE "payload"."_media_v_rels" CASCADE;
  DROP TABLE "payload"."folders" CASCADE;
  DROP TABLE "payload"."folders_rels" CASCADE;
  DROP TABLE "payload"."_folders_v" CASCADE;
  DROP TABLE "payload"."_folders_v_rels" CASCADE;
  DROP TABLE "payload"."tags" CASCADE;
  DROP TABLE "payload"."tags_rels" CASCADE;
  DROP TABLE "payload"."_tags_v" CASCADE;
  DROP TABLE "payload"."_tags_v_rels" CASCADE;
  DROP TABLE "payload"."payload_kv" CASCADE;
  DROP TABLE "payload"."payload_locked_documents" CASCADE;
  DROP TABLE "payload"."payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload"."payload_preferences" CASCADE;
  DROP TABLE "payload"."payload_preferences_rels" CASCADE;
  DROP TABLE "payload"."payload_migrations" CASCADE;
  DROP TABLE "payload"."payload_llm_instructions" CASCADE;
  DROP TABLE "payload"."payload_llm_instructions_rels" CASCADE;
  DROP TABLE "payload"."homepage_blocks_presentation_header" CASCADE;
  DROP TABLE "payload"."homepage_blocks_intro" CASCADE;
  DROP TABLE "payload"."homepage_blocks_expertise_items" CASCADE;
  DROP TABLE "payload"."homepage_blocks_expertise" CASCADE;
  DROP TABLE "payload"."homepage_blocks_projects_items" CASCADE;
  DROP TABLE "payload"."homepage_blocks_projects" CASCADE;
  DROP TABLE "payload"."homepage_blocks_text_image" CASCADE;
  DROP TABLE "payload"."homepage" CASCADE;
  DROP TABLE "payload"."homepage_rels" CASCADE;
  DROP TABLE "payload"."_homepage_v_blocks_presentation_header" CASCADE;
  DROP TABLE "payload"."_homepage_v_blocks_intro" CASCADE;
  DROP TABLE "payload"."_homepage_v_blocks_expertise_items" CASCADE;
  DROP TABLE "payload"."_homepage_v_blocks_expertise" CASCADE;
  DROP TABLE "payload"."_homepage_v_blocks_projects_items" CASCADE;
  DROP TABLE "payload"."_homepage_v_blocks_projects" CASCADE;
  DROP TABLE "payload"."_homepage_v_blocks_text_image" CASCADE;
  DROP TABLE "payload"."_homepage_v" CASCADE;
  DROP TABLE "payload"."_homepage_v_rels" CASCADE;
  DROP TYPE "payload"."_locales";
  DROP TYPE "payload"."enum_payload_llm_instructions_entity_type";
  DROP TYPE "payload"."enum_homepage_blocks_expertise_items_accent_color_preset";
  DROP TYPE "payload"."enum_homepage_blocks_projects_items_visual_style";
  DROP TYPE "payload"."enum_homepage_blocks_projects_items_interaction_type";
  DROP TYPE "payload"."enum_homepage_blocks_projects_items_modal_content_type";
  DROP TYPE "payload"."enum_homepage_blocks_text_image_image_side";
  DROP TYPE "payload"."enum_homepage_status";
  DROP TYPE "payload"."enum__homepage_v_blocks_expertise_items_accent_color_preset";
  DROP TYPE "payload"."enum__homepage_v_blocks_projects_items_visual_style";
  DROP TYPE "payload"."enum__homepage_v_blocks_projects_items_interaction_type";
  DROP TYPE "payload"."enum__homepage_v_blocks_projects_items_modal_content_type";
  DROP TYPE "payload"."enum__homepage_v_blocks_text_image_image_side";
  DROP TYPE "payload"."enum__homepage_v_version_status";
  DROP TYPE "payload"."enum__homepage_v_published_locale";`)
}
