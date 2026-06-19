-- This script is executed by the Postgres Docker entrypoint when initializing the data directory.
-- It ensures the database and role exist and grants appropriate privileges.

-- Load environment vars into psql variables
\getenv db_username DB_USERNAME
\getenv db_password DB_PASSWORD

-- 1) Create the databases
\echo 'Creating databases ...';
CREATE DATABASE development;
-- 2) Create a role if it does not exist
\echo 'Creating role...';
CREATE ROLE :db_username LOGIN PASSWORD :'db_password';
-- 3) Ensure a role has ALL privileges on the databases
\echo 'Granting privileges to databases...';
GRANT ALL PRIVILEGES ON DATABASE development TO :db_username;

-- 4) Switch to the database development
\echo 'Switching to database development...'
\connect development
CREATE EXTENSION postgis;

-- 5) Ensure a role has ALL privileges on schema public
\echo 'Granting all privileges to schema public...';
GRANT ALL PRIVILEGES ON SCHEMA public TO :db_username;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO :db_username;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO :db_username;

-- 6) Ensure a role has ALL privileges on schema auth
\echo 'Granting all privileges to schema auth...';
CREATE SCHEMA auth;
GRANT ALL PRIVILEGES ON SCHEMA auth to :db_username;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA auth TO :db_username;
ALTER DEFAULT PRIVILEGES IN SCHEMA auth GRANT ALL ON TABLES TO :db_username;

-- 7) Ensure a role has ALL privileges on schema core
\echo 'Granting all privileges to schema core...';
CREATE SCHEMA core;
GRANT ALL PRIVILEGES ON SCHEMA core to :db_username;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA core TO :db_username;
ALTER DEFAULT PRIVILEGES IN SCHEMA core GRANT ALL ON TABLES TO :db_username;
