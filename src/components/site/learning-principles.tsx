"use client";

import { motion } from "framer-motion";
import { learningPrinciples } from "@/data/content";
import { SectionLabel } from "./section-label";
import { Reveal } from "./reveal";

export function LearningPrinciples() {
  return (
    <section
      id="cara-belajar"
      className="relative overflow-hidden bg-charcoal py-20 text-ivory md:py-28"
    >
      {/* subtle decorative ripples */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(191,227,208,0.4) 0%, transparent 35%), radial-gradient(circle at 85% 75%, rgba(242,107,74,0.25) 0%, transparent 40%)",
        }}
      />

      <div className="container-edge relative">
        {/* heading */}
        <div className="max-w-3xl">
          <Reveal>
            <SectionLabel tone="mint">{learningPrinciples.label}</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-ivory sm:text-4xl md:text-5xl">
              {learningPrinciples.heading}
            </h2>
          </Reveal>
        </div>

        {/* Desktop: alternating horizontal timeline */}
        <div className="mt-16 hidden lg:block">
          <div className="relative">
            {/* the connecting line */}
            <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-ivory/30 to-transparent" />
            {/* moving dot accents on line */}
            <div className="absolute left-0 right-0 top-1/2 flex -translate-y-1/2 justify-between px-[12%]">
              {learningPrinciples.items.map((item, i) => (
                <motion.span
                  key={item.step}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ delay: 0.3 + i * 0.15, type: "spring", stiffness: 200 }}
                  className="relative z-10 flex h-4 w-4 items-center justify-center rounded-full bg-coral ring-4 ring-charcoal"
                >
                  <span className="absolute h-full w-full animate-ping rounded-full bg-coral/40" />
                </motion.span>
              ))}
            </div>

            {/* cards alternating */}
            <div className="grid grid-cols-4 gap-6">
              {learningPrinciples.items.map((item, i) => {
                const top = i % 2 === 0;
                return (
                  <div
                    key={item.step}
                    className="relative flex flex-col items-center"
                  >
                    {/* spacer to center the line */}
                    <div className="h-28" />
                    <motion.div
                      initial={{ opacity: 0, y: top ? 30 : -30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
                      className={cnCard(top)}
                    >
                      <span className="font-display text-3xl font-extrabold text-coral">
                        {item.step}
                      </span>
                      <h3 className="mt-1 font-display text-lg font-bold text-ivory">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ivory/60">
                        {item.desc}
                      </p>
                    </motion.div>
                    <div className="h-28" />
                  </div>
                );
              })}
            </div>
          </div>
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
                  <div className="rounded-2xl border border-ivory/15 bg-ivory/5 p-5 backdrop-blur">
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

function cnCard(top: boolean) {
  return top
    ? "w-full rounded-2xl border border-ivory/15 bg-ivory/5 p-6 backdrop-blur order-1"
    : "w-full rounded-2xl border border-ivory/15 bg-ivory/5 p-6 backdrop-blur order-3";
}
