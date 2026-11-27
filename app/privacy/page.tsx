import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE.name} (${SITE.domain}).`,
};

export default function PrivacyPage() {
  return (
    <section className="section-padding bg-white">
      <div className="container-wide max-w-3xl space-y-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#64748B]">
          Last updated: November 2026 · {SITE.name} ({SITE.domain})
        </p>

        <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
          <p>
            {SITE.name} (&ldquo;we&rdquo;, or &ldquo;our&rdquo;) respects the
            privacy of motor carriers, owner-operators, drivers, and visitors
            using {SITE.domain}.
          </p>
          <h2 className="text-xl font-bold text-[#0F172A] pt-2">
            1. Information We Collect
          </h2>
          <p>
            When you submit an onboarding, consultation, driver application, or
            contact form, we collect the details you provide such as your name,
            phone number, email address, company name, equipment type, and
            MC/USDOT number.
          </p>
          <h2 className="text-xl font-bold text-[#0F172A] pt-2">
            2. How We Use Information
          </h2>
          <p>
            We use your information strictly to evaluate dispatch onboarding,
            book freight under your carrier authority, perform broker credit
            checks, respond to support requests, and send carrier setup updates.
            We never sell your phone number or carrier packet documents to
            third parties.
          </p>
          <h2 className="text-xl font-bold text-[#0F172A] pt-2">
            3. Contact Us
          </h2>
          <p>
            Questions regarding privacy or data deletion may be sent to{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="text-[#EA580C] font-semibold underline"
            >
              {SITE.email}
            </a>{" "}
            or by calling{" "}
            <a
              href={SITE.phoneHref}
              className="text-[#EA580C] font-semibold underline"
            >
              {SITE.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
