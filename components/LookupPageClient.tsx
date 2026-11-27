"use client";

import { useState, FormEvent } from "react";
import { Search, ArrowRight } from "lucide-react";
import { LiveLookupResults, LookupKind } from "./LiveLookupResults";

export function LookupPageClient({
  initialType = "usdot",
  initialQuery = "",
}: {
  initialType?: LookupKind;
  initialQuery?: string;
}) {
  const [type, setType] = useState<LookupKind>(initialType);
  const [queryInput, setQueryInput] = useState(initialQuery);
  const [submitted, setSubmitted] = useState<{
    type: LookupKind;
    q: string;
  } | null>(initialQuery ? { type: initialType, q: initialQuery } : null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = queryInput.trim();
    if (!trimmed) return;
    setSubmitted({ type, q: trimmed });
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6 flex flex-col sm:flex-row gap-3"
      >
        <select
          aria-label="Lookup type"
          value={type}
          onChange={(e) => setType(e.target.value as LookupKind)}
          className="rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm font-medium text-[#0F172A] focus:border-[#0772B8] focus:outline-none sm:w-52"
        >
          <option value="usdot">USDOT number</option>
          <option value="mc">MC / docket number</option>
          <option value="name">Company name</option>
          <option value="vin">VIN (17 chars)</option>
        </select>

        <div className="relative flex-1">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            placeholder={
              type === "vin"
                ? "Enter 17-character commercial VIN (e.g. 1FUJGLDR8CLBP8812)"
                : type === "usdot"
                  ? "Enter USDOT number (e.g. 2218490)"
                  : type === "mc"
                    ? "Enter MC docket number (e.g. MC-449102)"
                    : "Enter carrier legal or DBA name"
            }
            className="w-full rounded-xl border border-[#CBD5E1] bg-white pl-10 pr-4 py-3 text-sm text-[#0F172A]"
          />
        </div>

        <button type="submit" className="btn-accent !rounded-xl px-6 py-3 text-sm">
          Search Live API
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      {submitted ? (
        <LiveLookupResults type={submitted.type} query={submitted.q} />
      ) : (
        <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-8 text-center text-sm text-[#475569]">
          Enter a USDOT number, MC docket number, company name, or 17-character
          commercial VIN above to retrieve live records.
        </div>
      )}
    </div>
  );
}
