import "server-only";

import { attachDatabasePool } from "@vercel/functions";
import { Pool } from "pg";

declare global {
  var rajgharanaPostgresPool: Pool | undefined;
}

export function getDatabasePool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured");
  }

  if (!globalThis.rajgharanaPostgresPool) {
    globalThis.rajgharanaPostgresPool = new Pool({
      connectionString,
      max: 5,
      connectionTimeoutMillis: 5000,
      idleTimeoutMillis: 30000,
    });
    attachDatabasePool(globalThis.rajgharanaPostgresPool);
  }

  return globalThis.rajgharanaPostgresPool;
}
