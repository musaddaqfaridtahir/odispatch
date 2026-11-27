import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { FREE_TOOLS } from "@/lib/data";
import {
  CostPerMileCalculator,
  DispatchSavingsCalculator,
  FuelCostCalculator,
  DeadheadCalculator,
  IftaCalculator,
  EarningsCalculator,
  InvoiceGenerator,
  CarrierLookupTool,
} from "@/components/TruckingCalculators";
import { CtaBanner } from "@/components/CtaBanner";

export function generateStaticParams() {
  return FREE_TOOLS.map((t) => ({ tool: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tool: string }>;
}): Promise<Metadata> {
  const { tool } = await params;
  const item = FREE_TOOLS.find((t) => t.slug === tool);
  if (!item) return { title: "Trucking Tool" };
  return {
    title: item.name,
    description: item.description,
  };
}

export default async function SingleToolPage({
  params,
  searchParams,
}: {
  params: Promise<{ tool: string }>;
  searchParams: Promise<{ q?: string; type?: string }>;
}) {
  const { tool } = await params;
  const sp = await searchParams;
  const item = FREE_TOOLS.find((t) => t.slug === tool);
  if (!item) notFound();

  return (
    <>
      <section className="gradient-dark text-white py-12">
        <div className="container-wide max-w-5xl">
          <Link
            href="/tools/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-400 hover:underline mb-3"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Free Trucking Tools
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold">{item.name}</h1>
          <p className="mt-2 text-secondary-200 max-w-2xl text-sm sm:text-base">
            {item.description}
          </p>
        </div>
      </section>

      <section className="section-padding bg-secondary-50">
        <div className="container-wide max-w-5xl">
          {tool === "cost-per-mile-calculator" && <CostPerMileCalculator />}
          {tool === "dispatch-savings-calculator" && (
            <DispatchSavingsCalculator />
          )}
          {tool === "fuel-cost-calculator" && <FuelCostCalculator />}
          {tool === "deadhead-calculator" && <DeadheadCalculator />}
          {tool === "ifta-calculator" && <IftaCalculator />}
          {tool === "earnings-calculator" && <EarningsCalculator />}
          {(tool === "invoice-generator" ||
            tool === "general-invoice-maker") && <InvoiceGenerator />}
          {tool === "carrier-lookup" && (
            <CarrierLookupTool
              initialQuery={sp?.q || ""}
              initialType={sp?.type || "all"}
            />
          )}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
