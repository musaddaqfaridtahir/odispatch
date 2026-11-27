import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CarrierLookupTool } from "@/components/TruckingCalculators";
import { CtaBanner } from "@/components/CtaBanner";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const label = slug.join(" ").replace(/-/g, " ");
  return {
    title: `Carriers Directory — ${label}`,
    description: `Motor carrier directory filtered by ${label} on odispatch.us.`,
  };
}

export default async function CarriersFilterPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const last = slug[slug.length - 1] || "";
  const formatted = last
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <>
      <section className="gradient-dark text-white py-14">
        <div className="container-wide max-w-4xl">
          <Link
            href="/carriers/"
            className="inline-flex items-center gap-1 text-xs font-semibold text-accent-400 hover:underline mb-3"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Carriers
          </Link>
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            {formatted} Motor Carriers Directory
          </h1>
          <p className="mt-3 text-secondary-200 max-w-2xl">
            Verified authority summaries and dispatch readiness for{" "}
            {formatted} trucking operations.
          </p>
        </div>
      </section>

      <section className="section-padding bg-secondary-50">
        <div className="container-wide max-w-5xl">
          <CarrierLookupTool />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
