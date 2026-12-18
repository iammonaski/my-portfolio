import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

let sql: NeonQueryFunction<false, false> | null = null;
let schemaPromise: Promise<void> | null = null;

export function getSql(): NeonQueryFunction<false, false> {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  if (!sql) sql = neon(url);
  return sql;
}

export async function ensureSchema(): Promise<void> {
  if (!schemaPromise) {
    schemaPromise = (async () => {
      const db = getSql();
      await db`
        CREATE TABLE IF NOT EXISTS analytics_events (
          id BIGSERIAL PRIMARY KEY,
          type TEXT NOT NULL,
          name TEXT,
          path TEXT NOT NULL,
          referrer TEXT,
          referrer_host TEXT,
          country TEXT,
          region TEXT,
          city TEXT,
          device TEXT,
          browser TEXT,
          os TEXT,
          visitor_hash TEXT NOT NULL,
          session_id TEXT,
          meta JSONB,
          created_at TIMESTAMPTZ NOT NULL DEFAULT now()
        )
      `;
      await db`
        CREATE INDEX IF NOT EXISTS analytics_events_created_at_idx
        ON analytics_events (created_at DESC)
      `;
      await db`
        CREATE INDEX IF NOT EXISTS analytics_events_type_created_at_idx
        ON analytics_events (type, created_at DESC)
      `;
      await db`
        CREATE INDEX IF NOT EXISTS analytics_events_path_idx
        ON analytics_events (path)
      `;
    })().catch((error: unknown) => {
      // Allow a later request to retry if the database was unreachable.
      schemaPromise = null;
      throw error;
    });
  }
  return schemaPromise;
}
