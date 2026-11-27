import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  escapeHtml,
  sanitizePlainText,
  stripMcPrefix,
} from "@/lib/security";
import { persistLeadToDatabase } from "@/lib/leads-db";

const phoneRegex = /^\+?[\d\s().-]{7,20}$/;

const leadSchema = z.object({
  name: z
    .string()
    .transform(sanitizePlainText)
    .refine((v) => v.length >= 2 && v.length <= 80, {
      message: "Name must be between 2 and 80 characters.",
    }),
  phone: z
    .string()
    .transform(sanitizePlainText)
    .refine(
      (v) => {
        if (!phoneRegex.test(v)) return false;
        const digits = v.replace(/\D/g, "");
        return digits.length >= 7 && digits.length <= 15;
      },
      {
        message: "Please enter a valid US or international phone number.",
      }
    ),
  email: z
    .string()
    .transform(sanitizePlainText)
    .refine(
      (v) => v === "" || z.string().email().safeParse(v).success,
      { message: "Please enter a valid email address." }
    )
    .optional()
    .default(""),
  company: z
    .string()
    .transform(sanitizePlainText)
    .refine((v) => v.length <= 120, {
      message: "Company name is too long.",
    })
    .optional()
    .default(""),
  mcNumber: z
    .string()
    .transform((v) => stripMcPrefix(sanitizePlainText(v)))
    .refine((v) => v === "" || /^\d{1,8}$/.test(v), {
      message: "MC number must contain 1–8 digits (e.g. 123456).",
    })
    .optional()
    .default(""),
  equipmentType: z
    .string()
    .transform(sanitizePlainText)
    .refine((v) => v.length <= 60, {
      message: "Equipment type value is too long.",
    })
    .optional()
    .default(""),
  reason: z
    .string()
    .transform(sanitizePlainText)
    .refine((v) => v.length <= 100)
    .optional()
    .default(""),
  message: z
    .string()
    .transform(sanitizePlainText)
    .refine((v) => v.length <= 2000, {
      message: "Message must be under 2000 characters.",
    })
    .optional()
    .default(""),
  sourcePage: z
    .string()
    .transform(sanitizePlainText)
    .refine((v) => v.length <= 150)
    .optional()
    .default("/"),
  turnstileToken: z.string().trim().optional().default(""),
});

async function verifyTurnstileToken({
  token,
  ip,
}: {
  token: string;
  ip: string;
}): Promise<{ valid: boolean; error?: string; status?: number }> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();

  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      return {
        valid: false,
        status: 503,
        error:
          "Bot verification is required in production. Configure TURNSTILE_SECRET_KEY.",
      };
    }
    console.warn(
      "[odispatch/leads] TURNSTILE_SECRET_KEY is not set; allowing submission in non-production dev mode."
    );
    return { valid: true };
  }

  if (!token) {
    return {
      valid: false,
      status: 400,
      error: "Please complete the human verification challenge.",
    };
  }

  try {
    const body = new URLSearchParams({
      secret,
      response: token,
      remoteip: ip,
    });

    const verifyRes = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      }
    );

    if (!verifyRes.ok) {
      return {
        valid: false,
        status: 502,
        error: "Unable to verify Turnstile challenge. Please retry.",
      };
    }

    const result = (await verifyRes.json()) as { success?: boolean };
    if (!result.success) {
      return {
        valid: false,
        status: 403,
        error: "Verification challenge failed. Please reload and try again.",
      };
    }

    return { valid: true };
  } catch {
    return {
      valid: false,
      status: 502,
      error: "Bot verification request failed. Please try again.",
    };
  }
}

async function sendResendNotification(lead: {
  referenceId: string;
  name: string;
  phone: string;
  email: string;
  company: string;
  mcNumber: string;
  equipmentType: string;
  reason: string;
  message: string;
  sourcePage: string;
}) {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const notifyTo =
    process.env.LEAD_NOTIFICATION_EMAIL?.trim() || "info@odispatch.us";

  if (!resendKey) {
    return { sent: false, reason: "RESEND_API_KEY not configured" };
  }

  // Strip CR/LF strictly from header-bound subject
  const safeSubject = sanitizePlainText(
    `New Dispatch Lead [${lead.referenceId}] - ${lead.name}`
  );

  const rows = [
    ["Reference", lead.referenceId],
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Email", lead.email || "—"],
    ["Company", lead.company || "—"],
    ["MC Number", lead.mcNumber || "—"],
    ["Equipment", lead.equipmentType || "—"],
    ["Reason", lead.reason || "—"],
    ["Source Page", lead.sourcePage],
    ["Message", lead.message || "—"],
  ];

  const html = `
    <h2>New odispatch Lead</h2>
    <table cellpadding="6" cellspacing="0" border="1" style="border-collapse:collapse;font-family:sans-serif;font-size:14px;">
      ${rows
        .map(
          ([label, val]) =>
            `<tr><th align="left">${escapeHtml(label)}</th><td>${escapeHtml(val)}</td></tr>`
        )
        .join("")}
    </table>
  `;

  const text = rows.map(([label, val]) => `${label}: ${val}`).join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "odispatch Alerts <onboarding@odispatch.us>",
      to: [notifyTo],
      subject: safeSubject,
      text,
      html,
    }),
  });

  return { sent: res.ok };
}

export async function POST(request: NextRequest) {
  let rawBody: Record<string, unknown>;
  try {
    rawBody = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // 1. Silent Honeypot Trap: bots filling website_url receive HTTP 200 with zero DB/email side effects
  if (
    typeof rawBody?.website_url === "string" &&
    rawBody.website_url.trim().length > 0
  ) {
    return NextResponse.json(
      {
        ok: true,
        referenceId: "OD-000000",
        status: "received",
        message: "Request received.",
      },
      { status: 200 }
    );
  }

  // 2. Strict IP Rate Limit: max 3 submissions per hour per IP
  const clientIp = getClientIp(request);
  const limit = checkRateLimit({
    namespace: "leads-submit",
    ip: clientIp,
    maxRequests: 3,
    windowMs: 3_600_000,
  });

  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        errorCode: "RATE_LIMITED",
        error:
          "Too many form submissions from this IP address (limit 3 per hour). Please call +1 (512) 412-3340 directly.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      }
    );
  }

  // 3. Strict Zod Validation & XSS/Header Sanitization
  const parsed = leadSchema.safeParse({
    name: rawBody?.name ?? "",
    phone: rawBody?.phone ?? "",
    email: rawBody?.email ?? "",
    company: rawBody?.company ?? "",
    mcNumber: rawBody?.mcNumber ?? "",
    equipmentType: rawBody?.equipmentType ?? "",
    reason: rawBody?.reason ?? "",
    message: rawBody?.message ?? "",
    sourcePage: rawBody?.sourcePage ?? rawBody?.source ?? "/",
    turnstileToken: rawBody?.turnstileToken ?? "",
  });

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        errorCode: "VALIDATION_ERROR",
        error:
          parsed.error.issues[0]?.message ||
          "Please check the required fields and try again.",
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // 4. Cloudflare Turnstile Bot Check
  const turnstileCheck = await verifyTurnstileToken({
    token: data.turnstileToken,
    ip: clientIp,
  });

  if (!turnstileCheck.valid) {
    return NextResponse.json(
      {
        ok: false,
        errorCode: "BOT_CHECK_FAILED",
        error: turnstileCheck.error || "Human verification failed.",
      },
      { status: turnstileCheck.status || 403 }
    );
  }

  const referenceId = `OD-${Date.now().toString().slice(-6)}`;

  // 5. Server-side DB Insert (PostgreSQL / Supabase Service Role)
  let dbLeadId: string | undefined;
  try {
    const dbResult = await persistLeadToDatabase({
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      company: data.company || null,
      mcNumber: data.mcNumber || null,
      equipmentType: data.equipmentType || null,
      reason: data.reason || null,
      message: data.message || null,
      sourcePage: data.sourcePage || "/",
    });
    dbLeadId = dbResult.leadId;
  } catch (err) {
    console.error("[odispatch/leads] Database persistence error:", err);
  }

  // 6. Email Notification via Resend
  await sendResendNotification({
    referenceId,
    name: data.name,
    phone: data.phone,
    email: data.email,
    company: data.company,
    mcNumber: data.mcNumber,
    equipmentType: data.equipmentType,
    reason: data.reason,
    message: data.message,
    sourcePage: data.sourcePage || "/",
  }).catch((err) => {
    console.error("[odispatch/leads] Email alert error:", err);
  });

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      leadId: dbLeadId,
      status: "new",
      message:
        "Request received. An odispatch specialist will call you shortly, or reach us 24/7 at +1 (512) 412-3340.",
      submittedAt: new Date().toISOString(),
    },
    { status: 201 }
  );
}
