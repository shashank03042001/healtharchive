"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/* Screen box is fixed so both screens keep the same proportion (282 × 505,
   roughly 16:9) regardless of how much content each one holds. Both screens
   are trimmed to fit inside it without clipping. */
const SCREEN_H = "h-[505px]";

/* ---------------------------------------------------------------------------
   Device shell — deep indigo, the same tone as the closing block, so the phone
   reads as the one solid object sitting on the warm paper wash. Side buttons
   and antenna bands sit outside the frame so the chassis reads as machined
   metal rather than a plain rounded rectangle.
   --------------------------------------------------------------------------- */

/* Button offsets are proportional to the 525px chassis (505 screen + bezel). */
const sideButtons = [
  { side: "left", top: 101, height: 20 }, // silent switch
  { side: "left", top: 139, height: 40 }, // volume up
  { side: "left", top: 189, height: 40 }, // volume down
  { side: "right", top: 166, height: 63 }, // power
] as const;

function Phone({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative w-[302px] ${className}`}>
      {sideButtons.map((b) => (
        <span
          key={`${b.side}-${b.top}`}
          aria-hidden="true"
          className={`absolute w-[3px] bg-indigo-ha ${
            b.side === "left"
              ? "-left-[3px] rounded-l-[2px]"
              : "-right-[3px] rounded-r-[2px]"
          }`}
          style={{ top: b.top, height: b.height }}
        />
      ))}

      <div className="relative rounded-[2.6rem] bg-gradient-to-b from-indigo-ha via-indigo-deep to-indigo-ha p-2.5 shadow-[0_50px_100px_-35px_rgba(29,43,69,0.6),0_0_0_1px_rgba(29,43,69,0.08)]">
        {/* Warm rim light along the top edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[2.6rem] bg-gradient-to-b from-marigold/25 via-transparent to-transparent"
        />
        {/* Machined edge highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[2.6rem] ring-1 ring-inset ring-paper-white/12"
        />
        {/* Antenna bands */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[3px] w-16 -translate-x-1/2 rounded-b-sm bg-paper-white/10"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 h-[3px] w-16 -translate-x-1/2 rounded-t-sm bg-paper-white/10"
        />

        <div
          className={`relative ${SCREEN_H} overflow-hidden rounded-[2.05rem] bg-cream`}
        >
          {/* Dynamic island */}
          <div className="absolute left-1/2 top-2.5 z-20 h-[26px] w-[86px] -translate-x-1/2 rounded-full bg-indigo-deep" />
          {children}
        </div>
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="relative z-10 flex items-center justify-between bg-paper-white px-5 pb-1.5 pt-4 text-ink">
      <span className="text-[11px] font-semibold tracking-tight">9:41</span>
      <div className="flex items-center gap-1.5">
        <svg width="15" height="10" viewBox="0 0 15 10" fill="currentColor" aria-hidden="true">
          <rect y="7" width="2.5" height="3" rx="0.6" />
          <rect x="4" y="5" width="2.5" height="5" rx="0.6" />
          <rect x="8" y="2.5" width="2.5" height="7.5" rx="0.6" />
          <rect x="12" width="2.5" height="10" rx="0.6" opacity="0.3" />
        </svg>
        <svg
          width="13"
          height="10"
          viewBox="0 0 13 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M1.2 3.4a7.6 7.6 0 0 1 10.6 0" />
          <path d="M3.4 5.8a4.4 4.4 0 0 1 6.2 0" />
          <circle cx="6.5" cy="8.2" r="0.8" fill="currentColor" stroke="none" />
        </svg>
        <svg width="21" height="10" viewBox="0 0 21 10" fill="none" aria-hidden="true">
          <rect x="0.5" y="0.5" width="17" height="9" rx="2.6" stroke="currentColor" strokeOpacity="0.35" />
          <rect x="2" y="2" width="12" height="6" rx="1.4" fill="currentColor" />
          <path d="M19.2 3.6v2.8a1.5 1.5 0 0 0 0-2.8Z" fill="currentColor" fillOpacity="0.35" />
        </svg>
      </div>
    </div>
  );
}

function ScreenHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2.5 border-b border-line bg-paper-white px-4 pb-3.5 pt-2">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-marigold/15 font-mono text-[13px] font-semibold text-marigold-deep">
        A
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[14px] font-semibold leading-tight text-ink">
          {title}
        </p>
        <p className="truncate font-mono text-[9px] uppercase tracking-wider text-muted">
          Ravi · Care Partner
        </p>
      </div>
      <span className="grid size-7 place-items-center rounded-full border border-line text-muted">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M8 2.8V4m0 8v1.2M3.3 8H4.5m7 0h1.2M4.7 4.7l.85.85m4.9 4.9.85.85m0-6.6-.85.85m-4.9 4.9-.85.85"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx="8" cy="8" r="2.1" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      </span>
    </div>
  );
}

/* --------------------------------- Tab bar -------------------------------- */

const tabs = [
  {
    id: "updates",
    label: "Updates",
    path: "M2 8.5h3l2-4.5 2 9 2-4.5h3",
  },
  {
    id: "archive",
    label: "Archive",
    path: "M2 5.5h4l1.5-2h5A1.5 1.5 0 0 1 14 5v7a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 12V5.5Z",
  },
  {
    id: "visits",
    label: "Visits",
    path: "M3 4.5h10A1 1 0 0 1 14 5.5v7a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1Zm2-2v3m6-3v3M2 7.5h12",
  },
  {
    id: "family",
    label: "Family",
    path: "M6 7.5a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Zm5 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM1.8 13.2c0-2.1 1.9-3.4 4.2-3.4s4.2 1.3 4.2 3.4m.6-3.3c1.9.1 3.4 1.3 3.4 3.3",
  },
];

function TabBar({ active }: { active: string }) {
  return (
    <div className="border-t border-line bg-paper-white/95 px-2 pb-2 pt-2.5 backdrop-blur-sm">
      <div className="flex items-end justify-around">
        {tabs.map((t) => {
          const on = t.id === active;
          return (
            <span
              key={t.id}
              className={`flex flex-1 flex-col items-center gap-1 ${
                on ? "text-marigold-deep" : "text-muted/60"
              }`}
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth={on ? 1.7 : 1.4}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={t.path} />
              </svg>
              <span className="text-[8.5px] font-medium tracking-tight">
                {t.label}
              </span>
            </span>
          );
        })}
      </div>
      {/* Home indicator */}
      <div className="mx-auto mt-2 h-[3.5px] w-[100px] rounded-full bg-ink/20" />
    </div>
  );
}

/* --------------------------- Screen 1: the update feed -------------------- */

const vitals = [
  { label: "BP", value: "128/82" },
  { label: "SpO₂", value: "98%" },
  { label: "Sugar", value: "106" },
];

export function UpdatesScreen() {
  return (
    <div className="flex h-full flex-col">
      <StatusBar />
      <ScreenHeader title="Amma's Archive" />

      <div className="flex-1 overflow-hidden bg-cream px-3.5 pt-3">
        {/* Completed visit */}
        <div className="rounded-2xl border border-line bg-paper-white p-3 shadow-[0_2px_10px_-6px_rgba(29,43,69,0.2)]">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-betel">
              <svg className="size-3" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.6" />
                <path
                  d="M4.8 8.2 7 10.4l4.2-4.4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Visit completed
            </span>
            <span className="font-mono text-[9px] text-muted">2 days ago</span>
          </div>
          <p className="mt-2 text-[13.5px] font-semibold leading-snug text-ink">
            Home health visit
          </p>
          <div className="mt-3 grid grid-cols-3 gap-px overflow-hidden rounded-lg bg-line">
            {vitals.map((v) => (
              <div key={v.label} className="bg-cream px-2 py-1.5 text-center">
                <p className="font-mono text-[8px] uppercase tracking-wider text-muted">
                  {v.label}
                </p>
                <p className="mt-0.5 font-mono text-[11px] font-semibold text-ink">
                  {v.value}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11px] font-light leading-relaxed text-muted">
            Noted mild knee pain while walking. Suggested an orthopaedic review.
          </p>
          <div className="ledger-rule mt-3 text-line" />
          <p className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-marigold-deep">
            <svg className="size-3" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M9 1.5H4a1.5 1.5 0 0 0-1.5 1.5v10A1.5 1.5 0 0 0 4 14.5h8a1.5 1.5 0 0 0 1.5-1.5V6L9 1.5Z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <path d="M8.75 1.75V6.25h4.5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
            </svg>
            Visit summary · PDF
          </p>
        </div>

        {/* Next up */}
        <div className="mt-2.5 rounded-2xl border border-marigold/30 bg-marigold/8 p-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-wider text-marigold-deep">
              Next visit
            </span>
            <span className="font-mono text-[9px] text-muted">Tue, 12 Aug</span>
          </div>
          <p className="mt-1.5 text-[13.5px] font-semibold leading-snug text-ink">
            Dr. Rao — Cardiology review
          </p>
          <div className="mt-3 flex gap-2">
            <span className="flex-1 rounded-lg bg-ink px-2.5 py-2 text-center font-mono text-[9px] uppercase tracking-wider text-paper-white">
              Add itinerary
            </span>
            <span className="flex-1 rounded-lg border border-ink/20 bg-paper-white px-2.5 py-2 text-center font-mono text-[9px] uppercase tracking-wider text-ink">
              Reschedule
            </span>
          </div>
        </div>

      </div>

      <TabBar active="updates" />
    </div>
  );
}

/* ------------------------- Screen 2: the companion visit itinerary -------- */

const itinerary = [
  { time: "09:00", text: "Ravi picks up Amma from home", done: true },
  { time: "09:40", text: "Registration at Apollo, Jubilee Hills", done: true },
  { time: "10:15", text: "Consultation — Dr. Rao", done: false },
  { time: "11:00", text: "Collect reports, drop home", done: false },
];

export function ItineraryScreen() {
  return (
    <div className="flex h-full flex-col">
      <StatusBar />
      <ScreenHeader title="Amma's Archive" />

      <div className="flex-1 overflow-hidden bg-cream px-3.5 pt-3">
        <div className="rounded-2xl border border-line bg-paper-white p-3 shadow-[0_2px_10px_-6px_rgba(29,43,69,0.2)]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-wider text-marigold-deep">
              Accompanied visit
            </span>
            <span className="font-mono text-[9px] text-muted">Tue, 12 Aug</span>
          </div>
          <p className="mt-1.5 text-[13.5px] font-semibold leading-snug text-ink">
            Cardiology review
          </p>

          <ol className="relative mt-3 space-y-3 pl-1">
            <span
              aria-hidden="true"
              className="absolute bottom-2 left-[4.5px] top-2 w-px bg-line"
            />
            {itinerary.map((s) => (
              <li key={s.time} className="relative flex gap-3 pl-5">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-1 size-2.5 rounded-full ring-2 ring-paper-white ${
                    s.done ? "bg-betel" : "bg-line"
                  }`}
                />
                <span className="font-mono text-[9px] leading-relaxed text-muted">
                  {s.time}
                </span>
                <span
                  className={`flex-1 text-[11px] leading-relaxed ${
                    s.done ? "text-muted" : "text-ink"
                  }`}
                >
                  {s.text}
                </span>
              </li>
            ))}
          </ol>

          <div className="ledger-rule mt-3 text-line" />
          <div className="mt-2.5 flex items-center justify-between">
            <p className="text-[10px] font-light text-muted">
              Added by <span className="text-ink">Priya</span>
            </p>
            <span className="rounded-md border border-ink/20 px-2 py-1 font-mono text-[8.5px] uppercase tracking-wider text-ink">
              Edit
            </span>
          </div>
        </div>

        <div className="mt-2.5 rounded-2xl border border-betel/25 bg-betel/8 p-3">
          <p className="font-mono text-[9px] uppercase tracking-wider text-betel">
            Request · in progress
          </p>
          <p className="mt-1.5 text-[11px] leading-snug text-ink">
            Please refill her BP medicine before the 12th.
          </p>
        </div>
      </div>

      <TabBar active="visits" />
    </div>
  );
}

/* ------------------------------ Floating notification chips --------------- */

function Chip({
  tone,
  label,
  title,
  className,
  delay,
  float,
}: {
  tone: "betel" | "marigold";
  label: string;
  title: string;
  className: string;
  delay: number;
  float: number;
}) {
  const reduce = useReducedMotion();
  const accent =
    tone === "betel"
      ? "border-betel/30 text-betel"
      : "border-marigold/40 text-marigold-deep";

  return (
    <motion.div
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`absolute z-20 ${className}`}
    >
      <motion.div
        animate={reduce ? {} : { y: [0, -7, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: float }}
        className="w-[168px] rounded-xl border border-line bg-paper-white/95 p-3 shadow-[0_18px_40px_-18px_rgba(29,43,69,0.35)] backdrop-blur-sm"
      >
        <p className={`font-mono text-[9px] uppercase tracking-wider ${accent}`}>
          {label}
        </p>
        <p className="mt-1 text-[11px] font-medium leading-snug text-ink">
          {title}
        </p>
      </motion.div>
    </motion.div>
  );
}

/* --------------------------------- Hero composition ----------------------- */

export function HeroAppPreview() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto w-fit">
      {/* Warm halo behind the device */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 h-[560px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-marigold/20 blur-[110px]"
      />

      <motion.div
        initial={reduce ? { opacity: 1 } : { opacity: 0, y: 28, rotate: -4 }}
        animate={{ opacity: 1, y: 0, rotate: -2.5 }}
        transition={{ duration: 0.9, delay: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
      >
        <Phone>
          <UpdatesScreen />
        </Phone>
      </motion.div>

      <Chip
        tone="betel"
        label="Added to archive"
        title="Lipid profile — 28 Jul"
        className="-left-20 -top-5 hidden lg:block"
        delay={0.85}
        float={0}
      />
      <Chip
        tone="marigold"
        label="Visit rescheduled"
        title="Moved to Thu, 14 Aug — Ravi confirmed"
        className="-right-16 -bottom-6 hidden lg:block"
        delay={1.05}
        float={1.4}
      />
    </div>
  );
}

/* ------------------------------ Section composition ----------------------- */

export function SectionAppPreview() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto w-fit">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 h-[540px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-betel/15 blur-[110px]"
      />
      <motion.div
        initial={reduce ? { opacity: 1 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
      >
        <Phone className="rotate-[2deg]">
          <ItineraryScreen />
        </Phone>
      </motion.div>
    </div>
  );
}
