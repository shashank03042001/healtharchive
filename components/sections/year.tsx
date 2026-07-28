import { BlurFade } from "../ui/blur-fade";
import { Eyebrow } from "../ui/eyebrow";

type Entry = { month: string; what: string; bloodwork?: boolean };

const essentialYear: Entry[] = [
  { month: "January", what: "Home visit — catches up with your parent, checks BP and sugar, logs it in the app" },
  { month: "March", what: "Accompanied visit — cardiologist follow-up, prescription updated" },
  { month: "April", what: "Home visit — vitals steady, nothing flagged" },
  { month: "June", what: "Care Partner notices BP creeping up over two visits → bloodwork arranged", bloodwork: true },
  { month: "August", what: "Accompanied visit — annual eye check-up" },
  { month: "October", what: "Home visit — medication reviewed after the bloodwork results" },
  { month: "December", what: "Home visit + annual health review" },
];

const careYear: Entry[] = [
  { month: "January", what: "Home visit — settling in, vitals checked, a full chat about how things are going" },
  { month: "February", what: "Home visit + accompanied visit — orthopedic follow-up" },
  { month: "March", what: "Home visit — vitals steady, medicines reviewed" },
  { month: "April", what: "Home visit + accompanied visit — cardiologist check-in" },
  { month: "May", what: "Home visit — mild fatigue flagged → bloodwork arranged", bloodwork: true },
  { month: "June", what: "Home visit — bloodwork results reviewed with the doctor, meds adjusted" },
  { month: "July", what: "Home visit + accompanied visit — dermatology follow-up" },
  { month: "August", what: "Home visit — recovering well, family update sent" },
  { month: "September", what: "Home visit + accompanied visit — dental check-up" },
  { month: "October", what: "Home visit — vitals steady" },
  { month: "November", what: "Home visit + accompanied visit — annual eye check-up" },
  { month: "December", what: "Home visit + accompanied visit + annual health review" },
];

function YearColumn({
  title,
  subtitle,
  entries,
  tone,
}: {
  title: string;
  subtitle: string;
  entries: Entry[];
  tone: "essential" | "care";
}) {
  const accent = tone === "care" ? "text-marigold-deep" : "text-betel";
  const border = tone === "care" ? "border-marigold/50" : "border-betel/40";
  return (
    <article className={`rounded-3xl border ${border} bg-paper-white p-7 shadow-[0_2px_12px_-4px_rgba(29,43,69,0.08)] sm:p-9`}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className={`text-2xl font-semibold tracking-tight ${tone === "care" ? "text-ink" : "text-ink"}`}>
          {title}
        </h3>
        <span
          className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider ${
            tone === "care"
              ? "border-marigold/40 bg-marigold/10 text-marigold-deep"
              : "border-betel/30 bg-betel/10 text-betel"
          }`}
        >
          example
        </span>
      </div>
      <p className={`mt-1 font-mono text-xs ${accent}`}>{subtitle}</p>
      <ul className="mt-7">
        {entries.map((e, i) => (
          <li key={e.month} className="group relative flex gap-5 pb-6 last:pb-0">
            {i < entries.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute left-[5px] top-4 h-full w-px border-l border-dashed border-line"
              />
            )}
            <span
              className={`relative mt-1.5 size-[11px] shrink-0 rounded-full border-2 ${
                e.bloodwork
                  ? "border-marigold bg-marigold-light"
                  : tone === "care"
                    ? "border-marigold/70 bg-paper-white"
                    : "border-betel/70 bg-paper-white"
              }`}
            />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                e.g. {e.month}
              </p>
              <p className="mt-1 text-[15px] font-light leading-relaxed text-ink">
                {e.bloodwork ? (
                  <>
                    {e.what.split("→")[0]}→{" "}
                    <strong className="font-semibold text-marigold-deep">
                      {e.what.split("→")[1].trim()}
                    </strong>
                  </>
                ) : (
                  e.what
                )}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function YearExample() {
  return (
    <section className="grain relative bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <BlurFade>
          <Eyebrow>
            A year with HealthArchive (illustrative example)
          </Eyebrow>
        </BlurFade>
        <BlurFade delay={0.1}>
          <h2 className="mt-5 max-w-2xl text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            One example of how the year could unfold.
          </h2>
        </BlurFade>
        <BlurFade delay={0.2}>
          <p className="mt-6 max-w-3xl text-lg font-light leading-relaxed text-muted">
            This is a sample schedule, not a fixed calendar. Every parent
            enrolled gets their own visit count as shown below — but the actual
            timing is planned with your Care Partner around your parent&apos;s
            real needs, not these dates.
          </p>
        </BlurFade>

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-2">
          <BlurFade delay={0.15}>
            <YearColumn
              title="Essential"
              subtitle="example · 4 home · 2 accompanied"
              entries={essentialYear}
              tone="essential"
            />
          </BlurFade>
          <BlurFade delay={0.25}>
            <YearColumn
              title="Care ⭐"
              subtitle="example · 12 home · 6 accompanied"
              entries={careYear}
              tone="care"
            />
          </BlurFade>
        </div>

        <BlurFade delay={0.3}>
          <p className="mx-auto mt-10 max-w-3xl text-center text-sm font-light leading-relaxed text-muted">
            Sample year for illustration only. Home visits and accompanied
            visits happen on their own cadence per parent. Bloodwork isn&apos;t
            scheduled in advance — it&apos;s arranged when a visit, health
            record, or doctor calls for it, up to 4 free panels a year.
          </p>
        </BlurFade>
      </div>
    </section>
  );
}
