import { BlurFade } from "./ui/blur-fade";
import { DotPattern } from "./ui/dot-pattern";
import { FlightPath } from "./flight-path";
import { GhostLink, ShimmerLink } from "./ui/shimmer-button";

export function Hero() {
  return (
    <section
      id="top"
      className="hero-wash grain relative overflow-hidden pt-36 pb-24 sm:pt-44"
    >
      <DotPattern className="text-ink/8 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]" />
      <div
        aria-hidden="true"
        className="absolute -top-32 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-marigold/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 left-[10%] h-[360px] w-[420px] rounded-full bg-betel/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <BlurFade>
          <p className="inline-flex items-center gap-2 rounded-full border border-marigold/25 bg-paper-white/70 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-marigold-deep shadow-sm backdrop-blur-sm sm:text-xs">
            <span className="size-1.5 rounded-full bg-marigold" aria-hidden="true" />
            For families living abroad
          </p>
        </BlurFade>

        <BlurFade delay={0.1}>
          <h1 className="mt-7 text-balance text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl">
            Thousands of miles away.
            <br />
            Never{" "}
            <span className="bg-gradient-to-r from-marigold-deep via-marigold to-marigold-deep bg-clip-text text-transparent">
              out of reach
            </span>
            .
          </h1>
        </BlurFade>

        <BlurFade delay={0.2}>
          <p className="mx-auto mt-7 max-w-2xl text-pretty text-lg font-light leading-relaxed text-muted sm:text-xl">
            HealthArchive is an annual healthcare support membership for parents
            living independently in India — a Care Partner on the ground, and a
            family that&apos;s always in the loop.
          </p>
        </BlurFade>

        <BlurFade delay={0.3}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <ShimmerLink href="#membership">See membership plans</ShimmerLink>
            <GhostLink href="#how">How it works</GhostLink>
          </div>
          <p className="mt-5 font-mono text-[11px] tracking-wide text-muted/80">
            Annual membership · billed once a year · monthly cost shown for
            clarity
          </p>
        </BlurFade>

        <BlurFade delay={0.45} className="mt-16">
          <FlightPath />
        </BlurFade>
      </div>
    </section>
  );
}
