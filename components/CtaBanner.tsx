import Link from "next/link";
import { CheckCircle2, Phone, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";

export function CtaBanner({
  title = "Keep More of Every Mile You Run",
  subtitle = `Built for independent owner-operators and small fleets across the US. Flat weekly pricing, 0% commission, and 24/7 dispatch support.`,
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="section-padding gradient-primary text-white">
      <div className="container-wide text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white">{title}</h2>
        <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl mx-auto">
          {subtitle}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-sm font-medium text-white">
          {[
            "3-day free trial",
            "No long-term contracts",
            "Zero forced dispatch",
            "24/7 live desk included",
          ].map((perk) => (
            <span key={perk} className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              {perk}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={SITE.phoneHref}
            className="btn-accent px-7 py-3.5 text-base font-bold shadow-lg"
          >
            <Phone className="h-5 w-5" />
            {SITE.phoneDisplay}
          </a>
          <Link
            href="/get-started/"
            className="btn-outline border-white/80 text-white hover:bg-white/10 px-7 py-3.5 text-base"
          >
            Get Free Quote
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
