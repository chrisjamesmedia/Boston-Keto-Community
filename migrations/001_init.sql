CREATE TABLE IF NOT EXISTS waitlist (
  id serial PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL UNIQUE,
  neighborhood text NOT NULL,
  meals text NOT NULL,
  dinners text NOT NULL,
  interest text NOT NULL,
  created_at text NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS applications (
  id serial PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL UNIQUE,
  neighborhood text NOT NULL,
  meals text NOT NULL,
  dinners text NOT NULL,
  interest text NOT NULL,
  reason text NOT NULL,
  availability text NOT NULL DEFAULT '',
  cost_sharing text NOT NULL,
  created_at text NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id serial PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  kind text NOT NULL DEFAULT 'contact',
  created_at text NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS event_submissions (
  id serial PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL,
  title text NOT NULL,
  host text NOT NULL,
  format text NOT NULL,
  starts_at text NOT NULL DEFAULT '',
  location text NOT NULL,
  url text NOT NULL DEFAULT '',
  details text NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at text NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS email_subscribers (
  id serial PRIMARY KEY,
  email text NOT NULL UNIQUE,
  first_name text NOT NULL DEFAULT '',
  consented_at text NOT NULL DEFAULT '',
  created_at text NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS directory_submissions (
  id serial PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL,
  listing_name text NOT NULL,
  kind text NOT NULL,
  category text NOT NULL,
  location text NOT NULL,
  url text NOT NULL DEFAULT '',
  focus text NOT NULL,
  notes text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'community-suggested',
  created_at text NOT NULL DEFAULT CURRENT_TIMESTAMP
);
