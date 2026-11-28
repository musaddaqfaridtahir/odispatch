import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight, Phone } from "lucide-react";
import { getSiteCmsConfig } from "@/lib/cms-db";
import { US_STATES } from "@/lib/data";
import { EquipmentIcon } from "@/components/EquipmentIcon";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Truck Dispatch Services — All 14 Equipment Types & 50 States",
  description:
    "Explore flat-rate truck dispatch ($250/wk semi, $350/wk box & hotshot) across all 14 equipment types and all 50 US states at odispatch.us.",
};

export default async function DispatchIndexPage() {
  const { brand, equipment } = await getSiteCmsConfig();

  return (
    <>
      <section className="gradient-dark text-white py-16">
        <div className="container-wide max-w-4xl">
          <p className="text-[#FEA500] font-semibold text-sm mb-2">
            Nationwide 50-State Flat-Rate Dispatch
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Truck Dispatch Services for Every Equipment &amp; State
          </h1>
          <p className="mt-4 text-slate-200 text-base sm:text-lg max-w-2xl">
            Flat {brand.semiRate}/week for semi trailers and{" "}
            {brand.boxHotshotRate}/week for box trucks, hotshots, and
            sprinter/cargo vans. Unlimited loads, zero forced dispatch, 24/7
            support.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/get-started/" className="btn-accent text-sm">
              Start 3-Day Free Trial <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={brand.phoneHref} className="btn-primary text-sm">
              <Phone className="h-4 w-4" />
              {brand.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* Equipment Directory */}
      <section className="section-padding bg-[#F8FAFC]">
        <div className="container-wide">
          <h2 className="text-3xl font-bold text-[#0F172A] mb-2">
            {equipment.length} Equipment Types Supported
          </h2>
          <p className="text-[#475569] mb-8">
            Select your trailer or truck class for payload specs, market rate
            benchmarks, and onboarding requirements.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {equipment.map((eq) => (
              <Link
                key={eq.slug}
                href={`/dispatch/${eq.slug}/`}
                className="card card-hover p-5 h-full flex flex-col justify-between group bg-white"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-11 rounded-xl bg-[#EBF5FC] text-[#0772B8] flex items-center justify-center flex-shrink-0 group-hover:bg-[#0772B8] group-hover:text-white transition-colors">
                      <EquipmentIcon name={eq.iconName} className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#0F172A] group-hover:text-[#0772B8]">
                      {eq.shortName}
                    </h3>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {eq.shortSummary}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#F1F5F9] flex items-center justify-between">
                  <span className="inline-flex items-center rounded-full bg-[#FFF8EB] border border-[#FCD385] px-2.5 py-0.5 text-xs font-bold text-[#B45309]">
                    {eq.rate}
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#0772B8] group-hover:translate-x-0.5 transition-all" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* All 50 States */}
      <section id="states" className="section-padding bg-white scroll-mt-24">
        <div className="container-wide">
          <h2 className="text-3xl font-bold text-[#0F172A] mb-2">
            Dispatch Services in All 50 States
          </h2>
          <p className="text-[#475569] mb-8">
            Click any state to inspect major freight corridors, active commodities,
            and regional rate context.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {US_STATES.map((st) => (
              <Link
                key={st.slug}
                href={`/dispatch/dry-van-freight/${st.slug}/`}
                className="flex items-center justify-between rounded-xl border border-[#E2E8F0] px-3.5 py-3 text-sm font-medium text-[#0F172A] hover:border-[#0772B8] hover:text-[#0772B8] hover:bg-[#F8FAFC] transition-all"
              >
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#D97706] flex-shrink-0" />
                  {st.name}
                </span>
                <span className="text-xs text-[#64748B]">{st.abbr}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
