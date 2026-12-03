-- Website stats (3 Dec 2026, same as CPE and Cabana Mio).
-- Run once in Supabase > SQL Editor. Safe to run again.
-- One row per page view. No IP address, no cookies; "visitor" is a scrambled code
-- that changes every day. Rows older than 13 months are deleted.
CREATE TABLE IF NOT EXISTS site_events (
  id text PRIMARY KEY NOT NULL,
  at text NOT NULL,
  path text NOT NULL,
  source text,
  ref_host text,
  device text,
  country text,
  visitor text NOT NULL,
  seconds integer DEFAULT 0 NOT NULL
);
CREATE INDEX IF NOT EXISTS site_events_at ON site_events (at);
-- The site connects directly; this stops Supabase's public API from reading the figures.
ALTER TABLE site_events ENABLE ROW LEVEL SECURITY;
