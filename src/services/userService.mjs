import pool from "../db/pool.mjs";

export function toPublicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
}

export async function findUserById(id) {
  const result = await pool.query(
    "SELECT id, name, email FROM users WHERE id = $1",
    [id],
  );

  return result.rows[0] ?? null;
}

export async function findUserByEmail(email) {
  const result = await pool.query(
    "SELECT id, name, email FROM users WHERE email = $1",
    [email],
  );

  return result.rows[0] ?? null;
}

export async function findUserByEmailWithPassword(email) {
  const result = await pool.query(
    "SELECT id, name, email, password_hash FROM users WHERE email = $1",
    [email],
  );

  return result.rows[0] ?? null;
}

export async function createUser({ name, email, passwordHash }) {
  const result = await pool.query(
    "INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email",
    [name, email, passwordHash],
  );

  return result.rows[0];
}
