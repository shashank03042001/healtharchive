import { BlurFade } from "./ui/blur-fade";
import { DotPattern } from "./ui/dot-pattern";
import { FlightPath } from "./flight-path";
import { GhostLink, ShimmerLink } from "./ui/shimmer-button";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-indigo-ha pt-36 pb-24 sm:pt-44"
    >
      <DotPattern className="text-paper-white/6 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-marigold/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <BlurFade>
          <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-marigold-light/90">
            For families living abroad
          </p>
        </BlurFade>

        <BlurFade delay={0.1}>
          <h1 className="mt-6 text-balance text-5xl font-semibold leading-[1.05] tracking-tight text-paper-white sm:text-6xl md:text-7xl">
            Thousands of miles away.
            <br />
            Never{" "}
            <span className="bg-gradient-to-r from-marigold to-marigold-light bg-clip-text text-transparent">
              out of reach
            </span>
            .
          </h1>
        </BlurFade>

        <BlurFade delay={0.2}>
          <p className="mx-auto mt-7 max-w-2xl text-pretty text-lg font-light leading-relaxed text-muted-dark sm:text-xl">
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
          <p className="mt-5 font-mono text-[11px] tracking-wide text-muted-dark/70">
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
