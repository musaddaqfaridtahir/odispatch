import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Phone, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { REFERENCE_HUB_DATA } from "@/lib/reference-data";
import { CtaBanner } from "@/components/CtaBanner";

export function generateStaticParams() {
  return Object.keys(REFERENCE_HUB_DATA).map((hub) => ({ hub }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ hub: string }>;
}): Promise<Metadata> {
  const { hub } = await params;
  const page = REFERENCE_HUB_DATA[hub];
  if (!page) return { title: "Trucking Reference" };
  return {
    title: page.title,
    description: page.description,
  };
}

export default async function ReferenceHubPage({
  params,
}: {
  params: Promise<{ hub: string }>;
}) {
  const { hub } = await params;
  const page = REFERENCE_HUB_DATA[hub];
  if (!page) notFound();

  return (
    <>
      <section className="gradient-dark text-white py-14">
        <div className="container-wide max-w-4xl">
          <p className="text-accent-400 font-semibold text-sm mb-2">
            {page.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold">{page.title}</h1>
          <p className="mt-3 text-secondary-200 max-w-2xl text-base sm:text-lg">
            {page.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/get-started/" className="btn-primary text-sm">
              Start Flat-Rate Dispatch <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={SITE.phoneHref} className="btn-accent text-sm">
              <Phone className="h-4 w-4" />
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="section-padding bg-secondary-50">
        <div className="container-wide max-w-4xl grid sm:grid-cols-2 gap-5">
          {page.items.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl border border-secondary-200 bg-white p-6 space-y-2.5"
            >
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-primary-600 bg-primary-50 px-2.5 py-1 rounded-full">
                {item.badge}
              </span>
              <h2 className="text-lg font-bold text-secondary-900 flex items-start gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>{item.name}</span>
              </h2>
              <p className="text-sm text-secondary-600 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
