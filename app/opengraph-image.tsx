import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "HealthArchive — Thousands of miles away. Never out of reach.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const marigold = "#E2892A";
const marigoldDeep = "#9D5A12";
const betel = "#3D6B4E";
const ink = "#1D2B45";
const muted = "#6F6759";

function Mark({ s }: { s: number }) {
  return (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
      <path
        d="M 6 10 h 8 c 1.5 0 2.9 0.7 3.7 1.9 l 2.1 3.1 H 34 c 2.2 0 4 1.8 4 4 v 18 c 0 2.2 -1.8 4 -4 4 H 6 c -2.2 0 -4 -1.8 -4 -4 V 14 c 0 -2.2 1.8 -4 4 -4 Z"
        stroke={marigold}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M 1 28 h 8 l 5 -9 l 7 16 l 4 -7 h 16"
        stroke={ink}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="45" cy="28" r="3" fill={marigold} />
    </svg>
  );
}

export default async function Image() {
  const [outfitRegular, outfitSemiBold] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Outfit-Regular.ttf")),
    readFile(join(process.cwd(), "assets/fonts/Outfit-SemiBold.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
          backgroundColor: "#FDF8F0",
          backgroundImage:
            "radial-gradient(circle at 75% 15%, rgba(226,137,42,0.28), transparent 58%), radial-gradient(circle at 5% 95%, rgba(61,107,78,0.12), transparent 55%), radial-gradient(circle, rgba(29,43,69,0.07) 1.5px, transparent 1.5px)",
          backgroundSize: "100% 100%, 100% 100%, 28px 28px",
          fontFamily: "Outfit",
        }}
      >
        {/* Logo row */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Mark s={64} />
          <div style={{ display: "flex", fontSize: 40, fontWeight: 600 }}>
            <span style={{ color: ink }}>Health</span>
            <span style={{ color: marigoldDeep }}>Archive</span>
          </div>
        </div>

        {/* Decorative flight path */}
        <svg
          width="720"
          height="160"
          viewBox="0 0 720 160"
          fill="none"
          style={{ position: "absolute", top: 40, left: 460 }}
        >
          <path
            d="M 40 110 C 240 20, 440 20, 640 95"
            stroke={marigold}
            strokeWidth="2.5"
            strokeDasharray="2 12"
            strokeLinecap="round"
            opacity="0.75"
          />
          <circle cx="40" cy="110" r="7" fill="none" stroke={betel} strokeWidth="3" opacity="0.85" />
          <circle cx="640" cy="95" r="7" fill={marigold} />
        </svg>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 26,
              fontWeight: 600,
              letterSpacing: 8,
              color: marigoldDeep,
              textTransform: "uppercase",
            }}
          >
            For families living abroad
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 22,
              fontSize: 84,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: -2,
              color: ink,
            }}
          >
            <span>Thousands of miles away.</span>
            <span style={{ display: "flex" }}>
              Never&nbsp;<span style={{ color: marigoldDeep }}>out of reach</span>.
            </span>
          </div>
        </div>

        {/* Footer line */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 27,
            fontWeight: 400,
            color: muted,
          }}
        >
          <span>Annual healthcare support membership</span>
          <span style={{ color: marigold }}>·</span>
          <span>A Care Partner on the ground in India</span>
          <span style={{ color: marigold }}>·</span>
          <span>Family always in the loop</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Outfit", data: outfitRegular, style: "normal", weight: 400 },
        { name: "Outfit", data: outfitSemiBold, style: "normal", weight: 600 },
      ],
    }
  );
}
