"use client";

import BlurText from "@/components/BlurText";
import { HeroVisual } from "@/components/HeroVisual";
import Magnet from "@/components/Magnet";
import ShinyText from "@/components/ShinyText";
import { SITE } from "@/config/site";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-14 pt-28 sm:pb-20 sm:pt-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-y-0 right-0 w-full sm:w-[62%]">
          <HeroVisual />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--bg)] via-[color:var(--bg)]/88 to-transparent sm:via-[color:var(--bg)]/55" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <ShinyText
          text={SITE.title}
          speed={3}
          color="#5c6f78"
          shineColor="#c45c26"
          className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase tracking-[0.22em]"
        />
        <BlurText
          as="h1"
          text={SITE.name}
          delay={80}
          animateBy="words"
          direction="top"
          className="section-title mt-4 max-w-3xl text-5xl text-ink sm:text-7xl md:text-8xl"
        />
        <BlurText
          text={SITE.tagline}
          delay={40}
          animateBy="words"
          direction="bottom"
          className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl"
        />
        <div className="mt-9 flex flex-wrap gap-3">
          <Magnet padding={40} magnetStrength={4}>
            <a href="#projects" className="cta-primary">
              View projects
            </a>
          </Magnet>
          <Magnet padding={40} magnetStrength={4}>
            <a href={`mailto:${SITE.email}`} className="cta-secondary">
              Get in touch
            </a>
          </Magnet>
        </div>
      </div>
    </section>
  );
}
