import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CmsSiteProvider } from "@/components/CmsSiteContext";
import { getSiteCmsConfig } from "@/lib/cms-db";

export async function generateMetadata(): Promise<Metadata> {
  const { brand } = await getSiteCmsConfig();
  return {
    metadataBase: new URL(brand.url),
    title: {
      default: `Truck Dispatch Services 2026 | ${brand.semiRate}/Wk Flat — No Contracts - ${brand.name}`,
      template: `%s | ${brand.name}`,
    },
    description: `${brand.name} is a flat-rate truck dispatch service for owner-operators — ${brand.semiRate}/week for semis (dry van, reefer, flatbed, step deck, power only) and ${brand.boxHotshotRate}/week for box truck & hotshot. Unlimited loads, no contracts, 24/7 support. Call ${brand.phoneDisplay}.`,
    openGraph: {
      siteName: brand.name,
      url: brand.url,
      type: "website",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cms = await getSiteCmsConfig();

  return (
    <html lang="en" className="overflow-x-clip">
      <body className="min-h-screen flex flex-col overflow-x-clip bg-white text-secondary-900">
        <CmsSiteProvider
          brand={cms.brand}
          ctaTitle={cms.hero.ctaTitle}
          ctaSubtitle={cms.hero.ctaSubtitle}
        >
          <Header
            brand={cms.brand}
            equipmentList={cms.equipment}
            supportServices={cms.services}
          />
          <main className="flex-1">{children}</main>
          <Footer
            brand={cms.brand}
            equipmentList={cms.equipment}
            footerHeadline={cms.hero.footerHeadline}
            footerSubheadline={cms.hero.footerSubheadline}
            footerDescription={cms.hero.footerDescription}
          />
        </CmsSiteProvider>
      </body>
    </html>
  );
}
