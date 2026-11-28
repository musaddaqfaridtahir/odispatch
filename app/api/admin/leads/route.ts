import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";
import {
  LEAD_STATUSES,
  listLeadsFromDatabase,
  updateLeadStatusInDatabase,
} from "@/lib/leads-db";

const NO_STORE = { "Cache-Control": "no-store" };

const patchSchema = z.object({
  id: z.string().uuid("Invalid lead ID."),
  status: z.enum(LEAD_STATUSES),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401, headers: NO_STORE }
    );
  }

  try {
    const result = await listLeadsFromDatabase(100);
    return NextResponse.json(
      { ok: true, leads: result.leads, driver: result.driver },
      { status: 200, headers: NO_STORE }
    );
  } catch (err) {
    console.error("[odispatch/admin/leads] Failed to fetch leads:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to load leads from database." },
      { status: 500, headers: NO_STORE }
    );
  }
}

export async function PATCH(request: NextRequest) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401, headers: NO_STORE }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400, headers: NO_STORE }
    );
  }

  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message || "Invalid lead update.",
      },
      { status: 400, headers: NO_STORE }
    );
  }

  try {
    const res = await updateLeadStatusInDatabase(
      parsed.data.id,
      parsed.data.status
    );
    if (!res.updated) {
      return NextResponse.json(
        { ok: false, error: "Lead record not found." },
        { status: 404, headers: NO_STORE }
      );
    }
    return NextResponse.json({ ok: true }, { status: 200, headers: NO_STORE });
  } catch (err) {
    console.error("[odispatch/admin/leads] Update error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to update lead status." },
      { status: 500, headers: NO_STORE }
    );
  }
}
