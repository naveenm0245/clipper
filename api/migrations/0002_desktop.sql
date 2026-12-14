-- Desktop app sign-in, like approving a TV app: the app asks for a code, the person approves it
-- on the website while signed in, and the app collects a long-lived token.
CREATE TABLE device_codes (
  code TEXT PRIMARY KEY,           -- what the person sees, e.g. KXQM-7HPD
  poll_secret TEXT NOT NULL UNIQUE,-- only the app that asked knows it
  user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  token TEXT,                      -- set on approval, handed to the app once, then cleared
  status TEXT NOT NULL DEFAULT 'pending', -- pending | approved | claimed
  expires_at INTEGER NOT NULL
);

-- Tokens the desktop app holds. Only the SHA-256 of the token is stored.
CREATE TABLE app_tokens (
  hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);
CREATE INDEX app_tokens_user ON app_tokens(user_id);

-- Included AI use per person per day (UTC), for the daily allowance.
CREATE TABLE ai_usage (
  user_id TEXT NOT NULL,
  day TEXT NOT NULL,               -- YYYY-MM-DD
  requests INTEGER NOT NULL DEFAULT 0,
  input_tokens INTEGER NOT NULL DEFAULT 0,
  output_tokens INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, day)
);
