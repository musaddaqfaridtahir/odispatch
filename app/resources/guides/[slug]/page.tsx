import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { HOW_TO_GUIDES } from "@/lib/reference-data";
import { CtaBanner } from "@/components/CtaBanner";

export function generateStaticParams() {
  return HOW_TO_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = HOW_TO_GUIDES.find((g) => g.slug === slug);
  if (!guide) return { title: "Carrier Guide" };
  return { title: guide.title, description: guide.summary };
}

export default async function SingleGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = HOW_TO_GUIDES.find((g) => g.slug === slug);
  if (!guide) notFound();

  return (
    <>
      <section className="gradient-dark text-white py-14">
        <div className="container-wide max-w-3xl">
          <Link
            href="/resources/guides/"
            className="inline-flex items-center gap-1 text-xs font-semibold text-accent-400 hover:underline mb-3"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Carrier Guides
          </Link>
          <p className="text-xs font-semibold text-secondary-300">
            {guide.short} · {guide.readTime}
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-1">
            {guide.title}
          </h1>
          <p className="mt-4 text-secondary-200">{guide.summary}</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide max-w-3xl space-y-4">
          <h2 className="text-xl font-bold text-secondary-900">
            Key Action Steps
          </h2>
          <div className="space-y-3">
            {guide.bullets.map((b) => (
              <div
                key={b}
                className="rounded-xl border border-secondary-200 p-4 flex items-start gap-3 text-sm text-secondary-700"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
