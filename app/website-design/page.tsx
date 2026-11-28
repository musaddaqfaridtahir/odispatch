import type { Metadata } from "next";
import { CheckCircle2, Globe, Phone, Smartphone, Search, ShieldCheck } from "lucide-react";
import { getSiteCmsConfig } from "@/lib/cms-db";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Custom Trucking Website Setup",
  description:
    "Launch a mobile-ready carrier website showing your MC/USDOT authority, equipment specs, and contact desk to build broker confidence with odispatch.",
};

export default async function WebsiteDesignPage() {
  const { brand } = await getSiteCmsConfig();
  return (
    <>
      <section className="gradient-dark text-white py-16 md:py-22">
        <div className="container-wide max-w-4xl text-center mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 px-3.5 py-1 text-xs font-bold text-emerald-300">
            <Globe className="h-3.5 w-3.5" />
            Broker-Ready Carrier Presence
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight">
            Custom Trucking Website Setup
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl mx-auto">
            Help brokers, shippers, and factoring teams verify your carrier
            quickly with a clean, custom-built trucking website tailored to your
            authority and equipment.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
              Built for Carrier Credibility
            </h2>
            <p className="text-[#334155] text-sm sm:text-base leading-relaxed">
              Many freight brokers flag brand-new or unverified email domains
              when approving carrier packets. A clean carrier site paired with
              your own business domain establishes instant legitimacy.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Smartphone,
                  title: "Mobile-First Speed",
                  desc: "Fast loading across phones, tablets, and dispatch desktops.",
                },
                {
                  icon: Search,
                  title: "Clean SEO Setup",
                  desc: "Structured metadata and local lane visibility.",
                },
                {
                  icon: ShieldCheck,
                  title: "MC / USDOT Trust",
                  desc: "Display your authority numbers, safety focus, and trailer mix.",
                },
                {
                  icon: Globe,
                  title: "Domain & SSL Ready",
                  desc: "Custom domain setup with professional contact forms.",
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className="rounded-xl border border-[#E2E8F0] p-4 bg-[#F8FAFC]"
                >
                  <f.icon className="h-5 w-5 text-[#0772B8] mb-2" />
                  <div className="font-bold text-sm text-[#0F172A]">
                    {f.title}
                  </div>
                  <div className="text-xs text-[#475569] mt-1">{f.desc}</div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 space-y-2 text-sm text-emerald-950">
              {[
                "Custom brand palette matched to your fleet",
                "Quote forms, click-to-call buttons, and service lanes",
                "Scoped written quote before any work starts",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-[#059669] flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>

            <a href={brand.phoneHref} className="btn-secondary text-sm">
              <Phone className="h-4 w-4 text-[#0772B8]" />
              Questions? Call {brand.phoneDisplay}
            </a>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8">
            <h3 className="text-xl font-bold text-[#0F172A] mb-1">
              Request a Custom Website Quote
            </h3>
            <p className="text-xs sm:text-sm text-[#475569] mb-5">
              Share your company name and carrier goals and we&apos;ll send over
              scope options and timeline.
            </p>
            <LeadCaptureForm
              source="/website-design/"
              defaultReason="Custom carrier website"
              showEquipment={false}
              showMc={false}
              submitLabel="Request Website Setup Quote"
            />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
