import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Zap, ArrowRight, Phone, ShieldAlert } from "lucide-react";
import { getSiteCmsConfig } from "@/lib/cms-db";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Truck Dispatch Pricing — Flat Weekly Rates",
  description:
    "odispatch pricing: flat $250/week for semis and $350/week for box trucks & hotshots. Unlimited loads, 0% commission, no contracts, 3-day free trial.",
};

const PRICING_FAQS = [
  {
    question: "How much does flat-rate dispatch cost at odispatch?",
    answer:
      "odispatch charges a flat $250/week per semi truck (dry van, reefer, flatbed, step deck, power only) and $350/week for box trucks, hotshots, and sprinter/cargo vans—covering unlimited loads with 0% commission.",
  },
  {
    question: "Why flat-rate instead of percentage commission?",
    answer:
      "Percentage dispatchers charge more whenever you haul stronger paying loads. On a $6,000 week at 8%, commission costs $480 vs $250 flat—keeping $230/week ($11,960/year) in your pocket.",
  },
  {
    question: "What is included in the flat weekly rate?",
    answer:
      "24/7 dispatch coverage, load board and direct broker search, rate negotiation, broker authority & bond vetting, carrier packet prep, and rate confirmation checks.",
  },
  {
    question: "Are there setup fees or cancellation penalties?",
    answer:
      "No setup fees, no minimum weekly gross penalties, and zero long-term contracts. Start with a 3-day free trial and pause or cancel anytime.",
  },
];

export default async function PricingPage() {
  const cms = await getSiteCmsConfig();
  const { brand } = cms;

  return (
    <>
      <section className="gradient-dark text-white py-16 md:py-20">
        <div className="container-wide text-center max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
            Truck Dispatch Pricing 2026: {brand.semiRate}/Wk Semi ·{" "}
            {brand.boxHotshotRate} Box/Hotshot
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl mx-auto">
            Flat weekly rate. Unlimited loads. 0% commission, zero per-load
            fees, and zero long-term contracts.
          </p>
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-full bg-white/10 border border-white/15 px-5 py-2.5 text-sm">
            <span>
              <strong className="text-[#FEA500]">Semi:</strong>{" "}
              {brand.semiRate}/wk
            </span>
            <span className="text-slate-400">·</span>
            <span>
              <strong className="text-[#FEA500]">Box / Hotshot:</strong>{" "}
              {brand.boxHotshotRate}/wk
            </span>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white border-b border-[#E2E8F0]">
        <div className="container-wide max-w-4xl">
          <div className="rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0772B8]">
              <Zap className="h-4 w-4 text-[#D97706]" />
              Pricing Summary
            </div>
            <p className="mt-3 text-sm sm:text-base text-[#334155] leading-relaxed">
              {brand.name} charges a flat{" "}
              <strong>{brand.semiRate}/week per semi</strong> (dry van, reefer,
              flatbed, step deck, power only) and{" "}
              <strong>{brand.boxHotshotRate}/week for box truck and hotshot</strong>{" "}
              — unlimited loads, 0% commission, zero setup cost, and
              month-to-month terms. Start with a 3-day free trial by calling{" "}
              <a
                href={brand.phoneHref}
                className="font-bold text-[#0772B8] hover:underline"
              >
                {brand.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-[#0F172A]">
              One Flat Rate. Unlimited Loads.
            </h2>
            <p className="mt-3 text-[#475569]">
              Your dispatch cost stays fixed regardless of how hard you run.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="rounded-2xl border-2 border-[#0772B8] bg-white p-8 shadow-xl">
              <span className="inline-block rounded-full bg-[#0772B8] text-white text-xs font-bold px-3.5 py-1">
                Class 8 Semi Plan
              </span>
              <h3 className="mt-4 text-2xl font-bold text-[#0F172A]">
                Semi Truck Dispatch
              </h3>
              <p className="text-sm text-[#475569] mt-1">
                Dry Van · Reefer · Flatbed · Step Deck · Power Only
              </p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-5xl font-extrabold text-[#0772B8]">
                  {brand.semiRate}
                </span>
                <span className="text-[#64748B] font-semibold">/week</span>
              </div>
              <p className="text-xs text-[#64748B] mt-1">
                Unlimited loads · 0% per-load commission
              </p>
              <div className="mt-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3 text-xs text-[#334155]">
                <strong>Compare:</strong> Typical 5%–10% commission costs
                $250–$500/wk on a $5,000 gross week.
              </div>
              <ul className="mt-6 space-y-2.5 text-sm text-[#334155]">
                {[
                  "3-day free trial — no card required",
                  "Load finding & booking across US lanes",
                  "Proactive broker rate negotiation",
                  "24/7 dispatch desk coverage",
                  "FMCSA broker credit & bond vetting",
                  "Carrier packets & rate confirmations",
                  "Month-to-month, cancel anytime",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#059669] flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/get-started/"
                className="btn-accent w-full mt-8 py-3.5 text-base"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-2xl border border-[#CBD5E1] bg-white p-8 shadow-md">
              <span className="inline-block rounded-full bg-[#FFF8EB] text-[#B45309] border border-[#FCD385] text-xs font-bold px-3.5 py-1">
                Expedite &amp; LTL Specialists
              </span>
              <h3 className="mt-4 text-2xl font-bold text-[#0F172A]">
                Box Truck &amp; Hotshot Dispatch
              </h3>
              <p className="text-sm text-[#475569] mt-1">
                Box Truck · Hotshot (non-CDL &amp; CDL) · Sprinter / Cargo Van
              </p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-5xl font-extrabold text-[#0F172A]">
                  {brand.boxHotshotRate}
                </span>
                <span className="text-[#64748B] font-semibold">/week</span>
              </div>
              <p className="text-xs text-[#64748B] mt-1">
                Unlimited loads · 0% per-load commission
              </p>
              <div className="mt-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3 text-xs text-[#334155]">
                <strong>Compare:</strong> Typical 10%–15% commission costs
                $500–$750/wk on a $5,000 gross week.
              </div>
              <ul className="mt-6 space-y-2.5 text-sm text-[#334155]">
                {[
                  "3-day free trial — no card required",
                  "Multi-board & partial LTL load stacking",
                  "Amazon Relay + spot broker freight mix",
                  "24/7 dispatch & check-call support",
                  "Broker credit vetting before booking",
                  "Paperwork, BOL & invoice tracking",
                  "Zero forced dispatch, no contracts",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#059669] flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/get-started/"
                className="btn-primary w-full mt-8 py-3.5 text-base"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#F8FAFC]">
        <div className="container-wide max-w-5xl">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-[#0F172A]">
              Why Flat-Rate Beats Percentage Commission
            </h2>
            <p className="mt-2 text-[#475569]">
              Commission taxes every rate jump—flat weekly fees cap your overhead.
            </p>
          </div>

          <div className="mt-10 grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6">
              <div className="text-sm font-bold text-[#64748B] uppercase">
                Commission Dispatch at 8%
              </div>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Weekly gross</span>
                  <span className="font-bold">$6,000</span>
                </div>
                <div className="flex justify-between text-red-600">
                  <span>Dispatch fee (8%)</span>
                  <span className="font-bold">-$480</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#F1F5F9] text-base font-extrabold">
                  <span>You keep</span>
                  <span>$5,520</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white border-2 border-[#059669] p-6 shadow-md">
              <div className="text-sm font-bold text-[#059669] uppercase">
                {brand.name} Flat-Rate
              </div>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Weekly gross</span>
                  <span className="font-bold">$6,000</span>
                </div>
                <div className="flex justify-between text-[#0772B8]">
                  <span>Dispatch fee (flat)</span>
                  <span className="font-bold">-$250</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#F1F5F9] text-base font-extrabold text-[#059669]">
                  <span>You keep</span>
                  <span>$5,750</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-[#06386B] text-white p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="text-xl sm:text-2xl font-extrabold">
                Save $230/week — $11,960/year on a single truck
              </div>
              <p className="text-sm text-slate-300 mt-1">
                At $8,000/wk gross vs 8% commission, flat-rate saves $20,280
                extra annually.
              </p>
            </div>
            <Link
              href="/tools/dispatch-savings-calculator/"
              className="btn-accent px-6 py-3 text-sm font-bold flex-shrink-0"
            >
              Run your own numbers
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide max-w-5xl">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-[#0F172A]">
              Additional Back-Office Services
            </h2>
            <p className="mt-2 text-[#475569]">
              Optional support services to keep your carrier authority compliant.
            </p>
          </div>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {cms.services.slice(1).map((svc) => (
              <Link
                key={svc.id}
                href={svc.href}
                className="card card-hover p-5 flex flex-col"
              >
                <h3 className="font-bold text-[#0F172A]">{svc.title}</h3>
                <p className="text-xs text-[#475569] mt-1.5 flex-1">
                  {svc.description}
                </p>
                <div className="mt-3 text-sm font-bold text-[#B45309]">
                  {svc.price}
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] p-6 flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 text-[#D97706] flex-shrink-0 mt-0.5" />
            <div className="text-sm text-[#334155]">
              <strong className="text-[#0F172A]">
                Watch out for teaser 2%–3% dispatch promises:
              </strong>{" "}
              Ultra-low commission offers frequently add hidden setup charges,
              push cheap high-deadhead freight, or skip broker credit checks.
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#F8FAFC]">
        <div className="container-wide max-w-5xl">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-[#0F172A]">
              Market Rates by Equipment Type
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              National spot benchmarks alongside {brand.name}&apos;s flat weekly
              fee.
            </p>
          </div>
          <div className="mt-8 overflow-x-auto rounded-2xl bg-white border border-[#E2E8F0] shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
                <tr>
                  <th className="py-3.5 px-4 font-bold">Equipment</th>
                  <th className="py-3.5 px-4 font-bold">Spot Rate</th>
                  <th className="py-3.5 px-4 font-bold">Benchmark Source</th>
                  <th className="py-3.5 px-4 font-bold text-[#0772B8]">
                    Our Fee
                  </th>
                  <th className="py-3.5 px-4 font-bold">Avg Gross/Wk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {cms.equipment.map((eq) => (
                  <tr key={eq.slug} className="hover:bg-[#F8FAFC]">
                    <td className="py-3 px-4 font-semibold">
                      <Link
                        href={`/dispatch/${eq.slug}/`}
                        className="text-[#0F172A] hover:text-[#0772B8]"
                      >
                        {eq.shortName}
                      </Link>
                    </td>
                    <td className="py-3 px-4 font-semibold">{eq.spotRate}</td>
                    <td className="py-3 px-4 text-[#64748B] text-xs">
                      {eq.spotSource}
                    </td>
                    <td className="py-3 px-4 font-bold text-[#B45309]">
                      ${eq.rateNumeric}/wk
                    </td>
                    <td className="py-3 px-4 font-medium">
                      {eq.avgWeeklyGross}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide max-w-3xl">
          <h2 className="text-3xl font-bold text-[#0F172A] text-center mb-8">
            Pricing FAQ
          </h2>
          <FaqAccordion items={PRICING_FAQS} defaultOpenIndex={0} />
          <div className="mt-8 text-center">
            <a href={brand.phoneHref} className="btn-accent text-sm">
              <Phone className="h-4 w-4" />
              Questions? Call {brand.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
