import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, DollarSign, Phone, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Freight Factoring Assistance",
  description:
    "Compare factoring rates, avoid hidden contract traps, and get same-day invoice funding setup with odispatch.us.",
};

export default function FactoringPage() {
  return (
    <>
      <section className="gradient-dark text-white py-16">
        <div className="container-wide max-w-4xl">
          <p className="text-accent-400 font-semibold text-sm mb-2">
            Cash Flow Support · $120 Setup Assistance
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Freight Factoring Assistance for Carriers
          </h1>
          <p className="mt-4 text-secondary-200 text-base sm:text-lg max-w-2xl">
            Wait less, keep fuel tanks full, and avoid predatory multi-year
            factoring contracts. We help compare non-recourse vs recourse
            options and connect clean invoicing workflows.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/get-started/" className="btn-primary text-sm">
              Request Factoring Setup <ArrowRight className="h-4 w-4" />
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
            <DollarSign className="h-8 w-8 text-primary-600 mb-3" />
            <h2 className="text-xl font-bold text-secondary-900">
              What We Check Before You Sign
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-secondary-700">
              {[
                "True all-in factoring fee (1.5%–3.5%) vs hidden wire/ACH fees",
                "Non-recourse protection on broker insolvency",
                "No forced monthly minimum invoice volume penalties",
                "Fair contract termination and UCC release terms",
              ].map((i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  {i}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-secondary-200 bg-secondary-50 p-6">
            <h2 className="text-xl font-bold text-secondary-900">
              How Factoring Works With {SITE.name}
            </h2>
            <p className="mt-3 text-sm text-secondary-600 leading-relaxed">
              Your dispatcher verifies broker credit BEFORE you pick up the
              freight. After delivery, send us a clean scan of your signed BOL
              and lumpers, and we assist in preparing accurate invoice packets
              to your factoring company or broker QuickPay.
            </p>
            <Link
              href="/resources/guides/how-factoring-works/"
              className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-primary-600 hover:underline"
            >
              Read our Factoring Guide <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
