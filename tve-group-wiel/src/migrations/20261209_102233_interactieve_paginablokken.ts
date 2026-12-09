import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "payload"."enum_pages_blocks_split_screen_image_side" AS ENUM('left', 'right');
  CREATE TYPE "payload"."enum_pages_blocks_split_screen_balance" AS ENUM('50', '55', '60');
  CREATE TYPE "payload"."enum_pages_blocks_split_screen_fit" AS ENUM('cover', 'contain');
  CREATE TYPE "payload"."accent" AS ENUM('licht-reclame', 'xieoe', 'reclamespecialisten', 'bergslot-tve-sport', 'tve-reclameproducties', 'forty-five', 'expocare', 'guyiday', 'van-doren', 'custom');
  CREATE TYPE "payload"."enum_pages_blocks_fullscreen_hero_horizontal" AS ENUM('left', 'center', 'right');
  CREATE TYPE "payload"."enum_pages_blocks_fullscreen_hero_vertical" AS ENUM('start', 'center', 'end');
  CREATE TYPE "payload"."enum_pages_blocks_editorial_grid_variant" AS ENUM('feature', 'story', 'panorama', 'magazine');
  CREATE TYPE "payload"."enum_pages_blocks_layered_case_composition" AS ENUM('devices', 'floating', 'details', 'product');
  CREATE TYPE "payload"."enum_pages_blocks_image_carousel_ratio" AS ENUM('16:9', '4:3', '3:2', '1:1');
  CREATE TYPE "payload"."enum_pages_blocks_image_carousel_spacing" AS ENUM('compact', 'normal', 'wide');
  CREATE TYPE "payload"."enum_pages_blocks_before_after_ratio" AS ENUM('16:9', '4:3', '3:2', '1:1');
  CREATE TYPE "payload"."enum_pages_blocks_hotspot_image_items_icon" AS ENUM('plus', 'info', 'star', 'arrow');
  CREATE TYPE "payload"."enum_pages_blocks_image_gallery_items_size" AS ENUM('small', 'medium', 'large');
  CREATE TYPE "payload"."enum_timeline_items_icon" AS ENUM('plus', 'info', 'star', 'arrow');
  CREATE TYPE "payload"."enum_timeline_orientation" AS ENUM('horizontal', 'vertical');
  CREATE TYPE "payload"."enum_timeline_markers" AS ENUM('numbers', 'icons');
  CREATE TYPE "payload"."enum_pages_blocks_impact_stats_background" AS ENUM('blue', 'dark');
  CREATE TYPE "payload"."enum__pages_v_blocks_split_screen_image_side" AS ENUM('left', 'right');
  CREATE TYPE "payload"."enum__pages_v_blocks_split_screen_balance" AS ENUM('50', '55', '60');
  CREATE TYPE "payload"."enum__pages_v_blocks_split_screen_fit" AS ENUM('cover', 'contain');
  CREATE TYPE "payload"."enum__pages_v_blocks_fullscreen_hero_horizontal" AS ENUM('left', 'center', 'right');
  CREATE TYPE "payload"."enum__pages_v_blocks_fullscreen_hero_vertical" AS ENUM('start', 'center', 'end');
  CREATE TYPE "payload"."enum__pages_v_blocks_editorial_grid_variant" AS ENUM('feature', 'story', 'panorama', 'magazine');
  CREATE TYPE "payload"."enum__pages_v_blocks_layered_case_composition" AS ENUM('devices', 'floating', 'details', 'product');
  CREATE TYPE "payload"."enum__pages_v_blocks_image_carousel_ratio" AS ENUM('16:9', '4:3', '3:2', '1:1');
  CREATE TYPE "payload"."enum__pages_v_blocks_image_carousel_spacing" AS ENUM('compact', 'normal', 'wide');
  CREATE TYPE "payload"."enum__pages_v_blocks_before_after_ratio" AS ENUM('16:9', '4:3', '3:2', '1:1');
  CREATE TYPE "payload"."enum__pages_v_blocks_hotspot_image_items_icon" AS ENUM('plus', 'info', 'star', 'arrow');
  CREATE TYPE "payload"."enum__pages_v_blocks_image_gallery_items_size" AS ENUM('small', 'medium', 'large');
  CREATE TYPE "payload"."enum__timeline_v_items_icon" AS ENUM('plus', 'info', 'star', 'arrow');
  CREATE TYPE "payload"."enum__timeline_v_orientation" AS ENUM('horizontal', 'vertical');
  CREATE TYPE "payload"."enum__timeline_v_markers" AS ENUM('numbers', 'icons');
  CREATE TYPE "payload"."enum__pages_v_blocks_impact_stats_background" AS ENUM('blue', 'dark');
  CREATE TABLE "payload"."pages_blocks_split_screen" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "subtitle" varchar,
    "body" varchar,
    "image_id" integer,
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false,
    "image_side" "payload"."enum_pages_blocks_split_screen_image_side" DEFAULT 'left',
    "balance" "payload"."enum_pages_blocks_split_screen_balance" DEFAULT '55',
    "fit" "payload"."enum_pages_blocks_split_screen_fit" DEFAULT 'cover',
    "focus" varchar DEFAULT '50% 50%',
    "accent_color" varchar DEFAULT '#EA6611',
    "accent_color_preset" "payload"."accent" DEFAULT 'custom',
    "enabled" boolean DEFAULT true,
    "block_name" varchar
  );

  CREATE TABLE "payload"."pages_blocks_fullscreen_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "body" varchar,
    "image_id" integer,
    "video_id" integer,
    "poster_id" integer,
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false,
    "horizontal" "payload"."enum_pages_blocks_fullscreen_hero_horizontal" DEFAULT 'left',
    "vertical" "payload"."enum_pages_blocks_fullscreen_hero_vertical" DEFAULT 'end',
    "overlay" numeric DEFAULT 70,
    "focus" varchar DEFAULT '50% 50%',
    "animate" boolean DEFAULT true,
    "enabled" boolean DEFAULT true,
    "block_name" varchar
  );

  CREATE TABLE "payload"."pages_blocks_editorial_grid" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "body" varchar,
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false,
    "variant" "payload"."enum_pages_blocks_editorial_grid_variant" DEFAULT 'feature',
    "main_image_id" integer,
    "main_focus" varchar DEFAULT '50% 50%',
    "second_image_id" integer,
    "second_focus" varchar DEFAULT '50% 50%',
    "third_image_id" integer,
    "third_focus" varchar DEFAULT '50% 50%',
    "fourth_image_id" integer,
    "fourth_focus" varchar DEFAULT '50% 50%',
    "enabled" boolean DEFAULT true,
    "block_name" varchar
  );

  CREATE TABLE "payload"."pages_blocks_layered_case" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "body" varchar,
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false,
    "composition" "payload"."enum_pages_blocks_layered_case_composition" DEFAULT 'devices',
    "main_image_id" integer,
    "main_focus" varchar DEFAULT '50% 50%',
    "main_x" numeric,
    "main_y" numeric,
    "main_width" numeric,
    "main_rotation" numeric,
    "main_order" numeric,
    "second_image_id" integer,
    "second_focus" varchar DEFAULT '50% 50%',
    "second_x" numeric,
    "second_y" numeric,
    "second_width" numeric,
    "second_rotation" numeric,
    "second_order" numeric,
    "third_image_id" integer,
    "third_focus" varchar DEFAULT '50% 50%',
    "third_x" numeric,
    "third_y" numeric,
    "third_width" numeric,
    "third_rotation" numeric,
    "third_order" numeric,
    "enabled" boolean DEFAULT true,
    "block_name" varchar
  );

  CREATE TABLE "payload"."pages_blocks_image_carousel_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "image_id" integer,
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false,
    "focus" varchar DEFAULT '50% 50%',
    "accent_color" varchar DEFAULT '#EA6611',
    "accent_color_preset" "payload"."accent" DEFAULT 'custom'
  );

  CREATE TABLE "payload"."pages_blocks_image_carousel" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "body" varchar,
    "visible_count" numeric DEFAULT 3,
    "ratio" "payload"."enum_pages_blocks_image_carousel_ratio" DEFAULT '4:3',
    "spacing" "payload"."enum_pages_blocks_image_carousel_spacing" DEFAULT 'normal',
    "arrows" boolean DEFAULT true,
    "indicators" boolean DEFAULT true,
    "enabled" boolean DEFAULT true,
    "block_name" varchar
  );

  CREATE TABLE "payload"."pages_blocks_before_after" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "body" varchar,
    "before_id" integer,
    "after_id" integer,
    "before_label" varchar DEFAULT 'Voor',
    "after_label" varchar DEFAULT 'Na',
    "start" numeric DEFAULT 50,
    "show_labels" boolean DEFAULT true,
    "ratio" "payload"."enum_pages_blocks_before_after_ratio" DEFAULT '16:9',
    "accent_color" varchar DEFAULT '#EA6611',
    "accent_color_preset" "payload"."accent" DEFAULT 'custom',
    "before_alignment_x" numeric DEFAULT 0,
    "before_alignment_y" numeric DEFAULT 0,
    "before_alignment_zoom" numeric DEFAULT 1,
    "after_alignment_x" numeric DEFAULT 0,
    "after_alignment_y" numeric DEFAULT 0,
    "after_alignment_zoom" numeric DEFAULT 1,
    "enabled" boolean DEFAULT true,
    "block_name" varchar
  );

  CREATE TABLE "payload"."pages_blocks_hotspot_image_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "title" varchar,
    "display_title" varchar,
    "description" varchar,
    "image_id" integer,
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false,
    "accent_color" varchar DEFAULT '#EA6611',
    "accent_color_preset" "payload"."accent" DEFAULT 'custom',
    "icon" "payload"."enum_pages_blocks_hotspot_image_items_icon" DEFAULT 'plus',
    "visible" boolean DEFAULT true,
    "x" numeric DEFAULT 50,
    "y" numeric DEFAULT 50
  );

  CREATE TABLE "payload"."pages_blocks_hotspot_image" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "body" varchar,
    "image_id" integer,
    "enabled" boolean DEFAULT true,
    "block_name" varchar
  );

  CREATE TABLE "payload"."pages_blocks_image_gallery_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "image_id" integer,
    "title" varchar,
    "description" varchar,
    "alt" varchar,
    "size" "payload"."enum_pages_blocks_image_gallery_items_size" DEFAULT 'medium',
    "focus" varchar DEFAULT '50% 50%'
  );

  CREATE TABLE "payload"."pages_blocks_image_gallery" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "body" varchar,
    "show_titles" boolean DEFAULT true,
    "enabled" boolean DEFAULT true,
    "block_name" varchar
  );

  CREATE TABLE "payload"."timeline_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "image_id" integer,
    "icon" "payload"."enum_timeline_items_icon" DEFAULT 'plus',
    "accent_color" varchar DEFAULT '#EA6611',
    "accent_color_preset" "payload"."accent" DEFAULT 'custom',
    "focus" varchar DEFAULT '50% 50%'
  );

  CREATE TABLE "payload"."timeline" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "body" varchar,
    "orientation" "payload"."enum_timeline_orientation" DEFAULT 'horizontal',
    "initial_step" numeric DEFAULT 1,
    "markers" "payload"."enum_timeline_markers" DEFAULT 'numbers',
    "animate" boolean DEFAULT true,
    "enabled" boolean DEFAULT true,
    "block_name" varchar
  );

  CREATE TABLE "payload"."pages_blocks_impact_stats_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "amount" numeric,
    "prefix" varchar,
    "suffix" varchar,
    "title" varchar,
    "description" varchar,
    "image_id" integer,
    "focus" varchar DEFAULT '50% 50%',
    "accent_color" varchar DEFAULT '#EA6611',
    "accent_color_preset" "payload"."accent" DEFAULT 'custom'
  );

  CREATE TABLE "payload"."pages_blocks_impact_stats" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "body" varchar,
    "columns" numeric DEFAULT 3,
    "background" "payload"."enum_pages_blocks_impact_stats_background" DEFAULT 'blue',
    "count_up" boolean DEFAULT false,
    "show_images" boolean DEFAULT true,
    "enabled" boolean DEFAULT true,
    "block_name" varchar
  );

  CREATE TABLE "payload"."_pages_v_blocks_split_screen" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "subtitle" varchar,
    "body" varchar,
    "image_id" integer,
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false,
    "image_side" "payload"."enum__pages_v_blocks_split_screen_image_side" DEFAULT 'left',
    "balance" "payload"."enum__pages_v_blocks_split_screen_balance" DEFAULT '55',
    "fit" "payload"."enum__pages_v_blocks_split_screen_fit" DEFAULT 'cover',
    "focus" varchar DEFAULT '50% 50%',
    "accent_color" varchar DEFAULT '#EA6611',
    "accent_color_preset" "payload"."accent" DEFAULT 'custom',
    "enabled" boolean DEFAULT true,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "payload"."_pages_v_blocks_fullscreen_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "body" varchar,
    "image_id" integer,
    "video_id" integer,
    "poster_id" integer,
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false,
    "horizontal" "payload"."enum__pages_v_blocks_fullscreen_hero_horizontal" DEFAULT 'left',
    "vertical" "payload"."enum__pages_v_blocks_fullscreen_hero_vertical" DEFAULT 'end',
    "overlay" numeric DEFAULT 70,
    "focus" varchar DEFAULT '50% 50%',
    "animate" boolean DEFAULT true,
    "enabled" boolean DEFAULT true,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "payload"."_pages_v_blocks_editorial_grid" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "body" varchar,
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false,
    "variant" "payload"."enum__pages_v_blocks_editorial_grid_variant" DEFAULT 'feature',
    "main_image_id" integer,
    "main_focus" varchar DEFAULT '50% 50%',
    "second_image_id" integer,
    "second_focus" varchar DEFAULT '50% 50%',
    "third_image_id" integer,
    "third_focus" varchar DEFAULT '50% 50%',
    "fourth_image_id" integer,
    "fourth_focus" varchar DEFAULT '50% 50%',
    "enabled" boolean DEFAULT true,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "payload"."_pages_v_blocks_layered_case" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "body" varchar,
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false,
    "composition" "payload"."enum__pages_v_blocks_layered_case_composition" DEFAULT 'devices',
    "main_image_id" integer,
    "main_focus" varchar DEFAULT '50% 50%',
    "main_x" numeric,
    "main_y" numeric,
    "main_width" numeric,
    "main_rotation" numeric,
    "main_order" numeric,
    "second_image_id" integer,
    "second_focus" varchar DEFAULT '50% 50%',
    "second_x" numeric,
    "second_y" numeric,
    "second_width" numeric,
    "second_rotation" numeric,
    "second_order" numeric,
    "third_image_id" integer,
    "third_focus" varchar DEFAULT '50% 50%',
    "third_x" numeric,
    "third_y" numeric,
    "third_width" numeric,
    "third_rotation" numeric,
    "third_order" numeric,
    "enabled" boolean DEFAULT true,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "payload"."_pages_v_blocks_image_carousel_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "image_id" integer,
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false,
    "focus" varchar DEFAULT '50% 50%',
    "accent_color" varchar DEFAULT '#EA6611',
    "accent_color_preset" "payload"."accent" DEFAULT 'custom',
    "_uuid" varchar
  );

  CREATE TABLE "payload"."_pages_v_blocks_image_carousel" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "body" varchar,
    "visible_count" numeric DEFAULT 3,
    "ratio" "payload"."enum__pages_v_blocks_image_carousel_ratio" DEFAULT '4:3',
    "spacing" "payload"."enum__pages_v_blocks_image_carousel_spacing" DEFAULT 'normal',
    "arrows" boolean DEFAULT true,
    "indicators" boolean DEFAULT true,
    "enabled" boolean DEFAULT true,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "payload"."_pages_v_blocks_before_after" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "body" varchar,
    "before_id" integer,
    "after_id" integer,
    "before_label" varchar DEFAULT 'Voor',
    "after_label" varchar DEFAULT 'Na',
    "start" numeric DEFAULT 50,
    "show_labels" boolean DEFAULT true,
    "ratio" "payload"."enum__pages_v_blocks_before_after_ratio" DEFAULT '16:9',
    "accent_color" varchar DEFAULT '#EA6611',
    "accent_color_preset" "payload"."accent" DEFAULT 'custom',
    "before_alignment_x" numeric DEFAULT 0,
    "before_alignment_y" numeric DEFAULT 0,
    "before_alignment_zoom" numeric DEFAULT 1,
    "after_alignment_x" numeric DEFAULT 0,
    "after_alignment_y" numeric DEFAULT 0,
    "after_alignment_zoom" numeric DEFAULT 1,
    "enabled" boolean DEFAULT true,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "payload"."_pages_v_blocks_hotspot_image_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "display_title" varchar,
    "description" varchar,
    "image_id" integer,
    "link_label" varchar,
    "link_u_r_l" varchar,
    "open_in_new_tab" boolean DEFAULT false,
    "accent_color" varchar DEFAULT '#EA6611',
    "accent_color_preset" "payload"."accent" DEFAULT 'custom',
    "icon" "payload"."enum__pages_v_blocks_hotspot_image_items_icon" DEFAULT 'plus',
    "visible" boolean DEFAULT true,
    "x" numeric DEFAULT 50,
    "y" numeric DEFAULT 50,
    "_uuid" varchar
  );

  CREATE TABLE "payload"."_pages_v_blocks_hotspot_image" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "body" varchar,
    "image_id" integer,
    "enabled" boolean DEFAULT true,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "payload"."_pages_v_blocks_image_gallery_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "image_id" integer,
    "title" varchar,
    "description" varchar,
    "alt" varchar,
    "size" "payload"."enum__pages_v_blocks_image_gallery_items_size" DEFAULT 'medium',
    "focus" varchar DEFAULT '50% 50%',
    "_uuid" varchar
  );

  CREATE TABLE "payload"."_pages_v_blocks_image_gallery" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "body" varchar,
    "show_titles" boolean DEFAULT true,
    "enabled" boolean DEFAULT true,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "payload"."_timeline_v_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "image_id" integer,
    "icon" "payload"."enum__timeline_v_items_icon" DEFAULT 'plus',
    "accent_color" varchar DEFAULT '#EA6611',
    "accent_color_preset" "payload"."accent" DEFAULT 'custom',
    "focus" varchar DEFAULT '50% 50%',
    "_uuid" varchar
  );

  CREATE TABLE "payload"."_timeline_v" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "body" varchar,
    "orientation" "payload"."enum__timeline_v_orientation" DEFAULT 'horizontal',
    "initial_step" numeric DEFAULT 1,
    "markers" "payload"."enum__timeline_v_markers" DEFAULT 'numbers',
    "animate" boolean DEFAULT true,
    "enabled" boolean DEFAULT true,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "payload"."_pages_v_blocks_impact_stats_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "amount" numeric,
    "prefix" varchar,
    "suffix" varchar,
    "title" varchar,
    "description" varchar,
    "image_id" integer,
    "focus" varchar DEFAULT '50% 50%',
    "accent_color" varchar DEFAULT '#EA6611',
    "accent_color_preset" "payload"."accent" DEFAULT 'custom',
    "_uuid" varchar
  );

  CREATE TABLE "payload"."_pages_v_blocks_impact_stats" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "body" varchar,
    "columns" numeric DEFAULT 3,
    "background" "payload"."enum__pages_v_blocks_impact_stats_background" DEFAULT 'blue',
    "count_up" boolean DEFAULT false,
    "show_images" boolean DEFAULT true,
    "enabled" boolean DEFAULT true,
    "_uuid" varchar,
    "block_name" varchar
  );

  ALTER TABLE "payload"."pages_rels" ADD COLUMN "media_id" integer;
  ALTER TABLE "payload"."_pages_v_rels" ADD COLUMN "media_id" integer;
  ALTER TABLE "payload"."pages_blocks_split_screen" ADD CONSTRAINT "pages_blocks_split_screen_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_split_screen" ADD CONSTRAINT "pages_blocks_split_screen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_fullscreen_hero" ADD CONSTRAINT "pages_blocks_fullscreen_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_fullscreen_hero" ADD CONSTRAINT "pages_blocks_fullscreen_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_fullscreen_hero" ADD CONSTRAINT "pages_blocks_fullscreen_hero_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_fullscreen_hero" ADD CONSTRAINT "pages_blocks_fullscreen_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_editorial_grid" ADD CONSTRAINT "pages_blocks_editorial_grid_main_image_id_media_id_fk" FOREIGN KEY ("main_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_editorial_grid" ADD CONSTRAINT "pages_blocks_editorial_grid_second_image_id_media_id_fk" FOREIGN KEY ("second_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_editorial_grid" ADD CONSTRAINT "pages_blocks_editorial_grid_third_image_id_media_id_fk" FOREIGN KEY ("third_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_editorial_grid" ADD CONSTRAINT "pages_blocks_editorial_grid_fourth_image_id_media_id_fk" FOREIGN KEY ("fourth_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_editorial_grid" ADD CONSTRAINT "pages_blocks_editorial_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_layered_case" ADD CONSTRAINT "pages_blocks_layered_case_main_image_id_media_id_fk" FOREIGN KEY ("main_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_layered_case" ADD CONSTRAINT "pages_blocks_layered_case_second_image_id_media_id_fk" FOREIGN KEY ("second_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_layered_case" ADD CONSTRAINT "pages_blocks_layered_case_third_image_id_media_id_fk" FOREIGN KEY ("third_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_layered_case" ADD CONSTRAINT "pages_blocks_layered_case_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_image_carousel_items" ADD CONSTRAINT "pages_blocks_image_carousel_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_image_carousel_items" ADD CONSTRAINT "pages_blocks_image_carousel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_image_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_image_carousel" ADD CONSTRAINT "pages_blocks_image_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_before_after" ADD CONSTRAINT "pages_blocks_before_after_before_id_media_id_fk" FOREIGN KEY ("before_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_before_after" ADD CONSTRAINT "pages_blocks_before_after_after_id_media_id_fk" FOREIGN KEY ("after_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_before_after" ADD CONSTRAINT "pages_blocks_before_after_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_hotspot_image_items" ADD CONSTRAINT "pages_blocks_hotspot_image_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_hotspot_image_items" ADD CONSTRAINT "pages_blocks_hotspot_image_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_hotspot_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_hotspot_image" ADD CONSTRAINT "pages_blocks_hotspot_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_hotspot_image" ADD CONSTRAINT "pages_blocks_hotspot_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_image_gallery_items" ADD CONSTRAINT "pages_blocks_image_gallery_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_image_gallery_items" ADD CONSTRAINT "pages_blocks_image_gallery_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_image_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_image_gallery" ADD CONSTRAINT "pages_blocks_image_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."timeline_items" ADD CONSTRAINT "timeline_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."timeline_items" ADD CONSTRAINT "timeline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."timeline" ADD CONSTRAINT "timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_impact_stats_items" ADD CONSTRAINT "pages_blocks_impact_stats_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_impact_stats_items" ADD CONSTRAINT "pages_blocks_impact_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_impact_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_impact_stats" ADD CONSTRAINT "pages_blocks_impact_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_split_screen" ADD CONSTRAINT "_pages_v_blocks_split_screen_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_split_screen" ADD CONSTRAINT "_pages_v_blocks_split_screen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_fullscreen_hero" ADD CONSTRAINT "_pages_v_blocks_fullscreen_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_fullscreen_hero" ADD CONSTRAINT "_pages_v_blocks_fullscreen_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_fullscreen_hero" ADD CONSTRAINT "_pages_v_blocks_fullscreen_hero_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_fullscreen_hero" ADD CONSTRAINT "_pages_v_blocks_fullscreen_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_editorial_grid" ADD CONSTRAINT "_pages_v_blocks_editorial_grid_main_image_id_media_id_fk" FOREIGN KEY ("main_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_editorial_grid" ADD CONSTRAINT "_pages_v_blocks_editorial_grid_second_image_id_media_id_fk" FOREIGN KEY ("second_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_editorial_grid" ADD CONSTRAINT "_pages_v_blocks_editorial_grid_third_image_id_media_id_fk" FOREIGN KEY ("third_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_editorial_grid" ADD CONSTRAINT "_pages_v_blocks_editorial_grid_fourth_image_id_media_id_fk" FOREIGN KEY ("fourth_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_editorial_grid" ADD CONSTRAINT "_pages_v_blocks_editorial_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_layered_case" ADD CONSTRAINT "_pages_v_blocks_layered_case_main_image_id_media_id_fk" FOREIGN KEY ("main_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_layered_case" ADD CONSTRAINT "_pages_v_blocks_layered_case_second_image_id_media_id_fk" FOREIGN KEY ("second_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_layered_case" ADD CONSTRAINT "_pages_v_blocks_layered_case_third_image_id_media_id_fk" FOREIGN KEY ("third_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_layered_case" ADD CONSTRAINT "_pages_v_blocks_layered_case_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_image_carousel_items" ADD CONSTRAINT "_pages_v_blocks_image_carousel_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_image_carousel_items" ADD CONSTRAINT "_pages_v_blocks_image_carousel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_image_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_image_carousel" ADD CONSTRAINT "_pages_v_blocks_image_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_before_after" ADD CONSTRAINT "_pages_v_blocks_before_after_before_id_media_id_fk" FOREIGN KEY ("before_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_before_after" ADD CONSTRAINT "_pages_v_blocks_before_after_after_id_media_id_fk" FOREIGN KEY ("after_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_before_after" ADD CONSTRAINT "_pages_v_blocks_before_after_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_hotspot_image_items" ADD CONSTRAINT "_pages_v_blocks_hotspot_image_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_hotspot_image_items" ADD CONSTRAINT "_pages_v_blocks_hotspot_image_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_hotspot_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_hotspot_image" ADD CONSTRAINT "_pages_v_blocks_hotspot_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_hotspot_image" ADD CONSTRAINT "_pages_v_blocks_hotspot_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_image_gallery_items" ADD CONSTRAINT "_pages_v_blocks_image_gallery_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_image_gallery_items" ADD CONSTRAINT "_pages_v_blocks_image_gallery_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_image_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_image_gallery" ADD CONSTRAINT "_pages_v_blocks_image_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_timeline_v_items" ADD CONSTRAINT "_timeline_v_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_timeline_v_items" ADD CONSTRAINT "_timeline_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_timeline_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_timeline_v" ADD CONSTRAINT "_timeline_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_impact_stats_items" ADD CONSTRAINT "_pages_v_blocks_impact_stats_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_impact_stats_items" ADD CONSTRAINT "_pages_v_blocks_impact_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_impact_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_impact_stats" ADD CONSTRAINT "_pages_v_blocks_impact_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_split_screen_order_idx" ON "payload"."pages_blocks_split_screen" USING btree ("_order");
  CREATE INDEX "pages_blocks_split_screen_parent_id_idx" ON "payload"."pages_blocks_split_screen" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_split_screen_path_idx" ON "payload"."pages_blocks_split_screen" USING btree ("_path");
  CREATE INDEX "pages_blocks_split_screen_image_idx" ON "payload"."pages_blocks_split_screen" USING btree ("image_id");
  CREATE INDEX "pages_blocks_fullscreen_hero_order_idx" ON "payload"."pages_blocks_fullscreen_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_fullscreen_hero_parent_id_idx" ON "payload"."pages_blocks_fullscreen_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_fullscreen_hero_path_idx" ON "payload"."pages_blocks_fullscreen_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_fullscreen_hero_image_idx" ON "payload"."pages_blocks_fullscreen_hero" USING btree ("image_id");
  CREATE INDEX "pages_blocks_fullscreen_hero_video_idx" ON "payload"."pages_blocks_fullscreen_hero" USING btree ("video_id");
  CREATE INDEX "pages_blocks_fullscreen_hero_poster_idx" ON "payload"."pages_blocks_fullscreen_hero" USING btree ("poster_id");
  CREATE INDEX "pages_blocks_editorial_grid_order_idx" ON "payload"."pages_blocks_editorial_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_editorial_grid_parent_id_idx" ON "payload"."pages_blocks_editorial_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_editorial_grid_path_idx" ON "payload"."pages_blocks_editorial_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_editorial_grid_main_main_image_idx" ON "payload"."pages_blocks_editorial_grid" USING btree ("main_image_id");
  CREATE INDEX "pages_blocks_editorial_grid_second_second_image_idx" ON "payload"."pages_blocks_editorial_grid" USING btree ("second_image_id");
  CREATE INDEX "pages_blocks_editorial_grid_third_third_image_idx" ON "payload"."pages_blocks_editorial_grid" USING btree ("third_image_id");
  CREATE INDEX "pages_blocks_editorial_grid_fourth_fourth_image_idx" ON "payload"."pages_blocks_editorial_grid" USING btree ("fourth_image_id");
  CREATE INDEX "pages_blocks_layered_case_order_idx" ON "payload"."pages_blocks_layered_case" USING btree ("_order");
  CREATE INDEX "pages_blocks_layered_case_parent_id_idx" ON "payload"."pages_blocks_layered_case" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_layered_case_path_idx" ON "payload"."pages_blocks_layered_case" USING btree ("_path");
  CREATE INDEX "pages_blocks_layered_case_main_main_image_idx" ON "payload"."pages_blocks_layered_case" USING btree ("main_image_id");
  CREATE INDEX "pages_blocks_layered_case_second_second_image_idx" ON "payload"."pages_blocks_layered_case" USING btree ("second_image_id");
  CREATE INDEX "pages_blocks_layered_case_third_third_image_idx" ON "payload"."pages_blocks_layered_case" USING btree ("third_image_id");
  CREATE INDEX "pages_blocks_image_carousel_items_order_idx" ON "payload"."pages_blocks_image_carousel_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_image_carousel_items_parent_id_idx" ON "payload"."pages_blocks_image_carousel_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_image_carousel_items_image_idx" ON "payload"."pages_blocks_image_carousel_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_image_carousel_order_idx" ON "payload"."pages_blocks_image_carousel" USING btree ("_order");
  CREATE INDEX "pages_blocks_image_carousel_parent_id_idx" ON "payload"."pages_blocks_image_carousel" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_image_carousel_path_idx" ON "payload"."pages_blocks_image_carousel" USING btree ("_path");
  CREATE INDEX "pages_blocks_before_after_order_idx" ON "payload"."pages_blocks_before_after" USING btree ("_order");
  CREATE INDEX "pages_blocks_before_after_parent_id_idx" ON "payload"."pages_blocks_before_after" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_before_after_path_idx" ON "payload"."pages_blocks_before_after" USING btree ("_path");
  CREATE INDEX "pages_blocks_before_after_before_idx" ON "payload"."pages_blocks_before_after" USING btree ("before_id");
  CREATE INDEX "pages_blocks_before_after_after_idx" ON "payload"."pages_blocks_before_after" USING btree ("after_id");
  CREATE INDEX "pages_blocks_hotspot_image_items_order_idx" ON "payload"."pages_blocks_hotspot_image_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_hotspot_image_items_parent_id_idx" ON "payload"."pages_blocks_hotspot_image_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hotspot_image_items_image_idx" ON "payload"."pages_blocks_hotspot_image_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_hotspot_image_order_idx" ON "payload"."pages_blocks_hotspot_image" USING btree ("_order");
  CREATE INDEX "pages_blocks_hotspot_image_parent_id_idx" ON "payload"."pages_blocks_hotspot_image" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hotspot_image_path_idx" ON "payload"."pages_blocks_hotspot_image" USING btree ("_path");
  CREATE INDEX "pages_blocks_hotspot_image_image_idx" ON "payload"."pages_blocks_hotspot_image" USING btree ("image_id");
  CREATE INDEX "pages_blocks_image_gallery_items_order_idx" ON "payload"."pages_blocks_image_gallery_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_image_gallery_items_parent_id_idx" ON "payload"."pages_blocks_image_gallery_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_image_gallery_items_image_idx" ON "payload"."pages_blocks_image_gallery_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_image_gallery_order_idx" ON "payload"."pages_blocks_image_gallery" USING btree ("_order");
  CREATE INDEX "pages_blocks_image_gallery_parent_id_idx" ON "payload"."pages_blocks_image_gallery" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_image_gallery_path_idx" ON "payload"."pages_blocks_image_gallery" USING btree ("_path");
  CREATE INDEX "timeline_items_order_idx" ON "payload"."timeline_items" USING btree ("_order");
  CREATE INDEX "timeline_items_parent_id_idx" ON "payload"."timeline_items" USING btree ("_parent_id");
  CREATE INDEX "timeline_items_image_idx" ON "payload"."timeline_items" USING btree ("image_id");
  CREATE INDEX "timeline_order_idx" ON "payload"."timeline" USING btree ("_order");
  CREATE INDEX "timeline_parent_id_idx" ON "payload"."timeline" USING btree ("_parent_id");
  CREATE INDEX "timeline_path_idx" ON "payload"."timeline" USING btree ("_path");
  CREATE INDEX "pages_blocks_impact_stats_items_order_idx" ON "payload"."pages_blocks_impact_stats_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_impact_stats_items_parent_id_idx" ON "payload"."pages_blocks_impact_stats_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_impact_stats_items_image_idx" ON "payload"."pages_blocks_impact_stats_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_impact_stats_order_idx" ON "payload"."pages_blocks_impact_stats" USING btree ("_order");
  CREATE INDEX "pages_blocks_impact_stats_parent_id_idx" ON "payload"."pages_blocks_impact_stats" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_impact_stats_path_idx" ON "payload"."pages_blocks_impact_stats" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_split_screen_order_idx" ON "payload"."_pages_v_blocks_split_screen" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_split_screen_parent_id_idx" ON "payload"."_pages_v_blocks_split_screen" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_split_screen_path_idx" ON "payload"."_pages_v_blocks_split_screen" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_split_screen_image_idx" ON "payload"."_pages_v_blocks_split_screen" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_fullscreen_hero_order_idx" ON "payload"."_pages_v_blocks_fullscreen_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_fullscreen_hero_parent_id_idx" ON "payload"."_pages_v_blocks_fullscreen_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_fullscreen_hero_path_idx" ON "payload"."_pages_v_blocks_fullscreen_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_fullscreen_hero_image_idx" ON "payload"."_pages_v_blocks_fullscreen_hero" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_fullscreen_hero_video_idx" ON "payload"."_pages_v_blocks_fullscreen_hero" USING btree ("video_id");
  CREATE INDEX "_pages_v_blocks_fullscreen_hero_poster_idx" ON "payload"."_pages_v_blocks_fullscreen_hero" USING btree ("poster_id");
  CREATE INDEX "_pages_v_blocks_editorial_grid_order_idx" ON "payload"."_pages_v_blocks_editorial_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_editorial_grid_parent_id_idx" ON "payload"."_pages_v_blocks_editorial_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_editorial_grid_path_idx" ON "payload"."_pages_v_blocks_editorial_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_editorial_grid_main_main_image_idx" ON "payload"."_pages_v_blocks_editorial_grid" USING btree ("main_image_id");
  CREATE INDEX "_pages_v_blocks_editorial_grid_second_second_image_idx" ON "payload"."_pages_v_blocks_editorial_grid" USING btree ("second_image_id");
  CREATE INDEX "_pages_v_blocks_editorial_grid_third_third_image_idx" ON "payload"."_pages_v_blocks_editorial_grid" USING btree ("third_image_id");
  CREATE INDEX "_pages_v_blocks_editorial_grid_fourth_fourth_image_idx" ON "payload"."_pages_v_blocks_editorial_grid" USING btree ("fourth_image_id");
  CREATE INDEX "_pages_v_blocks_layered_case_order_idx" ON "payload"."_pages_v_blocks_layered_case" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_layered_case_parent_id_idx" ON "payload"."_pages_v_blocks_layered_case" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_layered_case_path_idx" ON "payload"."_pages_v_blocks_layered_case" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_layered_case_main_main_image_idx" ON "payload"."_pages_v_blocks_layered_case" USING btree ("main_image_id");
  CREATE INDEX "_pages_v_blocks_layered_case_second_second_image_idx" ON "payload"."_pages_v_blocks_layered_case" USING btree ("second_image_id");
  CREATE INDEX "_pages_v_blocks_layered_case_third_third_image_idx" ON "payload"."_pages_v_blocks_layered_case" USING btree ("third_image_id");
  CREATE INDEX "_pages_v_blocks_image_carousel_items_order_idx" ON "payload"."_pages_v_blocks_image_carousel_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_image_carousel_items_parent_id_idx" ON "payload"."_pages_v_blocks_image_carousel_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_image_carousel_items_image_idx" ON "payload"."_pages_v_blocks_image_carousel_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_image_carousel_order_idx" ON "payload"."_pages_v_blocks_image_carousel" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_image_carousel_parent_id_idx" ON "payload"."_pages_v_blocks_image_carousel" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_image_carousel_path_idx" ON "payload"."_pages_v_blocks_image_carousel" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_before_after_order_idx" ON "payload"."_pages_v_blocks_before_after" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_before_after_parent_id_idx" ON "payload"."_pages_v_blocks_before_after" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_before_after_path_idx" ON "payload"."_pages_v_blocks_before_after" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_before_after_before_idx" ON "payload"."_pages_v_blocks_before_after" USING btree ("before_id");
  CREATE INDEX "_pages_v_blocks_before_after_after_idx" ON "payload"."_pages_v_blocks_before_after" USING btree ("after_id");
  CREATE INDEX "_pages_v_blocks_hotspot_image_items_order_idx" ON "payload"."_pages_v_blocks_hotspot_image_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hotspot_image_items_parent_id_idx" ON "payload"."_pages_v_blocks_hotspot_image_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hotspot_image_items_image_idx" ON "payload"."_pages_v_blocks_hotspot_image_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_hotspot_image_order_idx" ON "payload"."_pages_v_blocks_hotspot_image" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hotspot_image_parent_id_idx" ON "payload"."_pages_v_blocks_hotspot_image" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hotspot_image_path_idx" ON "payload"."_pages_v_blocks_hotspot_image" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_hotspot_image_image_idx" ON "payload"."_pages_v_blocks_hotspot_image" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_image_gallery_items_order_idx" ON "payload"."_pages_v_blocks_image_gallery_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_image_gallery_items_parent_id_idx" ON "payload"."_pages_v_blocks_image_gallery_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_image_gallery_items_image_idx" ON "payload"."_pages_v_blocks_image_gallery_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_image_gallery_order_idx" ON "payload"."_pages_v_blocks_image_gallery" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_image_gallery_parent_id_idx" ON "payload"."_pages_v_blocks_image_gallery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_image_gallery_path_idx" ON "payload"."_pages_v_blocks_image_gallery" USING btree ("_path");
  CREATE INDEX "_timeline_v_items_order_idx" ON "payload"."_timeline_v_items" USING btree ("_order");
  CREATE INDEX "_timeline_v_items_parent_id_idx" ON "payload"."_timeline_v_items" USING btree ("_parent_id");
  CREATE INDEX "_timeline_v_items_image_idx" ON "payload"."_timeline_v_items" USING btree ("image_id");
  CREATE INDEX "_timeline_v_order_idx" ON "payload"."_timeline_v" USING btree ("_order");
  CREATE INDEX "_timeline_v_parent_id_idx" ON "payload"."_timeline_v" USING btree ("_parent_id");
  CREATE INDEX "_timeline_v_path_idx" ON "payload"."_timeline_v" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_impact_stats_items_order_idx" ON "payload"."_pages_v_blocks_impact_stats_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_impact_stats_items_parent_id_idx" ON "payload"."_pages_v_blocks_impact_stats_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_stats_items_image_idx" ON "payload"."_pages_v_blocks_impact_stats_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_impact_stats_order_idx" ON "payload"."_pages_v_blocks_impact_stats" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_impact_stats_parent_id_idx" ON "payload"."_pages_v_blocks_impact_stats" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_stats_path_idx" ON "payload"."_pages_v_blocks_impact_stats" USING btree ("_path");
  ALTER TABLE "payload"."pages_rels" ADD CONSTRAINT "pages_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "payload"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "payload"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_rels_media_id_idx" ON "payload"."pages_rels" USING btree ("media_id");
  CREATE INDEX "_pages_v_rels_media_id_idx" ON "payload"."_pages_v_rels" USING btree ("media_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."pages_blocks_split_screen" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_fullscreen_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_editorial_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_layered_case" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_image_carousel_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_image_carousel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_before_after" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_hotspot_image_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_hotspot_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_image_gallery_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_image_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."timeline_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."timeline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_impact_stats_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_impact_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_split_screen" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_fullscreen_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_editorial_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_layered_case" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_image_carousel_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_image_carousel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_before_after" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_hotspot_image_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_hotspot_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_image_gallery_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_image_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_timeline_v_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_timeline_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_impact_stats_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_impact_stats" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "payload"."pages_blocks_split_screen" CASCADE;
  DROP TABLE "payload"."pages_blocks_fullscreen_hero" CASCADE;
  DROP TABLE "payload"."pages_blocks_editorial_grid" CASCADE;
  DROP TABLE "payload"."pages_blocks_layered_case" CASCADE;
  DROP TABLE "payload"."pages_blocks_image_carousel_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_image_carousel" CASCADE;
  DROP TABLE "payload"."pages_blocks_before_after" CASCADE;
  DROP TABLE "payload"."pages_blocks_hotspot_image_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_hotspot_image" CASCADE;
  DROP TABLE "payload"."pages_blocks_image_gallery_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_image_gallery" CASCADE;
  DROP TABLE "payload"."timeline_items" CASCADE;
  DROP TABLE "payload"."timeline" CASCADE;
  DROP TABLE "payload"."pages_blocks_impact_stats_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_impact_stats" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_split_screen" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_fullscreen_hero" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_editorial_grid" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_layered_case" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_image_carousel_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_image_carousel" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_before_after" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_hotspot_image_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_hotspot_image" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_image_gallery_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_image_gallery" CASCADE;
  DROP TABLE "payload"."_timeline_v_items" CASCADE;
  DROP TABLE "payload"."_timeline_v" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_impact_stats_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_impact_stats" CASCADE;
  ALTER TABLE "payload"."pages_rels" DROP CONSTRAINT "pages_rels_media_fk";

  ALTER TABLE "payload"."_pages_v_rels" DROP CONSTRAINT "_pages_v_rels_media_fk";

  DROP INDEX "payload"."pages_rels_media_id_idx";
  DROP INDEX "payload"."_pages_v_rels_media_id_idx";
  ALTER TABLE "payload"."pages_rels" DROP COLUMN "media_id";
  ALTER TABLE "payload"."_pages_v_rels" DROP COLUMN "media_id";
  DROP TYPE "payload"."enum_pages_blocks_split_screen_image_side";
  DROP TYPE "payload"."enum_pages_blocks_split_screen_balance";
  DROP TYPE "payload"."enum_pages_blocks_split_screen_fit";
  DROP TYPE "payload"."accent";
  DROP TYPE "payload"."enum_pages_blocks_fullscreen_hero_horizontal";
  DROP TYPE "payload"."enum_pages_blocks_fullscreen_hero_vertical";
  DROP TYPE "payload"."enum_pages_blocks_editorial_grid_variant";
  DROP TYPE "payload"."enum_pages_blocks_layered_case_composition";
  DROP TYPE "payload"."enum_pages_blocks_image_carousel_ratio";
  DROP TYPE "payload"."enum_pages_blocks_image_carousel_spacing";
  DROP TYPE "payload"."enum_pages_blocks_before_after_ratio";
  DROP TYPE "payload"."enum_pages_blocks_hotspot_image_items_icon";
  DROP TYPE "payload"."enum_pages_blocks_image_gallery_items_size";
  DROP TYPE "payload"."enum_timeline_items_icon";
  DROP TYPE "payload"."enum_timeline_orientation";
  DROP TYPE "payload"."enum_timeline_markers";
  DROP TYPE "payload"."enum_pages_blocks_impact_stats_background";
  DROP TYPE "payload"."enum__pages_v_blocks_split_screen_image_side";
  DROP TYPE "payload"."enum__pages_v_blocks_split_screen_balance";
  DROP TYPE "payload"."enum__pages_v_blocks_split_screen_fit";
  DROP TYPE "payload"."enum__pages_v_blocks_fullscreen_hero_horizontal";
  DROP TYPE "payload"."enum__pages_v_blocks_fullscreen_hero_vertical";
  DROP TYPE "payload"."enum__pages_v_blocks_editorial_grid_variant";
  DROP TYPE "payload"."enum__pages_v_blocks_layered_case_composition";
  DROP TYPE "payload"."enum__pages_v_blocks_image_carousel_ratio";
  DROP TYPE "payload"."enum__pages_v_blocks_image_carousel_spacing";
  DROP TYPE "payload"."enum__pages_v_blocks_before_after_ratio";
  DROP TYPE "payload"."enum__pages_v_blocks_hotspot_image_items_icon";
  DROP TYPE "payload"."enum__pages_v_blocks_image_gallery_items_size";
  DROP TYPE "payload"."enum__timeline_v_items_icon";
  DROP TYPE "payload"."enum__timeline_v_orientation";
  DROP TYPE "payload"."enum__timeline_v_markers";
  DROP TYPE "payload"."enum__pages_v_blocks_impact_stats_background";`)
}
