DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'codenexus_sandbox_admin') THEN
    CREATE ROLE codenexus_sandbox_admin LOGIN NOSUPERUSER NOCREATEDB CREATEROLE NOREPLICATION;
  END IF;
END
$$;

SELECT format(
  'ALTER ROLE codenexus_sandbox_admin WITH LOGIN PASSWORD %L NOSUPERUSER NOCREATEDB CREATEROLE NOREPLICATION',
  :'runner_password'
)\gexec

SELECT 'CREATE DATABASE codenexus_sandbox OWNER codenexus_sandbox_admin'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'codenexus_sandbox')\gexec

ALTER DATABASE codenexus_sandbox OWNER TO codenexus_sandbox_admin;

REVOKE ALL ON DATABASE pagila FROM codenexus_sandbox_admin;
REVOKE ALL ON SCHEMA public FROM codenexus_sandbox_admin;
REVOKE ALL ON DATABASE codenexus_sandbox FROM PUBLIC;
REVOKE ALL ON DATABASE codenexus_sandbox FROM codenexus_reader;
GRANT CONNECT, CREATE ON DATABASE codenexus_sandbox TO codenexus_sandbox_admin WITH GRANT OPTION;

\connect codenexus_sandbox

REVOKE ALL ON SCHEMA public FROM PUBLIC;

CREATE SCHEMA IF NOT EXISTS sandbox_meta AUTHORIZATION codenexus_sandbox_admin;
ALTER SCHEMA sandbox_meta OWNER TO codenexus_sandbox_admin;
REVOKE ALL ON SCHEMA sandbox_meta FROM PUBLIC;

CREATE TABLE IF NOT EXISTS sandbox_meta.schema_activity (
  schema_name TEXT PRIMARY KEY,
  last_used_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE sandbox_meta.schema_activity OWNER TO codenexus_sandbox_admin;
