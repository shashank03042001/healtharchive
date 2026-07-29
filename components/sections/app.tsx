import { BlurFade } from "../ui/blur-fade";
import { Eyebrow } from "../ui/eyebrow";
import { SectionAppPreview } from "../app-preview";

const capabilities = [
  {
    num: "01",
    title: "Their whole medical history, in one place",
    body: "Prescriptions, lab reports, scans, discharge summaries and every visit note — organised per parent, and searchable the moment you need it.",
  },
  {
    num: "02",
    title: "An update after every visit",
    body: "The app tells you when a visit happened, what the vitals were, what the doctor advised and what comes next — with the summary attached.",
  },
  {
    num: "03",
    title: "Raise a request, any time",
    body: "Ask for a bloodwork panel, a medicine refill, or an extra check-in because something didn't sound right on the phone. Your Care Partner picks it up.",
  },
  {
    num: "04",
    title: "Reschedule visits and plan the day",
    body: "Move a scheduled visit when it doesn't suit your parents, and add an itinerary for accompanied doctor visits — so your Care Partner knows exactly what the day should cover.",
  },
];

export function AppSection() {
  return (
    <section id="app" className="grain relative overflow-hidden bg-cream py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="absolute left-[-220px] top-1/4 h-[440px] w-[440px] rounded-full bg-marigold/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <BlurFade>
            <Eyebrow>The family app</Eyebrow>
          </BlurFade>
          <BlurFade delay={0.1}>
            <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              You shouldn&apos;t have to call three people to find out how a
              visit went.
            </h2>
          </BlurFade>
          <BlurFade delay={0.2}>
            <p className="mt-6 text-lg font-light leading-relaxed text-muted">
              Every membership comes with an app for your family. It holds your
              parents&apos; medical history, tells you what happened after each
              visit, and lets you act — request something, move a visit, or plan
              the day — without a single phone call across time zones.
            </p>
          </BlurFade>
        </div>

        <div className="mt-16 grid items-center gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <BlurFade delay={0.15}>
            <SectionAppPreview />
          </BlurFade>

          <ol className="space-y-1">
            {capabilities.map((c, i) => (
              <BlurFade key={c.num} delay={0.1 + 0.08 * i}>
                <li className="group border-t border-line py-6 transition-colors duration-300 first:border-t-0 first:pt-0 hover:border-marigold/40">
                  <div className="flex gap-5">
                    <span className="font-mono text-sm text-marigold-deep transition-transform duration-300 group-hover:-translate-y-0.5">
                      {c.num}
                    </span>
                    <div className="flex-1">
                      <h3 className="text-lg font-medium leading-snug text-ink sm:text-xl">
                        {c.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] font-light leading-relaxed text-muted">
                        {c.body}
                      </p>
                    </div>
                  </div>
                </li>
              </BlurFade>
            ))}
          </ol>
        </div>

        <BlurFade delay={0.2}>
          <div className="mt-16 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 rounded-2xl border border-line bg-paper-white/70 px-6 py-5 text-center backdrop-blur-sm">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-marigold-deep">
              Included with every membership
            </p>
            <span className="hidden text-line sm:inline" aria-hidden="true">
              ·
            </span>
            <p className="text-sm font-light text-muted">
              Coming to iOS and Android. Members get access as soon as it
              launches.
            </p>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
