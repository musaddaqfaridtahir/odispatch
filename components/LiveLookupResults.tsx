"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Loader2,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Truck,
  MapPin,
  Phone,
  ShieldCheck,
  Search,
} from "lucide-react";

export type LookupKind = "vin" | "usdot" | "mc" | "name";

export type CarrierRecord = {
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

export type VinDecodedRecord = {
  vin: string;
  make: string;
  model: string;
  modelYear: string;
  bodyClass: string;
  gvwr: string;
  engineCylinders: string;
  fuelType: string;
  plantCountry: string;
  manufacturer: string;
  vehicleType: string;
  errorCode: string;
  errorText: string;
};

type LookupState = {
  resolvedKey: string;
  error: string | null;
  errorCode: string | null;
  carriers: CarrierRecord[] | null;
  vinData: VinDecodedRecord | null;
};

export function LiveLookupResults({
  type,
  query,
  compact = false,
  onClose,
}: {
  type: LookupKind;
  query: string;
  compact?: boolean;
  onClose?: () => void;
}) {
  const trimmed = query.trim();
  const requestKey = `${type}:${trimmed}`;

  const [state, setState] = useState<LookupState>({
    resolvedKey: "",
    error: null,
    errorCode: null,
    carriers: null,
    vinData: null,
  });

  useEffect(() => {
    if (!trimmed) return;
    const controller = new AbortController();

    async function fetchResults() {
      try {
        if (type === "vin") {
          const res = await fetch(
            `/api/vin/decode/?vin=${encodeURIComponent(trimmed)}`,
            { signal: controller.signal }
          );
          const json = await res.json();
          if (controller.signal.aborted) return;
          if (!res.ok || !json.ok) {
            setState({
              resolvedKey: requestKey,
              errorCode: json.errorCode || null,
              error: json.error || "Unable to decode VIN.",
              carriers: null,
              vinData: null,
            });
            return;
          }
          setState({
            resolvedKey: requestKey,
            errorCode: null,
            error: null,
            carriers: null,
            vinData: json.data,
          });
        } else {
          const detailsParam = type === "usdot" ? "&details=1" : "";
          const res = await fetch(
            `/api/fmcsa/lookup/?type=${encodeURIComponent(type)}&q=${encodeURIComponent(trimmed)}${detailsParam}`,
            { signal: controller.signal }
          );
          const json = await res.json();
          if (controller.signal.aborted) return;
          if (!res.ok || !json.ok) {
            setState({
              resolvedKey: requestKey,
              errorCode: json.errorCode || null,
              error: json.error || "Unable to query FMCSA records.",
              carriers: null,
              vinData: null,
            });
            return;
          }
          setState({
            resolvedKey: requestKey,
            errorCode: null,
            error: null,
            carriers: Array.isArray(json.carriers) ? json.carriers : [],
            vinData: null,
          });
        }
      } catch (err) {
        if (controller.signal.aborted) return;
        setState({
          resolvedKey: requestKey,
          errorCode: "NETWORK_ERROR",
          error: err instanceof Error ? err.message : "Lookup request failed.",
          carriers: null,
          vinData: null,
        });
      }
    }

    fetchResults();
    return () => controller.abort();
  }, [type, trimmed, requestKey]);

  if (!trimmed) return null;

  const loading = state.resolvedKey !== requestKey;
  const { error, errorCode, carriers, vinData } = state;

  return (
    <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
        <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
          <Search className="h-4 w-4 text-[#0772B8]" />
          <span>
            Live {type === "vin" ? "NHTSA VIN" : "FMCSA QCMobile"} Results for{" "}
            <span className="font-mono text-[#0772B8]">
              &ldquo;{trimmed}&rdquo;
            </span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          {compact && (
            <Link
              href={
                type === "vin"
                  ? `/vin/?q=${encodeURIComponent(trimmed)}`
                  : `/lookup/?type=${encodeURIComponent(type)}&q=${encodeURIComponent(trimmed)}`
              }
              className="text-xs font-semibold text-[#0772B8] hover:text-[#B45309] hover:underline"
            >
              Open full lookup view →
            </Link>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="text-xs font-semibold text-[#64748B] hover:text-[#0F172A]"
            >
              Close
            </button>
          )}
        </div>
      </div>

      {loading && (
        <div className="py-10 flex flex-col items-center justify-center gap-2 text-sm text-[#475569]">
          <Loader2 className="h-6 w-6 animate-spin text-[#0772B8]" />
          <span>
            Querying live {type === "vin" ? "NHTSA vPIC" : "FMCSA QCMobile"}{" "}
            records...
          </span>
        </div>
      )}

      {!loading && error && (
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-[#D97706] flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">
              {errorCode === "MISSING_API_KEY"
                ? "FMCSA API Key Not Configured"
                : "Lookup Notice"}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-amber-900">{error}</p>
          </div>
        </div>
      )}

      {!loading && vinData && (
        <div className="mt-5 rounded-xl bg-white border border-[#E2E8F0] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-semibold uppercase text-[#64748B]">
                NHTSA vPIC Decoded Vehicle
              </div>
              <div className="text-xl font-extrabold text-[#0F172A] mt-0.5">
                {vinData.modelYear} {vinData.make} {vinData.model}
              </div>
              <div className="text-xs font-mono text-[#475569] mt-0.5">
                VIN: {vinData.vin}
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-[#059669]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              NHTSA Verified
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs sm:text-sm">
            <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3">
              <div className="text-[#64748B]">Body Class / Type</div>
              <div className="font-semibold text-[#0F172A] mt-0.5">
                {vinData.bodyClass}
              </div>
            </div>
            <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3">
              <div className="text-[#64748B]">GVWR Class</div>
              <div className="font-semibold text-[#0F172A] mt-0.5">
                {vinData.gvwr}
              </div>
            </div>
            <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3">
              <div className="text-[#64748B]">Engine &amp; Fuel</div>
              <div className="font-semibold text-[#0F172A] mt-0.5">
                {vinData.engineCylinders} cyl · {vinData.fuelType}
              </div>
            </div>
            <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3">
              <div className="text-[#64748B]">Plant Country</div>
              <div className="font-semibold text-[#0F172A] mt-0.5">
                {vinData.plantCountry}
              </div>
            </div>
          </div>
        </div>
      )}

      {!loading && carriers !== null && carriers.length === 0 && (
        <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-white p-6 text-center text-sm text-[#475569]">
          No FMCSA carrier records matched &ldquo;{trimmed}&rdquo;. Double-check
          the USDOT, MC docket number, or legal spelling and try again.
        </div>
      )}

      {!loading && carriers && carriers.length > 0 && (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {carriers.map((c) => {
            const isAllowed =
              c.allowToOperate.toUpperCase() === "Y" ||
              c.allowToOperate.toUpperCase() === "YES";
            const isOos =
              c.outOfService.toUpperCase() === "Y" ||
              c.outOfService.toUpperCase() === "YES";

            return (
              <div
                key={`${c.dotNumber}-${c.legalName}`}
                className="rounded-xl bg-white border border-[#E2E8F0] p-5 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-[#0F172A] text-base">
                      {c.legalName}
                    </h3>
                    {c.dbaName && (
                      <p className="text-xs text-[#64748B]">
                        DBA: {c.dbaName}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {isOos ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-red-50 border border-red-200 px-2.5 py-0.5 text-[11px] font-bold text-red-700">
                        <XCircle className="h-3.5 w-3.5" />
                        Out of Service
                        {c.outOfServiceDate ? ` (${c.outOfServiceDate})` : ""}
                      </span>
                    ) : isAllowed ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-[#059669]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Allowed to Operate
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                        <AlertCircle className="h-3.5 w-3.5" />
                        Not Authorized ({c.allowToOperate})
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-[#334155] pt-1">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#0772B8]" />
                    <span>
                      USDOT: <strong>{c.dotNumber || "—"}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Truck className="h-3.5 w-3.5 text-[#0772B8]" />
                    <span>
                      Units: <strong>{c.totalPowerUnits ?? "—"}</strong> ·
                      Drivers: <strong>{c.totalDrivers ?? "—"}</strong>
                    </span>
                  </div>
                  {(c.phyCity || c.phyState) && (
                    <div className="col-span-2 flex items-start gap-1.5 text-[#475569]">
                      <MapPin className="h-3.5 w-3.5 text-[#D97706] flex-shrink-0 mt-0.5" />
                      <span>
                        {[c.phyStreet, c.phyCity, c.phyState, c.phyZip]
                          .filter(Boolean)
                          .join(", ")}
                      </span>
                    </div>
                  )}
                  {c.telephone && (
                    <div className="flex items-center gap-1.5 text-[#475569]">
                      <Phone className="h-3.5 w-3.5 text-[#0772B8]" />
                      <span>{c.telephone}</span>
                    </div>
                  )}
                  <div className="text-[#475569]">
                    Safety: <strong>{c.safetyRating}</strong> ·{" "}
                    {c.carrierOperation}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
