import { BlurFade } from "../ui/blur-fade";
import { Eyebrow } from "../ui/eyebrow";

type Feature = {
  num: string;
  title: string;
  body: string;
  tag: string;
  /** Fixed = we do it on schedule. On request = you ask, we arrange it. */
  fixed?: boolean;
  note?: string;
};

const features: Feature[] = [
  {
    num: "01",
    title: "A nurse visits every month",
    body: "She sits with your parents, asks how they've really been, checks their blood pressure, sugar and weight, and writes it all into the app — so you can see exactly what she found.",
    tag: "12 visits a year",
    fixed: true,
  },
  {
    num: "02",
    title: "And calls in between",
    body: "A short call every month, spaced between the visits. It's how we catch the small things your parents wouldn't think to mention on a Sunday phone call.",
    tag: "12 calls a year",
    fixed: true,
  },
  {
    num: "03",
    title: "She goes to the doctor with them",
    body: "The registration, the waiting, collecting the reports afterwards — and then a summary written in plain English, so you actually know what was said.",
    tag: "4 visits a year",
    fixed: true,
  },
  {
    num: "04",
    title: "A doctor on video, the same day",
    body: "If something looks off during a visit, she gets a doctor on a video call there and then — with that morning's readings already in hand, and someone in the room to explain and take notes.",
    tag: "Whenever it's needed",
    note: "This is the part that changes everything",
  },
  {
    num: "05",
    title: "Blood tests at home",
    body: "No trip to a lab. If a doctor asks for tests, the sample is collected at your parents' home that same day, and the results come back to you the next morning.",
    tag: "Up to 4 panels a year",
    note: "Arranged when needed, not on a fixed calendar",
  },
  {
    num: "06",
    title: "Help if there's an emergency",
    body: "We arrange the ambulance, reach the hospital, handle the admission and the deposits, and keep your family updated the whole way through.",
    tag: "Any time",
  },
];

export function Included() {
  return (
    <section id="included" className="grain relative bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <BlurFade>
          <Eyebrow>What&apos;s included</Eyebrow>
        </BlurFade>
        <BlurFade delay={0.1}>
          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            What we actually do, all year round.
          </h2>
        </BlurFade>
        <BlurFade delay={0.15}>
          <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-muted">
            Some of this happens on our schedule whether you ask or not. The
            rest happens the moment you do.
          </p>
        </BlurFade>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <BlurFade key={f.num} delay={0.08 * (i % 3)}>
              <article className="group flex h-full flex-col rounded-2xl border border-line bg-paper-white p-7 shadow-[0_2px_10px_-4px_rgba(29,43,69,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-marigold/40 hover:shadow-[0_20px_50px_-20px_rgba(29,43,69,0.22)]">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-sm text-marigold-deep">{f.num}</span>
                  {f.fixed && (
                    <span className="font-mono text-[10px] uppercase tracking-wider text-betel">
                      we don&apos;t wait to be asked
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
                <div className="mt-4">
                  <span
                    className={`rounded-full border px-3 py-1 font-mono text-[11px] ${
                      f.fixed
                        ? "border-marigold/40 bg-marigold/10 text-marigold-deep"
                        : "border-betel/30 bg-betel/10 text-betel"
                    }`}
                  >
                    {f.tag}
                  </span>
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

        <BlurFade delay={0.3}>
          <p className="mt-10 max-w-3xl text-sm font-light leading-relaxed text-muted">
            All of it covers both parents in one household. Your nurse also
            helps with the ordinary things — paying a bill, a trip to the bank,
            paperwork, the phone that stopped working. That&apos;s often what
            your parents end up valuing most.
          </p>
        </BlurFade>
      </div>
    </section>
  );
}
