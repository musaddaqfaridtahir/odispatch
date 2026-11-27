export const SITE = {
  name: "odispatch",
  domain: "odispatch.us",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://odispatch.us",
  email: "info@odispatch.us",
  phoneDisplay: "+1 (512) 412-3340",
  phoneHref: "tel:+15124123340",
  address: "Austin, TX · Nationwide 50-State Dispatch",
  tagline: "Built for Independent Owner-Operators & Small Fleets",
  serviceSummary: "24/7 Live Dispatch · 0% Commission · No Long-Term Contracts",
  availability: "24/7 Live Dispatch",
  semiRate: "$250",
  boxHotshotRate: "$350",
  trialText: "3-day no-obligation trial — no card, no lock-in",
  legalFooter:
    "© 2026 odispatch (odispatch.us). Independent Flat-Rate Truck Dispatch Services.",
} as const;
