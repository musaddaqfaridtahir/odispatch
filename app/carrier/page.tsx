import type { Metadata } from "next";
import { CarrierLookupTool } from "@/components/TruckingCalculators";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "FMCSA Carrier Profiles & Authority Lookup",
  description:
    "Browse active US motor carrier profiles, USDOT/MC numbers, equipment fleets, and safety summaries.",
};

export default function CarrierProfilesPage() {
  return (
    <>
      <section className="gradient-dark text-white py-14">
        <div className="container-wide max-w-4xl">
          <p className="text-accent-400 font-semibold text-sm mb-2">
            Carriers &amp; Brokers Directory
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Motor Carrier Profiles &amp; Directory
          </h1>
          <p className="mt-3 text-secondary-200 max-w-2xl">
            Search motor carriers and freight brokers by USDOT, MC docket
            number, state, or legal business name.
          </p>
        </div>
      </section>

      <section className="section-padding bg-secondary-50">
        <div className="container-wide max-w-5xl">
          <CarrierLookupTool />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
