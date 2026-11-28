# odispatch (`odispatch.us`)

Flat-rate truck dispatch platform built with Next.js App Router, TypeScript, Tailwind CSS v4, live FMCSA QCMobile & NHTSA vPIC lookup APIs, and security-hardened lead capture.

## Features
- **Flat-Rate Dispatch Plans:** `$250/wk` for Semi Trucks (Dry Van, Reefer, Flatbed, Step Deck, Power Only) and `$350/wk` for Box Truck, Hotshot, and Sprinter/Cargo Vans.
- **Live Carrier & VIN Lookups:**
  - `GET /api/fmcsa/lookup?type=usdot|mc|name&q=...` — server-side FMCSA QCMobile proxy with 1-hour revalidation and IP rate limiting (`20 req/min`).
  - `GET /api/vin/decode?vin=...` — server-side NHTSA vPIC VIN decoder (`20 req/min`).
- **Hardened Lead Capture (`POST /api/leads`):**
  - Zod schema validation and XSS / header-injection sanitization.
  - Invisible honeypot trap (`website_url`) + Cloudflare Turnstile verification (`TURNSTILE_SECRET_KEY`).
  - IP rate limiting (`3 req/hour`) + PostgreSQL / Supabase `leads` insert (`supabase/schema.sql`) + Resend alert hook.
- **Protected Admin CMS (`/admin`):**
  - Constant-time HMAC-signed `HttpOnly` session auth (`ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`) with IP brute-force rate limiting (`5 attempts / 15m`).
  - Manage brand info, phone/email, weekly rates, hero & DAT benchmarks, all 14 equipment classes, services, process steps, FAQs, comparison rows, and submitted leads (`public.site_cms` & `public.leads`).
- **HTTP Security Headers:** HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, and Content Security Policy in `next.config.ts`.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill in your credentials:
   ```bash
   cp .env.example .env.local
   ```
3. Apply `supabase/schema.sql` in your PostgreSQL / Supabase project to create `public.leads`, `public.carrier_cache`, and `public.site_cms` with strict RLS enabled.
4. Run locally:
   ```bash
   npm run dev
   ```

## Environment Variables
See `.env.example`:
- `FMCSA_WEB_KEY` — Server-only FMCSA QCMobile WebKey
- `DATABASE_URL` — Server-only PostgreSQL connection string
- `SUPABASE_SERVICE_ROLE_KEY` — Optional server-only Supabase service role key
- `RESEND_API_KEY` — Server-only Resend API key for lead alert emails
- `LEAD_NOTIFICATION_EMAIL` — Destination email (`info@odispatch.us`)
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` — Public Cloudflare Turnstile site key
- `TURNSTILE_SECRET_KEY` — Server-only Cloudflare Turnstile secret key
- `NEXT_PUBLIC_SITE_URL` — Canonical site URL (`https://odispatch.us`)
- `ADMIN_USERNAME` — Admin login username (default: `admin`)
- `ADMIN_PASSWORD` — Strong server-only password for `/admin`
- `ADMIN_SESSION_SECRET` — Server-only HMAC signing secret for admin session cookies
