"use client";

import FadeContent from "@/components/FadeContent";
import { PROJECTS } from "@/config/site";

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <FadeContent blur className="max-w-2xl">
        <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-muted">
          Projects
        </p>
        <h2 className="section-title mt-3 text-3xl text-ink sm:text-5xl">
          Products built end to end.
        </h2>
      </FadeContent>

      <div className="mt-14 divide-y divide-line border-y border-line">
        {PROJECTS.map((project) => (
          <article
            key={project.name}
            className="grid gap-6 py-10 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.35fr)] md:gap-12"
          >
            <div>
              <h3 className="section-title text-2xl text-ink sm:text-3xl">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-transparent underline-offset-4 transition-[text-decoration-color] hover:decoration-accent"
                  >
                    {project.name}
                  </a>
                ) : (
                  project.name
                )}
              </h3>
              <p className="mt-2 font-[family-name:var(--font-mono)] text-sm text-muted">
                {project.role}
              </p>
            </div>
            <div>
              <p className="text-base leading-relaxed text-ink-soft sm:text-lg">
                {project.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
