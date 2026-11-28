import { z } from "zod";
import { SITE } from "@/lib/site";

export const LEAD_STATUSES = [
  "new",
  "contacted",
  "onboarding",
  "active",
  "archived",
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];
import {
  EQUIPMENT_LIST,
  PROCESS_STEPS,
  COMPARISON_ROWS,
  SUPPORT_SERVICES,
  HOMEPAGE_FAQS,
  type EquipmentItem,
  type ProcessStep,
  type SupportService,
} from "@/lib/data";
import { isSafeHref, sanitizePlainText, toPhoneHref } from "@/lib/sanitize";

const plainString = (min: number, max: number) =>
  z
    .string()
    .transform(sanitizePlainText)
    .refine((v) => v.length >= min && v.length <= max, {
      message: `Text must be between ${min} and ${max} characters.`,
    });

const safeUrlSchema = z
  .string()
  .trim()
  .min(1)
  .max(300)
  .refine(isSafeHref, {
    message: "URL must start with https://, http://, or /.",
  });

export const siteBrandSchema = z.object({
  name: plainString(1, 60),
  domain: plainString(3, 120),
  url: safeUrlSchema,
  email: z.string().trim().email("Enter a valid contact email.").max(120),
  phoneDisplay: plainString(6, 30),
  phoneHref: z
    .string()
    .trim()
    .max(40)
    .optional()
    .default(""),
  address: plainString(2, 160),
  tagline: plainString(4, 160),
  serviceSummary: plainString(4, 180),
  availability: plainString(2, 60),
  semiRate: plainString(1, 20),
  boxHotshotRate: plainString(1, 20),
  trialText: plainString(4, 160),
  legalFooter: plainString(4, 220),
});

export const heroSectionSchema = z.object({
  headlinePrefix: plainString(4, 140),
  headlineHighlight: plainString(2, 120),
  subheadline: plainString(10, 500),
  datDryVan: plainString(2, 20),
  datReefer: plainString(2, 20),
  datFlatbed: plainString(2, 20),
  datSourceLabel: plainString(4, 120),
  datSourceUrl: safeUrlSchema,
  datDisclaimer: plainString(10, 300),
  workingTitle: plainString(4, 120),
  workingSubtitle: plainString(4, 200),
  workingBullets: z
    .array(
      z.object({
        title: plainString(2, 120),
        sub: plainString(2, 200),
      })
    )
    .min(1)
    .max(8),
  straightTalkLabel: plainString(2, 50),
  straightTalkText: plainString(10, 500),
  ctaTitle: plainString(4, 140),
  ctaSubtitle: plainString(10, 320),
  footerHeadline: plainString(4, 140),
  footerSubheadline: plainString(6, 240),
  footerDescription: plainString(10, 400),
});

export const equipmentCmsItemSchema = z.object({
  slug: z.string().trim().min(2).max(80).regex(/^[a-z0-9-]+$/),
  name: plainString(2, 100),
  shortName: plainString(2, 50),
  rate: plainString(2, 30),
  rateNumeric: z.number().finite().min(0).max(5000),
  category: z.enum(["semi", "specialty", "light"]),
  iconName: z.enum([
    "truck",
    "snowflake",
    "container",
    "layers",
    "zap",
    "package",
    "rocket",
    "car",
    "navigation",
    "box",
    "anchor",
    "shield",
    "warehouse",
  ]),
  shortSummary: plainString(6, 180),
  description: plainString(10, 450),
  spotRate: plainString(2, 25),
  spotSource: plainString(4, 120),
  avgWeeklyGross: plainString(3, 50),
  specs: z.array(plainString(2, 180)).min(1).max(10),
  freightTypes: z.array(plainString(2, 180)).min(1).max(10),
  requirements: z.array(plainString(2, 180)).min(1).max(10),
});

export const processStepCmsSchema = z.object({
  number: plainString(1, 6),
  title: plainString(2, 80),
  description: plainString(6, 300),
  timing: plainString(2, 60),
  iconBgClass: plainString(2, 80),
  iconTextClass: plainString(2, 80),
  iconName: z.enum(["phone", "file", "truck", "dollar"]),
});

export const supportServiceCmsSchema = z.object({
  id: z.string().trim().min(2).max(80).regex(/^[a-z0-9-]+$/),
  title: plainString(2, 100),
  description: plainString(6, 300),
  price: plainString(1, 50),
  href: safeUrlSchema,
  iconName: z.enum([
    "truck",
    "file",
    "dollar",
    "shield",
    "calculator",
    "users",
    "book",
    "container",
  ]),
  scope: z.array(plainString(2, 180)).min(1).max(10),
  benefits: z.array(plainString(2, 180)).min(1).max(10),
});

export const comparisonRowCmsSchema = z.object({
  feature: plainString(2, 100),
  odispatch: plainString(2, 100),
  industry: plainString(2, 100),
});

export const faqItemCmsSchema = z.object({
  question: plainString(4, 220),
  answer: plainString(8, 1200),
});

export const siteCmsSchema = z.object({
  brand: siteBrandSchema,
  hero: heroSectionSchema,
  equipment: z.array(equipmentCmsItemSchema).min(1).max(24),
  processSteps: z.array(processStepCmsSchema).min(1).max(8),
  services: z.array(supportServiceCmsSchema).min(1).max(16),
  comparisonRows: z.array(comparisonRowCmsSchema).min(1).max(15),
  homepageFaqs: z.array(faqItemCmsSchema).min(1).max(30),
});

export type SiteBrandCms = z.infer<typeof siteBrandSchema> & {
  phoneHref: string;
};

export type SiteCmsConfig = {
  brand: SiteBrandCms;
  hero: z.infer<typeof heroSectionSchema>;
  equipment: EquipmentItem[];
  processSteps: ProcessStep[];
  services: SupportService[];
  comparisonRows: { feature: string; odispatch: string; industry: string }[];
  homepageFaqs: { question: string; answer: string }[];
};

export const DEFAULT_CMS_CONFIG: SiteCmsConfig = {
  brand: {
    name: SITE.name,
    domain: SITE.domain,
    url: SITE.url,
    email: SITE.email,
    phoneDisplay: SITE.phoneDisplay,
    phoneHref: SITE.phoneHref,
    address: SITE.address,
    tagline: SITE.tagline,
    serviceSummary: SITE.serviceSummary,
    availability: SITE.availability,
    semiRate: SITE.semiRate,
    boxHotshotRate: SITE.boxHotshotRate,
    trialText: SITE.trialText,
    legalFooter: SITE.legalFooter,
  },
  hero: {
    headlinePrefix: "Flat-Rate Truck Dispatch — Keep Rolling,",
    headlineHighlight: "Skip the Load Board Grind",
    subheadline:
      "odispatch gives independent carriers a dedicated dispatch desk for a predictable weekly fee — $250/week for semis (dry van, reefer, flatbed, step deck, power only) and $350/week for box trucks, hotshots, and vans. Zero percentage cuts, zero forced loads, and broker checks on every confirmation.",
    datDryVan: "$3.01",
    datReefer: "$3.62",
    datFlatbed: "$3.61",
    datSourceLabel: "DAT Freight & Analytics Monthly Trendlines",
    datSourceUrl: "https://www.dat.com/trendlines",
    datDisclaimer:
      "National spot averages provide general market context only, not a guaranteed load rate or take-home quote.",
    workingTitle: "What Working With Us Looks Like",
    workingSubtitle:
      "Clear terms, direct broker confirmations, and zero surprises on settlement day:",
    workingBullets: [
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
    ],
    straightTalkLabel: "Straight talk:",
    straightTalkText:
      "No dispatcher can override soft freight markets. If you already haul steady contract freight with trusted shippers, keep doing what works. Our desk pays off when saving 10+ weekly admin hours and tighter broker negotiation lets you run cleaner, higher-netting weeks.",
    ctaTitle: "Keep More of Every Mile You Run",
    ctaSubtitle:
      "Built for independent owner-operators and small fleets across the US. Flat weekly pricing, 0% commission, and 24/7 dispatch support.",
    footerHeadline: "Keep Your Authority Moving With Predictable Costs",
    footerSubheadline:
      "Flat-rate weekly dispatch built for independent US owner-operators and small fleets.",
    footerDescription:
      "Independent flat-rate truck dispatching, FMCSA carrier lookup tools, and back-office support designed around carrier control and rate transparency.",
  },
  equipment: EQUIPMENT_LIST,
  processSteps: PROCESS_STEPS,
  services: SUPPORT_SERVICES,
  comparisonRows: COMPARISON_ROWS,
  homepageFaqs: HOMEPAGE_FAQS,
};

export function normalizeAndValidateCms(input: unknown): {
  success: true;
  data: SiteCmsConfig;
} | {
  success: false;
  error: string;
} {
  const parsed = siteCmsSchema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const path = issue?.path?.length ? `${issue.path.join(".")}: ` : "";
    return {
      success: false,
      error: `${path}${issue?.message || "Invalid CMS configuration."}`,
    };
  }

  const cfg = parsed.data;
  return {
    success: true,
    data: {
      ...cfg,
      brand: {
        ...cfg.brand,
        phoneHref: toPhoneHref(cfg.brand.phoneDisplay),
      },
    },
  };
}

export function mergeCmsWithDefaults(raw: unknown): SiteCmsConfig {
  if (!raw || typeof raw !== "object") return DEFAULT_CMS_CONFIG;
  const obj = raw as Partial<SiteCmsConfig>;

  const merged: SiteCmsConfig = {
    brand: {
      ...DEFAULT_CMS_CONFIG.brand,
      ...(obj.brand ?? {}),
    },
    hero: {
      ...DEFAULT_CMS_CONFIG.hero,
      ...(obj.hero ?? {}),
      workingBullets: Array.isArray(obj.hero?.workingBullets) && obj.hero.workingBullets.length > 0
        ? obj.hero.workingBullets
        : DEFAULT_CMS_CONFIG.hero.workingBullets,
    },
    equipment:
      Array.isArray(obj.equipment) && obj.equipment.length > 0
        ? obj.equipment
        : DEFAULT_CMS_CONFIG.equipment,
    processSteps:
      Array.isArray(obj.processSteps) && obj.processSteps.length > 0
        ? obj.processSteps
        : DEFAULT_CMS_CONFIG.processSteps,
    services:
      Array.isArray(obj.services) && obj.services.length > 0
        ? obj.services
        : DEFAULT_CMS_CONFIG.services,
    comparisonRows:
      Array.isArray(obj.comparisonRows) && obj.comparisonRows.length > 0
        ? obj.comparisonRows
        : DEFAULT_CMS_CONFIG.comparisonRows,
    homepageFaqs:
      Array.isArray(obj.homepageFaqs) && obj.homepageFaqs.length > 0
        ? obj.homepageFaqs
        : DEFAULT_CMS_CONFIG.homepageFaqs,
  };

  merged.brand.phoneHref = toPhoneHref(merged.brand.phoneDisplay);
  return merged;
}
