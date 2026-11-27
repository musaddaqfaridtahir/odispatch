import type { Metadata } from "next";
import Link from "next/link";
import { Award, ArrowRight } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Best Of & Trucking Service Comparisons (2026)",
  description:
    "2026 rankings and transparent comparisons of freight factoring companies and commercial load boards.",
};

export default function BestOfPage() {
  return (
    <>
      <section className="gradient-dark text-white py-14">
        <div className="container-wide max-w-4xl">
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            2026 Trucking Reviews &amp; Comparisons
          </h1>
          <p className="mt-3 text-secondary-200 max-w-2xl">
            Independent breakdowns of load boards and factoring companies for
            owner-operators.
          </p>
        </div>
      </section>

      <section className="section-padding bg-secondary-50">
        <div className="container-wide grid md:grid-cols-2 gap-6 max-w-4xl">
          <Link
            href="/resources/best/factoring-companies/"
            className="card card-hover p-7 flex flex-col"
          >
            <Award className="h-7 w-7 text-primary-600 mb-3" />
            <h2 className="text-xl font-bold text-secondary-900">
              Best Factoring Companies (2026 Rankings)
            </h2>
            <p className="text-sm text-secondary-600 mt-2 flex-1">
              Compare non-recourse rates, ACH speed, fuel card discounts, and
              contract flexibility.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary-600">
              Compare Factoring <ArrowRight className="h-4 w-4" />
            </span>
          </Link>

          <Link
            href="/resources/best/load-boards/"
            className="card card-hover p-7 flex flex-col"
          >
            <Award className="h-7 w-7 text-primary-600 mb-3" />
            <h2 className="text-xl font-bold text-secondary-900">
              Best Load Boards (2026 Platform Comparison)
            </h2>
            <p className="text-sm text-secondary-600 mt-2 flex-1">
              DAT One vs Truckstop vs Direct Freight vs Central Dispatch &amp;
              Amazon Relay.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary-600">
              Compare Load Boards <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
