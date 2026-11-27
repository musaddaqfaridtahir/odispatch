import type { Metadata } from "next";
import Link from "next/link";
import { Calculator, ArrowRight } from "lucide-react";
import { FREE_TOOLS } from "@/lib/data";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Free Trucking Calculators & Carrier Tools",
  description:
    "Free calculators for owner-operators: Cost Per Mile (CPM), Dispatch Savings, Fuel Cost, Deadhead, IFTA Tax Estimator, Freight Invoice Generator & FMCSA Carrier Lookup.",
};

export default function ToolsIndexPage() {
  return (
    <>
      <section className="gradient-dark text-white py-16">
        <div className="container-wide max-w-4xl">
          <p className="text-accent-400 font-semibold text-sm mb-2">
            100% Free · No Login Required
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Free Trucking Calculators &amp; Tools
          </h1>
          <p className="mt-4 text-secondary-200 text-base sm:text-lg max-w-2xl">
            Know your exact cost per mile, calculate fuel burn and deadhead
            impact, build freight invoices, and compare flat-rate vs commission
            dispatch.
          </p>
        </div>
      </section>

      <section className="section-padding bg-secondary-50">
        <div className="container-wide grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FREE_TOOLS.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}/`}
              className="card card-hover p-6 flex flex-col group"
            >
              <div className="flex items-center justify-between">
                <span className="h-10 w-10 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-colors">
                  <Calculator className="h-5 w-5" />
                </span>
                <span className="text-xs font-semibold text-secondary-500 bg-secondary-100 px-2.5 py-1 rounded-full">
                  {tool.category}
                </span>
              </div>
              <h2 className="mt-4 text-lg font-bold text-secondary-900 group-hover:text-primary-600">
                {tool.name}
              </h2>
              <p className="mt-2 text-sm text-secondary-600 flex-1">
                {tool.description}
              </p>
              <div className="mt-4 text-sm font-bold text-primary-600 inline-flex items-center gap-1">
                Open Tool <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
