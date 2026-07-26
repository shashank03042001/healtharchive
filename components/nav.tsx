import { Logo } from "./logo";

const links = [
  { label: "Why", href: "#why" },
  { label: "How it works", href: "#how" },
  { label: "What's included", href: "#included" },
  { label: "Membership", href: "#membership" },
  { label: "FAQ", href: "#faq" },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-paper-white/8 bg-indigo-ha/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top">
          <Logo />
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-dark transition-colors hover:text-marigold-light"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="#membership"
          className="rounded-full bg-marigold px-5 py-2 text-sm font-semibold text-indigo-deep transition-all hover:bg-marigold-light"
        >
          Get started
        </a>
      </nav>
    </header>
  );
}
