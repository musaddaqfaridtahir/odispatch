"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Lock,
  Save,
  RotateCcw,
  LogOut,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Plus,
  Trash2,
  RefreshCw,
  Database,
  Globe,
  Truck,
  Wrench,
  HelpCircle,
  Users,
} from "lucide-react";
import {
  LEAD_STATUSES,
  type LeadStatus,
  type SiteCmsConfig,
} from "@/lib/cms-schema";

type LeadRow = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  company: string | null;
  mc_number: string | null;
  equipment_type: string | null;
  reason: string | null;
  message: string | null;
  source_page: string;
  status: LeadStatus;
  created_at: string;
};

type AdminTab =
  | "brand"
  | "hero"
  | "equipment"
  | "services"
  | "faqs"
  | "leads";

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder = "",
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-[#334155] mb-1">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#0772B8] focus:outline-none focus:ring-2 focus:ring-[#0772B8]/20"
      />
    </div>
  );
}

function TextareaField({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  rows?: number;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-[#334155] mb-1">
        {label}
      </label>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#0772B8] focus:outline-none focus:ring-2 focus:ring-[#0772B8]/20"
      />
    </div>
  );
}

export function AdminLoginCard() {
  const router = useRouter();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Sign in failed.");
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-lg">
      <div className="flex items-center gap-3 mb-5">
        <div className="h-11 w-11 rounded-xl bg-[#EBF5FC] text-[#0772B8] flex items-center justify-center">
          <Lock className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-[#0F172A]">
            odispatch CMS Sign In
          </h1>
          <p className="text-xs text-[#64748B]">
            Server-verified HttpOnly session authentication
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Field
          label="Admin Username"
          value={username}
          onChange={setUsername}
          placeholder="admin"
        />
        <Field
          label="Admin Password"
          type="password"
          value={password}
          onChange={setPassword}
          placeholder="••••••••••••"
        />

        {error && (
          <div
            role="alert"
            className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-semibold text-red-700 flex items-center gap-2"
          >
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="btn-accent w-full py-3 text-sm disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign In to CMS"}
        </button>
      </form>
    </div>
  );
}

export function AdminDashboardClient({
  initialConfig,
  initialUpdatedAt,
  initialUpdatedBy,
  dbConfigured,
  dbDriver,
  username,
  initialLeads,
}: {
  initialConfig: SiteCmsConfig;
  initialUpdatedAt: string | null;
  initialUpdatedBy: string | null;
  dbConfigured: boolean;
  dbDriver: "postgres" | "supabase-rest" | "none";
  username: string;
  initialLeads: LeadRow[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("brand");
  const [cfg, setCfg] = useState<SiteCmsConfig>(initialConfig);
  const [leads, setLeads] = useState<LeadRow[]>(initialLeads);
  const [leadFilter, setLeadFilter] = useState("");
  const [saving, setSaving] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [refreshingLeads, setRefreshingLeads] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{
    kind: "ok" | "err";
    text: string;
  } | null>(null);
  const [lastSaved, setLastSaved] = useState<{
    at: string | null;
    by: string | null;
  }>({ at: initialUpdatedAt, by: initialUpdatedBy });

  async function handleSave() {
    setSaving(true);
    setStatusBanner(null);
    try {
      const res = await fetch("/api/admin/cms/", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cfg),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Unable to save CMS settings.");
      }
      setCfg(data.config);
      setLastSaved({ at: data.updatedAt, by: data.updatedBy });
      setStatusBanner({
        kind: "ok",
        text: "Saved to database and revalidated live pages across odispatch.us.",
      });
      router.refresh();
    } catch (err) {
      setStatusBanner({
        kind: "err",
        text: err instanceof Error ? err.message : "Failed to save CMS config.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleReset() {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    setConfirmReset(false);
    setSaving(true);
    setStatusBanner(null);
    try {
      const res = await fetch("/api/admin/cms/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Reset failed.");
      }
      setCfg(data.config);
      setLastSaved({ at: data.updatedAt, by: data.updatedBy });
      setStatusBanner({
        kind: "ok",
        text: "CMS content reset cleanly to factory defaults.",
      });
      router.refresh();
    } catch (err) {
      setStatusBanner({
        kind: "err",
        text: err instanceof Error ? err.message : "Failed to reset defaults.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout/", { method: "POST" });
    router.refresh();
  }

  async function refreshLeads() {
    setRefreshingLeads(true);
    try {
      const res = await fetch("/api/admin/leads/");
      const data = await res.json();
      if (res.ok && data.ok) {
        setLeads(data.leads);
      }
    } finally {
      setRefreshingLeads(false);
    }
  }

  async function updateLeadStatus(id: string, status: LeadStatus) {
    const prev = leads;
    setLeads((cur) => cur.map((l) => (l.id === id ? { ...l, status } : l)));
    try {
      const res = await fetch("/api/admin/leads/", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Failed to update lead status.");
      }
    } catch (err) {
      setLeads(prev);
      setStatusBanner({
        kind: "err",
        text:
          err instanceof Error ? err.message : "Unable to update lead status.",
      });
    }
  }

  const tabs: { id: AdminTab; label: string; icon: typeof Globe }[] = [
    { id: "brand", label: "Brand & Contact", icon: Globe },
    { id: "hero", label: "Hero & DAT Rates", icon: Database },
    { id: "equipment", label: `Equipment (${cfg.equipment.length})`, icon: Truck },
    { id: "services", label: "Services & Steps", icon: Wrench },
    { id: "faqs", label: "FAQs & Compare", icon: HelpCircle },
    { id: "leads", label: `Leads (${leads.length})`, icon: Users },
  ];

  const filteredLeads = leads.filter((l) => {
    const q = leadFilter.trim().toLowerCase();
    if (!q) return true;
    return [l.name, l.phone, l.email, l.company, l.mc_number, l.equipment_type]
      .filter(Boolean)
      .some((val) => String(val).toLowerCase().includes(q));
  });

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl font-extrabold text-[#0F172A]">
              odispatch CMS Control Panel
            </h1>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold border ${
                dbConfigured
                  ? "bg-emerald-50 text-[#059669] border-emerald-200"
                  : "bg-amber-50 text-[#B45309] border-amber-200"
              }`}
            >
              <Database className="h-3 w-3" />
              {dbConfigured
                ? `DB Connected (${dbDriver})`
                : "Read-Only Preview (Set DATABASE_URL)"}
            </span>
          </div>
          <p className="text-xs text-[#64748B]">
            Signed in as <strong>{username}</strong>
            {lastSaved.at
              ? ` · Last published ${new Date(lastSaved.at).toLocaleString()} by ${lastSaved.by || "admin"}`
              : " · Showing built-in code defaults until first CMS save"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary !py-2 !px-3.5 text-xs"
          >
            View Live Site
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleReset}
            disabled={saving}
            className={`btn !py-2 !px-3.5 text-xs border ${
              confirmReset
                ? "bg-red-600 text-white border-red-600"
                : "bg-white text-[#334155] border-[#CBD5E1] hover:bg-[#F8FAFC]"
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {confirmReset ? "Click Again to Confirm Reset" : "Reset Defaults"}
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="btn-accent !py-2 !px-4 text-xs disabled:opacity-60"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? "Publishing..." : "Save & Publish"}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="btn !py-2 !px-3.5 text-xs bg-[#06386B] text-white hover:bg-[#0772B8]"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      {statusBanner && (
        <div
          role="status"
          className={`rounded-xl border p-4 text-sm flex items-center gap-2.5 ${
            statusBanner.kind === "ok"
              ? "bg-emerald-50 border-emerald-200 text-emerald-950"
              : "bg-red-50 border-red-200 text-red-900"
          }`}
        >
          {statusBanner.kind === "ok" ? (
            <CheckCircle2 className="h-4 w-4 text-[#059669] flex-shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 text-red-600 flex-shrink-0" />
          )}
          <span>{statusBanner.text}</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold border transition-all ${
                active
                  ? "bg-[#0772B8] text-white border-[#0772B8] shadow-xs"
                  : "bg-white text-[#334155] border-[#E2E8F0] hover:border-[#0772B8]"
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: BRAND & CONTACT */}
      {tab === "brand" && (
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-6">
          <h2 className="text-lg font-bold text-[#0F172A]">
            Global Brand Identity, Rates &amp; Contact Information
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Field
              label="Brand Name"
              value={cfg.brand.name}
              onChange={(v) =>
                setCfg({ ...cfg, brand: { ...cfg.brand, name: v } })
              }
            />
            <Field
              label="Domain Name"
              value={cfg.brand.domain}
              onChange={(v) =>
                setCfg({ ...cfg, brand: { ...cfg.brand, domain: v } })
              }
            />
            <Field
              label="Canonical Site URL"
              value={cfg.brand.url}
              onChange={(v) =>
                setCfg({ ...cfg, brand: { ...cfg.brand, url: v } })
              }
            />
            <Field
              label="Phone Number (Display)"
              value={cfg.brand.phoneDisplay}
              onChange={(v) =>
                setCfg({ ...cfg, brand: { ...cfg.brand, phoneDisplay: v } })
              }
            />
            <Field
              label="Contact Email"
              type="email"
              value={cfg.brand.email}
              onChange={(v) =>
                setCfg({ ...cfg, brand: { ...cfg.brand, email: v } })
              }
            />
            <Field
              label="Availability Badge"
              value={cfg.brand.availability}
              onChange={(v) =>
                setCfg({ ...cfg, brand: { ...cfg.brand, availability: v } })
              }
            />
            <Field
              label="Semi Flat Weekly Rate (e.g. $250)"
              value={cfg.brand.semiRate}
              onChange={(v) =>
                setCfg({ ...cfg, brand: { ...cfg.brand, semiRate: v } })
              }
            />
            <Field
              label="Box / Hotshot Flat Rate (e.g. $350)"
              value={cfg.brand.boxHotshotRate}
              onChange={(v) =>
                setCfg({ ...cfg, brand: { ...cfg.brand, boxHotshotRate: v } })
              }
            />
            <Field
              label="Hub Address"
              value={cfg.brand.address}
              onChange={(v) =>
                setCfg({ ...cfg, brand: { ...cfg.brand, address: v } })
              }
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field
              label="Hero Tagline / Positioning"
              value={cfg.brand.tagline}
              onChange={(v) =>
                setCfg({ ...cfg, brand: { ...cfg.brand, tagline: v } })
              }
            />
            <Field
              label="Service Summary Line"
              value={cfg.brand.serviceSummary}
              onChange={(v) =>
                setCfg({ ...cfg, brand: { ...cfg.brand, serviceSummary: v } })
              }
            />
            <Field
              label="Trial Text"
              value={cfg.brand.trialText}
              onChange={(v) =>
                setCfg({ ...cfg, brand: { ...cfg.brand, trialText: v } })
              }
            />
            <Field
              label="Footer Copyright Line"
              value={cfg.brand.legalFooter}
              onChange={(v) =>
                setCfg({ ...cfg, brand: { ...cfg.brand, legalFooter: v } })
              }
            />
          </div>
        </div>
      )}

      {/* TAB 2: HERO & DAT BENCHMARKS */}
      {tab === "hero" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#0F172A]">
              Homepage Hero Copy
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field
                label="Headline Main Text"
                value={cfg.hero.headlinePrefix}
                onChange={(v) =>
                  setCfg({ ...cfg, hero: { ...cfg.hero, headlinePrefix: v } })
                }
              />
              <Field
                label="Headline Highlight (Amber Gold)"
                value={cfg.hero.headlineHighlight}
                onChange={(v) =>
                  setCfg({ ...cfg, hero: { ...cfg.hero, headlineHighlight: v } })
                }
              />
            </div>
            <TextareaField
              label="Hero Subheadline"
              rows={3}
              value={cfg.hero.subheadline}
              onChange={(v) =>
                setCfg({ ...cfg, hero: { ...cfg.hero, subheadline: v } })
              }
            />
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#0F172A]">
              DAT Market Benchmarks &amp; Honest Note
            </h2>
            <div className="grid sm:grid-cols-3 gap-4">
              <Field
                label="Dry Van / mi"
                value={cfg.hero.datDryVan}
                onChange={(v) =>
                  setCfg({ ...cfg, hero: { ...cfg.hero, datDryVan: v } })
                }
              />
              <Field
                label="Reefer / mi"
                value={cfg.hero.datReefer}
                onChange={(v) =>
                  setCfg({ ...cfg, hero: { ...cfg.hero, datReefer: v } })
                }
              />
              <Field
                label="Flatbed / mi"
                value={cfg.hero.datFlatbed}
                onChange={(v) =>
                  setCfg({ ...cfg, hero: { ...cfg.hero, datFlatbed: v } })
                }
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field
                label="DAT Source Link Label"
                value={cfg.hero.datSourceLabel}
                onChange={(v) =>
                  setCfg({ ...cfg, hero: { ...cfg.hero, datSourceLabel: v } })
                }
              />
              <Field
                label="DAT Source URL"
                value={cfg.hero.datSourceUrl}
                onChange={(v) =>
                  setCfg({ ...cfg, hero: { ...cfg.hero, datSourceUrl: v } })
                }
              />
            </div>
            <TextareaField
              label="Market Reference Disclaimer"
              rows={2}
              value={cfg.hero.datDisclaimer}
              onChange={(v) =>
                setCfg({ ...cfg, hero: { ...cfg.hero, datDisclaimer: v } })
              }
            />
            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              <Field
                label="Straight Talk Heading"
                value={cfg.hero.straightTalkLabel}
                onChange={(v) =>
                  setCfg({ ...cfg, hero: { ...cfg.hero, straightTalkLabel: v } })
                }
              />
              <div className="sm:col-span-2">
                <TextareaField
                  label="Straight Talk Body"
                  rows={2}
                  value={cfg.hero.straightTalkText}
                  onChange={(v) =>
                    setCfg({
                      ...cfg,
                      hero: { ...cfg.hero, straightTalkText: v },
                    })
                  }
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#0F172A]">
              Working With Us Card &amp; Global Footer Copy
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field
                label="Card Heading"
                value={cfg.hero.workingTitle}
                onChange={(v) =>
                  setCfg({ ...cfg, hero: { ...cfg.hero, workingTitle: v } })
                }
              />
              <Field
                label="Card Subtitle"
                value={cfg.hero.workingSubtitle}
                onChange={(v) =>
                  setCfg({ ...cfg, hero: { ...cfg.hero, workingSubtitle: v } })
                }
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {cfg.hero.workingBullets.map((b, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 space-y-2"
                >
                  <Field
                    label={`Bullet ${i + 1} Title`}
                    value={b.title}
                    onChange={(v) => {
                      const next = [...cfg.hero.workingBullets];
                      next[i] = { ...b, title: v };
                      setCfg({
                        ...cfg,
                        hero: { ...cfg.hero, workingBullets: next },
                      });
                    }}
                  />
                  <Field
                    label={`Bullet ${i + 1} Subtitle`}
                    value={b.sub}
                    onChange={(v) => {
                      const next = [...cfg.hero.workingBullets];
                      next[i] = { ...b, sub: v };
                      setCfg({
                        ...cfg,
                        hero: { ...cfg.hero, workingBullets: next },
                      });
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <Field
                label="Bottom CTA Banner Title"
                value={cfg.hero.ctaTitle}
                onChange={(v) =>
                  setCfg({ ...cfg, hero: { ...cfg.hero, ctaTitle: v } })
                }
              />
              <Field
                label="Bottom CTA Banner Subtitle"
                value={cfg.hero.ctaSubtitle}
                onChange={(v) =>
                  setCfg({ ...cfg, hero: { ...cfg.hero, ctaSubtitle: v } })
                }
              />
              <Field
                label="Pre-Footer Headline"
                value={cfg.hero.footerHeadline}
                onChange={(v) =>
                  setCfg({ ...cfg, hero: { ...cfg.hero, footerHeadline: v } })
                }
              />
              <Field
                label="Pre-Footer Subheadline"
                value={cfg.hero.footerSubheadline}
                onChange={(v) =>
                  setCfg({
                    ...cfg,
                    hero: { ...cfg.hero, footerSubheadline: v },
                  })
                }
              />
            </div>
            <TextareaField
              label="Footer Brand Description"
              rows={2}
              value={cfg.hero.footerDescription}
              onChange={(v) =>
                setCfg({ ...cfg, hero: { ...cfg.hero, footerDescription: v } })
              }
            />
          </div>
        </div>
      )}

      {/* TAB 3: EQUIPMENT (14) */}
      {tab === "equipment" && (
        <div className="grid lg:grid-cols-2 gap-5">
          {cfg.equipment.map((eq, idx) => (
            <div
              key={eq.slug}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-5 space-y-3"
            >
              <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2">
                <span className="font-bold text-[#0F172A]">
                  {idx + 1}. {eq.shortName}
                </span>
                <span className="text-xs font-mono text-[#64748B]">
                  /dispatch/{eq.slug}/
                </span>
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                <Field
                  label="Card Name"
                  value={eq.shortName}
                  onChange={(v) => {
                    const next = [...cfg.equipment];
                    next[idx] = { ...eq, shortName: v };
                    setCfg({ ...cfg, equipment: next });
                  }}
                />
                <Field
                  label="Rate Badge"
                  value={eq.rate}
                  onChange={(v) => {
                    const next = [...cfg.equipment];
                    next[idx] = { ...eq, rate: v };
                    setCfg({ ...cfg, equipment: next });
                  }}
                />
                <Field
                  label="Numeric Rate ($/wk)"
                  type="number"
                  value={String(eq.rateNumeric)}
                  onChange={(v) => {
                    const next = [...cfg.equipment];
                    next[idx] = {
                      ...eq,
                      rateNumeric: Math.max(0, Number(v) || 0),
                    };
                    setCfg({ ...cfg, equipment: next });
                  }}
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <Field
                  label="Page Full Title"
                  value={eq.name}
                  onChange={(v) => {
                    const next = [...cfg.equipment];
                    next[idx] = { ...eq, name: v };
                    setCfg({ ...cfg, equipment: next });
                  }}
                />
                <Field
                  label="Spot Benchmark & Gross Range"
                  value={`${eq.spotRate} | ${eq.avgWeeklyGross}`}
                  onChange={(v) => {
                    const [spot = eq.spotRate, gross = eq.avgWeeklyGross] = v
                      .split("|")
                      .map((s) => s.trim());
                    const next = [...cfg.equipment];
                    next[idx] = {
                      ...eq,
                      spotRate: spot,
                      avgWeeklyGross: gross,
                    };
                    setCfg({ ...cfg, equipment: next });
                  }}
                />
              </div>
              <Field
                label="Grid 1-Line Summary"
                value={eq.shortSummary}
                onChange={(v) => {
                  const next = [...cfg.equipment];
                  next[idx] = { ...eq, shortSummary: v };
                  setCfg({ ...cfg, equipment: next });
                }}
              />
              <TextareaField
                label="Detail Page Description"
                rows={2}
                value={eq.description}
                onChange={(v) => {
                  const next = [...cfg.equipment];
                  next[idx] = { ...eq, description: v };
                  setCfg({ ...cfg, equipment: next });
                }}
              />
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: SERVICES & PROCESS STEPS */}
      {tab === "services" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#0F172A]">
              How Our Dispatch Service Works (4 Steps)
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {cfg.processSteps.map((step, i) => (
                <div
                  key={step.number}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-3"
                >
                  <div className="text-xs font-extrabold text-[#0772B8]">
                    Step {step.number}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Field
                      label="Title"
                      value={step.title}
                      onChange={(v) => {
                        const next = [...cfg.processSteps];
                        next[i] = { ...step, title: v };
                        setCfg({ ...cfg, processSteps: next });
                      }}
                    />
                    <Field
                      label="Timing Pill"
                      value={step.timing}
                      onChange={(v) => {
                        const next = [...cfg.processSteps];
                        next[i] = { ...step, timing: v };
                        setCfg({ ...cfg, processSteps: next });
                      }}
                    />
                  </div>
                  <TextareaField
                    label="Description"
                    rows={2}
                    value={step.description}
                    onChange={(v) => {
                      const next = [...cfg.processSteps];
                      next[i] = { ...step, description: v };
                      setCfg({ ...cfg, processSteps: next });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#0F172A]">
              Carrier Back-Office Services ({cfg.services.length})
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {cfg.services.map((svc, i) => (
                <div
                  key={svc.id}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-3"
                >
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Field
                      label="Service Title"
                      value={svc.title}
                      onChange={(v) => {
                        const next = [...cfg.services];
                        next[i] = { ...svc, title: v };
                        setCfg({ ...cfg, services: next });
                      }}
                    />
                    <Field
                      label="Price Label"
                      value={svc.price}
                      onChange={(v) => {
                        const next = [...cfg.services];
                        next[i] = { ...svc, price: v };
                        setCfg({ ...cfg, services: next });
                      }}
                    />
                  </div>
                  <TextareaField
                    label="Summary Description"
                    rows={2}
                    value={svc.description}
                    onChange={(v) => {
                      const next = [...cfg.services];
                      next[i] = { ...svc, description: v };
                      setCfg({ ...cfg, services: next });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: FAQs & COMPARISON TABLE */}
      {tab === "faqs" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#0F172A]">
                Homepage FAQs ({cfg.homepageFaqs.length})
              </h2>
              <button
                type="button"
                onClick={() =>
                  setCfg({
                    ...cfg,
                    homepageFaqs: [
                      ...cfg.homepageFaqs,
                      {
                        question: "New Dispatch Question",
                        answer: "Write a clear, helpful carrier answer here.",
                      },
                    ],
                  })
                }
                className="btn-primary !py-2 !px-3.5 text-xs"
              >
                <Plus className="h-3.5 w-3.5" />
                Add FAQ
              </button>
            </div>

            <div className="space-y-4">
              {cfg.homepageFaqs.map((faq, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#0772B8]">
                      FAQ #{i + 1}
                    </span>
                    {cfg.homepageFaqs.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setCfg({
                            ...cfg,
                            homepageFaqs: cfg.homepageFaqs.filter(
                              (_, idx) => idx !== i
                            ),
                          })
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    )}
                  </div>
                  <Field
                    label="Question"
                    value={faq.question}
                    onChange={(v) => {
                      const next = [...cfg.homepageFaqs];
                      next[i] = { ...faq, question: v };
                      setCfg({ ...cfg, homepageFaqs: next });
                    }}
                  />
                  <TextareaField
                    label="Answer"
                    rows={3}
                    value={faq.answer}
                    onChange={(v) => {
                      const next = [...cfg.homepageFaqs];
                      next[i] = { ...faq, answer: v };
                      setCfg({ ...cfg, homepageFaqs: next });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#0F172A]">
              Comparison Table Rows
            </h2>
            <div className="space-y-3">
              {cfg.comparisonRows.map((row, i) => (
                <div
                  key={i}
                  className="grid sm:grid-cols-3 gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5"
                >
                  <Field
                    label="Feature"
                    value={row.feature}
                    onChange={(v) => {
                      const next = [...cfg.comparisonRows];
                      next[i] = { ...row, feature: v };
                      setCfg({ ...cfg, comparisonRows: next });
                    }}
                  />
                  <Field
                    label={`${cfg.brand.name} Column`}
                    value={row.odispatch}
                    onChange={(v) => {
                      const next = [...cfg.comparisonRows];
                      next[i] = { ...row, odispatch: v };
                      setCfg({ ...cfg, comparisonRows: next });
                    }}
                  />
                  <Field
                    label="Typical % Dispatch"
                    value={row.industry}
                    onChange={(v) => {
                      const next = [...cfg.comparisonRows];
                      next[i] = { ...row, industry: v };
                      setCfg({ ...cfg, comparisonRows: next });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: SUBMITTED LEADS INBOX */}
      {tab === "leads" && (
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">
                Carrier Inquiries &amp; Onboarding Leads
              </h2>
              <p className="text-xs text-[#64748B]">
                Live rows stored in PostgreSQL / Supabase{" "}
                <code>public.leads</code>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={leadFilter}
                onChange={(e) => setLeadFilter(e.target.value)}
                placeholder="Filter by name, MC#, phone..."
                className="rounded-lg border border-[#CBD5E1] px-3 py-1.5 text-xs text-[#0F172A] focus:border-[#0772B8] focus:outline-none"
              />
              <button
                type="button"
                onClick={refreshLeads}
                disabled={refreshingLeads}
                className="btn-secondary !py-1.5 !px-3 text-xs"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${refreshingLeads ? "animate-spin" : ""}`}
                />
                Refresh
              </button>
            </div>
          </div>

          {!dbConfigured ? (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
              Configure <code>DATABASE_URL</code> and run{" "}
              <code>supabase/schema.sql</code> to inspect and manage submitted
              carrier leads here.
            </div>
          ) : filteredLeads.length === 0 ? (
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-8 text-center text-sm text-[#64748B]">
              No matching leads found yet.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-[#E2E8F0]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#475569]">
                  <tr>
                    <th className="py-3 px-3.5 font-bold">Carrier / Contact</th>
                    <th className="py-3 px-3.5 font-bold">Equipment &amp; MC#</th>
                    <th className="py-3 px-3.5 font-bold">Reason / Message</th>
                    <th className="py-3 px-3.5 font-bold">Status</th>
                    <th className="py-3 px-3.5 font-bold">Received</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9]">
                  {filteredLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-[#F8FAFC] align-top">
                      <td className="py-3 px-3.5 space-y-0.5">
                        <div className="font-bold text-[#0F172A]">
                          {lead.name}
                        </div>
                        <div className="text-[#0772B8] font-medium">
                          {lead.phone}
                        </div>
                        {lead.email && (
                          <div className="text-[#64748B]">{lead.email}</div>
                        )}
                        {lead.company && (
                          <div className="text-[#475569]">{lead.company}</div>
                        )}
                      </td>
                      <td className="py-3 px-3.5 space-y-0.5">
                        <div className="font-semibold text-[#0F172A]">
                          {lead.equipment_type || "—"}
                        </div>
                        <div className="text-[#64748B]">
                          MC: {lead.mc_number || "—"}
                        </div>
                        <div className="text-[11px] text-[#94A3B8]">
                          from {lead.source_page}
                        </div>
                      </td>
                      <td className="py-3 px-3.5 max-w-xs space-y-0.5">
                        <div className="font-semibold text-[#334155]">
                          {lead.reason || "Callback request"}
                        </div>
                        {lead.message && (
                          <p className="text-[#475569] line-clamp-3">
                            {lead.message}
                          </p>
                        )}
                      </td>
                      <td className="py-3 px-3.5">
                        <select
                          aria-label={`Status for ${lead.name}`}
                          value={lead.status}
                          onChange={(e) =>
                            updateLeadStatus(
                              lead.id,
                              e.target.value as LeadStatus
                            )
                          }
                          className="rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F172A]"
                        >
                          {LEAD_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3 px-3.5 text-[#64748B] whitespace-nowrap">
                        {new Date(lead.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
