"use client";

import FadeContent from "@/components/FadeContent";
import { EDUCATION, SITE } from "@/config/site";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <FadeContent blur duration={900} delay={0.05}>
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-muted">
            About
          </p>
          <h2 className="section-title mt-3 text-3xl text-ink sm:text-5xl">
            Backend systems, mobile products, and payment rails.
          </h2>
        </FadeContent>
        <FadeContent blur duration={900} delay={0.15} className="space-y-6 text-base leading-relaxed text-ink-soft sm:text-lg">
          <p>{SITE.summary}</p>
          <p>
            Based in {SITE.location}. Comfortable leading delivery from architecture
            through production—whether that means Temporal workflows, Android SDKs,
            or multi-provider fintech integrations.
          </p>
          <p className="border-t border-line pt-6 font-[family-name:var(--font-mono)] text-sm text-muted">
            {EDUCATION.degree} · {EDUCATION.school} · {EDUCATION.period}
          </p>
        </FadeContent>
      </div>
    </section>
  );
}
