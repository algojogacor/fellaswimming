"use client";

import { motion } from "framer-motion";
import { Info, Users, Target, MessageSquare, LineChart } from "lucide-react";
import { coaching } from "@/data/content";
import { OptimizedImage } from "./optimized-image";
import { SectionLabel } from "./section-label";
import { Reveal } from "./reveal";

const pillarIcons = [Users, Target, MessageSquare, LineChart];

export function Coaching() {
  return (
    <section className="relative overflow-hidden bg-ivory py-20 md:py-28">
      <div className="container-edge">
        <div className="grid grid-cols-12 gap-y-12 lg:gap-x-12">
          {/* image */}
          <div className="col-span-12 lg:col-span-5">
            <Reveal direction="right">
              <div className="relative">
                <div className="aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-25px_rgba(28,28,26,0.4)]">
                  <OptimizedImage
                    src={coaching.image}
                    alt="Tim coach Fella Swimming bersama di pinggir kolam"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent"
                  />
                </div>
                {/* floating team badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white px-5 py-2.5 text-center shadow-xl"
                >
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-charcoal">
                    Tim Coach Fella
                  </p>
                </motion.div>
              </div>
            </Reveal>
          </div>

          {/* content */}
          <div className="col-span-12 lg:col-span-7 lg:pl-4">
            <Reveal>
              <SectionLabel>{coaching.label}</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-charcoal sm:text-4xl md:text-5xl">
                {coaching.heading}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal/70 md:text-lg">
                {coaching.body}
              </p>
            </Reveal>

            {/* pillars 2x2 */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {coaching.pillars.map((p, i) => {
                const Icon = pillarIcons[i] ?? Users;
                return (
                  <Reveal key={p.title} delay={0.1 * i}>
                    <div className="group h-full rounded-2xl border border-charcoal/10 bg-white/70 p-5 backdrop-blur transition-all hover:border-coral/40 hover:bg-white">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint/50 text-charcoal transition-colors group-hover:bg-coral group-hover:text-white">
                          <Icon className="h-5 w-5" />
                        </span>
                        <h3 className="font-display text-base font-bold text-charcoal">
                          {p.title}
                        </h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-charcoal/60">
                        {p.desc}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            {/* editor note: replace with verified coach info */}
            <Reveal delay={0.15}>
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-dashed border-sand-deep bg-sand/20 p-4">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-sand-deep" />
                <p className="text-xs leading-relaxed text-charcoal/55">
                  <span className="font-semibold text-charcoal/70">
                    Catatan konten:
                  </span>{" "}
                  Ganti bagian ini dengan informasi coach yang sudah
                  terverifikasi setelah konfirmasi klien.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
