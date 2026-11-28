import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MapPin, Phone, ArrowRight } from "lucide-react";
import { getSiteCmsConfig } from "@/lib/cms-db";
import { EQUIPMENT_LIST, US_STATES } from "@/lib/data";
import { EquipmentIcon } from "@/components/EquipmentIcon";
import { HeroConsultForm } from "@/components/HeroConsultForm";
import { CtaBanner } from "@/components/CtaBanner";

export function generateStaticParams() {
  return EQUIPMENT_LIST.map((eq) => ({ equipment: eq.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ equipment: string }>;
}): Promise<Metadata> {
  const { equipment } = await params;
  const { brand, equipment: equipmentList } = await getSiteCmsConfig();
  const eq = equipmentList.find((e) => e.slug === equipment);
  if (!eq) return { title: "Dispatch Services" };
  return {
    title: `${eq.name} — ${eq.rate} | No Contracts`,
    description: `${eq.name} by ${brand.name}: ${eq.rate}, unlimited loads, no forced dispatch, broker credit vetting, and 24/7 support. Call ${brand.phoneDisplay}.`,
  };
}

export default async function EquipmentPage({
  params,
}: {
  params: Promise<{ equipment: string }>;
}) {
  const { equipment } = await params;
  const { brand, equipment: equipmentList } = await getSiteCmsConfig();
  const eq = equipmentList.find((e) => e.slug === equipment);
  if (!eq) notFound();

  const topStates = US_STATES.filter((s) =>
    [
      "texas",
      "california",
      "florida",
      "illinois",
      "georgia",
      "ohio",
      "pennsylvania",
      "new-jersey",
      "north-carolina",
      "tennessee",
      "indiana",
      "arizona",
    ].includes(s.slug)
  );

  return (
    <>
      <section className="gradient-dark text-white py-16 md:py-20">
        <div className="container-wide grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-bold text-accent-400">
              <EquipmentIcon name={eq.iconName} className="h-4 w-4" />
              {eq.rate} · Unlimited Loads
            </div>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight">
              {eq.name} for Owner-Operators
            </h1>
            <p className="mt-4 text-base sm:text-lg text-secondary-200 leading-relaxed">
              {eq.description}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4 rounded-xl bg-white/10 border border-white/15 p-4">
              <div>
                <div className="text-xs text-secondary-300">Weekly Fee</div>
                <div className="text-xl font-extrabold text-accent-400">
                  ${eq.rateNumeric}/wk
                </div>
              </div>
              <div>
                <div className="text-xs text-secondary-300">Spot Benchmark</div>
                <div className="text-xl font-extrabold text-white">
                  {eq.spotRate}
                </div>
              </div>
              <div>
                <div className="text-xs text-secondary-300">Avg Gross/Wk</div>
                <div className="text-lg sm:text-xl font-extrabold text-white">
                  {eq.avgWeeklyGross}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href={brand.phoneHref} className="btn-accent text-sm font-bold">
                <Phone className="h-4 w-4" />
                {brand.phoneDisplay}
              </a>
              <Link
                href="/get-started/"
                className="btn bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm"
              >
                Start 3-Day Free Trial →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroConsultForm />
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-secondary-200 p-6">
            <h2 className="text-lg font-bold text-secondary-900 mb-3">
              Equipment Specifications
            </h2>
            <ul className="space-y-2.5 text-sm text-secondary-700">
              {eq.specs.map((s) => (
                <li key={s} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary-600 flex-shrink-0 mt-0.5" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-secondary-200 p-6">
            <h2 className="text-lg font-bold text-secondary-900 mb-3">
              Common Freight We Book
            </h2>
            <ul className="space-y-2.5 text-sm text-secondary-700">
              {eq.freightTypes.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-secondary-200 p-6 bg-secondary-50/50">
            <h2 className="text-lg font-bold text-secondary-900 mb-3">
              Carrier Requirements
            </h2>
            <ul className="space-y-2.5 text-sm text-secondary-700">
              {eq.requirements.map((r) => (
                <li key={r} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-secondary-700 flex-shrink-0 mt-0.5" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Top States for this equipment */}
      <section className="section-padding bg-secondary-50">
        <div className="container-wide">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-secondary-900">
                Top {eq.shortName} Freight States
              </h2>
              <p className="text-sm text-secondary-600 mt-1">
                We dispatch {eq.shortName.toLowerCase()} carriers across all 50
                states.
              </p>
            </div>
            <Link
              href="/dispatch/#states"
              className="text-sm font-bold text-primary-600 hover:underline inline-flex items-center gap-1"
            >
              View all 50 states <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {topStates.map((st) => (
              <Link
                key={st.slug}
                href={`/dispatch/${eq.slug}/${st.slug}/`}
                className="flex items-center justify-between rounded-xl bg-white border border-secondary-200 px-4 py-3 text-sm font-medium text-secondary-800 hover:border-primary-500 hover:text-primary-600"
              >
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary-500" />
                  {st.name}
                </span>
                <span className="text-xs font-semibold text-secondary-400">
                  {st.avgRate}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
