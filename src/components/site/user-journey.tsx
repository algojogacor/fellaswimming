"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { userJourney } from "@/data/content";
import { SectionLabel } from "./section-label";
import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

export function UserJourney() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-mint/20 to-ivory py-20 md:py-28">
      <div className="container-edge">
        {/* heading */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <SectionLabel>{userJourney.label}</SectionLabel>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-charcoal sm:text-4xl md:text-5xl">
              {userJourney.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="md:pb-2">
            <Link
              href="#konsultasi"
              className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-ivory transition-all hover:bg-charcoal/85"
            >
              {userJourney.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* Desktop: flowing staggered steps */}
        <div className="mt-16 hidden lg:block">
          <div className="relative grid grid-cols-4 gap-6">
            {/* connecting curved path */}
            <svg
              aria-hidden
              className="absolute left-0 right-0 top-10 h-16 w-full"
              preserveAspectRatio="none"
              viewBox="0 0 1000 60"
            >
              <path
                d="M 80 30 C 250 0, 350 55, 500 30 S 750 5, 920 30"
                stroke="rgba(242,107,74,0.4)"
                strokeWidth="2"
                fill="none"
                strokeDasharray="6 6"
              />
            </svg>
            {userJourney.steps.map((step, i) => {
              const lift = i % 2 === 1;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className={cn("relative", lift && "lg:mt-12")}
                >
                  {/* number badge */}
                  <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-coral text-white shadow-[0_12px_30px_-8px_rgba(242,107,74,0.6)] ring-8 ring-ivory">
                    <span className="font-display text-2xl font-extrabold">
                      {step.number}
                    </span>
                  </div>
                  {/* card */}
                  <div className="mt-6 rounded-2xl border border-charcoal/10 bg-white p-6 shadow-[0_20px_40px_-30px_rgba(28,28,26,0.4)]">
                    <h3 className="font-display text-lg font-bold text-charcoal">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/60">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile: vertical steps with arrows */}
        <div className="mt-12 lg:hidden">
          <div className="flex flex-col gap-3">
            {userJourney.steps.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.08}>
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-coral text-white shadow-lg">
                    <span className="font-display text-lg font-extrabold">
                      {step.number}
                    </span>
                  </div>
                  <div className="flex-1 rounded-2xl border border-charcoal/10 bg-white p-4">
                    <h3 className="font-display text-base font-bold text-charcoal">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal/60">
                      {step.desc}
                    </p>
                  </div>
                </div>
                {i < userJourney.steps.length - 1 && (
                  <div className="flex justify-center py-1">
                    <ArrowDown className="h-4 w-4 text-coral/50" />
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
