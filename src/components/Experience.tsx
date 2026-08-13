"use client";

import FadeContent from "@/components/FadeContent";
import { EXPERIENCE } from "@/config/site";

export function Experience() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <FadeContent blur className="max-w-2xl">
        <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-muted">
          Experience
        </p>
        <h2 className="section-title mt-3 text-3xl text-ink sm:text-5xl">
          Roles that shipped under real load.
        </h2>
      </FadeContent>

      <ol className="mt-14 space-y-0 border-t border-line">
        {EXPERIENCE.map((job) => (
          <li
            key={`${job.company}-${job.role}-${job.period}`}
            className="grid gap-4 border-b border-line py-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] md:gap-10"
          >
            <div>
              <h3 className="section-title text-2xl text-ink">{job.role}</h3>
              <p className="mt-2 text-base font-semibold text-accent">{job.company}</p>
              <p className="mt-1 font-[family-name:var(--font-mono)] text-sm text-muted">
                {job.period}
              </p>
            </div>
            <ul className="space-y-3 text-base leading-relaxed text-ink-soft">
              {job.highlights.map((item) => (
                <li key={item} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-accent">
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
