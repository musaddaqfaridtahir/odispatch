import type { Metadata } from "next";
import { getSiteCmsConfig } from "@/lib/cms-db";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for odispatch (odispatch.us).",
};

export default async function PrivacyPage() {
  const { brand } = await getSiteCmsConfig();

  return (
    <section className="section-padding bg-white">
      <div className="container-wide max-w-3xl space-y-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#64748B]">
          Last updated: November 2026 · {brand.name} ({brand.domain})
        </p>

        <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
          <p>
            {brand.name} (&ldquo;we&rdquo;, or &ldquo;our&rdquo;) respects the
            privacy of motor carriers, owner-operators, drivers, and visitors
            using {brand.domain}.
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
              href={`mailto:${brand.email}`}
              className="text-[#0772B8] font-semibold underline"
            >
              {brand.email}
            </a>{" "}
            or by calling{" "}
            <a
              href={brand.phoneHref}
              className="text-[#0772B8] font-semibold underline"
            >
              {brand.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
