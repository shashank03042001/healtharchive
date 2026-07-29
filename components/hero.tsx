import { BlurFade } from "./ui/blur-fade";
import { DotPattern } from "./ui/dot-pattern";
import { HeroAppPreview } from "./app-preview";
import { GhostLink, ShimmerLink } from "./ui/shimmer-button";

const pillars = [
  { label: "A Care Partner", detail: "on the ground" },
  { label: "The family app", detail: "included" },
  { label: "Every record", detail: "archived" },
];

export function Hero() {
  return (
    <section
      id="top"
      className="hero-wash grain relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      <DotPattern className="text-ink/8 [mask-image:radial-gradient(ellipse_at_top_left,black_20%,transparent_65%)]" />
      <div
        aria-hidden="true"
        className="absolute -top-40 left-[15%] h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-marigold/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-48 left-[5%] h-[360px] w-[420px] rounded-full bg-betel/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          {/* ---- Left: the pitch ---- */}
          <div className="text-center lg:text-left">
            <BlurFade>
              <p className="inline-flex items-center gap-2 rounded-full border border-marigold/25 bg-paper-white/70 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-marigold-deep shadow-sm backdrop-blur-sm sm:text-xs">
                <span className="relative flex size-1.5" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-marigold opacity-70" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-marigold" />
                </span>
                For families living abroad
              </p>
            </BlurFade>

            <BlurFade delay={0.1}>
              <h1 className="mt-7 text-5xl font-semibold leading-[1.04] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[3.4rem] xl:text-6xl">
                <span className="block text-balance">Thousands of miles away.</span>
                <span className="block text-balance">
                  {/* Underline is CSS, not an SVG, so the highlight survives
                      wrapping onto two lines on narrow screens. */}
                  <span className="bg-gradient-to-r from-marigold-deep via-marigold to-marigold-deep bg-clip-text text-transparent underline decoration-marigold/45 [text-decoration-skip-ink:none] [text-decoration-thickness:0.05em] [text-underline-offset:0.18em]">
                    Never out of reach
                  </span>
                  .
                </span>
              </h1>
            </BlurFade>

            <BlurFade delay={0.2}>
              <p className="mx-auto mt-8 max-w-xl text-pretty text-lg font-light leading-relaxed text-muted lg:mx-0 sm:text-xl">
                An annual healthcare support membership for parents living
                independently in India — a Care Partner beside them, and an app
                that keeps your whole family in the loop.
              </p>
            </BlurFade>

            <BlurFade delay={0.3}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <ShimmerLink href="#membership">See membership plans</ShimmerLink>
                <GhostLink href="#app">See the family app</GhostLink>
              </div>
            </BlurFade>

            {/* ---- Ledger strip: the three things you get ---- */}
            <BlurFade delay={0.4}>
              <div className="ledger-rule mt-12 text-line" />
              <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {pillars.map((p) => (
                  <div key={p.label} className="flex items-baseline gap-2 sm:block">
                    <dt className="text-[15px] font-medium text-ink">{p.label}</dt>
                    <dd className="font-mono text-[11px] uppercase tracking-wider text-muted sm:mt-1">
                      {p.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </BlurFade>
          </div>

          {/* ---- Right: the app, in the family's hands ---- */}
          <div className="relative lg:pl-6">
            <HeroAppPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
