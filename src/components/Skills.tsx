import { SKILL_GROUPS } from "@/config/site";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="max-w-2xl">
        <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-muted">
          Skills
        </p>
        <h2 className="section-title mt-3 text-3xl text-ink sm:text-5xl">
          Stack I reach for in production.
        </h2>
      </div>

      <div className="mt-14 grid gap-12 md:grid-cols-3">
        {SKILL_GROUPS.map((group) => (
          <div key={group.title}>
            <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
              {group.title}
            </h3>
            <ul className="mt-5 space-y-3 border-t border-line pt-5 text-base text-ink-soft">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
