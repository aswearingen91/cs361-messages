-- Create database if it doesn't exist
DO
$do$
BEGIN
   IF NOT EXISTS (SELECT FROM pg_database WHERE datname = 'messages') THEN
      PERFORM dblink_exec('dbname=postgres', 'CREATE DATABASE messages');
   END IF;
END
$do$;

-- Connect to the database and create the uploads table
CREATE TABLE IF NOT EXISTS uploads (
    id SERIAL PRIMARY KEY,
    uuid UUID NOT NULL UNIQUE,
    s3_path TEXT NOT NULL,
    sha256sum TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);
