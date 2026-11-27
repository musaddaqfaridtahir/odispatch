import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Commercial License Plate & IRP Apportioned Lookup Guide",
  description:
    "How commercial IRP apportioned plates, state cab cards, and FMCSA USDOT vehicle links work for owner-operators.",
};

export default function PlateLookupPage() {
  return (
    <>
      <section className="gradient-dark text-white py-14">
        <div className="container-wide max-w-4xl">
          <p className="text-accent-400 font-semibold text-sm mb-2">
            Trucks &amp; Vehicle Records
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Commercial License Plate &amp; IRP Lookup Guide
          </h1>
          <p className="mt-3 text-secondary-200 max-w-2xl">
            Verify commercial IRP apportioned plate requirements, cab card
            jurisdictions, and pair plate records with VIN and USDOT checks.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide max-w-4xl space-y-6">
          <div className="rounded-2xl border border-secondary-200 p-6 sm:p-8 space-y-4">
            <h2 className="text-2xl font-bold text-secondary-900">
              What Brokers &amp; Inspectors Check on Commercial Plates
            </h2>
            <ul className="space-y-3 text-sm text-secondary-700">
              {[
                "IRP Apportioned Plate matching the active Base Jurisdiction on your cab card.",
                "Registered Gross Vehicle Weight (typically 80,000 lbs for Class 8 semis).",
                "VIN alignment between the physical truck frame, state registration, and COI.",
                "USDOT number & MC authority linked to the operating carrier.",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 flex flex-wrap gap-3">
              <Link href="/vin/" className="btn-primary text-sm">
                Decode a Truck VIN <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/tools/carrier-lookup/" className="btn-secondary text-sm">
                Search USDOT / MC Carrier
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
