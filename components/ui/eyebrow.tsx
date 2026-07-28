export function Eyebrow({
  children,
  onDark = false,
  center = false,
}: {
  children: string;
  onDark?: boolean;
  center?: boolean;
}) {
  return (
    <p
      className={`font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] ${
        center ? "text-center" : ""
      } ${onDark ? "text-marigold-light" : "text-marigold-deep"}`}
    >
      {children}
    </p>
  );
}
