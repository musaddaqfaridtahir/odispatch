import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Phone, CheckCircle2, ArrowRight } from "lucide-react";
import { getSiteCmsConfig } from "@/lib/cms-db";
import { US_STATES } from "@/lib/data";
import { HeroConsultForm } from "@/components/HeroConsultForm";
import { CtaBanner } from "@/components/CtaBanner";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ equipment: string; state: string }>;
}): Promise<Metadata> {
  const { equipment, state } = await params;
  const { brand, equipment: equipmentList } = await getSiteCmsConfig();
  const eq = equipmentList.find((e) => e.slug === equipment);
  const st = US_STATES.find((s) => s.slug === state);
  if (!eq || !st) return { title: "State Truck Dispatch" };
  return {
    title: `${st.name} ${eq.name} — ${eq.rate}`,
    description: `${eq.name} in ${st.name} (${st.hub}). Flat ${eq.rate}, unlimited loads, broker vetting, and 24/7 dispatch at ${brand.domain}.`,
  };
}

export default async function EquipmentStatePage({
  params,
}: {
  params: Promise<{ equipment: string; state: string }>;
}) {
  const { equipment, state } = await params;
  const { brand, equipment: equipmentList } = await getSiteCmsConfig();
  const eq = equipmentList.find((e) => e.slug === equipment);
  const st = US_STATES.find((s) => s.slug === state);
  if (!eq || !st) notFound();

  return (
    <>
      <section className="gradient-dark text-white py-16">
        <div className="container-wide grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-bold text-accent-400">
              <MapPin className="h-3.5 w-3.5" />
              {st.name} ({st.abbr}) · {eq.shortName} Dispatch
            </div>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight">
              {st.name} {eq.name} — {eq.rate}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-secondary-200 leading-relaxed">
              Running {eq.shortName.toLowerCase()} freight out of{" "}
              <strong className="text-white">{st.hub}</strong>? {brand.name}{" "}
              books profitable reloads across {st.name}&apos;s top lanes:{" "}
              {st.freight}.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4 rounded-xl bg-white/10 border border-white/15 p-4">
              <div>
                <div className="text-xs text-secondary-300">Flat Dispatch</div>
                <div className="text-xl font-extrabold text-accent-400">
                  ${eq.rateNumeric}/wk
                </div>
              </div>
              <div>
                <div className="text-xs text-secondary-300">{st.abbr} Market Avg</div>
                <div className="text-xl font-extrabold text-white">
                  {st.avgRate}
                </div>
              </div>
              <div>
                <div className="text-xs text-secondary-300">Primary Hubs</div>
                <div className="text-sm font-bold text-white mt-0.5">
                  {st.hub}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href={brand.phoneHref} className="btn-accent text-sm font-bold">
                <Phone className="h-4 w-4" />
                {brand.phoneDisplay}
              </a>
              <Link
                href={`/dispatch/${eq.slug}/`}
                className="btn bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm"
              >
                All {eq.shortName} Details →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroConsultForm />
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide max-w-4xl space-y-6">
          <h2 className="text-2xl font-bold text-secondary-900">
            How We Dispatch {st.name} Lanes
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 text-sm text-secondary-700">
            {[
              `Priority outbound & reload planning around ${st.hub}`,
              `Primary freight mix: ${st.freight}`,
              "Every broker vetted for $75K surety bond & quick pay history",
              "Zero forced dispatch — approve every rate con before pickup",
            ].map((pt) => (
              <div
                key={pt}
                className="rounded-xl border border-secondary-200 p-4 flex items-start gap-2.5"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>{pt}</span>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <Link
              href="/dispatch/#states"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 hover:underline"
            >
              Browse all 50 states <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
