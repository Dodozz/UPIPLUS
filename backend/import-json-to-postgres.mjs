import "./env.js";
import { JsonStore } from "./store.js";
import { PostgresStore } from "./pg-store.js";

const sourcePath = process.env.UPI_BACKEND_DB;
const connectionString = process.env.DATABASE_URL || process.env.UPI_DATABASE_URL;

if (!connectionString) {
  console.error("DATABASE_URL o UPI_DATABASE_URL es requerido para importar a PostgreSQL.");
  process.exit(1);
}

const jsonStore = new JsonStore(sourcePath);
const pgStore = new PostgresStore({ connectionString });

try {
  const db = await jsonStore.read();
  await pgStore.update((target) => {
    target.schemaVersion = db.schemaVersion || 1;
    target.createdAt = db.createdAt || new Date().toISOString();
    target.users = db.users || [];
    target.accounts = db.accounts || [];
    target.userData = db.userData || {};
    return true;
  });
  console.log(`Importados ${db.users?.length || 0} usuarios a PostgreSQL.`);
} finally {
  await pgStore.close();
}
