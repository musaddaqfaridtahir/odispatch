import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { US_STATES } from "@/lib/data";
import { CarrierLookupTool } from "@/components/TruckingCalculators";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Browse Motor Carriers by Equipment & State",
  description:
    "Search active US motor carriers across all 50 states and major equipment types (Dry Van, Reefer, Flatbed).",
};

export default function CarriersPage() {
  return (
    <>
      <section className="gradient-dark text-white py-14">
        <div className="container-wide max-w-4xl">
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Browse Motor Carriers Across All 50 States
          </h1>
          <p className="mt-3 text-secondary-200 max-w-2xl">
            Filter carrier directories by equipment type or state, or run an
            instant USDOT / MC lookup below.
          </p>
        </div>
      </section>

      <section className="section-padding bg-secondary-50">
        <div className="container-wide max-w-5xl space-y-10">
          <CarrierLookupTool />

          <div className="bg-white rounded-2xl border border-secondary-200 p-6">
            <h2 className="text-lg font-bold text-secondary-900 mb-4">
              Browse Carriers by Equipment &amp; Top States
            </h2>
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                { label: "Dry Van Carriers", href: "/carriers/equipment/dry-van/" },
                { label: "Reefer Carriers", href: "/carriers/equipment/reefer/" },
                { label: "Flatbed Carriers", href: "/carriers/equipment/flatbed/" },
              ].map((eq) => (
                <Link
                  key={eq.href}
                  href={eq.href}
                  className="rounded-lg bg-primary-50 text-primary-700 font-semibold px-4 py-2 text-sm hover:bg-primary-100"
                >
                  {eq.label}
                </Link>
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
              {US_STATES.slice(0, 20).map((st) => (
                <Link
                  key={st.slug}
                  href={`/carriers/state/${st.slug}/`}
                  className="flex items-center gap-1.5 rounded-lg border border-secondary-200 px-3 py-2 text-xs font-medium text-secondary-800 hover:border-primary-500 hover:text-primary-600"
                >
                  <MapPin className="h-3.5 w-3.5 text-primary-500" />
                  {st.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
