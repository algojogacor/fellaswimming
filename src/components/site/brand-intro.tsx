"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { brandIntro } from "@/data/content";
import { OptimizedImage } from "./optimized-image";
import { SectionLabel } from "./section-label";
import { Reveal } from "./reveal";

export function BrandIntro() {
  return (
    <section
      id="tentang"
      className="relative overflow-hidden bg-ivory py-20 md:py-28"
    >
      <div className="container-edge">
        <div className="grid grid-cols-12 gap-y-12 lg:gap-x-10">
          {/* Image composition */}
          <div className="col-span-12 lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* large image */}
              <Reveal direction="right">
                <div className="aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-25px_rgba(28,28,26,0.4)]">
                  <OptimizedImage
                    src={brandIntro.largeImage}
                    alt="Peserta berlatih renang di kolam"
                  />
                </div>
              </Reveal>
              {/* small image overlapping */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -bottom-8 -left-4 aspect-[3/4] w-36 overflow-hidden rounded-2xl border-4 border-ivory shadow-xl sm:w-44 md:-left-8 md:w-52"
              >
                <OptimizedImage
                  src={brandIntro.smallImage}
                  alt="Coach mendampingi peserta di pinggir kolam"
                />
              </motion.div>
              {/* floating stat-style badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -right-3 top-6 flex flex-col items-center rounded-2xl bg-coral px-4 py-3 text-white shadow-xl md:-right-6"
              >
                <span className="font-display text-2xl font-extrabold leading-none">
                  4
                </span>
                <span className="mt-1 text-[0.6rem] font-semibold uppercase tracking-wider">
                  Pilihan Kelas
                </span>
              </motion.div>
            </div>
          </div>

          {/* Text content */}
          <div className="col-span-12 lg:col-span-7 lg:pl-6">
            <Reveal>
              <SectionLabel>{brandIntro.label}</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-charcoal sm:text-4xl md:text-5xl">
                {brandIntro.heading}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal/70 md:text-lg">
                {brandIntro.body}
              </p>
            </Reveal>

            {/* quote */}
            <Reveal delay={0.15}>
              <figure className="mt-8 rounded-2xl border-l-2 border-coral bg-white/60 p-5 backdrop-blur">
                <Quote className="h-6 w-6 text-coral/40" />
                <blockquote className="mt-2 font-display text-lg font-semibold italic leading-snug text-charcoal md:text-xl">
                  &ldquo;{brandIntro.quote}&rdquo;
                </blockquote>
              </figure>
            </Reveal>

            {/* value statements */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {brandIntro.values.map((v, i) => (
                <Reveal key={v.number} delay={0.1 * i}>
                  <div className="group h-full rounded-2xl border border-charcoal/10 bg-white/70 p-4 backdrop-blur transition-all hover:border-coral/40 hover:bg-white">
                    <span className="font-display text-2xl font-extrabold text-mint-deep">
                      {v.number}
                    </span>
                    <h3 className="mt-2 font-display text-base font-bold text-charcoal">
                      {v.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-charcoal/60">
                      {v.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
