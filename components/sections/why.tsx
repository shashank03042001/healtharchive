import { BlurFade } from "../ui/blur-fade";
import { Eyebrow } from "../ui/eyebrow";

const worries = [
  "Did they visit the doctor?",
  "Did they understand what the doctor said?",
  "Were the medicines changed?",
  "Who collected the reports?",
  "What happens if there's an emergency?",
];

export function Why() {
  return (
    <section id="why" className="grain relative bg-paper py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <BlurFade>
            <Eyebrow tone="light">Why HealthArchive</Eyebrow>
          </BlurFade>
          <BlurFade delay={0.1}>
            <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Living away from your parents is never easy.
            </h2>
          </BlurFade>
          <BlurFade delay={0.2}>
            <div className="mt-6 space-y-5 text-lg font-light leading-relaxed text-muted">
              <p>You miss birthdays. You miss festivals.</p>
              <p>
                And when it comes to their healthcare, you&apos;re often managing
                everything from thousands of miles away — without ever being
                fully sure what&apos;s actually happening.
              </p>
              <p className="font-normal text-ink">
                HealthArchive exists so your parents never have to navigate
                healthcare alone, and your family is never left guessing.
              </p>
            </div>
          </BlurFade>
        </div>

        <BlurFade delay={0.15}>
          <div className="relative mx-auto max-w-md rotate-[1.5deg] rounded-2xl border border-line bg-paper-white p-8 shadow-[0_24px_60px_-24px_rgba(27,42,74,0.25)] transition-transform duration-500 hover:rotate-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              The 2 a.m. worry list
            </p>
            <ul className="mt-6 space-y-4">
              {worries.map((w, i) => (
                <li key={w} className="flex items-start gap-3">
                  <span className="mt-0.5 font-mono text-xs text-marigold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-[15px] leading-snug text-ink">
                    {w}
                    <span className="ledger-rule mt-2 block text-line" />
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex items-center gap-2 rounded-lg bg-betel/10 px-4 py-3">
              <svg className="size-4 shrink-0 text-betel" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8.5 6.5 12 13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p className="text-sm font-medium text-betel">
                Answered — every time, in your Archive.
              </p>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
