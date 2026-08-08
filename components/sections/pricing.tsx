import { BlurFade } from "../ui/blur-fade";
import { Eyebrow } from "../ui/eyebrow";

// Two lists, because the distinction matters more than the feature count:
// the left column happens on our schedule, the right happens on yours.
const always = [
  "A nurse assigned to your family by name",
  "12 home visits a year, covering both parents",
  "12 check-in calls, spaced between the visits",
  "Your Health Archive, updated after every visit",
  "Accident cover for two family members",
  "A written update after anything important",
];

const onRequest = [
  "Doctor visits with your nurse alongside them",
  "Appointments booked and followed up, no limit",
  "Blood tests at home when a doctor asks for them",
  "Video consults, with your nurse in the room",
  "Bills, banking, paperwork and errands",
  "Help with admission if there's an emergency",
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
            One membership. Both parents. No surprises.
          </h2>
        </BlurFade>
        <BlurFade delay={0.15}>
          <p className="mx-auto mt-5 max-w-xl text-center text-lg font-light leading-relaxed text-muted">
            We kept it to a single plan, because deciding between tiers is one
            more thing you don&apos;t need to think about.
          </p>
        </BlurFade>

        <BlurFade delay={0.2}>
          <article className="mt-14 overflow-hidden rounded-3xl border-2 border-marigold bg-paper-white shadow-[0_30px_70px_-30px_rgba(29,43,69,0.4)]">
            {/* ---- price band ---- */}
            <div className="bg-gradient-to-b from-indigo-ha to-indigo-deep px-8 py-10 text-center sm:px-12">
              <div className="flex items-baseline justify-center gap-2">
                <span className="text-6xl font-semibold tracking-tight text-paper-white sm:text-7xl">
                  $85
                </span>
                <span className="text-lg text-muted-dark">/month</span>
              </div>
              <p className="mt-3 font-mono text-xs text-marigold-light">
                Billed once a year at $1,020 — less than $3 a day
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-dark">
                <span>Covers both parents</span>
                <span className="hidden text-marigold/50 sm:inline">·</span>
                <span>No joining fee</span>
                <span className="hidden text-marigold/50 sm:inline">·</span>
                <span>Stop any time</span>
              </div>
            </div>

            {/* ---- what you get ---- */}
            <div className="grid gap-10 px-8 py-10 sm:px-12 sm:py-12 md:grid-cols-2 md:gap-14">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-marigold-deep">
                  Every month, without asking
                </p>
                <p className="mt-2 text-sm font-light italic text-muted">
                  We just do these
                </p>
                <ul className="mt-6 space-y-3.5 text-[15px] font-light text-muted">
                  {always.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Check className="text-marigold" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:border-l md:border-line md:pl-14">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-betel">
                  Whenever you need it
                </p>
                <p className="mt-2 text-sm font-light italic text-muted">
                  Just ask — nothing costs extra
                </p>
                <ul className="mt-6 space-y-3.5 text-[15px] font-light text-muted">
                  {onRequest.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Check className="text-betel" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-8 pb-10 sm:px-12">
              <a
                href="#membership"
                className="block rounded-full bg-marigold py-4 text-center text-[15px] font-semibold text-white shadow-[0_10px_30px_-10px_rgba(157,90,18,0.6)] transition-colors hover:bg-marigold-deep"
              >
                Start with a 20-minute call
              </a>
            </div>
          </article>
        </BlurFade>

        <BlurFade delay={0.3}>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm font-light leading-relaxed text-muted">
            Everything covers both parents in one household — we don&apos;t
            charge per parent. We&apos;re starting with a small number of
            families in Hyderabad, so our nurses stay close enough to reach a
            hospital quickly.
          </p>
        </BlurFade>
      </div>
    </section>
  );
}
