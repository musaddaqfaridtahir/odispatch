import "server-only";
import { getDbPool, getSupabaseRestConfig } from "@/lib/db";
import { LEAD_STATUSES, type LeadStatus } from "@/lib/cms-schema";

export { LEAD_STATUSES, type LeadStatus };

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

export type StoredLeadRow = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  company: string | null;
  mc_number: string | null;
  equipment_type: string | null;
  reason: string | null;
  message: string | null;
  source_page: string;
  status: LeadStatus;
  created_at: string;
};

export async function persistLeadToDatabase(lead: NewLeadRecord): Promise<{
  stored: boolean;
  leadId?: string;
  driver: "postgres" | "supabase-rest" | "none";
}> {
  const dbPool = getDbPool();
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

  const supabase = getSupabaseRestConfig();
  if (supabase) {
    const res = await fetch(`${supabase.url}/rest/v1/leads`, {
      method: "POST",
      headers: {
        apikey: supabase.serviceKey,
        Authorization: `Bearer ${supabase.serviceKey}`,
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
    });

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

export async function listLeadsFromDatabase(limit = 50): Promise<{
  leads: StoredLeadRow[];
  driver: "postgres" | "supabase-rest" | "none";
}> {
  const safeLimit = Math.max(1, Math.min(200, limit));
  const dbPool = getDbPool();
  if (dbPool) {
    const res = await dbPool.query<StoredLeadRow>(
      `SELECT id, name, phone, email, company, mc_number, equipment_type, reason, message, source_page, status, created_at::text
       FROM public.leads
       ORDER BY created_at DESC
       LIMIT $1`,
      [safeLimit]
    );
    return { leads: res.rows, driver: "postgres" };
  }

  const supabase = getSupabaseRestConfig();
  if (supabase) {
    const res = await fetch(
      `${supabase.url}/rest/v1/leads?select=id,name,phone,email,company,mc_number,equipment_type,reason,message,source_page,status,created_at&order=created_at.desc&limit=${safeLimit}`,
      {
        headers: {
          apikey: supabase.serviceKey,
          Authorization: `Bearer ${supabase.serviceKey}`,
          Accept: "application/json",
        },
        cache: "no-store",
      }
    );
    if (!res.ok) {
      throw new Error(`Supabase REST leads fetch failed (${res.status})`);
    }
    const rows = (await res.json()) as StoredLeadRow[];
    return { leads: Array.isArray(rows) ? rows : [], driver: "supabase-rest" };
  }

  return { leads: [], driver: "none" };
}

export async function updateLeadStatusInDatabase(
  id: string,
  status: LeadStatus
): Promise<{ updated: boolean }> {
  const dbPool = getDbPool();
  if (dbPool) {
    const res = await dbPool.query(
      `UPDATE public.leads SET status = $1 WHERE id = $2`,
      [status, id]
    );
    return { updated: (res.rowCount ?? 0) > 0 };
  }

  const supabase = getSupabaseRestConfig();
  if (supabase) {
    const res = await fetch(
      `${supabase.url}/rest/v1/leads?id=eq.${encodeURIComponent(id)}`,
      {
        method: "PATCH",
        headers: {
          apikey: supabase.serviceKey,
          Authorization: `Bearer ${supabase.serviceKey}`,
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
        body: JSON.stringify({ status }),
      }
    );
    if (!res.ok) {
      throw new Error(`Supabase REST lead update failed (${res.status})`);
    }
    const rows = (await res.json()) as unknown[];
    return { updated: Array.isArray(rows) && rows.length > 0 };
  }

  throw new Error("Database not configured.");
}
