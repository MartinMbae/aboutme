import { SITE } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col gap-3 border-t border-line px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <p>
        © {new Date().getFullYear()} {SITE.name}
      </p>
      <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em]">
        Senior Software Engineer · {SITE.location}
      </p>
    </footer>
  );
}
