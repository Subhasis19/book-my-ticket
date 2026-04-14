CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS seats (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255),
  isbooked INT DEFAULT 0
);

ALTER TABLE seats
  ADD COLUMN IF NOT EXISTS name VARCHAR(255);

ALTER TABLE seats
  ADD COLUMN IF NOT EXISTS isbooked INT DEFAULT 0;

ALTER TABLE seats
  ADD COLUMN IF NOT EXISTS booked_by_user_id INTEGER;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'seats_booked_by_user_id_fkey'
  ) THEN
    ALTER TABLE seats
      ADD CONSTRAINT seats_booked_by_user_id_fkey
      FOREIGN KEY (booked_by_user_id)
      REFERENCES users(id)
      ON DELETE SET NULL;
  END IF;
END $$;

INSERT INTO seats (isbooked)
SELECT 0
FROM generate_series(1, 20)
WHERE NOT EXISTS (SELECT 1 FROM seats);
