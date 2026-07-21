"use client";

import { learningPrinciples } from "@/data/content";
import { SectionLabel } from "./section-label";
import { Reveal } from "./reveal";

export function LearningPrinciples() {
  return (
    <section
      id="cara-belajar"
      className="relative overflow-hidden bg-charcoal py-16 text-ivory md:py-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-64 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(115deg, rgba(103,200,215,0.4), transparent 54%)",
        }}
      />

      <div className="container-edge relative">
        {/* heading */}
        <div className="max-w-4xl">
          <Reveal>
            <SectionLabel tone="mint">{learningPrinciples.label}</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-ivory sm:text-4xl md:text-5xl">
              {learningPrinciples.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory/70 md:text-lg">
              {learningPrinciples.body}
            </p>
          </Reveal>
        </div>

        {/* Desktop: compact editorial process */}
        <div className="mt-12 hidden border-t border-ivory/25 lg:grid lg:grid-cols-3 lg:gap-x-10">
          {learningPrinciples.items.map((item, i) => (
            <Reveal key={item.step} delay={i * 0.1} className="relative pt-7">
              <span
                aria-hidden
                className="absolute -top-1.5 left-0 h-3 w-3 rounded-full bg-coral ring-4 ring-charcoal"
              />
              <span className="font-display text-3xl font-extrabold text-coral">
                {item.step}
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-ivory">
                {item.title}
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-ivory/65">
                {item.desc}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Mobile: vertical stack */}
        <div className="mt-12 lg:hidden">
          <div className="relative space-y-4 pl-8">
            {/* vertical line */}
            <div className="absolute bottom-4 left-3 top-4 w-px bg-ivory/20" />
            {learningPrinciples.items.map((item, i) => (
              <Reveal key={item.step} delay={i * 0.08}>
                <div className="relative">
                  <span className="absolute -left-[1.95rem] top-3 flex h-3 w-3 items-center justify-center rounded-full bg-coral ring-4 ring-charcoal" />
                  <div className="border-t border-ivory/15 pt-5">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-2xl font-extrabold text-coral">
                        {item.step}
                      </span>
                      <h3 className="font-display text-lg font-bold text-ivory">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ivory/60">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
