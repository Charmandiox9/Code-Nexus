DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'codenexus_reader') THEN
    CREATE ROLE codenexus_reader LOGIN;
  END IF;
END
$$;

ALTER ROLE codenexus_reader
  WITH PASSWORD 'codenexus_reader'
  NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION;

GRANT CONNECT ON DATABASE pagila TO codenexus_reader;
GRANT USAGE ON SCHEMA public TO codenexus_reader;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO codenexus_reader;
ALTER DEFAULT PRIVILEGES FOR ROLE sandbox IN SCHEMA public
  GRANT SELECT ON TABLES TO codenexus_reader;
