-- Least-privilege runtime role for the website (portal). Run as the database owner (neondb_owner).
-- Safe to run more than once. Gives day-to-day data access only: no structure changes, no role changes,
-- and because it does not own any table it cannot switch off the signature-evidence guards.
-- The password is NOT set here: the owner sets it separately in the Neon console/SQL editor.
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'portal_runtime') THEN
    CREATE ROLE portal_runtime LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS CONNECTION LIMIT 60;
  END IF;
END $$;
GRANT CONNECT ON DATABASE neondb TO portal_runtime;
GRANT USAGE ON SCHEMA public TO portal_runtime;
REVOKE CREATE ON SCHEMA public FROM portal_runtime;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO portal_runtime;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO portal_runtime;
-- Tables added by future migrations (run by the owner) get the same data access automatically.
ALTER DEFAULT PRIVILEGES FOR ROLE neondb_owner IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO portal_runtime;
ALTER DEFAULT PRIVILEGES FOR ROLE neondb_owner IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO portal_runtime;
