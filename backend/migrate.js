import "./env.js";
import pg from "pg";
import { runMigrations } from "./pg-store.js";

const { Pool } = pg;
const connectionString = process.env.DATABASE_URL || process.env.UPI_DATABASE_URL;

if (!connectionString) {
  console.error("DATABASE_URL o UPI_DATABASE_URL es requerido para migrar PostgreSQL.");
  process.exitCode = 1;
} else {
  const pool = new Pool({
    connectionString,
    max: Number(process.env.PG_POOL_MAX || 10),
    ssl: process.env.PGSSLMODE === "disable" ? false : undefined,
  });

  try {
    await runMigrations(pool);
    console.log("Migraciones PostgreSQL aplicadas.");
  } finally {
    await pool.end();
  }
}
