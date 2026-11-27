import Image from "next/image";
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
      <span className="relative flex h-11 w-11 items-center justify-center flex-shrink-0">
        <Image
          src={
            dark
              ? "/images/odispatch-mark-dark.png"
              : "/images/odispatch-mark.png"
          }
          alt={`${SITE.name} emblem`}
          width={44}
          height={44}
          priority={!dark}
          className="h-11 w-11 object-contain transition-transform duration-200 group-hover:scale-105"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-xl font-extrabold tracking-tight ${
            dark ? "text-white" : "text-[#0F172A]"
          }`}
        >
          <span className="text-[#FEA500]">O</span>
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
