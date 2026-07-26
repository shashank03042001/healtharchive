export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      role="img"
      aria-label="HealthArchive logo — an archive folder with a heartbeat line"
    >
      {/* Archive folder */}
      <path
        d="M 6 10 h 8 c 1.5 0 2.9 0.7 3.7 1.9 l 2.1 3.1 H 34 c 2.2 0 4 1.8 4 4 v 18 c 0 2.2 -1.8 4 -4 4 H 6 c -2.2 0 -4 -1.8 -4 -4 V 14 c 0 -2.2 1.8 -4 4 -4 Z"
        stroke="#E8983A"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Heartbeat line, running through the folder and out the other side */}
      <path
        d="M 1 28 h 8 l 5 -9 l 7 16 l 4 -7 h 16"
        stroke="#FDFBF5"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* The traveling dot from the flight path, arriving home */}
      <circle cx="45" cy="28" r="3" fill="#F3C07A" />
    </svg>
  );
}

export function Logo({
  markClass = "size-9",
  textClass = "text-lg",
}: {
  markClass?: string;
  textClass?: string;
}) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className={markClass} />
      <span className={`font-semibold tracking-tight text-paper-white ${textClass}`}>
        Health<span className="text-marigold-light">Archive</span>
      </span>
    </span>
  );
}
