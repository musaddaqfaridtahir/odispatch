import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { EQUIPMENT_LIST, US_STATES, FREE_TOOLS } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = [
    "/",
    "/lookup/",
    "/pricing/",
    "/services/",
    "/services/factoring/",
    "/services/compliance/",
    "/get-started/",
    "/about/",
    "/contact/",
    "/careers/",
    "/careers/hire/",
    "/website-design/",
    "/dispatch/",
    "/tools/",
    "/resources/",
    "/resources/glossary/",
    "/resources/guides/",
    "/resources/best/",
    "/resources/templates/",
    "/vin/",
    "/plate/",
    "/cdl-practice-test/",
    "/carriers/",
    "/carrier/",
    "/broker/",
    "/brokers/",
    "/privacy/",
    "/terms/",
  ];

  const entries: MetadataRoute.Sitemap = staticPaths.map((p) => ({
    url: `${SITE.url}${p}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: p === "/" ? 1 : 0.8,
  }));

  for (const eq of EQUIPMENT_LIST) {
    entries.push({
      url: `${SITE.url}/dispatch/${eq.slug}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  for (const st of US_STATES) {
    entries.push({
      url: `${SITE.url}/dispatch/dry-van-freight/${st.slug}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  for (const tool of FREE_TOOLS) {
    entries.push({
      url: `${SITE.url}/tools/${tool.slug}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return entries;
}
