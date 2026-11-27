import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";

const BEST_ITEMS: Record<
  string,
  {
    title: string;
    subtitle: string;
    rows: { name: string; bestFor: string; highlights: string[] }[];
  }
> = {
  "factoring-companies": {
    title: "Best Factoring Companies for Owner-Operators (2026)",
    subtitle: "Compare key fee structures, non-recourse coverage, and contract locks before signing.",
    rows: [
      {
        name: "True Non-Recourse (Flat 2.2%–3.0%)",
        bestFor: "New MC Authorities",
        highlights: [
          "Covers broker bankruptcy/insolvency risk",
          "24-hour ACH or fuel-card advance funding",
          "Look for month-to-month contracts without auto-renewal traps",
        ],
      },
      {
        name: "Recourse Spot Factoring",
        bestFor: "Established Fleets",
        highlights: [
          "Lower 1.5%–2.2% flat fee per invoice",
          "No mandatory 100% fleet invoice volume rules",
          "Best paired with strict pre-trip broker credit vetting",
        ],
      },
    ],
  },
  "load-boards": {
    title: "Best Trucking Load Boards Compared (2026)",
    subtitle: "How odispatch pairs multi-board access with direct broker networks to cut deadhead.",
    rows: [
      {
        name: "DAT One (DAT Power / TruckersEdge)",
        bestFor: "Dry Van & Reefer Spot Market",
        highlights: [
          "Highest spot volume across all 48 continental states",
          "15-day & 90-day lane rate benchmarks and broker days-to-pay",
          "Included inside odispatch full-service weekly dispatch",
        ],
      },
      {
        name: "Truckstop.com",
        bestFor: "Flatbed, Step Deck & Heavy Haul",
        highlights: [
          "Dominant open-deck & specialized machinery freight volume",
          "Strong broker credit scores & rate insight tools",
        ],
      },
      {
        name: "Central Dispatch & Amazon Relay",
        bestFor: "Auto Haulers, Box Trucks & Power Only",
        highlights: [
          "Central Dispatch leads dealer/auction auto transport",
          "Amazon Relay provides predictable contract & spot blocks for box/van",
        ],
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(BEST_ITEMS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = BEST_ITEMS[slug];
  if (!data) return { title: "Best Of" };
  return { title: data.title, description: data.subtitle };
}

export default async function BestDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = BEST_ITEMS[slug];
  if (!data) notFound();

  return (
    <>
      <section className="gradient-dark text-white py-14">
        <div className="container-wide max-w-4xl">
          <Link
            href="/resources/best/"
            className="inline-flex items-center gap-1 text-xs font-semibold text-accent-400 hover:underline mb-3"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Comparisons
          </Link>
          <h1 className="text-3xl sm:text-5xl font-extrabold">{data.title}</h1>
          <p className="mt-3 text-secondary-200 max-w-2xl">{data.subtitle}</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide max-w-4xl space-y-5">
          {data.rows.map((r) => (
            <div
              key={r.name}
              className="rounded-2xl border border-secondary-200 p-6 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-bold text-secondary-900">{r.name}</h2>
                <span className="text-xs font-bold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                  Best for: {r.bestFor}
                </span>
              </div>
              <ul className="space-y-2 text-sm text-secondary-700">
                {r.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
