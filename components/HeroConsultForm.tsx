"use client";

import { useState, FormEvent } from "react";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { useCmsSite } from "./CmsSiteContext";
import { TurnstileWidget } from "./TurnstileWidget";

export function HeroConsultForm() {
  const { brand } = useCmsSite();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [mcNumber, setMcNumber] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [resetSignal, setResetSignal] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !phone.trim()) {
      setError("Please enter your name and phone number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/leads/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sourcePage: "/",
          name,
          phone,
          mcNumber,
          website_url: websiteUrl,
          turnstileToken,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Unable to submit request.");
      }
      setSubmittedRef(data.referenceId);
      setName("");
      setPhone("");
      setMcNumber("");
      setWebsiteUrl("");
      setResetSignal((n) => n + 1);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please call us."
      );
      setResetSignal((n) => n + 1);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-7 text-[#0F172A] shadow-xl border border-[#E2E8F0]">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xl font-bold text-[#0F172A]">Get Loads This Week</h2>
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#059669] bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
          No Contracts
        </span>
      </div>
      <p className="text-sm text-[#475569] mt-1">
        Start with a 3-day no-obligation trial. Tell us your lane preferences and
        a live dispatcher will call you right back.
      </p>

      {submittedRef ? (
        <div
          role="status"
          className="mt-5 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-emerald-950"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-[#059669] flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-sm">
                Callback Request Confirmed ({submittedRef})
              </p>
              <p className="text-xs text-emerald-900 mt-1">
                An {brand.name} specialist will contact you shortly. Need urgent
                coverage right now? Call{" "}
                <a href={brand.phoneHref} className="font-bold underline">
                  {brand.phoneDisplay}
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="mt-2.5 text-xs font-semibold text-[#059669] underline"
              >
                Submit another truck
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          {/* Honeypot field invisible to human visitors */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="hero-website-url">Website URL</label>
            <input
              id="hero-website-url"
              name="website_url"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="hero-name"
                className="block text-xs font-semibold text-[#334155] mb-1"
              >
                Your name <span className="text-[#D97706]">*</span>
              </label>
              <input
                id="hero-name"
                type="text"
                required
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0772B8] focus:outline-none focus:ring-2 focus:ring-[#0772B8]/20"
              />
            </div>
            <div>
              <label
                htmlFor="hero-phone"
                className="block text-xs font-semibold text-[#334155] mb-1"
              >
                Phone number <span className="text-[#D97706]">*</span>
              </label>
              <input
                id="hero-phone"
                type="tel"
                required
                maxLength={20}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(512) 412-3340"
                className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0772B8] focus:outline-none focus:ring-2 focus:ring-[#0772B8]/20"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="hero-mc"
              className="block text-xs font-semibold text-[#334155] mb-1"
            >
              MC number (optional, digits)
            </label>
            <input
              id="hero-mc"
              type="text"
              maxLength={12}
              value={mcNumber}
              onChange={(e) => setMcNumber(e.target.value)}
              placeholder="e.g. 123456"
              className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0772B8] focus:outline-none focus:ring-2 focus:ring-[#0772B8]/20"
            />
          </div>

          <TurnstileWidget
            onToken={setTurnstileToken}
            resetSignal={resetSignal}
          />

          {error && (
            <p role="alert" className="text-xs font-semibold text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-accent w-full text-sm sm:text-base py-3 disabled:opacity-60"
          >
            {submitting ? "Sending Request..." : "Get Free Consultation"}
            <ArrowRight className="h-4 w-4" />
          </button>

          <p className="text-[11px] text-[#64748B] text-center flex items-center justify-center gap-1.5">
            <Phone className="h-3 w-3 text-[#0772B8]" />
            Or call 24/7 dispatch directly:{" "}
            <a
              href={brand.phoneHref}
              className="font-semibold text-[#0772B8] hover:text-[#B45309]"
            >
              {brand.phoneDisplay}
            </a>
          </p>
        </form>
      )}
    </div>
  );
}
