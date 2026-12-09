import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    CREATE TYPE "payload"."enum_admins_role" AS ENUM('editor', 'admin');
    ALTER TABLE "payload"."admins"
      ADD COLUMN "role" "payload"."enum_admins_role" DEFAULT 'admin' NOT NULL,
      ADD COLUMN "manage_wheel" boolean DEFAULT false NOT NULL;
    ALTER TABLE "payload"."admins" ALTER COLUMN "role" SET DEFAULT 'editor';

    CREATE FUNCTION "payload"."keep_site_admin"() RETURNS trigger
    LANGUAGE plpgsql AS $$
    BEGIN
      IF OLD."role" = 'admin' AND (TG_OP = 'DELETE' OR NEW."role" <> 'admin') THEN
        -- Serialize admin removals so competing transactions cannot remove the last two admins.
        PERFORM pg_advisory_xact_lock(hashtext('payload.admins'), hashtext('keep_site_admin'));
        IF NOT EXISTS (
          SELECT 1 FROM "payload"."admins" WHERE "role" = 'admin' AND "id" <> OLD."id"
        ) THEN
          RAISE EXCEPTION 'Er moet minstens één admin overblijven.' USING ERRCODE = 'check_violation';
        END IF;
      END IF;
      IF TG_OP = 'DELETE' THEN
        RETURN OLD;
      END IF;
      RETURN NEW;
    END;
    $$;

    CREATE TRIGGER "keep_site_admin"
      BEFORE UPDATE OF "role" OR DELETE ON "payload"."admins"
      FOR EACH ROW EXECUTE FUNCTION "payload"."keep_site_admin"();
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    DROP TRIGGER "keep_site_admin" ON "payload"."admins";
    DROP FUNCTION "payload"."keep_site_admin"();
    ALTER TABLE "payload"."admins" DROP COLUMN "role", DROP COLUMN "manage_wheel";
    DROP TYPE "payload"."enum_admins_role";
  `)
}
