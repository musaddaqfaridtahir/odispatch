import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { hasPathTraversal, stripMcPrefix } from "@/lib/security";

const querySchema = z
  .object({
    type: z.enum(["usdot", "mc", "name"]),
    q: z.string().trim().min(1, "Enter a search query.").max(100),
    details: z.enum(["0", "1"]).optional(),
  })
  .superRefine((val, ctx) => {
    if (hasPathTraversal(val.q)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Invalid characters in search query.",
      });
      return;
    }

    if (val.type === "usdot") {
      if (!/^\d{1,8}$/.test(val.q)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "USDOT number must contain 1–8 digits only.",
        });
      }
    } else if (val.type === "mc") {
      const normalizedMc = stripMcPrefix(val.q);
      if (!/^\d{1,8}$/.test(normalizedMc)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "MC docket number must contain 1–8 digits (e.g. MC-449102).",
        });
      }
    } else if (!/^[a-zA-Z0-9\s.&'-]{2,60}$/.test(val.q)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          "Company name must be 2–60 characters using letters, numbers, spaces, and basic punctuation only.",
      });
    }
  });

export type NormalizedCarrier = {
  dotNumber: string;
  legalName: string;
  dbaName: string | null;
  allowToOperate: string;
  outOfService: string;
  outOfServiceDate: string | null;
  phyStreet: string;
  phyCity: string;
  phyState: string;
  phyZip: string;
  telephone: string;
  totalDrivers: number | null;
  totalPowerUnits: number | null;
  carrierOperation: string;
  safetyRating: string;
};

const FMCSA_BASE = "https://mobile.fmcsa.dot.gov/qc/services";

function str(val: unknown): string {
  if (val === null || val === undefined) return "";
  return String(val).trim();
}

function numOrNull(val: unknown): number | null {
  if (val === null || val === undefined || val === "") return null;
  const n = Number(val);
  return Number.isFinite(n) ? n : null;
}

function normalizeCarrierRecord(raw: Record<string, unknown>): NormalizedCarrier {
  const carrier =
    raw.carrier && typeof raw.carrier === "object"
      ? (raw.carrier as Record<string, unknown>)
      : raw;

  const operation = carrier.carrierOperation as
    | Record<string, unknown>
    | string
    | undefined;
  const operationDesc =
    typeof operation === "object" && operation !== null
      ? str(operation.carrierOperationDesc || operation.carrierOperationCode)
      : str(operation);

  return {
    dotNumber: str(carrier.dotNumber),
    legalName: str(carrier.legalName) || "Unknown Carrier",
    dbaName: str(carrier.dbaName) || null,
    allowToOperate: str(
      carrier.allowedToOperate || carrier.allowToOperate || "N"
    ),
    outOfService: str(carrier.outOfService || "N"),
    outOfServiceDate: str(carrier.oosDate || carrier.outOfServiceDate) || null,
    phyStreet: str(carrier.phyStreet),
    phyCity: str(carrier.phyCity),
    phyState: str(carrier.phyState),
    phyZip: str(carrier.phyZipcode || carrier.phyZip),
    telephone: str(carrier.telephone),
    totalDrivers: numOrNull(carrier.totalDrivers),
    totalPowerUnits: numOrNull(carrier.totalPowerUnits),
    carrierOperation: operationDesc || "Interstate / Intrastate",
    safetyRating: str(carrier.safetyRating) || "None / Unrated",
  };
}

export async function GET(request: NextRequest) {
  const clientIp = getClientIp(request);
  const limit = checkRateLimit({
    namespace: "fmcsa-lookup",
    ip: clientIp,
    maxRequests: 20,
    windowMs: 60_000,
  });

  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        errorCode: "RATE_LIMITED",
        error:
          "Rate limit exceeded (max 20 lookups per minute). Please wait before searching again.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      }
    );
  }

  const parsed = querySchema.safeParse({
    type: request.nextUrl.searchParams.get("type") ?? "",
    q: request.nextUrl.searchParams.get("q") ?? "",
    details: request.nextUrl.searchParams.get("details") ?? undefined,
  });

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        errorCode: "INVALID_QUERY",
        error: parsed.error.issues[0]?.message || "Invalid lookup parameters.",
      },
      { status: 400 }
    );
  }

  const webKey = process.env.FMCSA_WEB_KEY?.trim();
  if (!webKey) {
    return NextResponse.json(
      {
        ok: false,
        errorCode: "MISSING_API_KEY",
        error:
          "FMCSA_WEB_KEY is not configured in the server environment. Add FMCSA_WEB_KEY to .env.local to enable live FMCSA QCMobile lookups.",
      },
      { status: 503 }
    );
  }

  const { type, q, details } = parsed.data;

  let endpoint = "";
  if (type === "usdot") {
    endpoint = `${FMCSA_BASE}/carriers/${encodeURIComponent(q)}?webKey=${encodeURIComponent(webKey)}`;
  } else if (type === "mc") {
    const mcDigits = stripMcPrefix(q);
    endpoint = `${FMCSA_BASE}/carriers/docket-number/${encodeURIComponent(mcDigits)}?webKey=${encodeURIComponent(webKey)}`;
  } else {
    endpoint = `${FMCSA_BASE}/carriers/name/${encodeURIComponent(q)}?start=0&size=20&webKey=${encodeURIComponent(webKey)}`;
  }

  try {
    const res = await fetch(endpoint, {
      headers: { Accept: "application/json" },
      next: { revalidate: 3600 },
    });

    if (res.status === 404) {
      return NextResponse.json({
        ok: true,
        type,
        query: q,
        carriers: [],
      });
    }

    if (!res.ok) {
      return NextResponse.json(
        {
          ok: false,
          errorCode: "UPSTREAM_ERROR",
          error: `FMCSA QCMobile returned status ${res.status}. Verify your FMCSA_WEB_KEY or try again shortly.`,
        },
        { status: 502 }
      );
    }

    const json = (await res.json()) as {
      content?: Record<string, unknown> | Record<string, unknown>[];
    };

    const rawContent = json?.content;
    const rawList: Record<string, unknown>[] = Array.isArray(rawContent)
      ? rawContent
      : rawContent && typeof rawContent === "object"
        ? [rawContent]
        : [];

    const carriers = rawList
      .map(normalizeCarrierRecord)
      .filter((c) => c.dotNumber || c.legalName !== "Unknown Carrier");

    let authority: unknown = null;
    let basics: unknown = null;

    if (type === "usdot" && details === "1" && /^\d{1,8}$/.test(carriers[0]?.dotNumber || "")) {
      const dot = carriers[0].dotNumber;
      const [authRes, basicsRes] = await Promise.allSettled([
        fetch(
          `${FMCSA_BASE}/carriers/${encodeURIComponent(dot)}/authority?webKey=${encodeURIComponent(webKey)}`,
          { headers: { Accept: "application/json" }, next: { revalidate: 3600 } }
        ),
        fetch(
          `${FMCSA_BASE}/carriers/${encodeURIComponent(dot)}/basics?webKey=${encodeURIComponent(webKey)}`,
          { headers: { Accept: "application/json" }, next: { revalidate: 3600 } }
        ),
      ]);

      if (authRes.status === "fulfilled" && authRes.value.ok) {
        const authJson = (await authRes.value.json()) as { content?: unknown };
        authority = authJson?.content ?? null;
      }
      if (basicsRes.status === "fulfilled" && basicsRes.value.ok) {
        const basicsJson = (await basicsRes.value.json()) as { content?: unknown };
        basics = basicsJson?.content ?? null;
      }
    }

    return NextResponse.json({
      ok: true,
      type,
      query: q,
      carriers,
      authority,
      basics,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        errorCode: "NETWORK_ERROR",
        error: "Unable to reach FMCSA QCMobile right now. Please try again shortly.",
      },
      { status: 502 }
    );
  }
}
