import { BlurFade } from "../ui/blur-fade";
import { Eyebrow } from "../ui/eyebrow";

type Entry = {
  month: string;
  what: string;
  /** Marks the days where the same-day loop kicks in — the story we want read. */
  highlight?: boolean;
};

const year: Entry[] = [
  { month: "January", what: "First visit. Baseline readings taken, old reports scanned in, the app set up for everyone you invite." },
  { month: "February", what: "Home visit — vitals steady. A short call two weeks later." },
  { month: "March", what: "Your father's knee has been troubling him. Your nurse takes him to the orthopaedic clinic and sends you the summary." },
  { month: "April", what: "Home visit — nothing flagged. She helps sort out a property tax receipt while she's there." },
  { month: "May", what: "Blood pressure reads high. A doctor is on video within the hour, blood tests are collected at home by noon, results reach you next morning.", highlight: true },
  { month: "June", what: "Medicines adjusted after the results. Your nurse confirms your mother understood the new dosage." },
  { month: "July", what: "Home visit — blood pressure back in range. You can see the trend in the app." },
  { month: "August", what: "Accompanied visit — annual eye check-up. New glasses ordered and collected." },
  { month: "September", what: "Home visit. Your father mentions trouble sleeping; she notes it and flags it for the next consult." },
  { month: "October", what: "Video consult about the sleep issue, with your nurse in the room to explain the history." },
  { month: "November", what: "Home visit — settled. Festival week, so she helps with the extra running around." },
  { month: "December", what: "Accompanied visit and a full year review. Twelve months of records, in one place, yours to keep." },
];

export function YearExample() {
  return (
    <section className="grain relative bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <BlurFade>
          <Eyebrow>A year, as it might actually go</Eyebrow>
        </BlurFade>
        <BlurFade delay={0.1}>
          <h2 className="mt-5 max-w-2xl text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            What twelve months looks like.
          </h2>
        </BlurFade>
        <BlurFade delay={0.2}>
          <p className="mt-6 max-w-3xl text-lg font-light leading-relaxed text-muted">
            This is an example, not a fixed calendar. The visits are planned
            with your nurse around what your parents actually need — but this is
            the shape of it.
          </p>
        </BlurFade>

        <div className="mt-14 grid gap-x-12 gap-y-0 md:grid-cols-2">
          {year.map((e, i) => (
            <BlurFade key={e.month} delay={0.04 * (i % 6)}>
              <div className="relative flex gap-5 pb-7">
                {i !== year.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[5px] top-4 h-full w-px border-l border-dashed border-line"
                  />
                )}
                <span
                  className={`relative mt-1.5 size-[11px] shrink-0 rounded-full border-2 ${
                    e.highlight
                      ? "border-marigold bg-marigold"
                      : "border-marigold/50 bg-paper-white"
                  }`}
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    {e.month}
                  </p>
                  <p
                    className={`mt-1 text-[15px] leading-relaxed ${
                      e.highlight
                        ? "font-normal text-ink"
                        : "font-light text-ink"
                    }`}
                  >
                    {e.what}
                  </p>
                  {e.highlight && (
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-marigold-deep">
                      Three weeks of running around, done in a day
                    </p>
                  )}
                </div>
              </div>
            </BlurFade>
          ))}
        </div>

        <BlurFade delay={0.3}>
          <p className="mx-auto mt-6 max-w-3xl text-center text-sm font-light leading-relaxed text-muted">
            Blood tests aren&apos;t booked in advance — they happen when a visit
            or a doctor calls for them, up to four panels a year at no extra
            cost.
          </p>
        </BlurFade>
      </div>
    </section>
  );
}
