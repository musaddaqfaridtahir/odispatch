"use client";

import { useState, FormEvent } from "react";
import { Search } from "lucide-react";
import { LiveLookupResults } from "./LiveLookupResults";

export function VinDecoderClient({ initialVin = "" }: { initialVin?: string }) {
  const [vin, setVin] = useState(initialVin || "1FUJGLDR8CLBP8812");
  const [submittedVin, setSubmittedVin] = useState(
    (initialVin || "1FUJGLDR8CLBP8812").toUpperCase()
  );

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleaned = vin.trim().toUpperCase();
    if (!cleaned) return;
    setSubmittedVin(cleaned);
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#E2E8F0] bg-white p-6 flex flex-col sm:flex-row gap-3"
      >
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            maxLength={17}
            value={vin}
            onChange={(e) => setVin(e.target.value.toUpperCase())}
            placeholder="Enter 17-character commercial VIN (e.g. 1FUJGLDR8CLBP8812)"
            className="w-full rounded-xl border border-[#CBD5E1] pl-10 pr-4 py-3 text-sm font-mono uppercase text-[#0F172A]"
          />
        </div>
        <button type="submit" className="btn-accent px-6 py-3 text-sm">
          Decode via NHTSA
        </button>
      </form>

      <div className="flex flex-wrap gap-2 text-xs items-center">
        <span className="text-[#475569] font-medium">Sample commercial VINs:</span>
        {[
          "1FUJGLDR8CLBP8812",
          "1XKAD49X5NJ482110",
          "1XPBD49X0PD609224",
          "1UYVS2539NM412890",
        ].map((sample) => (
          <button
            key={sample}
            type="button"
            onClick={() => {
              setVin(sample);
              setSubmittedVin(sample);
            }}
            className="rounded-lg bg-white border border-[#E2E8F0] hover:border-[#0F2544] hover:text-[#0F2544] px-2.5 py-1 font-mono transition-colors"
          >
            {sample}
          </button>
        ))}
      </div>

      <LiveLookupResults type="vin" query={submittedVin} />
    </div>
  );
}
