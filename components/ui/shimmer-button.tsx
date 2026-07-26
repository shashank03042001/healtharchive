import type { ReactNode } from "react";

export function ShimmerLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-marigold px-7 py-3.5 text-[15px] font-semibold text-indigo-deep shadow-[0_8px_30px_-6px_rgba(232,152,58,0.55)] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-8px_rgba(232,152,58,0.7)]"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 animate-shimmer bg-[linear-gradient(110deg,transparent_35%,rgba(255,255,255,0.45)_50%,transparent_65%)] bg-[length:200%_100%]"
      />
      <span className="relative">{children}</span>
      <svg
        className="relative size-4 transition-transform duration-300 group-hover:translate-x-0.5"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3 8h10m0 0L9 4m4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}

export function GhostLink({
  href,
  children,
  tone = "dark",
}: {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light";
}) {
  return (
    <a
      href={href}
      className={
        tone === "dark"
          ? "inline-flex items-center justify-center rounded-full border border-paper-white/25 px-7 py-3.5 text-[15px] font-medium text-paper-white/90 transition-colors duration-300 hover:border-marigold-light/60 hover:text-marigold-light"
          : "inline-flex items-center justify-center rounded-full border border-ink/20 px-7 py-3.5 text-[15px] font-medium text-ink transition-colors duration-300 hover:border-marigold hover:text-marigold"
      }
    >
      {children}
    </a>
  );
}
