import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { GLOSSARY_TERMS } from "@/lib/reference-data";
import { CtaBanner } from "@/components/CtaBanner";

export function generateStaticParams() {
  return GLOSSARY_TERMS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const term = GLOSSARY_TERMS.find((t) => t.slug === slug);
  if (!term) return { title: "Trucking Glossary" };
  return { title: `${term.term} — Trucking Glossary`, description: term.definition };
}

export default async function GlossaryTermPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const term = GLOSSARY_TERMS.find((t) => t.slug === slug);
  if (!term) notFound();

  return (
    <>
      <section className="gradient-dark text-white py-14">
        <div className="container-wide max-w-3xl">
          <Link
            href="/resources/glossary/"
            className="inline-flex items-center gap-1 text-xs font-semibold text-accent-400 hover:underline mb-3"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Glossary Terms
          </Link>
          <p className="text-xs font-bold uppercase text-primary-300">{term.short}</p>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-1">
            {term.term}
          </h1>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide max-w-3xl">
          <div className="rounded-2xl border border-secondary-200 p-7 text-base text-secondary-700 leading-relaxed">
            {term.definition}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
