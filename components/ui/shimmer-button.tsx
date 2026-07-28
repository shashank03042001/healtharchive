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
      className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-b from-marigold to-[#d2761c] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_28px_-8px_rgba(157,90,18,0.55)] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_38px_-10px_rgba(157,90,18,0.65)]"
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
  onDark = false,
}: {
  href: string;
  children: ReactNode;
  onDark?: boolean;
}) {
  return (
    <a
      href={href}
      className={
        onDark
          ? "inline-flex items-center justify-center rounded-full border border-paper-white/25 bg-paper-white/5 px-7 py-3.5 text-[15px] font-medium text-paper-white/90 backdrop-blur-sm transition-colors duration-300 hover:border-marigold-light/60 hover:text-marigold-light"
          : "inline-flex items-center justify-center rounded-full border border-ink/15 bg-paper-white/70 px-7 py-3.5 text-[15px] font-medium text-ink shadow-sm backdrop-blur-sm transition-colors duration-300 hover:border-marigold hover:text-marigold-deep"
      }
    >
      {children}
    </a>
  );
}
