import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, Phone, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "DOT Compliance, IFTA & Permits Support",
  description:
    "Stay audit-ready with DOT compliance support, quarterly IFTA tax prep, DQ files, and state permits from odispatch.us.",
};

export default function CompliancePage() {
  return (
    <>
      <section className="gradient-dark text-white py-16">
        <div className="container-wide max-w-4xl">
          <p className="text-accent-400 font-semibold text-sm mb-2">
            Compliance & Permits · $150 Service
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            DOT Compliance, IFTA & Trucking Permits
          </h1>
          <p className="mt-4 text-secondary-200 text-base sm:text-lg max-w-2xl">
            Keep your authority clean, avoid costly out-of-service citations,
            and never miss an IFTA, UCR, or MCS-150 deadline.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/get-started/" className="btn-primary text-sm">
              Get Compliance Help <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={SITE.phoneHref} className="btn-accent text-sm">
              <Phone className="h-4 w-4" />
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide max-w-4xl grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-secondary-200 p-6">
            <ShieldCheck className="h-8 w-8 text-primary-600 mb-3" />
            <h2 className="text-xl font-bold text-secondary-900">
              Filings & Permits Covered
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-secondary-700">
              {[
                "Quarterly IFTA mileage & fuel tax filing prep",
                "NY HUT, KYU, NM Weight-Distance & OR state permits",
                "Driver Qualification (DQ) file audit & checklist",
                "Annual UCR & MCS-150 biennial updates",
                "DOT Drug & Alcohol Clearinghouse consortium setup",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-secondary-200 bg-secondary-50 p-6">
            <h2 className="text-xl font-bold text-secondary-900">
              Free Compliance Tools Included
            </h2>
            <p className="mt-2 text-sm text-secondary-600">
              Use our free online calculators and safety directories anytime:
            </p>
            <div className="mt-4 space-y-2">
              <Link
                href="/tools/ifta-calculator/"
                className="block rounded-xl bg-white border border-secondary-200 px-4 py-3 text-sm font-semibold text-primary-600 hover:border-primary-500"
              >
                Quarterly IFTA Tax Calculator →
              </Link>
              <Link
                href="/eld-directory/"
                className="block rounded-xl bg-white border border-secondary-200 px-4 py-3 text-sm font-semibold text-primary-600 hover:border-primary-500"
              >
                FMCSA ELD Device Directory →
              </Link>
              <Link
                href="/violations/"
                className="block rounded-xl bg-white border border-secondary-200 px-4 py-3 text-sm font-semibold text-primary-600 hover:border-primary-500"
              >
                Top Roadside Violations Checklist →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
