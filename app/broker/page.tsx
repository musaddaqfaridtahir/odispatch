import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/site";
import { SAMPLE_BROKERS } from "@/lib/reference-data";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Freight Broker Directory & Credit Check Guide",
  description:
    "Verify licensed FMCSA freight brokers, $75K BMC-84 surety bonds, and average days-to-pay at odispatch.us.",
};

export default function BrokerDirectoryPage() {
  return (
    <>
      <section className="gradient-dark text-white py-14">
        <div className="container-wide max-w-4xl">
          <p className="text-accent-400 font-semibold text-sm mb-2">
            Broker Vetting &amp; Credit Standards
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Freight Broker Directory
          </h1>
          <p className="mt-3 text-secondary-200 max-w-2xl">
            Before {SITE.name} books any load, we verify active FMCSA broker
            authority, $75,000 bond status, and days-to-pay history.
          </p>
        </div>
      </section>

      <section className="section-padding bg-secondary-50">
        <div className="container-wide max-w-5xl grid md:grid-cols-2 gap-5">
          {SAMPLE_BROKERS.map((b) => (
            <div
              key={b.mc}
              className="rounded-2xl border border-secondary-200 bg-white p-6 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-bold text-secondary-900">{b.name}</h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 px-2.5 py-0.5 text-xs font-bold">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {b.creditRating}
                </span>
              </div>
              <div className="text-xs text-secondary-600">
                {b.mc} · USDOT {b.usdot} · State: {b.state}
              </div>
              <div className="text-sm text-secondary-700 pt-1">
                Bond: <strong>{b.bondStatus}</strong> · Avg Days to Pay:{" "}
                <strong>{b.avgDaysToPay}</strong>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
