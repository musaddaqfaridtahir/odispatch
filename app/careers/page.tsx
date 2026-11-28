import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, DollarSign, Truck, CheckCircle2, Phone } from "lucide-react";
import { getSiteCmsConfig } from "@/lib/cms-db";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";

export const metadata: Metadata = {
  title: "Driver Jobs — CDL & Non-CDL Trucking Positions",
  description:
    "Apply in 60 seconds for OTR, regional, and local CDL-A, flatbed, reefer, box truck, and hotshot driving positions through odispatch.us.",
};

const OPEN_ROLES = [
  {
    title: "OTR CDL-A Dry Van / Reefer Driver",
    pay: "$0.60–$0.70/mile or 28%–32% Gross",
    location: "TX, GA, IL, OH & Nationwide",
    schedule: "2 weeks out · 2–3 days home",
  },
  {
    title: "Regional Flatbed & Step Deck Driver",
    pay: "$1,650–$2,400/week avg",
    location: "Texas Triangle & Midwest",
    schedule: "Home weekends",
  },
  {
    title: "26ft Box Truck Driver (Non-CDL / CDL)",
    pay: "$1,200–$1,650/week avg",
    location: "Austin, Dallas, Atlanta, Chicago",
    schedule: "Regional & dedicated routes",
  },
  {
    title: "CDL-A Team Drivers (Dedicated Lanes)",
    pay: "$0.75–$0.85/mile split",
    location: "Coast-to-Coast Express",
    schedule: "Drop-and-hook freight",
  },
];

export default async function CareersPage() {
  const { brand } = await getSiteCmsConfig();

  return (
    <>
      <section className="gradient-dark text-white py-16">
        <div className="container-wide max-w-4xl">
          <p className="text-accent-400 font-semibold text-sm mb-2">
            CDL &amp; Non-CDL Carrier Placements
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Truck Driver Jobs Across All 50 States
          </h1>
          <p className="mt-4 text-secondary-200 text-base sm:text-lg max-w-2xl">
            Looking for steady miles, transparent pay, and reliable dispatch
            support? Apply below to connect with vetted motor carriers in our
            network.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#apply" className="btn-primary text-sm">
              Apply in 60 Seconds
            </a>
            <Link
              href="/careers/hire/"
              className="btn bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm"
            >
              Fleet Owner? Hire Drivers →
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl font-bold text-secondary-900">
              Active Carrier Openings
            </h2>
            {OPEN_ROLES.map((job) => (
              <div
                key={job.title}
                className="rounded-2xl border border-secondary-200 p-5 bg-white shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-bold text-secondary-900">{job.title}</h3>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full flex-shrink-0">
                    Hiring Now
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-4 text-xs text-secondary-600">
                  <span className="inline-flex items-center gap-1 font-semibold text-primary-600">
                    <DollarSign className="h-3.5 w-3.5" />
                    {job.pay}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {job.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Truck className="h-3.5 w-3.5" />
                    {job.schedule}
                  </span>
                </div>
              </div>
            ))}

            <div className="rounded-2xl bg-secondary-50 border border-secondary-200 p-5 text-sm text-secondary-700 space-y-2">
              <div className="font-bold text-secondary-900">
                Basic Driver Qualifications
              </div>
              {[
                "Valid CDL-A (or clean Class C/D for non-CDL box/sprinter)",
                "Current DOT Medical Examiner's Certificate",
                "Clean MVR & FMCSA Clearinghouse eligibility",
              ].map((q) => (
                <div key={q} className="flex items-center gap-2 text-xs">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                  {q}
                </div>
              ))}
              <div className="pt-2">
                <a
                  href={brand.phoneHref}
                  className="inline-flex items-center gap-1.5 text-primary-600 font-bold text-xs"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Recruiting Desk: {brand.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div
            id="apply"
            className="lg:col-span-6 rounded-2xl border border-secondary-200 bg-secondary-50/70 p-6 sm:p-8"
          >
            <h2 className="text-2xl font-bold text-secondary-900 mb-1">
              Quick Driver Application
            </h2>
            <p className="text-sm text-secondary-600 mb-5">
              Tell us your license class, experience, and equipment preference.
            </p>
            <LeadCaptureForm
              source="driver-application"
              defaultReason="I'm a driver looking for a job"
              showMc={false}
              submitLabel="Submit Driver Application"
            />
          </div>
        </div>
      </section>
    </>
  );
}
