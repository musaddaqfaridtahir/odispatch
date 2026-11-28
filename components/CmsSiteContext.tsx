"use client";

import { createContext, useContext } from "react";
import { DEFAULT_CMS_CONFIG, type SiteBrandCms } from "@/lib/cms-schema";

type CmsClientContextValue = {
  brand: SiteBrandCms;
  ctaTitle: string;
  ctaSubtitle: string;
};

const CmsClientContext = createContext<CmsClientContextValue>({
  brand: DEFAULT_CMS_CONFIG.brand,
  ctaTitle: DEFAULT_CMS_CONFIG.hero.ctaTitle,
  ctaSubtitle: DEFAULT_CMS_CONFIG.hero.ctaSubtitle,
});

export function CmsSiteProvider({
  brand,
  ctaTitle,
  ctaSubtitle,
  children,
}: {
  brand: SiteBrandCms;
  ctaTitle: string;
  ctaSubtitle: string;
  children: React.ReactNode;
}) {
  return (
    <CmsClientContext.Provider value={{ brand, ctaTitle, ctaSubtitle }}>
      {children}
    </CmsClientContext.Provider>
  );
}

export function useCmsSite(): CmsClientContextValue {
  return useContext(CmsClientContext);
}
