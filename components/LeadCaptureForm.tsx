"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { useCmsSite } from "./CmsSiteContext";
import { TurnstileWidget } from "./TurnstileWidget";

export function LeadCaptureForm({
  defaultReason = "",
  source = "contact",
  submitLabel = "Send Message",
  showEquipment = true,
  showMc = true,
  showReason = true,
}: {
  defaultReason?: string;
  source?: string;
  submitLabel?: string;
  showEquipment?: boolean;
  showMc?: boolean;
  showReason?: boolean;
}) {
  const { brand } = useCmsSite();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [equipmentType, setEquipmentType] = useState("");
  const [mcNumber, setMcNumber] = useState("");
  const [reason, setReason] = useState(defaultReason);
  const [message, setMessage] = useState("");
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
      setError("Please fill in your name and phone number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/leads/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sourcePage: source,
          name,
          email,
          phone,
          company,
          equipmentType,
          mcNumber,
          reason,
          message,
          website_url: websiteUrl,
          turnstileToken,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Failed to send message.");
      }
      setSubmittedRef(data.referenceId);
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setEquipmentType("");
      setMcNumber("");
      setMessage("");
      setWebsiteUrl("");
      setResetSignal((n) => n + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error submitting form.");
      setResetSignal((n) => n + 1);
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedRef) {
    return (
      <div
        role="status"
        className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 sm:p-8 text-emerald-950"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="h-6 w-6 text-[#059669] flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-lg font-bold">
              Thank You! Request Confirmed ({submittedRef})
            </h3>
            <p className="text-sm text-emerald-900 mt-1.5 leading-relaxed">
              Our {brand.name} team has received your inquiry and will follow up
              shortly. For immediate dispatch setup or urgent loads, call{" "}
              <a href={brand.phoneHref} className="font-bold underline">
                {brand.phoneDisplay}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setSubmittedRef(null)}
              className="mt-4 btn-secondary text-xs !py-2 !px-4"
            >
              Send another request
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Honeypot field invisible to human visitors */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`lead-website-${source}`}>Website URL</label>
        <input
          id={`lead-website-${source}`}
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#334155] mb-1.5">
            Full Name <span className="text-[#D97706]">*</span>
          </label>
          <input
            type="text"
            required
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Smith"
            className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0772B8] focus:outline-none focus:ring-2 focus:ring-[#0772B8]/20"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#334155] mb-1.5">
            Email Address <span className="text-[#D97706]">*</span>
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="john@example.com"
            className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0772B8] focus:outline-none focus:ring-2 focus:ring-[#0772B8]/20"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#334155] mb-1.5">
            Phone Number <span className="text-[#D97706]">*</span>
          </label>
          <input
            type="tel"
            required
            maxLength={20}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(512) 412-3340"
            className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0772B8] focus:outline-none focus:ring-2 focus:ring-[#0772B8]/20"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#334155] mb-1.5">
            Company Name
          </label>
          <input
            type="text"
            maxLength={120}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Your Trucking Company LLC"
            className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0772B8] focus:outline-none focus:ring-2 focus:ring-[#0772B8]/20"
          />
        </div>
      </div>

      {(showEquipment || showMc) && (
        <div className="grid sm:grid-cols-2 gap-4">
          {showEquipment && (
            <div>
              <label className="block text-xs font-semibold text-[#334155] mb-1.5">
                Equipment Type
              </label>
              <select
                value={equipmentType}
                onChange={(e) => setEquipmentType(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#0772B8] focus:outline-none focus:ring-2 focus:ring-[#0772B8]/20"
              >
                <option value="">Select if you have a truck</option>
                <option value="Dry Van">Dry Van</option>
                <option value="Reefer">Reefer</option>
                <option value="Flatbed">Flatbed</option>
                <option value="Step Deck">Step Deck</option>
                <option value="Power Only">Power Only</option>
                <option value="Box Truck">Box Truck</option>
                <option value="Hotshot">Hotshot</option>
                <option value="Car Hauler">Car Hauler</option>
                <option value="Sprinter / Cargo Van">Sprinter / Cargo Van</option>
                <option value="RGN / Heavy Haul">RGN / Heavy Haul</option>
                <option value="Other">Other</option>
              </select>
            </div>
          )}
          {showMc && (
            <div>
              <label className="block text-xs font-semibold text-[#334155] mb-1.5">
                MC Number (digits)
              </label>
              <input
                type="text"
                maxLength={12}
                value={mcNumber}
                onChange={(e) => setMcNumber(e.target.value)}
                placeholder="e.g. 123456"
                className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0772B8] focus:outline-none focus:ring-2 focus:ring-[#0772B8]/20"
              />
            </div>
          )}
        </div>
      )}

      {showReason && (
        <div>
          <label className="block text-xs font-semibold text-[#334155] mb-1.5">
            Reason for contacting <span className="text-[#D97706]">*</span>
          </label>
          <select
            required
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#0772B8] focus:outline-none focus:ring-2 focus:ring-[#0772B8]/20"
          >
            <option value="">Select a reason</option>
            <option value="Dispatch for my truck(s)">Dispatch for my truck(s)</option>
            <option value="MC authority / compliance help">
              MC authority / compliance help
            </option>
            <option value="Factoring">Factoring</option>
            <option value="Custom carrier website">Custom carrier website</option>
            <option value="Hiring drivers for my company">
              Hiring drivers for my company
            </option>
            <option value="I'm a driver looking for a job">
              I&apos;m a driver looking for a job
            </option>
            <option value="Partnership / business inquiry">
              Partnership / business inquiry
            </option>
            <option value="Other">Other</option>
          </select>
        </div>
      )}

      <div>
        <label className="block text-xs font-semibold text-[#334155] mb-1.5">
          Message
        </label>
        <textarea
          rows={4}
          maxLength={2000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your equipment, preferred lanes, and what support you need..."
          className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0772B8] focus:outline-none focus:ring-2 focus:ring-[#0772B8]/20"
        />
      </div>

      <TurnstileWidget onToken={setTurnstileToken} resetSignal={resetSignal} />

      {error && (
        <p role="alert" className="text-xs font-semibold text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-accent w-full py-3.5 text-sm sm:text-base disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {submitting ? "Sending..." : submitLabel}
      </button>

      <p className="text-[11px] text-[#64748B] text-center">
        By submitting this form, you agree to be contacted by {brand.name} about
        your dispatch request.
      </p>
    </form>
  );
}
