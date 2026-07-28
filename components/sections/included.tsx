import { BlurFade } from "../ui/blur-fade";
import { Eyebrow } from "../ui/eyebrow";

type Tag = { text: string; tone: "essential" | "care" | "both" };

const features: {
  num: string;
  title: string;
  body: string;
  perParent?: boolean;
  tags: Tag[];
  note?: string;
}[] = [
  {
    num: "01",
    title: "Scheduled Home Health Visits",
    body: "Your Care Partner sits with your parent, asks how they've been feeling, checks for any issues, takes their vitals, and logs it all in the app — so your family sees exactly what was found.",
    perParent: true,
    tags: [
      { text: "Essential · 4/yr per parent", tone: "essential" },
      { text: "Care · 12/yr per parent", tone: "care" },
    ],
  },
  {
    num: "02",
    title: "Accompanied Doctor Visits",
    body: "Hospital registration, appointment coordination, collecting reports, and a plain-language summary for your family.",
    perParent: true,
    tags: [
      { text: "Essential · 2/yr per parent", tone: "essential" },
      { text: "Care · 6/yr per parent", tone: "care" },
    ],
  },
  {
    num: "03",
    title: "On-Demand Bloodwork",
    body: "Not a fixed calendar test — bloodwork is arranged when your parent's health records or a doctor's recommendation call for it. Up to 4 bloodwork panels a year are free.",
    tags: [{ text: "Included in both · up to 4/yr", tone: "both" }],
    note: "Not scheduled in advance — triggered by need",
  },
  {
    num: "04",
    title: "Emergency Hospital Assistance",
    body: "Admission support, paperwork, family communication and discharge coordination if the unexpected happens.",
    tags: [{ text: "Included in both", tone: "both" }],
  },
  {
    num: "05",
    title: "Digital Health Archive",
    body: "Prescriptions, reports, scans, summaries and medical history — organised in one place, accessible anytime.",
    tags: [{ text: "Included in both", tone: "both" }],
  },
  {
    num: "06",
    title: "Family Health Updates",
    body: "A simple summary after every important event: what happened, what was advised, and what's next.",
    tags: [{ text: "Included in both", tone: "both" }],
  },
];

const toneClass = {
  essential: "border-betel/30 bg-betel/10 text-betel",
  care: "border-marigold/40 bg-marigold/10 text-marigold-deep",
  both: "border-ink/15 bg-ink/5 text-ink-soft",
};

export function Included() {
  return (
    <section id="included" className="grain relative bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <BlurFade>
          <Eyebrow>What&apos;s included</Eyebrow>
        </BlurFade>
        <BlurFade delay={0.1}>
          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Every membership, all year round.
          </h2>
        </BlurFade>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <BlurFade key={f.num} delay={0.08 * (i % 3)}>
              <article className="group flex h-full flex-col rounded-2xl border border-line bg-paper-white p-7 shadow-[0_2px_10px_-4px_rgba(29,43,69,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-marigold/40 hover:shadow-[0_20px_50px_-20px_rgba(29,43,69,0.22)]">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-sm text-marigold-deep">{f.num}</span>
                  {f.perParent && (
                    <span className="font-mono text-[10px] uppercase tracking-wider text-betel">
                      per parent enrolled
                    </span>
                  )}
                </div>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">
                  {f.title}
                </h3>
                <p className="mt-3 flex-1 text-[15px] font-light leading-relaxed text-muted">
                  {f.body}
                </p>
                <div className="ledger-rule mt-5 text-line" />
                <div className="mt-4 flex flex-wrap gap-2">
                  {f.tags.map((t) => (
                    <span
                      key={t.text}
                      className={`rounded-full border px-3 py-1 font-mono text-[11px] ${toneClass[t.tone]}`}
                    >
                      {t.text}
                    </span>
                  ))}
                </div>
                {f.note && (
                  <p className="mt-2 font-mono text-[10px] italic text-muted/80">
                    {f.note}
                  </p>
                )}
              </article>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
