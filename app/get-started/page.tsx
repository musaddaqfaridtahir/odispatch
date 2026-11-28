import type { Metadata } from "next";
import Link from "next/link";
import { Clock, CheckCircle2, Phone, Mail, Zap, FileCheck2 } from "lucide-react";
import { getSiteCmsConfig } from "@/lib/cms-db";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Get Started — Carrier Onboarding in 24–48 Hours",
  description:
    "Start dispatching with odispatch in 24–48 hours. Submit your MC authority, COI, W9, and dispatch agreement. Flat $250/wk semi, $350/wk box & hotshot.",
};

const ONBOARDING_FAQS = [
  {
    question: "How long does onboarding take?",
    answer:
      "Most carriers complete setup within 24–48 hours after submitting their documents. Your discovery call takes roughly 15 minutes and carrier packet review is handled promptly.",
  },
  {
    question: "What documents do I need to get started?",
    answer:
      "You need your active FMCSA MC Authority letter, Certificate of Insurance ($1M auto liability / $100K cargo), completed W-9, signed dispatch agreement, CDL copy per driver, and void check or factoring NOA.",
  },
  {
    question: "Is there a setup fee?",
    answer:
      "No setup fees and no upfront card required to begin your 3-day no-obligation trial.",
  },
  {
    question: "Do I need my own authority to work with you?",
    answer:
      "Yes — third-party dispatch requires your own active MC authority. If you haven't activated your authority yet, we also offer MC setup guidance for $250.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. Service runs month-to-month with zero contracts or cancellation penalties.",
  },
];

const CHECKLIST = [
  {
    title: "MC Authority Letter",
    desc: "Active motor carrier authority granted by the FMCSA (not pending or inactive).",
  },
  {
    title: "Certificate of Insurance (COI)",
    desc: "$1M minimum auto liability & $100K cargo coverage required by freight brokers.",
  },
  {
    title: "W9 Form",
    desc: "Completed IRS Form W-9 matching the exact legal entity on your MC authority.",
  },
  {
    title: "Signed Dispatch Agreement",
    desc: "Clear flat-rate dispatch authorization with no long-term lock-in.",
  },
  {
    title: "CDL Copy (for each driver)",
    desc: "Valid Commercial Driver's License (or valid license for non-CDL rigs).",
  },
  {
    title: "Void Check or Factoring NOA",
    desc: "For direct broker settlement or smooth factoring invoice coordination.",
  },
];

export default async function GetStartedPage() {
  const { brand, equipment } = await getSiteCmsConfig();

  return (
    <>
      <section className="gradient-dark text-white py-16 md:py-22">
        <div className="container-wide text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-semibold text-[#FEA500]">
            <Clock className="h-3.5 w-3.5" />
            Typical setup time: 24–48 hours
          </div>
          <h1 className="mt-5 text-3xl sm:text-5xl font-extrabold">
            Start Dispatching in 48 Hours
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl mx-auto">
            Our 4-step carrier onboarding process moves you from intro call to
            booked freight in as little as two business days—with zero setup
            fees and no lock-in contracts.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <a
              href={brand.phoneHref}
              className="btn-accent px-6 py-3.5 text-sm font-bold"
            >
              <Phone className="h-4 w-4" />
              {brand.phoneDisplay}
            </a>
            <a
              href="#onboarding-form"
              className="btn bg-white/10 hover:bg-white/20 text-white border border-white/25 px-6 py-3.5 text-sm"
            >
              Fill Out the Form →
            </a>
          </div>
        </div>
      </section>

      {/* Quick Answer */}
      <section className="section-padding bg-white border-b border-[#E2E8F0]">
        <div className="container-wide max-w-4xl">
          <div className="rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0772B8]">
              <Zap className="h-4 w-4 text-[#D97706]" />
              Quick Overview
            </div>
            <p className="mt-3 text-sm sm:text-base text-[#334155] leading-relaxed">
              Call{" "}
              <a
                href={brand.phoneHref}
                className="font-bold text-[#0772B8] underline"
              >
                {brand.phoneDisplay}
              </a>{" "}
              or submit the onboarding form below, then share your MC authority
              letter, COI, W9, and signed dispatch authorization. Most active
              authorities start reviewing load offers within 24–48 hours with no
              setup charges.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Simple Steps */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-[#0F172A]">
              4 Simple Steps to Get Started
            </h2>
            <p className="mt-2 text-[#475569]">
              From your intro call to your first booked confirmation.
            </p>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                n: "01",
                title: "Discovery Call",
                desc: "Call us or fill out the form below to confirm equipment specs, lanes, and minimum RPM.",
                badge: "15 minutes",
              },
              {
                n: "02",
                title: "Submit Documents",
                desc: "Email your MC letter, COI, W9, and signed dispatch authorization for same-day review.",
                badge: "Quick review",
              },
              {
                n: "03",
                title: "Carrier Packet Setup",
                desc: "We verify your authority profile and pair you with a dedicated dispatcher.",
                badge: "24–48 hours",
              },
              {
                n: "04",
                title: "Start Hauling",
                desc: "Review negotiated load options and approve only the freight that fits your truck.",
                badge: "Zero forced loads",
              },
            ].map((s) => (
              <div
                key={s.n}
                className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] p-6 bg-white shadow-xs"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-4 right-5 text-4xl font-extrabold text-slate-200/70 select-none pointer-events-none"
                >
                  {s.n}
                </span>
                <div className="h-10 w-10 rounded-xl bg-[#0772B8] text-white font-extrabold flex items-center justify-center text-sm">
                  {s.n}
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#0F172A]">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  {s.desc}
                </p>
                <span className="inline-block mt-4 text-xs font-semibold text-[#B45309] bg-[#FFF8EB] px-2.5 py-1 rounded-full">
                  {s.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Onboarding Checklist */}
      <section className="section-padding bg-[#F8FAFC]">
        <div className="container-wide max-w-5xl">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B45309]">
              Onboarding Checklist
            </span>
            <h2 className="mt-1 text-3xl font-bold text-[#0F172A]">
              Documents You Will Need
            </h2>
            <p className="mt-2 text-[#475569]">
              Have these ready to speed up activation. Missing an item? Our
              compliance team helps sort it out.
            </p>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CHECKLIST.map((doc) => (
              <div
                key={doc.title}
                className="bg-white rounded-2xl border border-[#E2E8F0] p-5"
              >
                <FileCheck2 className="h-5 w-5 text-[#0772B8] mb-2.5" />
                <h3 className="font-bold text-[#0F172A] text-sm">
                  {doc.title}
                </h3>
                <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">
                  {doc.desc}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-sm text-[#334155]">
            Still setting up your authority? We offer MC authority guidance for
            $250.{" "}
            <Link
              href="/services/#mc-setup"
              className="font-bold text-[#0772B8] hover:underline"
            >
              Learn more about MC setup →
            </Link>
          </p>
        </div>
      </section>

      {/* Form + Sidebar */}
      <section id="onboarding-form" className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-[#0F172A]">
                Ready to Get Started?
              </h2>
              <p className="text-sm text-[#475569] mt-1 mb-6">
                Submit your truck details and our dispatch team will reach out
                to review lanes and onboarding steps.
              </p>
              <LeadCaptureForm
                source="/get-started/"
                defaultReason="Dispatch for my truck(s)"
                submitLabel="Start Onboarding"
              />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-[#E2E8F0] p-6 bg-white shadow-sm">
                <h3 className="text-lg font-bold text-[#0F172A]">
                  Prefer to Talk?
                </h3>
                <p className="text-sm text-[#475569] mt-1">
                  Our dispatch desk is available 24/7 to answer questions and
                  start carrier setup over the phone.
                </p>
                <div className="mt-4 space-y-3 text-sm">
                  <a
                    href={brand.phoneHref}
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#0772B8] text-white font-bold hover:bg-[#055A94] transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#FEA500]" />
                    Call {brand.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${brand.email}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A] font-semibold hover:bg-[#F1F5F9] transition-colors"
                  >
                    <Mail className="h-4 w-4 text-[#0772B8]" />
                    Email Documents: {brand.email}
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] p-6 bg-white shadow-sm">
                <h3 className="text-base font-bold text-[#0F172A] mb-3">
                  Equipment We Dispatch
                </h3>
                <div className="divide-y divide-[#F1F5F9] text-sm">
                  {equipment.slice(0, 8).map((eq) => (
                    <div
                      key={eq.slug}
                      className="py-2 flex items-center justify-between"
                    >
                      <span className="font-medium text-[#334155]">
                        {eq.shortName}
                      </span>
                      <span className="font-bold text-[#B45309]">
                        ${eq.rateNumeric}/wk
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-[#F1F5F9] flex items-center gap-2 text-xs text-[#475569]">
                  <CheckCircle2 className="h-4 w-4 text-[#059669]" />
                  3-day free trial included on all equipment types
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#F8FAFC]">
        <div className="container-wide max-w-3xl">
          <h2 className="text-3xl font-bold text-[#0F172A] text-center mb-8">
            Onboarding FAQ
          </h2>
          <FaqAccordion items={ONBOARDING_FAQS} defaultOpenIndex={0} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
