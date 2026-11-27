import type { Metadata } from "next";
import { VinDecoderClient } from "@/components/VinDecoderClient";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Commercial Truck & Trailer VIN Decoder",
  description:
    "Decode any 17-character commercial semi-truck, box truck, hotshot, or trailer VIN to verify manufacturer, model year, assembly country, and serial.",
};

export default async function VinPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const sp = await searchParams;

  return (
    <>
      <section className="gradient-dark text-white py-14">
        <div className="container-wide max-w-4xl">
          <p className="text-accent-400 font-semibold text-sm mb-2">
            Trucks &amp; Vehicle Records
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Commercial Truck &amp; Trailer VIN Decoder
          </h1>
          <p className="mt-3 text-secondary-200 max-w-2xl">
            Instantly inspect 17-character Freightliner, Kenworth, Peterbilt,
            Volvo, Mack, Ram, Ford, and semi-trailer VIN codes.
          </p>
        </div>
      </section>

      <section className="section-padding bg-secondary-50">
        <div className="container-wide max-w-4xl">
          <VinDecoderClient initialVin={sp?.q || ""} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
