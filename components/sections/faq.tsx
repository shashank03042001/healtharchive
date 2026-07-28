"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BlurFade } from "../ui/blur-fade";
import { Eyebrow } from "../ui/eyebrow";

const faqs = [
  {
    code: "FAQ-01",
    q: "Can my parents continue seeing their own doctor?",
    a: "Yes. HealthArchive works alongside your parents' existing doctors and hospitals — it doesn't replace them.",
  },
  {
    code: "FAQ-02",
    q: "Does HealthArchive provide medical treatment?",
    a: "No. Medical treatment is always provided by your parents' doctor or hospital. We coordinate care, organise records, and support your family throughout.",
  },
  {
    code: "FAQ-03",
    q: "Why is the membership annual?",
    a: "Healthcare requires ongoing support throughout the year. Annual memberships let us plan regular visits, preventive care and continuous coordination.",
  },
  {
    code: "FAQ-04",
    q: "Can I upgrade my membership later?",
    a: "Yes. Memberships can be upgraded or renewed annually.",
  },
  {
    code: "FAQ-05",
    q: "Does every doctor visit need HealthArchive?",
    a: "No. The accompanied visits in your membership can be used whenever your family feels additional support would help.",
  },
  {
    code: "FAQ-06",
    q: "What happens if my parents are hospitalised?",
    a: "HealthArchive helps your family navigate the hospital journey — paperwork, coordination, communication and discharge planning.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-paper-white py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <BlurFade>
          <Eyebrow center>Frequently asked</Eyebrow>
        </BlurFade>
        <BlurFade delay={0.1}>
          <h2 className="mt-5 text-center text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Questions families usually ask.
          </h2>
        </BlurFade>

        <div className="mt-14">
          {faqs.map((f, i) => (
            <BlurFade key={f.code} delay={0.05 * i}>
              <div className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                  className="group flex w-full items-center gap-5 py-6 text-left"
                >
                  <span className="font-mono text-xs text-marigold-deep">
                    {f.code}
                  </span>
                  <span className="flex-1 text-lg font-medium text-ink">
                    {f.q}
                  </span>
                  <motion.span
                    animate={{ rotate: open === i ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="grid size-8 shrink-0 place-items-center rounded-full border border-ink/15 text-marigold-deep transition-colors group-hover:border-marigold group-hover:bg-marigold/10"
                    aria-hidden="true"
                  >
                    <svg className="size-3.5" viewBox="0 0 14 14" fill="none">
                      <path
                        d="M7 1v12M1 7h12"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-7 pl-[68px] pr-12 text-[15px] font-light leading-relaxed text-muted">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
