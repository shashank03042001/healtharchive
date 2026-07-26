import { BlurFade } from "../ui/blur-fade";
import { Eyebrow } from "../ui/eyebrow";

const isNot = [
  { label: "Health insurance", rotate: "-rotate-3" },
  { label: "A hospital", rotate: "rotate-2" },
  { label: "A replacement for your family doctor", rotate: "-rotate-1" },
  { label: "A medical treatment provider", rotate: "rotate-3" },
];

export function WhatIs() {
  return (
    <section className="relative overflow-hidden bg-indigo-deep py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="absolute right-[-200px] top-1/3 h-[420px] w-[420px] rounded-full bg-betel/15 blur-[110px]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <BlurFade>
          <Eyebrow>What it is</Eyebrow>
        </BlurFade>
        <BlurFade delay={0.1}>
          <h2 className="mt-5 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-paper-white sm:text-4xl">
            An annual healthcare support membership — not a hospital, not
            insurance.
          </h2>
        </BlurFade>

        <div className="mt-12 grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <BlurFade delay={0.2}>
            <div className="space-y-5 text-lg font-light leading-relaxed text-muted-dark">
              <p>
                Our Care Partners stay involved throughout the year: visiting
                your parents, accompanying them to important appointments, and
                helping your family navigate the healthcare system. Every
                consultation, report and prescription is organised into one
                digital Health Archive your family can reach anytime.
              </p>
              <p className="text-paper-white">
                HealthArchive works alongside your parents&apos; existing doctors
                and hospitals — it doesn&apos;t replace them.
              </p>
            </div>
          </BlurFade>

          <BlurFade delay={0.3}>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-dark/70">
              For the record, HealthArchive is not:
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              {isNot.map((s) => (
                <span
                  key={s.label}
                  className={`${s.rotate} inline-block rounded-md border-2 border-dashed border-muted-dark/40 px-4 py-2 font-mono text-sm uppercase tracking-wider text-muted-dark/80 line-through decoration-marigold decoration-2 transition-transform duration-300 hover:rotate-0 hover:border-marigold/60`}
                >
                  {s.label}
                </span>
              ))}
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
