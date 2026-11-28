import type { Metadata } from "next";
import { CheckCircle2, Users, Phone } from "lucide-react";
import { getSiteCmsConfig } from "@/lib/cms-db";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Hire Pre-Screened CDL Drivers — $500 Placement",
  description:
    "Fleet owners: hire pre-screened CDL-A drivers matched in 2–3 days. $500 solo placement, $750 team placement with replacement guarantee.",
};

export default async function HireDriversPage() {
  const { brand } = await getSiteCmsConfig();

  return (
    <>
      <section className="gradient-dark text-white py-16">
        <div className="container-wide max-w-4xl">
          <p className="text-accent-400 font-semibold text-sm mb-2">
            Fleet Owner Recruiting · Matched in 2–3 Days
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Hire Pre-Screened CDL Drivers for Your Fleet
          </h1>
          <p className="mt-4 text-secondary-200 text-base sm:text-lg max-w-2xl">
            Stop letting parked trucks bleed money. We source, pre-screen, and
            match qualified CDL drivers for $500 per solo placement ($750 team)
            with a written replacement guarantee.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border-2 border-primary-600 p-5">
                <div className="text-xs font-bold uppercase text-primary-600">
                  Solo Driver Placement
                </div>
                <div className="text-4xl font-extrabold text-secondary-900 mt-2">
                  $500
                </div>
                <div className="text-xs text-secondary-500 mt-1">
                  One-time per hired driver
                </div>
              </div>
              <div className="rounded-2xl border border-secondary-200 p-5">
                <div className="text-xs font-bold uppercase text-secondary-500">
                  Team Placement
                </div>
                <div className="text-4xl font-extrabold text-secondary-900 mt-2">
                  $750
                </div>
                <div className="text-xs text-secondary-500 mt-1">
                  Coordinated two-driver team
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-secondary-200 p-6 space-y-3">
              <h2 className="text-lg font-bold text-secondary-900 flex items-center gap-2">
                <Users className="h-5 w-5 text-primary-600" />
                Included Screening Standards
              </h2>
              <ul className="space-y-2 text-sm text-secondary-700">
                {[
                  "CDL class & endorsement verification (Dry Van, Reefer, Flatbed, Step Deck, Box)",
                  "Experience & lane fit interview before introduction",
                  "MVR, PSP & Clearinghouse pre-check readiness",
                  "Written replacement guarantee terms in placement agreement",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <a href={brand.phoneHref} className="btn-secondary text-sm">
                  <Phone className="h-4 w-4 text-primary-600" />
                  Speak With Recruiting: {brand.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-secondary-200 bg-secondary-50/70 p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-secondary-900 mb-1">
              Submit Driver Request
            </h2>
            <p className="text-sm text-secondary-600 mb-5">
              Tell us how many trucks you need filled, pay structure, and home
              time schedule.
            </p>
            <LeadCaptureForm
              source="hire-drivers"
              defaultReason="Hiring drivers for my company"
              submitLabel="Request Pre-Screened Drivers"
            />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
