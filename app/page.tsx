import Link from "next/link";
import {
  Phone,
  ArrowRight,
  CheckCircle2,
  XCircle,
  MapPin,
  Search,
  Globe,
  BookOpen,
  FileText,
  Award,
  Calculator,
  Briefcase,
  Users,
  Truck,
  ExternalLink,
} from "lucide-react";
import { SITE } from "@/lib/site";
import {
  EQUIPMENT_LIST,
  PROCESS_STEPS,
  COMPARISON_ROWS,
  SUPPORT_SERVICES,
  AUDIENCE_CARDS,
  US_STATES,
  HOMEPAGE_FAQS,
  TRUSTED_RESOURCES,
  DIRECTORY_COLUMNS,
} from "@/lib/data";
import { EquipmentIcon } from "@/components/EquipmentIcon";
import { HeroConsultForm } from "@/components/HeroConsultForm";
import { DirectoryLookupBar } from "@/components/DirectoryLookupBar";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBanner } from "@/components/CtaBanner";

export default function HomePage() {
  const first25States = US_STATES.slice(0, 25);

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden gradient-dark text-white">
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, rgba(7, 114, 184, 0.55) 0%, transparent 52%), radial-gradient(circle at 82% 45%, rgba(254, 165, 0, 0.22) 0%, transparent 50%)",
          }}
        />
        <div className="relative container-wide py-14 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            {/* Left Column */}
            <div className="text-white pt-2">
              <p className="text-[#FEA500] font-semibold text-sm sm:text-base mb-4">
                {SITE.tagline}
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-[3.35rem] font-extrabold leading-[1.1] tracking-tight text-white">
                Flat-Rate Truck Dispatch — Keep Rolling,{" "}
                <span className="text-[#FEA500]">
                  Skip the Load Board Grind
                </span>
              </h1>
              <p className="mt-6 text-base sm:text-lg text-slate-200 max-w-xl leading-relaxed">
                {SITE.name} gives independent carriers a dedicated dispatch desk
                for a predictable weekly fee — {SITE.semiRate}/week for semis
                (dry van, reefer, flatbed, step deck, power only) and{" "}
                {SITE.boxHotshotRate}/week for box trucks, hotshots, and vans.
                Zero percentage cuts, zero forced loads, and broker checks on
                every confirmation.
              </p>

              <div className="mt-5">
                <a
                  href="#trucking-directory"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white underline underline-offset-4 hover:text-[#FEA500] transition-colors"
                >
                  Run a live FMCSA carrier or VIN lookup
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              {/* DAT Market Spot Averages Card */}
              <div className="mt-7 rounded-xl bg-white/8 border border-white/15 backdrop-blur-sm p-4 sm:p-5 max-w-xl">
                <p className="text-xs font-medium text-slate-300">
                  US national spot benchmarks incl. fuel (market reference):
                </p>
                <div className="grid grid-cols-3 gap-4 mt-3">
                  <div>
                    <div className="text-xl sm:text-2xl font-extrabold text-white">
                      $3.01
                    </div>
                    <div className="text-xs text-slate-300">Dry Van/mi</div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-extrabold text-white">
                      $3.62
                    </div>
                    <div className="text-xs text-slate-300">Reefer/mi</div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-extrabold text-white">
                      $3.61
                    </div>
                    <div className="text-xs text-slate-300">Flatbed/mi</div>
                  </div>
                </div>
                <p className="text-[11px] text-slate-300 mt-3 leading-snug">
                  Source:{" "}
                  <a
                    href="https://www.dat.com/trendlines"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#FEA500] underline underline-offset-2 hover:text-white"
                  >
                    DAT Freight &amp; Analytics Monthly Trendlines
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  . National spot averages provide general market context only,
                  not a guaranteed load rate or take-home quote.
                </p>
              </div>

              {/* Primary Hero CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={SITE.phoneHref}
                  className="btn-accent px-6 py-3.5 text-base font-bold"
                >
                  <Phone className="h-4 w-4" />
                  {SITE.phoneDisplay}
                </a>
                <Link
                  href="/get-started/"
                  className="btn bg-white/10 hover:bg-white/20 text-white border border-white/25 px-6 py-3.5 text-base"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* 4 Logistics Trust Badges */}
              <div className="mt-6 flex flex-wrap gap-2.5 text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1.5 text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Zero Forced Dispatch
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FEA500]/45 bg-[#FEA500]/15 px-3 py-1.5 text-[#FDE68A]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  0% Commission
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-400/40 bg-white/10 px-3 py-1.5 text-slate-200">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Month-to-Month
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1.5 text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  24/7 Live Desk
                </span>
              </div>
            </div>

            {/* Right Column: Consultation Form + How It Actually Works */}
            <div className="space-y-5">
              <HeroConsultForm />

              <div className="bg-white rounded-2xl p-6 sm:p-7 text-[#0F172A] shadow-xl border border-[#E2E8F0]">
                <h2 className="text-lg font-bold text-[#0F172A]">
                  What Working With Us Looks Like
                </h2>
                <p className="text-xs sm:text-sm text-[#475569] mt-0.5">
                  Clear terms, direct broker confirmations, and zero surprises on
                  settlement day:
                </p>

                <ul className="mt-4 space-y-3">
                  {[
                    {
                      title: "We hunt freight while you log safe miles",
                      sub: "Our desk watches load boards, negotiates rates, and screens lanes",
                    },
                    {
                      title: "Final say stays with the truck owner",
                      sub: "Review every rate, commodity, and dock window before booking",
                    },
                    {
                      title: "Rate confirmations stay in your MC name",
                      sub: "Direct billing between your company, brokers, and factoring",
                    },
                    {
                      title: "Broker credit & bond verification first",
                      sub: "Active authority, $75K BMC-84 bond, and days-to-pay checked",
                    },
                  ].map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-[#059669] flex-shrink-0">
                        <CheckCircle2 className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-sm font-bold text-[#0F172A]">
                          {item.title}
                        </div>
                        <div className="text-xs text-[#64748B]">
                          {item.sub}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="grid grid-cols-2 gap-3 mt-5">
                  <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5 text-center">
                    <div className="text-2xl font-extrabold text-[#0772B8]">
                      $250
                      <span className="text-xs font-semibold text-[#64748B]">
                        /wk
                      </span>
                    </div>
                    <div className="text-[11px] text-[#475569] mt-1 leading-tight">
                      Semi — dry van, reefer, flatbed, step deck, power only
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5 text-center">
                    <div className="text-2xl font-extrabold text-[#B45309]">
                      $350
                      <span className="text-xs font-semibold text-[#64748B]">
                        /wk
                      </span>
                    </div>
                    <div className="text-[11px] text-[#475569] mt-1 leading-tight">
                      Box truck, hotshot &amp; sprinter/cargo vans
                    </div>
                  </div>
                </div>

                <p className="text-[11px] text-[#64748B] text-center mt-2.5">
                  Capped weekly rate for unlimited loads — instead of 6%–15%
                  commission cuts.
                </p>

                <div className="mt-4 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] p-3.5 text-xs text-[#334155] leading-relaxed">
                  <span className="font-bold text-[#0772B8]">
                    Straight talk:
                  </span>{" "}
                  No dispatcher can override soft freight markets. If you
                  already haul steady contract freight with trusted shippers,
                  keep doing what works. Our desk pays off when saving 10+
                  weekly admin hours and tighter broker negotiation lets you run
                  cleaner, higher-netting weeks.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUCKING TOOLS AND DIRECTORIES (Primary 4-col block kept here only) */}
      <section
        id="trucking-directory"
        className="section-padding scroll-mt-24 bg-white border-b border-[#E2E8F0]"
      >
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A]">
              Trucking tools and directories
            </h2>
            <p className="mt-3 text-base text-[#334155]">
              Verify live FMCSA USDOT/MC carrier records, decode any 17-character
              VIN via NHTSA, or jump straight to a carrier reference guide.
            </p>
          </div>

          <DirectoryLookupBar />

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DIRECTORY_COLUMNS.map((col) => (
              <div
                key={col.title}
                className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6"
              >
                <h3 className="text-base font-bold text-[#0F172A] mb-3">
                  {col.title}
                </h3>
                <ul className="divide-y divide-[#E2E8F0]">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="block py-2.5 text-sm font-medium text-[#0772B8] hover:text-[#B45309] hover:underline underline-offset-2 transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DISPATCH FOR EVERY EQUIPMENT TYPE (14 Standardized Uniform Cards) */}
      <section className="section-padding bg-[#F8FAFC]">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A]">
              Dispatch for Every Equipment Type
            </h2>
            <p className="mt-3 text-base text-[#334155]">
              Specialized lane sourcing and broker rate negotiation across all
              14 commercial truck and trailer classes.
            </p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {EQUIPMENT_LIST.map((eq) => (
              <Link
                key={eq.slug}
                href={`/dispatch/${eq.slug}/`}
                className="card card-hover p-5 h-full flex flex-col justify-between group bg-white"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-11 rounded-xl bg-[#EBF5FC] text-[#0772B8] flex items-center justify-center flex-shrink-0 group-hover:bg-[#0772B8] group-hover:text-white transition-colors">
                      <EquipmentIcon name={eq.iconName} className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#0F172A] group-hover:text-[#0772B8] transition-colors">
                      {eq.shortName}
                    </h3>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {eq.shortSummary}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#F1F5F9] flex items-center justify-between">
                  <span className="inline-flex items-center rounded-full bg-[#FFF8EB] border border-[#FCD385] px-2.5 py-0.5 text-xs font-bold text-[#B45309]">
                    {eq.rate}
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#0772B8] group-hover:translate-x-0.5 transition-all" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/dispatch/" className="btn-accent px-7 py-3.5 text-base">
              View All Dispatch Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. HOW OUR DISPATCH SERVICE WORKS (Fixed Step Number Placement) */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A]">
              How Our Dispatch Service Works
            </h2>
            <p className="mt-3 text-base text-[#334155]">
              Four straightforward steps from your intro call to direct broker
              settlement.
            </p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="relative overflow-hidden rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-xs"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-4 right-5 text-5xl font-extrabold text-slate-200/70 pointer-events-none select-none leading-none"
                >
                  {step.number}
                </span>
                <div
                  className={`relative z-10 h-12 w-12 rounded-xl ${step.iconBgClass} ${step.iconTextClass} flex items-center justify-center`}
                >
                  <EquipmentIcon name={step.iconName} className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#0F172A]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  {step.description}
                </p>
                <span className="inline-block mt-4 text-xs font-semibold text-[#0772B8] bg-[#EBF5FC] border border-[#D4EBFA] px-2.5 py-1 rounded-full">
                  {step.timing}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CARRIERS CHOOSE ODISPATCH */}
      <section className="section-padding bg-white border-t border-[#E2E8F0]">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A]">
              Why Carriers Choose {SITE.name}
            </h2>
            <p className="mt-2 text-base text-[#334155]">
              Compare transparent flat weekly pricing against traditional
              percentage commissions
            </p>
          </div>

          <div className="mt-10 max-w-4xl mx-auto overflow-x-auto rounded-2xl border border-[#E2E8F0] shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                  <th className="py-4 px-5 text-sm font-bold text-[#334155]">
                    Feature
                  </th>
                  <th className="py-4 px-5 text-sm font-extrabold text-[#06386B] bg-[#EBF5FC]">
                    {SITE.name}
                  </th>
                  <th className="py-4 px-5 text-sm font-bold text-[#475569]">
                    Typical % Dispatch
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9] text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F8FAFC]">
                    <td className="py-4 px-5 font-semibold text-[#0F172A]">
                      {row.feature}
                    </td>
                    <td className="py-4 px-5 bg-[#EBF5FC]/70 font-semibold text-[#06386B]">
                      <span className="inline-flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#059669] flex-shrink-0" />
                        {row.odispatch}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-[#475569]">
                      <span className="inline-flex items-center gap-2">
                        <XCircle className="h-4 w-4 text-slate-400 flex-shrink-0" />
                        {row.industry}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/get-started/"
              className="btn-accent px-7 py-3 text-sm sm:text-base"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={SITE.phoneHref}
              className="btn bg-white border border-[#CBD5E1] text-[#0772B8] hover:bg-[#F8FAFC] px-7 py-3 text-sm sm:text-base font-bold"
            >
              <Phone className="h-4 w-4 text-[#D97706]" />
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* 6. COMPLETE TRUCKING SUPPORT SERVICES */}
      <section className="section-padding bg-[#F8FAFC]">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A]">
              Complete Carrier Back-Office Support
            </h2>
            <p className="mt-3 text-base text-[#334155]">
              Optional administrative, permit, factoring, and staffing services
              to keep your authority compliant and rolling.
            </p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SUPPORT_SERVICES.map((svc) => (
              <Link
                key={svc.id}
                href={svc.href}
                className="card card-hover p-6 flex flex-col justify-between group bg-white"
              >
                <div>
                  <div className="h-11 w-11 rounded-xl bg-[#EBF5FC] text-[#0772B8] flex items-center justify-center mb-4 group-hover:bg-[#0772B8] group-hover:text-white transition-colors">
                    <EquipmentIcon name={svc.iconName} className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#0F172A] group-hover:text-[#0772B8] transition-colors">
                    {svc.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {svc.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#F1F5F9] text-sm font-bold text-[#B45309]">
                  {svc.price}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. HOW CAN WE HELP YOU? */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A]">
              How Can We Support Your Operation?
            </h2>
            <p className="mt-3 text-base text-[#334155]">
              Select the path that matches your fleet stage—from solo dispatch
              to driver staffing and carrier web presence.
            </p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {AUDIENCE_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className={`rounded-2xl border p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${card.bgClass}`}
              >
                <div>
                  <div
                    className={`h-11 w-11 rounded-xl flex items-center justify-center ${card.iconBgClass}`}
                  >
                    {card.iconName === "truck" && <Truck className="h-5 w-5" />}
                    {card.iconName === "briefcase" && (
                      <Briefcase className="h-5 w-5" />
                    )}
                    {card.iconName === "users" && <Users className="h-5 w-5" />}
                    {card.iconName === "globe" && <Globe className="h-5 w-5" />}
                  </div>
                  <p className={`mt-4 text-xs font-bold ${card.eyebrowClass}`}>
                    {card.eyebrow}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-[#0F172A]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {card.description}
                  </p>
                </div>
                <div className={`mt-5 text-sm font-bold ${card.ctaClass}`}>
                  {card.cta}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. DISPATCH SERVICES IN ALL 50 STATES */}
      <section className="section-padding bg-[#F8FAFC]">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A]">
              Dispatch Coverage Across All 50 States
            </h2>
            <p className="mt-3 text-base text-[#334155]">
              Explore major regional hubs, active freight commodities, and spot
              benchmarks state by state.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
            {first25States.map((st) => (
              <Link
                key={st.slug}
                href={`/dispatch/dry-van-freight/${st.slug}/`}
                className="flex items-center gap-2.5 rounded-xl bg-white border border-[#E2E8F0] px-4 py-3 text-sm font-medium text-[#0F172A] hover:border-[#0772B8] hover:text-[#0772B8] hover:shadow-sm transition-all"
              >
                <MapPin className="h-4 w-4 text-[#D97706] flex-shrink-0" />
                <span>{st.name}</span>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/dispatch/#states"
              className="btn-outline border-[#0772B8] text-[#0772B8] hover:bg-[#0772B8] hover:text-white px-7 py-3 text-sm sm:text-base"
            >
              View All 50 States
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A]">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-base text-[#334155]">
              Straight answers on pricing, broker checks, and onboarding. Still
              have questions?{" "}
              <Link
                href="/contact/"
                className="text-[#0772B8] font-semibold hover:text-[#B45309] hover:underline"
              >
                Reach our team
              </Link>
              .
            </p>
          </div>

          <div className="mt-10 max-w-3xl mx-auto">
            <FaqAccordion items={HOMEPAGE_FAQS} defaultOpenIndex={0} />
          </div>
        </div>
      </section>

      {/* 10. TRUSTED INDUSTRY RESOURCES */}
      <section className="section-padding bg-[#F8FAFC]">
        <div className="container-wide">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0F172A] text-center">
            Carrier Tools &amp; Industry Resources
          </h2>

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {TRUSTED_RESOURCES.map((res) => (
              <Link
                key={res.title}
                href={res.href}
                className="rounded-xl bg-white border border-[#E2E8F0] px-5 py-4 text-center hover:border-[#0772B8] hover:shadow-md transition-all group"
              >
                <div className="inline-flex items-center justify-center text-[#0772B8] group-hover:text-[#D97706] mb-1.5 transition-colors">
                  {res.iconName === "search" && <Search className="h-4 w-4" />}
                  {res.iconName === "globe" && <Globe className="h-4 w-4" />}
                  {res.iconName === "book" && <BookOpen className="h-4 w-4" />}
                  {res.iconName === "file" && <FileText className="h-4 w-4" />}
                  {res.iconName === "award" && <Award className="h-4 w-4" />}
                  {res.iconName === "calculator" && (
                    <Calculator className="h-4 w-4" />
                  )}
                </div>
                <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#0772B8] transition-colors">
                  {res.title}
                </div>
                <div className="text-xs text-[#64748B] mt-0.5">
                  {res.subtitle}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. BOTTOM CTA BANNER */}
      <CtaBanner />
    </>
  );
}
