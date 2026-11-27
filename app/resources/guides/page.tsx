import type { Metadata } from "next";
import Link from "next/link";
import { HOW_TO_GUIDES } from "@/lib/reference-data";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Owner-Operator How-To Guides",
  description:
    "Practical trucking guides on broker verification, rate negotiation, operating costs, factoring, and detention pay.",
};

export default function GuidesPage() {
  return (
    <>
      <section className="gradient-dark text-white py-14">
        <div className="container-wide max-w-4xl">
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Carrier &amp; Owner-Operator Guides
          </h1>
          <p className="mt-3 text-secondary-200 max-w-2xl">
            Step-by-step field guides written to help independent truckers
            protect cash flow and earn higher net rates.
          </p>
        </div>
      </section>

      <section className="section-padding bg-secondary-50">
        <div className="container-wide grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOW_TO_GUIDES.map((g) => (
            <Link
              key={g.slug}
              href={`/resources/guides/${g.slug}/`}
              className="card card-hover p-6 flex flex-col"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-secondary-500">
                <span className="text-primary-600">{g.short}</span>
                <span>{g.readTime}</span>
              </div>
              <h2 className="mt-2 text-lg font-bold text-secondary-900">
                {g.title}
              </h2>
              <p className="mt-2 text-sm text-secondary-600 flex-1">
                {g.summary}
              </p>
              <span className="mt-4 text-xs font-bold text-primary-600">
                Read guide →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
