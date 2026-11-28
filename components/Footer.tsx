import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import {
  DEFAULT_CMS_CONFIG,
  type SiteBrandCms,
} from "@/lib/cms-schema";
import type { EquipmentItem } from "@/lib/data";

export function Footer({
  brand = DEFAULT_CMS_CONFIG.brand,
  equipmentList = DEFAULT_CMS_CONFIG.equipment,
  footerHeadline = DEFAULT_CMS_CONFIG.hero.footerHeadline,
  footerSubheadline = DEFAULT_CMS_CONFIG.hero.footerSubheadline,
  footerDescription = DEFAULT_CMS_CONFIG.hero.footerDescription,
}: {
  brand?: SiteBrandCms;
  equipmentList?: EquipmentItem[];
  footerHeadline?: string;
  footerSubheadline?: string;
  footerDescription?: string;
}) {
  const footerStates = [
    { name: "Texas", slug: "texas" },
    { name: "California", slug: "california" },
    { name: "Florida", slug: "florida" },
    { name: "Illinois", slug: "illinois" },
    { name: "Georgia", slug: "georgia" },
    { name: "Ohio", slug: "ohio" },
    { name: "Pennsylvania", slug: "pennsylvania" },
    { name: "New York", slug: "new-york" },
    { name: "Michigan", slug: "michigan" },
    { name: "New Jersey", slug: "new-jersey" },
  ];

  return (
    <footer className="bg-[#0F172A] text-white pb-20 md:pb-0">
      {/* Top Deep Logo Blue Pre-Footer Band */}
      <div className="bg-[#06386B] border-b border-white/10">
        <div className="container-wide py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                {footerHeadline}
              </h3>
              <p className="text-slate-300 mt-2">
                {footerSubheadline}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <a
                href={brand.phoneHref}
                className="btn-accent px-8 py-4 text-base sm:text-lg font-bold"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                {brand.phoneDisplay}
              </a>
              <Link
                href="/contact/"
                className="btn-outline border-white/80 text-white hover:bg-white/10 px-8 py-4 text-base sm:text-lg"
              >
                Contact Dispatch
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="container-wide py-16">
        {/* Brand + Main Footer Columns */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 pb-12 border-b border-slate-800">
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo dark brandName={brand.name} domainName={brand.domain} />
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {footerDescription}
            </p>
            <p className="text-xs text-slate-400">
              {brand.tagline} · {brand.serviceSummary}
            </p>
            <div className="space-y-2.5 pt-2 text-sm text-slate-200">
              <a
                href={brand.phoneHref}
                className="flex items-center gap-2.5 hover:text-[#FEA500] transition-colors font-semibold"
              >
                <Phone className="h-4 w-4 text-[#FEA500]" />
                {brand.phoneDisplay}
              </a>
              <a
                href={`mailto:${brand.email}`}
                className="flex items-center gap-2.5 hover:text-[#FEA500] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#FEA500]" />
                {brand.email}
              </a>
              <div className="flex items-center gap-2.5 text-slate-300">
                <MapPin className="h-4 w-4 text-[#FEA500]" />
                {brand.address}
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <Clock className="h-4 w-4 text-[#059669]" />
                {brand.availability}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-bold text-white mb-4 text-sm">Services</h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/services/#dispatch-service" className="hover:text-white">
                  Dispatch Service
                </Link>
              </li>
              <li>
                <Link href="/services/#mc-setup" className="hover:text-white">
                  MC Authority Setup
                </Link>
              </li>
              <li>
                <Link href="/services/factoring/" className="hover:text-white">
                  Factoring Assistance
                </Link>
              </li>
              <li>
                <Link href="/services/compliance/" className="hover:text-white">
                  Compliance &amp; Permits
                </Link>
              </li>
              <li>
                <Link href="/services/#accounting" className="hover:text-white">
                  Accounting Services
                </Link>
              </li>
              <li>
                <Link href="/website-design/" className="hover:text-white">
                  Custom Carrier Websites
                </Link>
              </li>
              <li>
                <Link href="/services/" className="text-[#FEA500] hover:underline">
                  All Services
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-bold text-white mb-4 text-sm">Dispatch</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              {equipmentList.slice(0, 9).map((eq) => (
                <li key={eq.slug}>
                  <Link
                    href={`/dispatch/${eq.slug}/`}
                    className="hover:text-white"
                  >
                    {eq.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/dispatch/" className="text-[#FEA500] hover:underline">
                  All 14 Equipment Types
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-bold text-white mb-4 text-sm">Resources</h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/lookup/" className="hover:text-white font-semibold text-emerald-400">
                  Live FMCSA Lookup
                </Link>
              </li>
              <li>
                <Link href="/vin/" className="hover:text-white">
                  NHTSA VIN Decoder
                </Link>
              </li>
              <li>
                <Link href="/resources/" className="hover:text-white">
                  Knowledge Center
                </Link>
              </li>
              <li>
                <Link href="/resources/glossary/" className="hover:text-white">
                  Trucking Glossary
                </Link>
              </li>
              <li>
                <Link href="/resources/guides/" className="hover:text-white">
                  How-To Guides
                </Link>
              </li>
              <li>
                <Link href="/tools/" className="hover:text-white">
                  Free Calculators
                </Link>
              </li>
              <li>
                <Link href="/dot-drug-testing/" className="hover:text-white">
                  DOT Drug Testing
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-bold text-white mb-4 text-sm">Company</h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/get-started/" className="hover:text-white font-semibold text-[#FEA500]">
                  Get Started
                </Link>
              </li>
              <li>
                <Link href="/about/" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/pricing/" className="hover:text-white">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/careers/" className="hover:text-white">
                  Driver Jobs
                </Link>
              </li>
              <li>
                <Link href="/careers/hire/" className="hover:text-white">
                  Hire a Driver
                </Link>
              </li>
              <li>
                <Link href="/lease-on/" className="hover:text-white">
                  Lease On vs Own MC
                </Link>
              </li>
              <li>
                <Link href="/referral/" className="hover:text-white">
                  Referral Program
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Dispatch Services by State Strip */}
        <div className="py-6 border-b border-slate-800">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
            Dispatch Services by State
          </p>
          <div className="flex flex-wrap gap-2">
            {footerStates.map((st) => (
              <Link
                key={st.slug}
                href={`/dispatch/dry-van-freight/${st.slug}/`}
                className="text-xs px-3 py-1.5 rounded-full bg-slate-800 text-slate-200 hover:bg-[#FEA500] hover:text-[#0F172A] font-medium transition-colors"
              >
                {st.name}
              </Link>
            ))}
            <Link
              href="/dispatch/#states"
              className="text-xs px-3 py-1.5 rounded-full bg-[#06386B] text-slate-100 border border-[#0772B8]/50 hover:bg-[#FEA500] hover:border-[#FEA500] hover:text-[#0F172A] transition-colors font-semibold"
            >
              All 50 States →
            </Link>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <p>{brand.legalFooter}</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy/" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms/" className="hover:text-white">
              Terms
            </Link>
            <Link href="/dispatch/#states" className="hover:text-white">
              50-State Directory
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
