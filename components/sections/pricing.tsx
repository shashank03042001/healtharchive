import { BlurFade } from "../ui/blur-fade";
import { Eyebrow } from "../ui/eyebrow";

const sharedFeatures = [
  "On-demand bloodwork (up to 4/yr)",
  "Emergency hospital assistance",
  "Digital Health Archive",
  "Family health updates",
];

function Check({ className = "text-betel" }: { className?: string }) {
  return (
    <svg
      className={`mt-1 size-4 shrink-0 ${className}`}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 8.5 6.5 12 13 4.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Pricing() {
  return (
    <section id="membership" className="relative overflow-hidden bg-indigo-deep py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-marigold/8 blur-[130px]"
      />
      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <BlurFade>
          <Eyebrow center>Membership</Eyebrow>
        </BlurFade>
        <BlurFade delay={0.1}>
          <h2 className="mt-5 text-center text-balance text-3xl font-semibold tracking-tight text-paper-white sm:text-4xl">
            Choose the level of support that fits.
          </h2>
        </BlurFade>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {/* Essential */}
          <BlurFade delay={0.15}>
            <article className="flex h-full flex-col rounded-3xl border border-betel/40 bg-indigo-ha/60 p-8 backdrop-blur-sm">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#7fae90]">
                Essential
              </p>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-5xl font-semibold tracking-tight text-paper-white">
                  $600
                </span>
                <span className="text-muted-dark">/yr</span>
              </div>
              <p className="mt-1 font-mono text-xs text-muted-dark/70">
                ≈ $50/month equivalent
              </p>
              <div className="ledger-rule mt-6 text-muted-dark" />
              <ul className="mt-6 flex-1 space-y-3.5 text-[15px] font-light text-muted-dark">
                <li className="flex gap-3">
                  <Check className="text-[#7fae90]" />
                  <span>
                    <strong className="font-semibold text-paper-white">4</strong>{" "}
                    scheduled home health visits{" "}
                    <span className="font-mono text-xs text-[#7fae90]">/ parent</span>
                  </span>
                </li>
                <li className="flex gap-3">
                  <Check className="text-[#7fae90]" />
                  <span>
                    <strong className="font-semibold text-paper-white">2</strong>{" "}
                    accompanied doctor visits{" "}
                    <span className="font-mono text-xs text-[#7fae90]">/ parent</span>
                  </span>
                </li>
                {sharedFeatures.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check className="text-[#7fae90]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#membership"
                className="mt-8 rounded-full border border-[#7fae90]/50 py-3.5 text-center text-[15px] font-semibold text-[#a9cbb6] transition-colors hover:bg-betel hover:text-paper-white"
              >
                Choose Essential
              </a>
            </article>
          </BlurFade>

          {/* Care */}
          <BlurFade delay={0.25}>
            <article className="relative flex h-full flex-col rounded-3xl border-2 border-marigold bg-gradient-to-b from-indigo-ha to-indigo-deep p-8 shadow-[0_30px_80px_-30px_rgba(232,152,58,0.4)]">
              <span className="absolute -top-3.5 right-8 rounded-full bg-marigold px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-deep">
                Most chosen
              </span>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-marigold-light">
                Care ⭐
              </p>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-5xl font-semibold tracking-tight text-paper-white">
                  $900
                </span>
                <span className="text-muted-dark">/yr</span>
              </div>
              <p className="mt-1 font-mono text-xs text-muted-dark/70">
                ≈ $75/month equivalent
              </p>
              <div className="ledger-rule mt-6 text-marigold" />
              <ul className="mt-6 flex-1 space-y-3.5 text-[15px] font-light text-muted-dark">
                <li className="flex gap-3">
                  <Check className="text-marigold" />
                  <span>
                    <strong className="font-semibold text-marigold-light">12</strong>{" "}
                    scheduled home health visits{" "}
                    <span className="font-mono text-xs text-marigold-light/80">/ parent</span>
                  </span>
                </li>
                <li className="flex gap-3">
                  <Check className="text-marigold" />
                  <span>
                    <strong className="font-semibold text-marigold-light">6</strong>{" "}
                    accompanied doctor visits{" "}
                    <span className="font-mono text-xs text-marigold-light/80">/ parent</span>
                  </span>
                </li>
                {sharedFeatures.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check className="text-marigold" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#membership"
                className="mt-8 rounded-full bg-marigold py-3.5 text-center text-[15px] font-semibold text-indigo-deep transition-colors hover:bg-marigold-light"
              >
                Choose Care
              </a>
            </article>
          </BlurFade>
        </div>

        <BlurFade delay={0.3}>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm font-light leading-relaxed text-muted-dark/80">
            Visit allowances are per parent. Enroll both parents under one
            membership and each receives their own schedule of home visits and
            accompanied doctor visits.
          </p>
        </BlurFade>
      </div>
    </section>
  );
}
