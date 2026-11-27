import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, FileText, Wrench, Award, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Trucking Knowledge Center & Owner-Operator Resources",
  description: `Free owner-operator guides, trucking glossary, factoring & load board comparisons, templates, and calculators at ${SITE.domain}.`,
};

export default function ResourcesPage() {
  const hubs = [
    {
      title: "How-To Guides",
      desc: "Step-by-step playbooks on broker verification, rate negotiation, operating costs, factoring, and detention pay.",
      href: "/resources/guides/",
      icon: FileText,
    },
    {
      title: "Trucking Glossary",
      desc: "Clear definitions for freight factoring, double brokering, TONU, deadhead, lumper fees, and rate confirmations.",
      href: "/resources/glossary/",
      icon: BookOpen,
    },
    {
      title: "Best Of & Rankings (2026)",
      desc: "Honest comparisons of top load boards and freight factoring companies for independent carriers.",
      href: "/resources/best/",
      icon: Award,
    },
    {
      title: "Free Trucking Calculators",
      desc: "CPM, fuel cost, deadhead, IFTA tax, savings comparison, and printable freight invoice tools.",
      href: "/tools/",
      icon: Wrench,
    },
  ];

  return (
    <>
      <section className="gradient-dark text-white py-16">
        <div className="container-wide max-w-4xl">
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            {SITE.name} Trucking Knowledge Center
          </h1>
          <p className="mt-4 text-secondary-200 max-w-2xl text-base sm:text-lg">
            Practical playbooks, industry terms, FMCSA compliance tools, and
            calculators built for independent carriers.
          </p>
        </div>
      </section>

      <section className="section-padding bg-secondary-50">
        <div className="container-wide grid sm:grid-cols-2 gap-6 max-w-5xl">
          {hubs.map((h) => (
            <Link
              key={h.href}
              href={h.href}
              className="card card-hover p-7 flex flex-col group"
            >
              <h.icon className="h-7 w-7 text-primary-600 mb-3" />
              <h2 className="text-xl font-bold text-secondary-900 group-hover:text-primary-600">
                {h.title}
              </h2>
              <p className="mt-2 text-sm text-secondary-600 flex-1">
                {h.desc}
              </p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-primary-600">
                Explore <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
