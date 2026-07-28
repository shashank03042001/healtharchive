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
    <section id="membership" className="grain relative overflow-hidden bg-sand py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-marigold/12 blur-[130px]"
      />
      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <BlurFade>
          <Eyebrow center>Membership</Eyebrow>
        </BlurFade>
        <BlurFade delay={0.1}>
          <h2 className="mt-5 text-center text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Choose the level of support that fits.
          </h2>
        </BlurFade>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {/* Essential */}
          <BlurFade delay={0.15}>
            <article className="flex h-full flex-col rounded-3xl border border-line bg-paper-white p-8 shadow-[0_4px_24px_-12px_rgba(29,43,69,0.15)]">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-betel">
                Essential
              </p>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-5xl font-semibold tracking-tight text-ink">
                  $600
                </span>
                <span className="text-muted">/yr</span>
              </div>
              <p className="mt-1 font-mono text-xs text-muted">
                ≈ $50/month equivalent
              </p>
              <div className="ledger-rule mt-6 text-ink" />
              <ul className="mt-6 flex-1 space-y-3.5 text-[15px] font-light text-muted">
                <li className="flex gap-3">
                  <Check className="text-betel" />
                  <span>
                    <strong className="font-semibold text-ink">4</strong>{" "}
                    scheduled home health visits{" "}
                    <span className="font-mono text-xs text-betel">/ parent</span>
                  </span>
                </li>
                <li className="flex gap-3">
                  <Check className="text-betel" />
                  <span>
                    <strong className="font-semibold text-ink">2</strong>{" "}
                    accompanied doctor visits{" "}
                    <span className="font-mono text-xs text-betel">/ parent</span>
                  </span>
                </li>
                {sharedFeatures.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check className="text-betel" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#membership"
                className="mt-8 rounded-full border border-betel/50 py-3.5 text-center text-[15px] font-semibold text-betel transition-colors hover:bg-betel hover:text-paper-white"
              >
                Choose Essential
              </a>
            </article>
          </BlurFade>

          {/* Care */}
          <BlurFade delay={0.25}>
            <article className="relative flex h-full flex-col rounded-3xl border-2 border-marigold bg-gradient-to-b from-indigo-ha to-indigo-deep p-8 shadow-[0_30px_70px_-28px_rgba(29,43,69,0.55)]">
              <span className="absolute -top-3.5 right-8 rounded-full bg-marigold px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-white shadow-[0_4px_12px_-4px_rgba(157,90,18,0.6)]">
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
                className="mt-8 rounded-full bg-marigold py-3.5 text-center text-[15px] font-semibold text-white transition-colors hover:bg-marigold-light hover:text-indigo-deep"
              >
                Choose Care
              </a>
            </article>
          </BlurFade>
        </div>

        <BlurFade delay={0.3}>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm font-light leading-relaxed text-muted">
            Visit allowances are per parent. Enroll both parents under one
            membership and each receives their own schedule of home visits and
            accompanied doctor visits.
          </p>
        </BlurFade>
      </div>
    </section>
  );
}
