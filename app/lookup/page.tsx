import type { Metadata } from "next";
import { LookupPageClient } from "@/components/LookupPageClient";
import { CtaBanner } from "@/components/CtaBanner";
import type { LookupKind } from "@/components/LiveLookupResults";

export const metadata: Metadata = {
  title: "Live FMCSA Carrier & NHTSA VIN Lookup",
  description:
    "Verify live FMCSA USDOT/MC carrier operating authority, safety status, fleet size, or decode any 17-character commercial VIN via NHTSA vPIC.",
};

export default async function LookupPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const rawType = sp?.type || "usdot";
  const initialType: LookupKind =
    rawType === "mc" || rawType === "name" || rawType === "vin"
      ? rawType
      : "usdot";
  const initialQuery = sp?.q || "";

  return (
    <>
      <section className="gradient-dark text-white py-14">
        <div className="container-wide max-w-4xl">
          <p className="text-[#FEA500] font-semibold text-sm mb-2">
            Live Government APIs · FMCSA QCMobile &amp; NHTSA vPIC
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Carrier Authority &amp; Commercial VIN Lookup
          </h1>
          <p className="mt-3 text-slate-200 max-w-2xl">
            Verify carrier USDOT/MC operating authorization, Out-of-Service
            status, physical address, and equipment specs directly through
            server-side government lookups.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide max-w-4xl">
          <LookupPageClient
            initialType={initialType}
            initialQuery={initialQuery}
          />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
