import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Phone, ArrowRight, Globe, Users } from "lucide-react";
import { getSiteCmsConfig } from "@/lib/cms-db";
import { EquipmentIcon } from "@/components/EquipmentIcon";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Trucking Business Services for Owner-Operators & Small Fleets",
  description:
    "Compare odispatch services: flat-rate dispatch ($250/$350 wk), MC authority setup, factoring assistance, DOT compliance, accounting, driver hiring, and custom carrier websites.",
};

const SERVICES_FAQS = [
  {
    question: "Which service should a new carrier start with?",
    answer:
      "Start with active registrations and required liability/cargo insurance. MC authority setup and compliance support cover those filings, and live dispatch begins as soon as your authority and COI are active.",
  },
  {
    question: "Are government filing fees included in service prices?",
    answer:
      "Our service fee covers preparation, filing coordination, and compliance verification. Official FMCSA, UCR, or state permit fees are billed at exact agency cost with zero markup.",
  },
  {
    question: "Can I choose individual services without signing up for dispatch?",
    answer:
      "Yes. You can request MC Authority Setup ($250), Compliance & Permits ($150), Factoring Assistance ($120), Driver Hiring ($500), or Custom Trucking Website Setup standalone with zero dispatch obligation.",
  },
];

export default async function ServicesPage() {
  const { brand, services } = await getSiteCmsConfig();

  return (
    <>
      <section className="gradient-dark text-white py-16 md:py-20">
        <div className="container-wide max-w-4xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
            Trucking Business Services for Owner-Operators and Small Fleets
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-3xl">
            Compare the services {brand.name} offers to independent carriers and
            small fleets—covering flat-rate dispatch, authority setup,
            compliance, factoring, accounting, and logbook audits.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={brand.phoneHref}
              className="btn-accent px-6 py-3 text-sm font-bold"
            >
              <Phone className="h-4 w-4" />
              {brand.phoneDisplay}
            </a>
            <Link
              href="/get-started/"
              className="btn bg-white/10 hover:bg-white/20 text-white border border-white/25 px-6 py-3 text-sm"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide space-y-8">
          {services.map((svc) => (
            <div
              key={svc.id}
              id={svc.id}
              className="scroll-mt-28 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-sm"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#F1F5F9]">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-[#EBF5FC] text-[#0772B8] flex items-center justify-center flex-shrink-0">
                    <EquipmentIcon name={svc.iconName} className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-[#0F172A]">
                      {svc.title}
                    </h2>
                    <p className="text-sm text-[#475569] mt-1">
                      {svc.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-extrabold text-[#B45309]">
                    {svc.price}
                  </span>
                  <Link
                    href="/get-started/"
                    className="btn-primary text-sm !py-2.5"
                  >
                    Request Service
                  </Link>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 pt-6">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Scope Included
                  </h3>
                  <ul className="space-y-2 text-sm text-[#334155]">
                    {svc.scope.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#0772B8] flex-shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Carrier Benefits
                  </h3>
                  <ul className="space-y-2 text-sm text-[#334155]">
                    {svc.benefits.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#059669] flex-shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding bg-[#F8FAFC] border-y border-[#E2E8F0]">
        <div className="container-wide max-w-4xl">
          <h2 className="text-3xl font-bold text-[#0F172A]">
            Outsource Dispatch Without Giving Up Authority Control
          </h2>
          <p className="mt-4 text-[#334155] leading-relaxed">
            When you work with {brand.name}, your company keeps its MC authority,
            rate confirmations in your legal name, and direct broker/factoring
            payouts. Flat rates: {brand.semiRate}/wk semis ·{" "}
            {brand.boxHotshotRate}/wk box &amp; hotshot.
          </p>
        </div>
      </section>

      <section className="section-padding bg-[#EBF5FC]">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-bold text-[#0F172A]">
              More Ways We Support Your Business
            </h2>
            <p className="mt-2 text-[#475569]">
              Beyond dispatch and compliance, explore CDL recruiting and custom
              carrier website setup.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-7 border border-[#E2E8F0] shadow-sm">
              <Users className="h-7 w-7 text-[#0772B8] mb-3" />
              <h3 className="text-xl font-bold text-[#0F172A]">
                Hire a Driver — From $500 per placement
              </h3>
              <p className="text-sm text-[#475569] mt-2">
                Solo placements start at $500 and team placements at $750.
                Pre-screened CDL &amp; non-CDL drivers matched to your fleet with
                written replacement terms.
              </p>
              <Link
                href="/careers/hire/"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#B45309] hover:underline"
              >
                Discuss Driver Placement <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="bg-white rounded-2xl p-7 border border-[#E2E8F0] shadow-sm">
              <Globe className="h-7 w-7 text-[#059669] mb-3" />
              <h3 className="text-xl font-bold text-[#0F172A]">
                Custom Trucking Website Setup
              </h3>
              <p className="text-sm text-[#475569] mt-2">
                Mobile-ready websites built specifically for motor carriers and
                freight businesses—showcasing your MC authority, fleet specs, and
                contact desk to strengthen broker verification.
              </p>
              <Link
                href="/website-design/"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#059669] hover:underline"
              >
                Request Custom Quote <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide max-w-3xl">
          <h2 className="text-3xl font-bold text-[#0F172A] text-center mb-8">
            Choosing Trucking Business Services
          </h2>
          <FaqAccordion items={SERVICES_FAQS} defaultOpenIndex={0} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
