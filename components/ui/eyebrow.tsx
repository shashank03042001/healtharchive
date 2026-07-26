export function Eyebrow({
  children,
  tone = "dark",
  center = false,
}: {
  children: string;
  tone?: "dark" | "light";
  center?: boolean;
}) {
  return (
    <p
      className={`font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] ${
        center ? "text-center" : ""
      } ${tone === "dark" ? "text-marigold-light/90" : "text-betel"}`}
    >
      {children}
    </p>
  );
}
