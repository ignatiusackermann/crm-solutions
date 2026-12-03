-- Run once in the Supabase SQL editor.
CREATE TABLE IF NOT EXISTS testimonials (
  id text PRIMARY KEY NOT NULL,
  name text NOT NULL,
  email text NOT NULL,
  company text DEFAULT '' NOT NULL,
  town text DEFAULT '' NOT NULL,
  project text DEFAULT '' NOT NULL,
  rating integer NOT NULL,
  headline text NOT NULL,
  answers text NOT NULL,
  status text DEFAULT 'pending' NOT NULL,
  consent_at text NOT NULL,
  created_at text NOT NULL
);
CREATE INDEX IF NOT EXISTS testimonials_status_created ON testimonials (status, created_at);
-- The site connects directly; this stops Supabase's public API from reading emails.
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
