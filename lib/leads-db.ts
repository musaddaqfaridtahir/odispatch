import "server-only";
import { Pool } from "pg";

let pool: Pool | null = null;

function getPool(): Pool | null {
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

export type NewLeadRecord = {
  name: string;
  phone: string;
  email: string | null;
  company: string | null;
  mcNumber: string | null;
  equipmentType: string | null;
  reason: string | null;
  message: string | null;
  sourcePage: string;
};

export async function persistLeadToDatabase(lead: NewLeadRecord): Promise<{
  stored: boolean;
  leadId?: string;
  driver: "postgres" | "supabase-rest" | "none";
}> {
  const dbPool = getPool();
  if (dbPool) {
    const result = await dbPool.query<{ id: string }>(
      `INSERT INTO public.leads
        (name, phone, email, company, mc_number, equipment_type, reason, message, source_page, status)
       VALUES
        ($1, $2, $3, $4, $5, $6, $7, $8, $9, 'new')
       RETURNING id`,
      [
        lead.name,
        lead.phone,
        lead.email,
        lead.company,
        lead.mcNumber,
        lead.equipmentType,
        lead.reason,
        lead.message,
        lead.sourcePage,
      ]
    );
    return {
      stored: true,
      leadId: result.rows[0]?.id,
      driver: "postgres",
    };
  }

  // Optional Supabase service-role REST fallback if SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY are provided
  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (supabaseUrl && serviceKey) {
    const res = await fetch(
      `${supabaseUrl.replace(/\/+$/, "")}/rest/v1/leads`,
      {
        method: "POST",
        headers: {
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          name: lead.name,
          phone: lead.phone,
          email: lead.email,
          company: lead.company,
          mc_number: lead.mcNumber,
          equipment_type: lead.equipmentType,
          reason: lead.reason,
          message: lead.message,
          source_page: lead.sourcePage,
          status: "new",
        }),
      }
    );

    if (!res.ok) {
      throw new Error(`Supabase REST insert failed with status ${res.status}`);
    }

    const rows = (await res.json()) as { id?: string }[];
    return {
      stored: true,
      leadId: rows?.[0]?.id,
      driver: "supabase-rest",
    };
  }

  console.warn(
    "[odispatch/leads] DATABASE_URL and SUPABASE_SERVICE_ROLE_KEY are unset; lead not persisted to DB."
  );
  return { stored: false, driver: "none" };
}
