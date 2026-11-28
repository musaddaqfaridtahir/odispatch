import "server-only";
import { unstable_cache, revalidatePath, revalidateTag } from "next/cache";
import { getDbDriverStatus, getDbPool, getSupabaseRestConfig } from "@/lib/db";
import {
  DEFAULT_CMS_CONFIG,
  mergeCmsWithDefaults,
  normalizeAndValidateCms,
  type SiteCmsConfig,
} from "@/lib/cms-schema";

const CMS_ROW_ID = "default";

async function fetchCmsFromDbUncached(): Promise<{
  config: SiteCmsConfig;
  updatedAt: string | null;
  updatedBy: string | null;
}> {
  try {
    const pool = getDbPool();
    if (pool) {
      const res = await pool.query<{
        config: unknown;
        updated_at: string;
        updated_by: string | null;
      }>(
        `SELECT config, updated_at::text, updated_by
         FROM public.site_cms
         WHERE id = $1
         LIMIT 1`,
        [CMS_ROW_ID]
      );
      if (res.rows[0]?.config) {
        return {
          config: mergeCmsWithDefaults(res.rows[0].config),
          updatedAt: res.rows[0].updated_at ?? null,
          updatedBy: res.rows[0].updated_by ?? null,
        };
      }
      return { config: DEFAULT_CMS_CONFIG, updatedAt: null, updatedBy: null };
    }

    const supabase = getSupabaseRestConfig();
    if (supabase) {
      const res = await fetch(
        `${supabase.url}/rest/v1/site_cms?id=eq.${CMS_ROW_ID}&select=config,updated_at,updated_by&limit=1`,
        {
          headers: {
            apikey: supabase.serviceKey,
            Authorization: `Bearer ${supabase.serviceKey}`,
            Accept: "application/json",
          },
          cache: "no-store",
        }
      );
      if (res.ok) {
        const rows = (await res.json()) as {
          config?: unknown;
          updated_at?: string;
          updated_by?: string | null;
        }[];
        if (rows?.[0]?.config) {
          return {
            config: mergeCmsWithDefaults(rows[0].config),
            updatedAt: rows[0].updated_at ?? null,
            updatedBy: rows[0].updated_by ?? null,
          };
        }
      }
    }
  } catch (err) {
    console.warn(
      "[odispatch/cms] Using static default CMS config (DB unavailable or table missing):",
      err instanceof Error ? err.message : "unknown error"
    );
  }

  return { config: DEFAULT_CMS_CONFIG, updatedAt: null, updatedBy: null };
}

const getCachedCms = unstable_cache(
  async () => fetchCmsFromDbUncached(),
  ["odispatch-site-cms-v1"],
  { revalidate: 30, tags: ["site-cms"] }
);

export async function getSiteCmsConfig(): Promise<SiteCmsConfig> {
  const { config } = await getCachedCms();
  return config;
}

export async function getAdminCmsState(): Promise<{
  config: SiteCmsConfig;
  updatedAt: string | null;
  updatedBy: string | null;
  dbConfigured: boolean;
  dbDriver: "postgres" | "supabase-rest" | "none";
}> {
  const dbStatus = getDbDriverStatus();
  const data = await fetchCmsFromDbUncached();
  return {
    config: data.config,
    updatedAt: data.updatedAt,
    updatedBy: data.updatedBy,
    dbConfigured: dbStatus.configured,
    dbDriver: dbStatus.driver,
  };
}

export async function saveSiteCmsConfig(
  rawInput: unknown,
  updatedBy: string
): Promise<
  | { ok: true; config: SiteCmsConfig; updatedAt: string }
  | { ok: false; status: number; error: string }
> {
  const dbStatus = getDbDriverStatus();
  if (!dbStatus.configured) {
    return {
      ok: false,
      status: 503,
      error:
        "DATABASE_URL is not configured yet. Add DATABASE_URL and run supabase/schema.sql to persist CMS updates.",
    };
  }

  const validated = normalizeAndValidateCms(rawInput);
  if (!validated.success) {
    return { ok: false, status: 400, error: validated.error };
  }

  const nowIso = new Date().toISOString();
  const pool = getDbPool();
  if (pool) {
    await pool.query(
      `INSERT INTO public.site_cms (id, config, updated_by, updated_at)
       VALUES ($1, $2::jsonb, $3, NOW())
       ON CONFLICT (id)
       DO UPDATE SET config = EXCLUDED.config, updated_by = EXCLUDED.updated_by, updated_at = NOW()`,
      [CMS_ROW_ID, JSON.stringify(validated.data), updatedBy]
    );
  } else {
    const supabase = getSupabaseRestConfig();
    if (!supabase) {
      return { ok: false, status: 503, error: "Database driver unavailable." };
    }
    const res = await fetch(
      `${supabase.url}/rest/v1/site_cms?on_conflict=id`,
      {
        method: "POST",
        headers: {
          apikey: supabase.serviceKey,
          Authorization: `Bearer ${supabase.serviceKey}`,
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates,return=minimal",
        },
        body: JSON.stringify({
          id: CMS_ROW_ID,
          config: validated.data,
          updated_by: updatedBy,
          updated_at: nowIso,
        }),
      }
    );
    if (!res.ok) {
      return {
        ok: false,
        status: 502,
        error: `Failed to save CMS config to Supabase (${res.status}). Verify supabase/schema.sql has been applied.`,
      };
    }
  }

  revalidateTag("site-cms", { expire: 0 });
  revalidatePath("/", "layout");

  return { ok: true, config: validated.data, updatedAt: nowIso };
}
