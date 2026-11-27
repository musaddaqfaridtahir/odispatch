import Link from "next/link";
import { SITE } from "@/lib/site";

export function BrandLogo({
  dark = false,
  compact = false,
}: {
  dark?: boolean;
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 group flex-shrink-0"
      aria-label={`${SITE.name} home`}
    >
      <span className="relative flex h-10 w-10 items-center justify-center">
        <svg
          viewBox="0 0 48 48"
          className="h-10 w-10 transition-transform duration-200 group-hover:scale-105"
          aria-hidden="true"
        >
          {/* Outer rounded freight badge in Deep Freight Navy */}
          <rect
            x="4"
            y="4"
            width="40"
            height="40"
            rx="12"
            fill="#0F2544"
          />
          {/* Inner circular hub ring */}
          <circle
            cx="24"
            cy="24"
            r="11.5"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3.5"
          />
          {/* Safety Orange directional route arrow */}
          <path
            d="M21.5 18.5 L29.5 24 L21.5 29.5 L23.5 24 Z"
            fill="#EA580C"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-xl font-extrabold tracking-tight ${
            dark ? "text-white" : "text-[#0F172A]"
          }`}
        >
          <span className={dark ? "text-[#FB923C]" : "text-[#EA580C]"}>o</span>
          <span>dispatch</span>
        </span>
        {!compact && (
          <span
            className={`text-[10px] font-semibold uppercase tracking-widest mt-0.5 ${
              dark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            {SITE.domain}
          </span>
        )}
      </span>
    </Link>
  );
}
