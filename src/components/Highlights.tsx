import { HIGHLIGHTS } from "@/config/site";

export function Highlights() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="max-w-2xl">
        <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-muted">
          Highlights
        </p>
        <h2 className="section-title mt-3 text-3xl text-ink sm:text-5xl">
          Recognition and competitive results.
        </h2>
      </div>

      <ul className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2">
        {HIGHLIGHTS.map((item) => (
          <li key={item.title} className="border-t border-line pt-6">
            <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
              {item.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">{item.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
