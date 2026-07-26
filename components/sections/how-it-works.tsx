"use client";

import { motion, useReducedMotion } from "motion/react";
import { BlurFade } from "../ui/blur-fade";
import { DotPattern } from "../ui/dot-pattern";
import { Eyebrow } from "../ui/eyebrow";

const steps = [
  { title: "Choose your membership.", detail: "Essential or Care — whichever fits." },
  { title: "Meet your assigned Care Partner.", detail: "One person, who gets to know your family." },
  { title: "They support your parents all year.", detail: "Home visits, appointments, follow-ups." },
  { title: "Every record joins the Health Archive.", detail: "Reports, prescriptions, summaries." },
  { title: "Your family stays informed, always.", detail: "Plain-language updates, wherever you are." },
];

const LINE_DURATION = 2.2;

export function HowItWorks() {
  const reduce = useReducedMotion();
  const stepDelay = (i: number) =>
    reduce ? 0 : 0.15 + (i / (steps.length - 1)) * LINE_DURATION * 0.82;

  return (
    <section id="how" className="relative overflow-hidden bg-indigo-ha py-24 sm:py-32">
      <DotPattern className="text-paper-white/5 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <BlurFade>
          <Eyebrow center>How it works</Eyebrow>
        </BlurFade>
        <BlurFade delay={0.1}>
          <h2 className="mt-5 text-center text-balance text-3xl font-semibold tracking-tight text-paper-white sm:text-4xl">
            Five steps, running quietly in the background.
          </h2>
        </BlurFade>

        {/* Horizontal timeline (stacks vertically on small screens) */}
        <motion.ol
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
          className="relative mt-20 grid gap-10 md:grid-cols-5 md:gap-6"
        >
          {/* Track — horizontal on md+, vertical on mobile */}
          <div
            aria-hidden="true"
            className="absolute left-6 top-0 h-full w-px md:left-0 md:top-6 md:h-px md:w-full"
          >
            <div className="ledger-rule hidden h-px w-full text-muted-dark md:block" />
            <div className="absolute inset-0 w-px bg-gradient-to-b from-muted-dark/30 via-muted-dark/30 to-transparent md:hidden" />
            {/* Drawing line */}
            <motion.div
              variants={{
                hidden: reduce ? { opacity: 1 } : { scaleX: 0 },
                visible: {
                  scaleX: 1,
                  transition: { duration: LINE_DURATION, ease: "easeInOut", delay: 0.15 },
                },
              }}
              className="absolute inset-0 hidden origin-left bg-gradient-to-r from-marigold/80 via-marigold to-marigold-light md:block"
            />
            {/* Traveling spark at the tip of the line */}
            {!reduce && (
              <motion.span
                variants={{
                  hidden: { left: "0%", opacity: 0 },
                  visible: {
                    left: "100%",
                    opacity: [0, 1, 1, 0],
                    transition: { duration: LINE_DURATION, ease: "easeInOut", delay: 0.15 },
                  },
                }}
                className="absolute top-1/2 hidden size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-marigold-light shadow-[0_0_16px_4px_rgba(243,192,122,0.5)] md:block"
              />
            )}
          </div>

          {steps.map((step, i) => (
            <motion.li
              key={step.title}
              variants={{
                hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, delay: stepDelay(i), ease: [0.21, 0.47, 0.32, 0.98] },
                },
              }}
              className="relative flex gap-5 md:flex-col md:gap-0 md:text-center"
            >
              <motion.span
                variants={{
                  hidden: reduce ? {} : { scale: 0.4 },
                  visible: {
                    scale: 1,
                    transition: {
                      duration: 0.45,
                      delay: stepDelay(i),
                      type: "spring",
                      bounce: 0.45,
                    },
                  },
                }}
                className="relative z-10 grid size-12 shrink-0 place-items-center rounded-full border border-marigold bg-indigo-ha font-mono text-sm font-semibold text-marigold shadow-[0_0_0_6px_rgba(20,33,61,1)] md:mx-auto"
              >
                {String(i + 1).padStart(2, "0")}
              </motion.span>
              <div className="pt-1.5 md:pt-6">
                <p className="text-lg font-medium leading-snug text-paper-white">
                  {step.title}
                </p>
                <p className="mt-2 text-sm font-light leading-relaxed text-muted-dark">
                  {step.detail}
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
