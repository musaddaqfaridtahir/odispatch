"use client";

import { useState, FormEvent } from "react";
import { Search, ArrowRight } from "lucide-react";
import { LiveLookupResults, LookupKind } from "./LiveLookupResults";

const PLACEHOLDERS: Record<LookupKind, string> = {
  vin: "e.g. 1FUJGLDR8CLBP8812",
  usdot: "e.g. 2218490",
  mc: "e.g. MC-449102",
  name: "e.g. Knight-Swift or Acme Trucking",
};

export function DirectoryLookupBar() {
  const [type, setType] = useState<LookupKind>("usdot");
  const [inputVal, setInputVal] = useState("");
  const [activeSearch, setActiveSearch] = useState<{
    type: LookupKind;
    q: string;
  } | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleaned = inputVal.trim();
    if (!cleaned) return;
    setActiveSearch({ type, q: cleaned });
  }

  return (
    <div className="mt-8 max-w-4xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row gap-2.5 max-w-3xl mx-auto"
      >
        <select
          aria-label="Lookup type"
          value={type}
          onChange={(e) => setType(e.target.value as LookupKind)}
          className="rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm font-medium text-[#0F172A] focus:border-[#0F2544] focus:outline-none focus:ring-2 focus:ring-[#0F2544]/20 sm:w-48"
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
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder={PLACEHOLDERS[type]}
            aria-label="Search value"
            className="w-full rounded-xl border border-[#CBD5E1] bg-white pl-10 pr-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F2544] focus:outline-none focus:ring-2 focus:ring-[#0F2544]/20"
          />
        </div>

        <button
          type="submit"
          className="btn-accent !rounded-xl px-6 py-3 text-sm"
        >
          Look up
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      {activeSearch && (
        <LiveLookupResults
          type={activeSearch.type}
          query={activeSearch.q}
          compact
          onClose={() => setActiveSearch(null)}
        />
      )}
    </div>
  );
}
