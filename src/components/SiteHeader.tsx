import { NAV_LINKS, SITE } from "@/config/site";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <a
          href="#top"
          className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-ink"
        >
          {SITE.name}
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium text-ink-soft md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={`mailto:${SITE.email}`}
          className="text-sm font-semibold text-accent transition-colors hover:text-accent-deep"
        >
          Email
        </a>
      </div>
    </header>
  );
}
