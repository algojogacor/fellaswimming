"use client";

import { motion } from "framer-motion";
import { Check, Quote } from "lucide-react";
import { whyChoose } from "@/data/content";
import { OptimizedImage } from "./optimized-image";
import { SectionLabel } from "./section-label";
import { Reveal } from "./reveal";

export function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-20 text-ivory md:py-28">
      <div className="container-edge relative">
        <div className="grid grid-cols-12 gap-y-12 lg:gap-x-12">
          {/* text */}
          <div className="col-span-12 lg:col-span-7">
            <Reveal>
              <SectionLabel tone="coral">{whyChoose.label}</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.02] tracking-tight text-ivory sm:text-4xl md:text-5xl lg:text-6xl">
                {whyChoose.heading}
              </h2>
            </Reveal>

            {/* benefits */}
            <Reveal delay={0.1}>
              <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                {whyChoose.benefits.map((b, i) => (
                  <motion.li
                    key={b}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5, delay: i * 0.06 }}
                    className="flex items-start gap-3"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-coral/20 text-coral">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <span className="text-sm leading-snug text-ivory/85">
                      {b}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </Reveal>

            {/* highlighted statement */}
            <Reveal delay={0.15}>
              <figure className="mt-10 border-l-2 border-coral py-2 pl-6 md:pl-8">
                <Quote className="h-7 w-7 text-coral" />
                <blockquote className="mt-3 font-display text-xl font-bold leading-snug text-ivory md:text-2xl">
                  &ldquo;{whyChoose.highlight}&rdquo;
                </blockquote>
              </figure>
            </Reveal>
          </div>

          {/* image */}
          <div className="col-span-12 lg:col-span-5">
            <Reveal direction="left">
              <div className="relative">
                {/* cropped photo with offset frame */}
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1rem] outline outline-1 outline-white/10 shadow-2xl">
                  <OptimizedImage
                    src={whyChoose.image}
                    alt="Peserta berenang dengan ekspresi percaya diri"
                    className="grayscale-[0.1]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
