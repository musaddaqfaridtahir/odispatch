import type { Metadata } from "next";
import { ShieldAlert } from "lucide-react";
import { getAdminSession, isAdminAuthConfigured } from "@/lib/admin-auth";
import { getAdminCmsState } from "@/lib/cms-db";
import { listLeadsFromDatabase, type StoredLeadRow } from "@/lib/leads-db";
import {
  AdminDashboardClient,
  AdminLoginCard,
} from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin CMS",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const configured = isAdminAuthConfigured();

  if (!configured) {
    return (
      <section className="section-padding bg-[#F8FAFC]">
        <div className="container-wide max-w-xl">
          <div className="rounded-2xl border border-amber-200 bg-white p-7 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-amber-50 text-[#B45309] flex items-center justify-center">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <h1 className="text-xl font-extrabold text-[#0F172A]">
                Admin CMS Environment Setup Required
              </h1>
            </div>
            <p className="text-sm text-[#334155] leading-relaxed">
              For security, the CMS login stays locked until server-side admin
              credentials are configured in your environment variables (never
              exposed to the browser):
            </p>
            <ul className="text-xs font-mono bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 space-y-1.5 text-[#0F172A]">
              <li>ADMIN_USERNAME=admin</li>
              <li>ADMIN_PASSWORD=your-strong-admin-password</li>
              <li>ADMIN_SESSION_SECRET=random-64-char-hmac-secret</li>
              <li>DATABASE_URL=postgres://... (for persistent CMS &amp; leads)</li>
            </ul>
            <p className="text-xs text-[#64748B]">
              After adding these variables in <code>.env.local</code> or Vercel
              Project Settings and running <code>supabase/schema.sql</code>,
              reload this page to sign in.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const session = await getAdminSession();
  if (!session.authenticated || !session.username) {
    return (
      <section className="section-padding bg-[#F8FAFC]">
        <div className="container-wide">
          <AdminLoginCard />
        </div>
      </section>
    );
  }

  const cmsState = await getAdminCmsState();
  let initialLeads: StoredLeadRow[] = [];
  if (cmsState.dbConfigured) {
    try {
      const leadsRes = await listLeadsFromDatabase(100);
      initialLeads = leadsRes.leads;
    } catch {
      initialLeads = [];
    }
  }

  return (
    <section className="section-padding bg-[#F8FAFC]">
      <div className="container-wide">
        <AdminDashboardClient
          initialConfig={cmsState.config}
          initialUpdatedAt={cmsState.updatedAt}
          initialUpdatedBy={cmsState.updatedBy}
          dbConfigured={cmsState.dbConfigured}
          dbDriver={cmsState.dbDriver}
          username={session.username}
          initialLeads={initialLeads}
        />
      </div>
    </section>
  );
}
