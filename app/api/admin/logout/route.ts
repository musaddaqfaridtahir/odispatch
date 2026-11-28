import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME, isHttpsRequest } from "@/lib/admin-auth";

export async function POST(request: NextRequest) {
  const res = NextResponse.json(
    { ok: true },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );

  res.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: isHttpsRequest(request),
    path: "/",
    maxAge: 0,
  });

  return res;
}
