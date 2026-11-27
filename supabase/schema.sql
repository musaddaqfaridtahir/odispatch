-- odispatch.us PostgreSQL / Supabase Security-Hardened Schema
-- Run in Supabase SQL Editor or PostgreSQL 15+

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  company TEXT,
  mc_number TEXT,
  equipment_type TEXT,
  reason TEXT,
  message TEXT,
  source_page TEXT NOT NULL DEFAULT '/',
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'onboarding', 'active', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_leads_created_at ON public.leads (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_status ON public.leads (status);

CREATE TABLE IF NOT EXISTS public.carrier_cache (
  dot_number TEXT PRIMARY KEY,
  mc_number TEXT,
  legal_name TEXT NOT NULL,
  dba_name TEXT,
  allow_to_operate TEXT,
  out_of_service TEXT,
  payload JSONB NOT NULL,
  cached_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_carrier_cache_mc ON public.carrier_cache (mc_number);
CREATE INDEX IF NOT EXISTS idx_carrier_cache_cached_at ON public.carrier_cache (cached_at DESC);

-- Strict Row Level Security (RLS) Lockdown:
-- Enable RLS and revoke all public (anon/authenticated) privileges.
-- With ZERO permissive policies on public.leads, ONLY the server-side
-- Supabase service_role (or direct server PostgreSQL owner via DATABASE_URL)
-- can insert or read carrier lead data.
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads FORCE ROW LEVEL SECURITY;
ALTER TABLE public.carrier_cache ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.carrier_cache FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.leads FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.carrier_cache FROM PUBLIC, anon, authenticated;

DROP POLICY IF EXISTS "Public read leads" ON public.leads;
DROP POLICY IF EXISTS "Public insert leads" ON public.leads;
DROP POLICY IF EXISTS "Public update leads" ON public.leads;
DROP POLICY IF EXISTS "Public delete leads" ON public.leads;
DROP POLICY IF EXISTS "Anon insert leads" ON public.leads;
DROP POLICY IF EXISTS "Authenticated read leads" ON public.leads;
