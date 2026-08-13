"use client";

import Magnet from "@/components/Magnet";
import SpotlightCard from "@/components/SpotlightCard";
import { SITE } from "@/config/site";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <SpotlightCard
        className="px-6 py-14 sm:px-12 sm:py-20"
        spotlightColor="rgba(196, 92, 38, 0.18)"
      >
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,var(--glow-amber),transparent_70%)]" />
        <div className="pointer-events-none absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,var(--glow-teal),transparent_70%)]" />

        <div className="relative max-w-2xl">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-muted">
            Contact
          </p>
          <h2 className="section-title mt-3 text-3xl text-ink sm:text-5xl">
            Let&apos;s build the next reliable system.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            Open to senior engineering conversations around fintech, payments,
            distributed backends, and product-minded mobile delivery.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Magnet padding={36} magnetStrength={4}>
              <a href={`mailto:${SITE.email}`} className="cta-primary">
                {SITE.email}
              </a>
            </Magnet>
            <Magnet padding={36} magnetStrength={4}>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-secondary"
              >
                LinkedIn
              </a>
            </Magnet>
            <Magnet padding={36} magnetStrength={4}>
              <a href={`tel:${SITE.phone}`} className="cta-secondary">
                {SITE.phone}
              </a>
            </Magnet>
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
}
