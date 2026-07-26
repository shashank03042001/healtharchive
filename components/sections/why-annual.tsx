import { BlurFade } from "../ui/blur-fade";
import { Eyebrow } from "../ui/eyebrow";
import { Marquee } from "../ui/marquee";

const moments = [
  "Routine check-ups",
  "Blood tests",
  "Doctor consultations",
  "Medication changes",
  "Unexpected illnesses",
  "Hospital admissions",
  "Recovery & follow-ups",
];

export function WhyAnnual() {
  return (
    <section className="grain relative bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">
        <BlurFade>
          <Eyebrow tone="light" center>
            Why annual
          </Eyebrow>
        </BlurFade>
        <BlurFade delay={0.1}>
          <h2 className="mx-auto mt-5 max-w-2xl text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Healthcare isn&apos;t one visit.{" "}
            <span className="text-marigold">It&apos;s a year.</span>
          </h2>
        </BlurFade>
        <BlurFade delay={0.2}>
          <p className="mx-auto mt-6 max-w-2xl text-lg font-light leading-relaxed text-muted">
            By staying involved throughout the year, your Care Partner gets to
            know your parents&apos; health history, routines and needs — and can
            support them better every single time.
          </p>
        </BlurFade>
      </div>

      <BlurFade delay={0.3} className="mt-12">
        <Marquee>
          {moments.map((m) => (
            <span
              key={m}
              className="whitespace-nowrap rounded-full border border-line bg-paper-white px-5 py-2.5 font-mono text-sm text-ink shadow-sm"
            >
              {m}
            </span>
          ))}
        </Marquee>
      </BlurFade>
    </section>
  );
}
