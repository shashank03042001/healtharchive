export function FlightPath() {
  return (
    <figure className="mx-auto w-full max-w-3xl">
      <svg
        viewBox="0 0 720 260"
        className="w-full"
        role="img"
        aria-label="A dashed flight path connecting you, abroad, to your parents in India — ending at their Health Archive"
      >
        {/* Flight path */}
        <path
          id="fp-path"
          d="M 70 180 C 200 40, 520 40, 640 168"
          fill="none"
          stroke="#E2892A"
          strokeWidth="2"
          strokeDasharray="2 9"
          strokeLinecap="round"
          opacity="0.9"
        />

        {/* Traveling dot (hidden when reduced motion is preferred) */}
        <g className="motion-reduce:hidden">
          <circle r="11" fill="#E2892A" opacity="0.18">
            <animateMotion dur="6s" repeatCount="indefinite">
              <mpath href="#fp-path" />
            </animateMotion>
          </circle>
          <circle r="5" fill="#E2892A">
            <animateMotion dur="6s" repeatCount="indefinite" rotate="auto">
              <mpath href="#fp-path" />
            </animateMotion>
          </circle>
        </g>

        {/* YOU pin */}
        <g transform="translate(70 180)">
          <circle r="26" fill="none" stroke="#1D2B45" strokeOpacity="0.15" />
          <circle r="7" fill="#FFFFFF" />
          <circle r="7" fill="none" stroke="#3D6B4E" strokeWidth="2" />
          <text
            y="52"
            textAnchor="middle"
            className="fill-[#3D6B4E]"
            style={{ font: "600 12px var(--font-plex-mono)", letterSpacing: "0.2em" }}
          >
            YOU
          </text>
          <text
            y="70"
            textAnchor="middle"
            className="fill-[#6F6759]"
            style={{ font: "400 11px var(--font-outfit)" }}
          >
            abroad
          </text>
        </g>

        {/* THEM pin + archive folder at landing point */}
        <g transform="translate(640 168)">
          <circle r="26" fill="none" stroke="#E2892A" strokeOpacity="0.45" />
          <circle r="7" fill="#E2892A" />
          <text
            y="52"
            textAnchor="middle"
            className="fill-[#9D5A12]"
            style={{ font: "600 12px var(--font-plex-mono)", letterSpacing: "0.2em" }}
          >
            THEM
          </text>
          <text
            y="70"
            textAnchor="middle"
            className="fill-[#6F6759]"
            style={{ font: "400 11px var(--font-outfit)" }}
          >
            in India
          </text>
        </g>

        {/* Archive folder icon floating above THEM */}
        <g transform="translate(618 96)">
          <rect
            width="44"
            height="34"
            rx="6"
            fill="#1D2B45"
            stroke="#E2892A"
            strokeWidth="1.5"
          />
          <path
            d="M 0 10 h 15 l 5 -6 h 24"
            fill="none"
            stroke="#E2892A"
            strokeWidth="1.5"
          />
          <path
            d="M 12 22 h 20 M 12 27 h 13"
            stroke="#F7D9A8"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.85"
          />
        </g>
      </svg>

      <figcaption className="mt-2 flex items-center justify-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        <span>Home, every day</span>
        <span className="text-marigold" aria-hidden="true">
          ·
        </span>
        <span>Health Archive, always current</span>
      </figcaption>
    </figure>
  );
}
