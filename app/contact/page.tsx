import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { getSiteCmsConfig } from "@/lib/cms-db";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact odispatch (odispatch.us) 24/7 for flat-rate truck dispatch, authority setup, and fleet support.",
};

export default async function ContactPage() {
  const { brand } = await getSiteCmsConfig();

  return (
    <>
      <section className="gradient-dark text-white py-16">
        <div className="container-wide max-w-4xl">
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Contact {brand.name}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-secondary-200 max-w-2xl">
            Have questions about flat-rate dispatch, onboarding documents,
            authority setup, or fleet hiring? Call us 24/7 or send a message
            below.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 rounded-2xl border border-secondary-200 bg-secondary-50/70 p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-secondary-900 mb-1">
              Send Us a Message
            </h2>
            <p className="text-sm text-secondary-600 mb-6">
              Our dispatch desk responds quickly — usually within 15 minutes
              during peak dispatch hours.
            </p>
            <LeadCaptureForm source="contact-page" />
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-secondary-200 p-6 bg-white shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-secondary-900">
                Direct Dispatch Contact
              </h3>
              <a
                href={brand.phoneHref}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-primary-50 text-primary-700 font-bold hover:bg-primary-100 transition-colors"
              >
                <Phone className="h-5 w-5" />
                <div>
                  <div className="text-xs font-medium text-primary-600">
                    24/7 Dispatch Phone
                  </div>
                  <div>{brand.phoneDisplay}</div>
                </div>
              </a>

              <a
                href={`mailto:${brand.email}`}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-secondary-50 text-secondary-900 font-semibold hover:bg-secondary-100 transition-colors"
              >
                <Mail className="h-5 w-5 text-primary-600" />
                <div>
                  <div className="text-xs font-medium text-secondary-500">
                    Email &amp; Carrier Packets
                  </div>
                  <div>{brand.email}</div>
                </div>
              </a>

              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-secondary-50 text-secondary-800 text-sm">
                <MapPin className="h-5 w-5 text-primary-600 flex-shrink-0" />
                <div>
                  <div className="text-xs font-medium text-secondary-500">
                    Operations Hub
                  </div>
                  <div className="font-semibold">{brand.address}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-secondary-50 text-secondary-800 text-sm">
                <Clock className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                <div>
                  <div className="text-xs font-medium text-secondary-500">
                    Hours
                  </div>
                  <div className="font-semibold">
                    24/7 Dispatch &amp; Broker Coverage
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-secondary-200 p-6 bg-secondary-50">
              <h4 className="font-bold text-secondary-900 text-sm mb-2">
                Ready for Fast Onboarding?
              </h4>
              <p className="text-xs text-secondary-600 leading-relaxed mb-4">
                Have your MC letter, COI ($1M liability), and W9 ready? Start on
                our carrier onboarding checklist to get dispatching within 24–48
                hours.
              </p>
              <Link
                href="/get-started/"
                className="btn-primary w-full text-sm !py-2.5"
              >
                View 48-Hour Onboarding Guide
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
