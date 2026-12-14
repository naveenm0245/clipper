-- Pricing: launch tiers. The current tier is the first one that is not sold out.
CREATE TABLE price_tiers (
  position INTEGER PRIMARY KEY,
  usd INTEGER NOT NULL,
  inr INTEGER NOT NULL,
  spots INTEGER            -- NULL = unlimited (full price, everyone after)
);

-- Key/value settings: launch on/off, launch end time, full price, subscription prices.
CREATE TABLE settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT,
  picture TEXT,
  country TEXT,
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE TABLE sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL
);
CREATE INDEX sessions_user ON sessions(user_id);

-- One row per checkout. status: pending | paid | refunded.
CREATE TABLE orders (
  id TEXT PRIMARY KEY,
  user_id TEXT REFERENCES users(id),
  email TEXT NOT NULL,
  plan TEXT NOT NULL,          -- lifetime | monthly | yearly
  tier_position INTEGER,       -- for lifetime: which tier it was bought at
  usd INTEGER NOT NULL,
  provider TEXT NOT NULL,      -- razorpay | dodo
  provider_ref TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);
CREATE INDEX orders_paid_tier ON orders(status, plan, tier_position);
CREATE INDEX orders_user ON orders(user_id);

INSERT INTO price_tiers (position, usd, inr, spots) VALUES
  (0, 29, 2744, 630),
  (1, 39, 3613, 50),
  (2, 49, 4539, 50),
  (3, 79, 7319, 100),
  (4, 99, 9172, NULL);

INSERT INTO settings (key, value) VALUES
  ('launch', 'true'),
  ('launch_ends_at', '2027-01-31T18:30:00.000Z'),
  ('full_usd', '99'),
  ('full_inr', '9172'),
  ('monthly_usd', '29'),
  ('yearly_usd', '99'),
  ('monthly_available', 'true'),
  ('yearly_available', 'true');
