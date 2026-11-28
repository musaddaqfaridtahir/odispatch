import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { getAdminCmsState, saveSiteCmsConfig } from "@/lib/cms-db";
import { DEFAULT_CMS_CONFIG } from "@/lib/cms-schema";

const NO_STORE = { "Cache-Control": "no-store" };

export async function GET() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401, headers: NO_STORE }
    );
  }

  const state = await getAdminCmsState();
  return NextResponse.json(
    {
      ok: true,
      ...state,
    },
    { status: 200, headers: NO_STORE }
  );
}

export async function PUT(request: NextRequest) {
  const session = await getAdminSession();
  if (!session.authenticated || !session.username) {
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

  const saved = await saveSiteCmsConfig(body, session.username);
  if (!saved.ok) {
    return NextResponse.json(
      { ok: false, error: saved.error },
      { status: saved.status, headers: NO_STORE }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      config: saved.config,
      updatedAt: saved.updatedAt,
      updatedBy: session.username,
    },
    { status: 200, headers: NO_STORE }
  );
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session.authenticated || !session.username) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401, headers: NO_STORE }
    );
  }

  let body: { action?: string } | null = null;
  try {
    body = (await request.json()) as { action?: string };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400, headers: NO_STORE }
    );
  }

  if (body?.action !== "reset") {
    return NextResponse.json(
      { ok: false, error: "Unsupported CMS action." },
      { status: 400, headers: NO_STORE }
    );
  }

  const saved = await saveSiteCmsConfig(DEFAULT_CMS_CONFIG, session.username);
  if (!saved.ok) {
    return NextResponse.json(
      { ok: false, error: saved.error },
      { status: saved.status, headers: NO_STORE }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      config: saved.config,
      updatedAt: saved.updatedAt,
      updatedBy: session.username,
    },
    { status: 200, headers: NO_STORE }
  );
}
