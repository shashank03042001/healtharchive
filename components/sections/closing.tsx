import { Logo } from "../logo";
import { BlurFade } from "../ui/blur-fade";
import { DotPattern } from "../ui/dot-pattern";
import { GhostLink, ShimmerLink } from "../ui/shimmer-button";

export function Closing() {
  return (
    <>
      <section className="relative overflow-hidden bg-indigo-deep py-28 sm:py-36">
        <DotPattern className="text-paper-white/5 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_65%)]" />
        <div
          aria-hidden="true"
          className="absolute bottom-[-200px] left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-marigold/12 blur-[130px]"
        />
        <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
          <BlurFade>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-marigold-light/90 sm:text-xs">
              Wherever life takes you
            </p>
          </BlurFade>
          <BlurFade delay={0.1}>
            <h2 className="mt-6 text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-paper-white sm:text-5xl">
              Your parents should never have to manage healthcare{" "}
              <span className="bg-gradient-to-r from-marigold to-marigold-light bg-clip-text text-transparent">
                alone
              </span>
              .
            </h2>
          </BlurFade>
          <BlurFade delay={0.2}>
            <p className="mt-6 text-lg font-light text-muted-dark">
              HealthArchive. Healthcare support for your parents. Peace of mind
              for you.
            </p>
          </BlurFade>
          <BlurFade delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <ShimmerLink href="#membership">See membership plans</ShimmerLink>
              <GhostLink href="mailto:hello@healtharchive.club">
                Talk to our team
              </GhostLink>
            </div>
          </BlurFade>
        </div>
      </section>

      <footer className="border-t border-paper-white/8 bg-indigo-deep py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 sm:flex-row sm:justify-between sm:px-8">
          <Logo markClass="size-7" textClass="text-base" />
          <p className="text-center font-mono text-xs text-muted-dark/70">
            © HealthArchive · An annual healthcare support membership for
            families living apart
          </p>
        </div>
      </footer>
    </>
  );
}
