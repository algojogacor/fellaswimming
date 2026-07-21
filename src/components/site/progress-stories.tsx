"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { progressStories } from "@/data/content";
import { SectionLabel } from "./section-label";
import { Reveal } from "./reveal";

export function ProgressStories() {
  const total = progressStories.stories.length;
  return (
    <section className="relative overflow-hidden bg-mint/25 py-20 md:py-28">
      <div className="container-edge">
        {/* heading */}
        <div className="max-w-3xl">
          <Reveal>
            <SectionLabel>{progressStories.label}</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-charcoal sm:text-4xl md:text-5xl">
              {progressStories.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-xs font-semibold text-charcoal/70 backdrop-blur">
              <TrendingUp className="h-3.5 w-3.5 text-coral" />
              {progressStories.subLabel}
            </span>
          </Reveal>
        </div>

        {/* horizontal story cards */}
        <div className="mt-12 -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 scrollbar-thin md:mx-0 md:px-0">
          {progressStories.stories.map((story, i) => {
            const progress = Math.round(((i + 1) / total) * 100);
            return (
              <motion.article
                key={story.stage}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative flex w-[80%] shrink-0 snap-center flex-col rounded-[1.5rem] border border-charcoal/10 bg-white p-6 shadow-[0_20px_40px_-30px_rgba(28,28,26,0.4)] md:w-[300px]"
              >
                {/* stage label */}
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-coral">
                    {story.stage}
                  </span>
                  <span className="font-display text-3xl font-extrabold text-charcoal/10">
                    0{i + 1}
                  </span>
                </div>

                {/* big stage number accent */}
                <div className="mt-4">
                  <span className="font-display text-5xl font-extrabold leading-none text-charcoal">
                    0{i + 1}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-charcoal">
                  {story.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/60">
                  {story.desc}
                </p>

                {/* progress bar */}
                <div className="mt-6">
                  <div className="flex items-center justify-between text-[0.65rem] font-medium text-charcoal/50">
                    <span>Perkembangan</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-charcoal/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${progress}%` }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.9, delay: 0.2 + i * 0.1, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-coral to-coral-soft"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* placeholder note */}
        <Reveal delay={0.1}>
          <div className="mt-4 flex items-start gap-3 rounded-xl border border-dashed border-sand-deep bg-white/60 p-4">
            <span className="mt-0.5 text-xs font-bold uppercase tracking-wider text-sand-deep">
              Catatan
            </span>
            <p className="text-xs leading-relaxed text-charcoal/55">
              Ganti dengan kisah peserta yang autentik setelah persetujuan klien.
              Bagian ini sengaja disediakan sebagai placeholder.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
