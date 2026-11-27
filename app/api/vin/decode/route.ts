import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { hasPathTraversal } from "@/lib/security";

const vinSchema = z
  .string()
  .trim()
  .refine((val) => !hasPathTraversal(val), {
    message: "Invalid characters in VIN.",
  })
  .refine((val) => /^[A-HJ-NPR-Z0-9]{17}$/i.test(val), {
    message:
      "VIN must be 17 valid characters (letters I, O, and Q are excluded).",
  })
  .transform((val) => val.toUpperCase());

export async function GET(request: NextRequest) {
  const clientIp = getClientIp(request);
  const limit = checkRateLimit({
    namespace: "vin-decode",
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
          "Rate limit exceeded (max 20 VIN lookups per minute). Please wait before retrying.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      }
    );
  }

  const rawVin = request.nextUrl.searchParams.get("vin") ?? "";
  const parsed = vinSchema.safeParse(rawVin);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        errorCode: "INVALID_VIN",
        error: parsed.error.issues[0]?.message || "Invalid 17-character VIN.",
      },
      { status: 400 }
    );
  }

  const vin = parsed.data;
  const endpoint = `https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/${encodeURIComponent(vin)}?format=json`;

  try {
    const res = await fetch(endpoint, {
      headers: { Accept: "application/json" },
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          ok: false,
          errorCode: "NHTSA_UPSTREAM_ERROR",
          error: `NHTSA vPIC service returned status ${res.status}.`,
        },
        { status: 502 }
      );
    }

    const payload = (await res.json()) as {
      Results?: Record<string, string>[];
    };
    const row = payload?.Results?.[0];

    if (!row) {
      return NextResponse.json(
        {
          ok: false,
          errorCode: "NOT_FOUND",
          error: "No vehicle decoding details returned for this VIN.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      ok: true,
      data: {
        vin,
        make: row.Make || "Not specified",
        model: row.Model || "Not specified",
        modelYear: row.ModelYear || "Not specified",
        bodyClass: row.BodyClass || row.VehicleType || "Commercial Vehicle",
        gvwr: row.GVWR || "Not specified",
        engineCylinders: row.EngineCylinders || "Not specified",
        fuelType: row.FuelTypePrimary || "Not specified",
        plantCountry: row.PlantCountry || "Not specified",
        manufacturer: row.Manufacturer || "Not specified",
        vehicleType: row.VehicleType || "Not specified",
        errorCode: row.ErrorCode || "0",
        errorText: row.ErrorText || "",
      },
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        errorCode: "NETWORK_ERROR",
        error: "Unable to connect to the NHTSA vPIC decoder right now.",
      },
      { status: 502 }
    );
  }
}
