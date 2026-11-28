"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Phone,
  ChevronDown,
  Globe,
  Menu,
  X,
  Truck,
  ArrowRight,
  Wrench,
  BookOpen,
  ShieldCheck,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import {
  DEFAULT_CMS_CONFIG,
  type SiteBrandCms,
} from "@/lib/cms-schema";
import {
  FREE_TOOLS,
  type EquipmentItem,
  type SupportService,
} from "@/lib/data";

type OpenMenu = "dispatch" | "resources" | "services" | null;

export function Header({
  brand = DEFAULT_CMS_CONFIG.brand,
  equipmentList = DEFAULT_CMS_CONFIG.equipment,
  supportServices = DEFAULT_CMS_CONFIG.services,
}: {
  brand?: SiteBrandCms;
  equipmentList?: EquipmentItem[];
  supportServices?: SupportService[];
}) {
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<OpenMenu>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const topStates = [
    { name: "Texas", slug: "texas", note: "Major freight triangle" },
    { name: "California", slug: "california", note: "Port & produce freight" },
    { name: "Florida", slug: "florida", note: "Southeast lanes" },
    { name: "Illinois", slug: "illinois", note: "Midwest distribution" },
    { name: "Pennsylvania", slug: "pennsylvania", note: "Northeast corridor" },
    { name: "Georgia", slug: "georgia", note: "Atlanta logistics hub" },
  ];

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        ref={navRef}
        className="sticky top-0 z-50 transition-all duration-300 bg-white border-b border-[#E2E8F0] shadow-xs"
      >
        {/* Top Deep Logo Blue utility bar */}
        <div className="bg-[#06386B] text-white py-2">
          <div className="container-wide flex items-center justify-between text-sm">
            <p className="hidden sm:flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 bg-white/10 px-2.5 py-0.5 rounded-full text-xs font-medium">
                <span className="w-2 h-2 bg-[#059669] rounded-full animate-pulse" />
                {brand.availability}
              </span>
              <span className="text-slate-400">|</span>
              <span className="text-xs sm:text-sm text-slate-200">
                0% Commission · No Long-Term Contracts
              </span>
            </p>
            <div className="flex items-center gap-4 mx-auto sm:mx-0">
              <a
                href={brand.phoneHref}
                className="flex items-center gap-2 hover:text-[#FEA500] transition-colors font-semibold group text-xs sm:text-sm"
              >
                <span className="p-1 bg-white/10 rounded-full group-hover:bg-[#FEA500] group-hover:text-[#0F172A] transition-colors">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                {brand.phoneDisplay}
              </a>
              <span className="hidden md:inline text-slate-500">|</span>
              <a
                href={`mailto:${brand.email}`}
                className="hidden md:inline hover:text-[#FEA500] transition-colors text-xs sm:text-sm text-slate-200"
              >
                {brand.email}
              </a>
            </div>
          </div>
        </div>

        {/* Main navigation bar */}
        <nav
          className="relative container-wide py-3 lg:py-3.5"
          aria-label="Main navigation"
        >
          <div className="flex items-center justify-between gap-4">
            <BrandLogo brandName={brand.name} domainName={brand.domain} />

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-0.5">
              {/* Dispatch Dropdown Trigger */}
              <div>
                <button
                  type="button"
                  id="open-dispatch-menu"
                  aria-expanded={openMenu === "dispatch"}
                  onClick={() =>
                    setOpenMenu(openMenu === "dispatch" ? null : "dispatch")
                  }
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    openMenu === "dispatch"
                      ? "bg-[#EBF5FC] text-[#0772B8]"
                      : "text-[#334155] hover:text-[#0772B8] hover:bg-[#F8FAFC]"
                  }`}
                >
                  Dispatch
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      openMenu === "dispatch" ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

              {/* Resources Dropdown Trigger */}
              <div>
                <button
                  type="button"
                  id="open-resources-menu"
                  aria-expanded={openMenu === "resources"}
                  onClick={() =>
                    setOpenMenu(openMenu === "resources" ? null : "resources")
                  }
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    openMenu === "resources"
                      ? "bg-[#EBF5FC] text-[#0772B8]"
                      : "text-[#334155] hover:text-[#0772B8] hover:bg-[#F8FAFC]"
                  }`}
                >
                  Resources
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      openMenu === "resources" ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

              {/* Services Dropdown Trigger */}
              <div className="relative">
                <button
                  type="button"
                  id="open-services-menu"
                  aria-expanded={openMenu === "services"}
                  onClick={() =>
                    setOpenMenu(openMenu === "services" ? null : "services")
                  }
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    openMenu === "services"
                      ? "bg-[#EBF5FC] text-[#0772B8]"
                      : "text-[#334155] hover:text-[#0772B8] hover:bg-[#F8FAFC]"
                  }`}
                >
                  Services
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      openMenu === "services" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openMenu === "services" && (
                  <div className="absolute left-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-xl border border-[#E2E8F0] p-3 z-50">
                    <div className="space-y-1">
                      {supportServices.slice(0, 6).map((svc) => (
                        <Link
                          key={svc.id}
                          href={svc.href}
                          onClick={closeAll}
                          className="block rounded-xl p-2.5 hover:bg-[#F8FAFC] transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-[#0F172A]">
                              {svc.title}
                            </span>
                            <span className="text-xs font-semibold text-[#B45309]">
                              {svc.price}
                            </span>
                          </div>
                          <p className="text-xs text-[#64748B] mt-0.5">
                            {svc.description}
                          </p>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-2 pt-2 border-t border-[#E2E8F0]">
                      <Link
                        href="/services/"
                        onClick={closeAll}
                        className="flex items-center justify-between px-2.5 py-1.5 text-sm font-semibold text-[#0772B8] hover:text-[#B45309]"
                      >
                        View all services
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/pricing/"
                onClick={closeAll}
                className="px-3 py-2 rounded-lg text-sm font-medium text-[#334155] hover:text-[#0772B8] hover:bg-[#F8FAFC] transition-all"
              >
                Pricing
              </Link>
              <Link
                href="/about/"
                onClick={closeAll}
                className="px-3 py-2 rounded-lg text-sm font-medium text-[#334155] hover:text-[#0772B8] hover:bg-[#F8FAFC] transition-all"
              >
                About
              </Link>
              <Link
                href="/careers/"
                onClick={closeAll}
                className="px-3 py-2 rounded-lg text-sm font-medium text-[#334155] hover:text-[#0772B8] hover:bg-[#F8FAFC] transition-all"
              >
                Driver Jobs
              </Link>
              <Link
                href="/careers/hire/"
                onClick={closeAll}
                className="px-3 py-2 rounded-lg text-sm font-medium text-[#334155] hover:text-[#0772B8] hover:bg-[#F8FAFC] transition-all"
              >
                Hire Drivers
              </Link>
              <Link
                href="/contact/"
                onClick={closeAll}
                className="px-3 py-2 rounded-lg text-sm font-medium text-[#334155] hover:text-[#0772B8] hover:bg-[#F8FAFC] transition-all"
              >
                Contact
              </Link>
            </div>

            {/* Right CTAs */}
            <div className="hidden lg:flex items-center gap-2">
              <Link
                href="/lookup/"
                onClick={closeAll}
                className="inline-flex items-center gap-1.5 bg-emerald-50 text-[#059669] hover:bg-emerald-100 border border-emerald-200 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                <ShieldCheck className="h-4 w-4" />
                FMCSA Lookup
              </Link>
              <a
                href={brand.phoneHref}
                className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-sm font-medium text-[#334155] hover:text-[#0772B8] hover:bg-[#F8FAFC] transition-colors"
              >
                <Phone className="h-4 w-4" />
                Call
              </a>
              <Link
                href="/get-started/"
                onClick={closeAll}
                className="btn-accent !py-2.5 !px-4 text-sm"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              className="lg:hidden p-2 rounded-lg text-[#334155] hover:bg-[#F1F5F9]"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Desktop Dispatch Mega Menu */}
          {openMenu === "dispatch" && (
            <div className="hidden lg:block absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-[#E2E8F0] p-6 z-50">
              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-9">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Equipment Dispatch (Flat {brand.semiRate}/wk Semi ·{" "}
                      {brand.boxHotshotRate}/wk Box &amp; Hotshot)
                    </h3>
                    <Link
                      href="/dispatch/"
                      onClick={closeAll}
                      className="text-xs font-semibold text-[#B45309] hover:underline"
                    >
                      All Equipment &amp; States →
                    </Link>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {equipmentList.map((eq) => (
                      <Link
                        key={eq.slug}
                        href={`/dispatch/${eq.slug}/`}
                        onClick={closeAll}
                        className="group rounded-xl p-2.5 border border-transparent hover:border-[#E2E8F0] hover:bg-[#F8FAFC] transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-[#0F172A] group-hover:text-[#0772B8]">
                            {eq.shortName}
                          </span>
                          <span className="text-[11px] font-semibold text-[#B45309] bg-[#FFF8EB] px-2 py-0.5 rounded-full">
                            {eq.rate}
                          </span>
                        </div>
                        <p className="text-xs text-[#64748B] mt-1 line-clamp-1">
                          {eq.shortSummary}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="col-span-3 border-l border-[#E2E8F0] pl-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Top Freight States
                  </h3>
                  <div className="space-y-1.5">
                    {topStates.map((st) => (
                      <Link
                        key={st.slug}
                        href={`/dispatch/dry-van-freight/${st.slug}/`}
                        onClick={closeAll}
                        className="block rounded-lg px-2.5 py-1.5 hover:bg-[#F8FAFC]"
                      >
                        <div className="text-sm font-semibold text-[#0F172A]">
                          {st.name}
                        </div>
                        <div className="text-xs text-[#64748B]">{st.note}</div>
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/dispatch/#states"
                    onClick={closeAll}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#0772B8] hover:text-[#B45309]"
                  >
                    View All 50 States
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Desktop Resources Mega Menu */}
          {openMenu === "resources" && (
            <div className="hidden lg:block absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-[#E2E8F0] p-6 z-50">
              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-[#059669]" />
                    Directories &amp; Lookups
                  </h3>
                  <div className="grid grid-cols-2 gap-1.5">
                    {[
                      { label: "Live FMCSA Lookup", href: "/lookup/" },
                      { label: "NHTSA VIN Decoder", href: "/vin/" },
                      { label: "CDL Driving Guide", href: "/cdl-driving-guide/" },
                      { label: "CDL Practice Tests", href: "/cdl-practice-test/" },
                      { label: "Driving Schools", href: "/truck-driving-schools/" },
                      { label: "ELD Device Checker", href: "/eld-directory/" },
                      { label: "Freight Brokers", href: "/broker/" },
                      { label: "Truck Models", href: "/trucks/" },
                      { label: "License Plate Guide", href: "/plate/" },
                    ].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeAll}
                        className="text-sm text-[#334155] hover:text-[#0772B8] hover:bg-[#F8FAFC] rounded-lg px-2.5 py-1.5 font-medium"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="col-span-4 border-l border-[#E2E8F0] pl-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4 text-[#0772B8]" />
                    Guides &amp; Glossary
                  </h3>
                  <div className="space-y-1.5">
                    {[
                      { label: "Broker Verification", sub: "Vet brokers", href: "/resources/guides/broker-verification/" },
                      { label: "Rate Negotiation", sub: "Lift spot RPM", href: "/resources/guides/rate-negotiation/" },
                      { label: "Owner Operator Costs", sub: "Break-even CPM", href: "/resources/guides/owner-operator-costs/" },
                      { label: "How Factoring Works", sub: "Cash flow guide", href: "/resources/guides/how-factoring-works/" },
                      { label: "Best Factoring Options", sub: "2026 review", href: "/resources/best/factoring-companies/" },
                      { label: "Best Load Boards", sub: "Platform guide", href: "/resources/best/load-boards/" },
                    ].map((g) => (
                      <Link
                        key={g.href}
                        href={g.href}
                        onClick={closeAll}
                        className="flex items-center justify-between rounded-lg px-2.5 py-1.5 hover:bg-[#F8FAFC]"
                      >
                        <span className="text-sm font-medium text-[#0F172A]">
                          {g.label}
                        </span>
                        <span className="text-xs text-[#64748B]">{g.sub}</span>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-3 flex gap-4">
                    <Link
                      href="/resources/glossary/"
                      onClick={closeAll}
                      className="text-xs font-semibold text-[#0772B8] hover:underline"
                    >
                      Glossary →
                    </Link>
                    <Link
                      href="/resources/"
                      onClick={closeAll}
                      className="text-xs font-semibold text-[#0772B8] hover:underline"
                    >
                      Resource Center →
                    </Link>
                  </div>
                </div>
                <div className="col-span-4 border-l border-[#E2E8F0] pl-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                    <Wrench className="h-4 w-4 text-[#D97706]" />
                    Free Trucking Tools
                  </h3>
                  <div className="space-y-1.5">
                    {FREE_TOOLS.slice(0, 6).map((t) => (
                      <Link
                        key={t.slug}
                        href={`/tools/${t.slug}/`}
                        onClick={closeAll}
                        className="flex items-center justify-between rounded-lg px-2.5 py-1.5 hover:bg-[#F8FAFC]"
                      >
                        <span className="text-sm font-medium text-[#0F172A]">
                          {t.shortName}
                        </span>
                        <span className="text-xs text-[#64748B]">
                          {t.category}
                        </span>
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/tools/"
                    onClick={closeAll}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#B45309] hover:text-[#92400E]"
                  >
                    All Free Tools
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Mobile Drawer */}
          {mobileOpen && (
            <div className="lg:hidden mt-3 pt-3 border-t border-[#E2E8F0] space-y-2 pb-4 max-h-[75vh] overflow-y-auto">
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion(
                      mobileAccordion === "dispatch" ? null : "dispatch"
                    )
                  }
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
                >
                  <span className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-[#0772B8]" />
                    Dispatch Equipment
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileAccordion === "dispatch" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileAccordion === "dispatch" && (
                  <div className="pl-4 pr-2 py-2 grid grid-cols-2 gap-1.5">
                    {equipmentList.map((eq) => (
                      <Link
                        key={eq.slug}
                        href={`/dispatch/${eq.slug}/`}
                        onClick={closeAll}
                        className="text-xs font-medium text-[#334155] hover:text-[#0772B8] py-1.5 px-2 rounded bg-[#F8FAFC]"
                      >
                        {eq.shortName}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion(
                      mobileAccordion === "services" ? null : "services"
                    )
                  }
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileAccordion === "services" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileAccordion === "services" && (
                  <div className="pl-4 pr-2 py-1 space-y-1">
                    {supportServices.map((svc) => (
                      <Link
                        key={svc.id}
                        href={svc.href}
                        onClick={closeAll}
                        className="block text-sm text-[#334155] hover:text-[#0772B8] py-1.5"
                      >
                        {svc.title} ({svc.price})
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion(
                      mobileAccordion === "resources" ? null : "resources"
                    )
                  }
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
                >
                  <span>Resources &amp; Tools</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileAccordion === "resources" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileAccordion === "resources" && (
                  <div className="pl-4 pr-2 py-1 space-y-1">
                    <Link href="/lookup/" onClick={closeAll} className="block text-sm text-[#334155] py-1.5">
                      Live FMCSA Carrier Lookup
                    </Link>
                    <Link href="/vin/" onClick={closeAll} className="block text-sm text-[#334155] py-1.5">
                      NHTSA VIN Decoder
                    </Link>
                    <Link href="/tools/" onClick={closeAll} className="block text-sm text-[#334155] py-1.5">
                      Free Trucking Calculators
                    </Link>
                    <Link href="/resources/guides/" onClick={closeAll} className="block text-sm text-[#334155] py-1.5">
                      Owner-Operator Guides
                    </Link>
                    <Link href="/resources/glossary/" onClick={closeAll} className="block text-sm text-[#334155] py-1.5">
                      Trucking Glossary
                    </Link>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-1.5 px-2 pt-1">
                <Link href="/pricing/" onClick={closeAll} className="px-3 py-2 rounded-lg text-sm font-medium text-[#334155] bg-[#F8FAFC]">
                  Pricing
                </Link>
                <Link href="/about/" onClick={closeAll} className="px-3 py-2 rounded-lg text-sm font-medium text-[#334155] bg-[#F8FAFC]">
                  About
                </Link>
                <Link href="/careers/" onClick={closeAll} className="px-3 py-2 rounded-lg text-sm font-medium text-[#334155] bg-[#F8FAFC]">
                  Driver Jobs
                </Link>
                <Link href="/careers/hire/" onClick={closeAll} className="px-3 py-2 rounded-lg text-sm font-medium text-[#334155] bg-[#F8FAFC]">
                  Hire Drivers
                </Link>
                <Link href="/website-design/" onClick={closeAll} className="px-3 py-2 rounded-lg text-sm font-medium text-[#0772B8] bg-[#EBF5FC] inline-flex items-center gap-1">
                  <Globe className="h-3.5 w-3.5" />
                  Websites
                </Link>
                <Link href="/contact/" onClick={closeAll} className="px-3 py-2 rounded-lg text-sm font-medium text-[#334155] bg-[#F8FAFC]">
                  Contact
                </Link>
              </div>
              <div className="px-2 pt-2">
                <Link
                  href="/get-started/"
                  onClick={closeAll}
                  className="btn-accent w-full text-center text-sm"
                >
                  Get Started Free
                </Link>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Mobile Sticky Bottom CTA Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 shadow-[0_-4px_20px_rgba(15,23,42,0.14)] border-t border-[#E2E8F0]">
        <a
          href={brand.phoneHref}
          className="flex items-center justify-center gap-2 bg-white text-[#06386B] font-bold py-3.5 text-sm"
        >
          <Phone className="h-4 w-4 text-[#0772B8]" />
          Call
        </a>
        <Link
          href="/get-started/"
          className="flex items-center justify-center bg-[#FEA500] hover:bg-[#E08E00] text-[#0F172A] font-bold py-3.5 text-sm transition-colors"
        >
          Get Started Free
        </Link>
      </div>
    </>
  );
}
