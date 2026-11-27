import type { Metadata } from "next";
import { CdlQuizClient } from "@/components/CdlQuizClient";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Free CDL Practice Test (Air Brakes, HOS & Securement)",
  description:
    "Test your commercial driver knowledge on air brakes, FMCSA Hours of Service, fifth-wheel coupling, and flatbed cargo securement.",
};

export default function CdlPracticeTestPage() {
  return (
    <>
      <section className="gradient-dark text-white py-14">
        <div className="container-wide max-w-4xl">
          <p className="text-accent-400 font-semibold text-sm mb-2">
            Driver Training · Free Interactive Quiz
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Free CDL Practice Test (2026)
          </h1>
          <p className="mt-3 text-secondary-200 max-w-2xl">
            Practice core CDL Class A &amp; B exam topics: air brake checks,
            FMCSA HOS rules, coupling safety, and cargo securement.
          </p>
        </div>
      </section>

      <section className="section-padding bg-secondary-50">
        <div className="container-wide max-w-3xl">
          <CdlQuizClient />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
