import "server-only";
import { Pool } from "pg";

let pool: Pool | null = null;

export function getDbPool(): Pool | null {
  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) return null;

  if (!pool) {
    const isLocal =
      connectionString.includes("localhost") ||
      connectionString.includes("127.0.0.1");

    pool = new Pool({
      connectionString,
      max: 5,
      idleTimeoutMillis: 30_000,
      ssl: isLocal ? undefined : { rejectUnauthorized: false },
    });
  }
  return pool;
}

export function getSupabaseRestConfig(): {
  url: string;
  serviceKey: string;
} | null {
  const url = process.env.SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceKey) return null;
  return {
    url: url.replace(/\/+$/, ""),
    serviceKey,
  };
}

export function getDbDriverStatus(): {
  configured: boolean;
  driver: "postgres" | "supabase-rest" | "none";
} {
  if (process.env.DATABASE_URL?.trim()) {
    return { configured: true, driver: "postgres" };
  }
  if (getSupabaseRestConfig()) {
    return { configured: true, driver: "supabase-rest" };
  }
  return { configured: false, driver: "none" };
}
