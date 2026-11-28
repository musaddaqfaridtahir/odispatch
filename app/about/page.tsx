import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Phone, ArrowRight, ShieldCheck, Clock, Award } from "lucide-react";
import { getSiteCmsConfig } from "@/lib/cms-db";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about odispatch (odispatch.us) — built for independent owner-operators and small fleets with flat-rate dispatch, 0% commission, and 24/7 support.",
};

export default async function AboutPage() {
  const { brand, equipment } = await getSiteCmsConfig();

  return (
    <>
      <section className="gradient-dark text-white py-16 md:py-22">
        <div className="container-wide max-w-4xl">
          <p className="text-[#FEA500] font-semibold text-sm mb-3">
            About {brand.name} ({brand.domain})
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
            Built for Owner-Operators Who Want Straight Answers &amp; Flat Rates
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            {brand.name} was built on a practical rule: a truck dispatcher
            should earn a straightforward flat weekly rate instead of taking an
            8%–12% commission off every load you haul.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide max-w-5xl">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {[
              { label: "Commission Cut", value: "0%" },
              { label: "Semi Flat Rate", value: `${brand.semiRate}/wk` },
              { label: "Equipment Classes", value: `${equipment.length} Types` },
              { label: "Dispatch Coverage", value: "All 50 States" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 text-center"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-[#0772B8]">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mt-1.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
                Why We Charge Flat Weekly Rates
              </h2>
              <p className="text-[#334155] leading-relaxed">
                Traditional percentage dispatchers increase their cut every time
                spot rates rise, even though negotiating a $3,500 haul takes the
                same back-office workflow as booking a $2,200 trip.
              </p>
              <p className="text-[#334155] leading-relaxed">
                At {brand.name}, semi dispatch stays capped at{" "}
                <strong>{brand.semiRate}/week</strong> and box truck, hotshot,
                or sprinter van dispatch at{" "}
                <strong>{brand.boxHotshotRate}/week</strong>. Whenever our desk
                negotiates an extra $300 on your load, 100% of that margin stays
                with your truck.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] p-6 sm:p-7 space-y-4 bg-[#F8FAFC]">
              <h3 className="text-lg font-bold text-[#0F172A]">
                Our Operating Principles
              </h3>
              {[
                {
                  icon: ShieldCheck,
                  title: "Zero Forced Dispatch",
                  text: "Every rate confirmation goes directly to your carrier for approval before booking.",
                },
                {
                  icon: Clock,
                  title: "24/7 Live Dispatch",
                  text: `Reach our dispatch desk anytime at ${brand.phoneDisplay} for delays, detention, or overnight reloads.`,
                },
                {
                  icon: Award,
                  title: "Broker Credit Verification",
                  text: "Active FMCSA authority, $75K BMC-84 bond, and days-to-pay verified before pickup.",
                },
              ].map((p) => (
                <div key={p.title} className="flex items-start gap-3">
                  <p.icon className="h-5 w-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-bold text-[#0F172A]">
                      {p.title}
                    </div>
                    <div className="text-xs text-[#475569] mt-0.5">
                      {p.text}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link href="/get-started/" className="btn-accent text-sm">
              Start 3-Day Free Trial <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={brand.phoneHref} className="btn-secondary text-sm">
              <Phone className="h-4 w-4 text-[#0772B8]" />
              Call {brand.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#F8FAFC] border-t border-[#E2E8F0]">
        <div className="container-wide max-w-4xl">
          <h2 className="text-2xl font-bold text-[#0F172A] mb-4">
            Transparency Promise
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 text-sm text-[#334155]">
            {[
              "Rate confirmations always issued in your carrier legal name",
              "Direct broker or factoring payout — we never touch your freight funds",
              "Live FMCSA carrier & NHTSA VIN lookup tools built in",
              "Month-to-month service with zero lock-in penalties",
            ].map((item) => (
              <div
                key={item}
                className="bg-white rounded-xl border border-[#E2E8F0] p-4 flex items-center gap-2.5"
              >
                <CheckCircle2 className="h-4 w-4 text-[#059669] flex-shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
