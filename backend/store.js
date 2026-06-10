import "./env.js";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createInitialDatabase } from "./seed.js";
import { PostgresStore } from "./pg-store.js";

const backendDir = path.dirname(fileURLToPath(import.meta.url));
const defaultStorePath = path.join(backendDir, "data", "db.json");

const clone = (value) => JSON.parse(JSON.stringify(value));

export class JsonStore {
  constructor(filePath = process.env.UPI_BACKEND_DB || defaultStorePath) {
    this.filePath = filePath;
    this.data = null;
    this.queue = Promise.resolve();
  }

  async init() {
    if (this.data) return;

    await mkdir(path.dirname(this.filePath), { recursive: true });
    try {
      const raw = await readFile(this.filePath, "utf8");
      this.data = JSON.parse(raw);
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
      this.data = await createInitialDatabase();
      await this.persist();
    }
  }

  async read() {
    await this.init();
    return clone(this.data);
  }

  async update(mutator) {
    const run = async () => {
      await this.init();
      const draft = clone(this.data);
      const result = await mutator(draft);
      this.data = draft;
      await this.persist();
      return result;
    };

    const next = this.queue.then(run, run);
    this.queue = next.catch(() => {});
    return next;
  }

  async persist() {
    const tmp = `${this.filePath}.tmp`;
    await writeFile(tmp, `${JSON.stringify(this.data, null, 2)}\n`, "utf8");
    await rename(tmp, this.filePath);
  }

  async close() {}
}

export function createStore(options = {}) {
  if (options.store) return options.store;

  const requested = options.storeType || process.env.UPI_STORE || "";
  const databaseUrl = options.databaseUrl || process.env.DATABASE_URL || process.env.UPI_DATABASE_URL;
  const usePostgres = requested === "postgres" || (!requested && !!databaseUrl);

  if (usePostgres) {
    if (!databaseUrl && !options.pool) {
      throw new Error("DATABASE_URL o UPI_DATABASE_URL es requerido para usar UPI_STORE=postgres.");
    }
    return new PostgresStore({
      connectionString: databaseUrl,
      pool: options.pool,
    });
  }

  return new JsonStore(options.storePath);
}
