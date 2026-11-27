import type { Metadata } from "next";
import Link from "next/link";
import { FileText, ArrowRight } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Trucking Templates & Carrier Packet Tools",
  description:
    "Free carrier invoice maker, dispatch checklist, and rate confirmation templates at odispatch.us.",
};

export default function TemplatesPage() {
  const templates = [
    {
      title: "Freight Invoice Generator (PDF Print-Ready)",
      desc: "Generate clean broker & factoring invoices with linehaul, detention, and lumper charges.",
      href: "/tools/invoice-generator/",
    },
    {
      title: "General Business Invoice Maker",
      desc: "Printable multi-line invoice template for carriers, repair shops, and contractors.",
      href: "/tools/general-invoice-maker/",
    },
    {
      title: "Carrier Onboarding Document Checklist",
      desc: "MC letter, $1M COI, W9, CDL, and factoring NOA requirements ready for 48-hour setup.",
      href: "/get-started/",
    },
  ];

  return (
    <>
      <section className="gradient-dark text-white py-14">
        <div className="container-wide max-w-4xl">
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Trucking Templates &amp; Checklists
          </h1>
          <p className="mt-3 text-secondary-200 max-w-2xl">
            Interactive carrier paperwork tools to keep billing fast and
            compliant.
          </p>
        </div>
      </section>

      <section className="section-padding bg-secondary-50">
        <div className="container-wide grid md:grid-cols-3 gap-6 max-w-5xl">
          {templates.map((t) => (
            <Link
              key={t.title}
              href={t.href}
              className="card card-hover p-6 flex flex-col"
            >
              <FileText className="h-6 w-6 text-primary-600 mb-3" />
              <h2 className="text-lg font-bold text-secondary-900">{t.title}</h2>
              <p className="text-sm text-secondary-600 mt-2 flex-1">{t.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary-600">
                Open <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
