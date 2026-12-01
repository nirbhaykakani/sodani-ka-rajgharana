import "server-only";

import { attachDatabasePool } from "@vercel/functions";
import { Pool } from "pg";

declare global {
  var rajgharanaPostgresPool: Pool | undefined;
}

export function getDatabasePool() {
  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured");
  }

  let databaseUrl: URL;
  try {
    databaseUrl = new URL(connectionString);
  } catch {
    throw new Error("DATABASE_URL is invalid");
  }

  if (
    databaseUrl.protocol !== "postgresql:"
    && databaseUrl.protocol !== "postgres:"
  ) {
    throw new Error("DATABASE_URL must be a PostgreSQL connection string");
  }

  if (
    !databaseUrl.hostname
    || ["base", "host", "example.com"].includes(databaseUrl.hostname)
  ) {
    throw new Error("DATABASE_URL contains an invalid database host");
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
