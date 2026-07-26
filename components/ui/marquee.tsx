import type { ReactNode } from "react";

export function Marquee({ children }: { children: ReactNode }) {
  return (
    <div
      className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
      aria-hidden="true"
    >
      <div className="flex shrink-0 items-center gap-3 pr-3 animate-marquee motion-reduce:animate-none">
        {children}
        {children}
      </div>
    </div>
  );
}
