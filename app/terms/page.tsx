import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${SITE.name} (${SITE.domain}).`,
};

export default function TermsPage() {
  return (
    <section className="section-padding bg-white">
      <div className="container-wide max-w-3xl space-y-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
          Terms of Service
        </h1>
        <p className="text-sm text-[#64748B]">
          Last updated: November 2026 · {SITE.name} ({SITE.domain})
        </p>

        <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
          <h2 className="text-xl font-bold text-[#0F172A] pt-2">
            1. Independent Dispatch Service
          </h2>
          <p>
            {SITE.name} operates solely as a third-party truck dispatching and
            administrative support service for authorized motor carriers. We are
            not a licensed freight broker, shipper, or motor carrier. All rate
            confirmations and freight settlements remain strictly between the
            carrier and the freight broker or shipper.
          </p>
          <h2 className="text-xl font-bold text-[#0F172A] pt-2">
            2. Flat-Rate Weekly Billing &amp; No Lock-In
          </h2>
          <p>
            Standard dispatch service is billed at a flat $250/week per semi
            truck or $350/week per box truck, hotshot, or van unit after any
            introductory trial, with zero forced dispatch and no long-term
            cancellation lock-in.
          </p>
          <h2 className="text-xl font-bold text-[#0F172A] pt-2">
            3. Market Data &amp; Lookup Tools
          </h2>
          <p>
            Market rate benchmarks, FMCSA/NHTSA lookup relays, and calculators on{" "}
            {SITE.domain} are provided for informational planning purposes only
            and do not constitute guaranteed payouts or legal/tax advice.
          </p>
          <h2 className="text-xl font-bold text-[#0F172A] pt-2">
            4. Contact
          </h2>
          <p>
            For service questions, contact {SITE.email} or {SITE.phoneDisplay}.
          </p>
        </div>
      </div>
    </section>
  );
}
