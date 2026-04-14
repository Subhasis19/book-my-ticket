import dotenv from "dotenv";

dotenv.config({ quiet: true });

function toNumber(value, fallback) {
  const parsedValue = Number(value);
  return Number.isFinite(parsedValue) ? parsedValue : fallback;
}

export const config = {
  port: toNumber(process.env.PORT, 8080),
  db: {
    host: process.env.DB_HOST || "localhost",
    port: toNumber(process.env.DB_PORT, 5433),
    user: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "postgres",
    database: process.env.DB_NAME || "sql_class_2_db",
    max: 20,
    connectionTimeoutMillis: 0,
    idleTimeoutMillis: 0,
  },
  jwtSecret: process.env.JWT_SECRET || "dev-secret-change-me",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "1d",
};
