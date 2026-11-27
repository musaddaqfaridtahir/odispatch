import type { Metadata } from "next";
import Link from "next/link";
import { GLOSSARY_TERMS } from "@/lib/reference-data";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Trucking Industry Glossary",
  description:
    "Clear definitions of freight dispatch, broker, factoring, detention, TONU, and FMCSA authority terms.",
};

export default function GlossaryPage() {
  return (
    <>
      <section className="gradient-dark text-white py-14">
        <div className="container-wide max-w-4xl">
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Trucking &amp; Dispatch Glossary
          </h1>
          <p className="mt-3 text-secondary-200 max-w-2xl">
            Plain-English definitions for essential freight dispatch, broker,
            and owner-operator financial terms.
          </p>
        </div>
      </section>

      <section className="section-padding bg-secondary-50">
        <div className="container-wide grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GLOSSARY_TERMS.map((item) => (
            <Link
              key={item.slug}
              href={`/resources/glossary/${item.slug}/`}
              className="card card-hover p-6 flex flex-col"
            >
              <span className="text-xs font-bold uppercase text-primary-600">
                {item.short}
              </span>
              <h2 className="mt-1 text-lg font-bold text-secondary-900">
                {item.term}
              </h2>
              <p className="mt-2 text-sm text-secondary-600 leading-relaxed flex-1">
                {item.definition}
              </p>
              <span className="mt-4 text-xs font-bold text-primary-600">
                Read term →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
