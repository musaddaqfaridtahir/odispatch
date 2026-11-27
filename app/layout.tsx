import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `Truck Dispatch Services 2026 | $250/Wk Flat — No Contracts - ${SITE.name}`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "odispatch is a flat-rate truck dispatch service for owner-operators — $250/week for semis (dry van, reefer, flatbed, step deck, power only) and $350/week for box truck & hotshot. Unlimited loads, no contracts, 24/7 support. Call +1 (512) 412-3340.",
  openGraph: {
    siteName: SITE.name,
    url: SITE.url,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="overflow-x-clip">
      <body className="min-h-screen flex flex-col overflow-x-clip bg-white text-secondary-900">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
