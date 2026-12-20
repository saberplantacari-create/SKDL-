CREATE TABLE IF NOT EXISTS wallet_registrations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  public_key TEXT NOT NULL UNIQUE,
  consent INTEGER NOT NULL CHECK (consent = 1),
  consent_at TEXT NOT NULL,
  created_at TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'website'
);
CREATE INDEX IF NOT EXISTS idx_wallet_registrations_created
ON wallet_registrations(created_at);
