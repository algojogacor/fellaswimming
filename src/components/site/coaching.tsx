"use client";

import { motion } from "framer-motion";
import { Users, Target, MessageSquare, LineChart } from "lucide-react";
import { coaching } from "@/data/content";
import { OptimizedImage } from "./optimized-image";
import { SectionLabel } from "./section-label";
import { Reveal } from "./reveal";

const pillarIcons = [Users, Target, MessageSquare, LineChart];

export function Coaching() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-20 text-ivory md:py-28">
      <div className="container-edge">
        <div className="grid grid-cols-12 gap-y-12 lg:gap-x-12">
          {/* image */}
          <div className="col-span-12 lg:col-span-5">
            <Reveal direction="right">
              <div className="relative">
                <div className="aspect-[4/5] overflow-hidden rounded-[1rem] outline outline-1 outline-white/10 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.45)]">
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
                  className="absolute -bottom-5 left-1/2 -translate-x-1/2 border border-charcoal/10 bg-ivory px-5 py-2.5 text-center shadow-xl"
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
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-ivory sm:text-4xl md:text-5xl">
                {coaching.heading}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/75 md:text-lg">
                {coaching.body}
              </p>
            </Reveal>

            {/* pillars 2x2 */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {coaching.pillars.map((p, i) => {
                const Icon = pillarIcons[i] ?? Users;
                return (
                  <Reveal key={p.title} delay={0.1 * i}>
                    <div className="group h-full border-t border-ivory/20 py-5 transition-colors hover:border-coral">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-ivory/10 text-mint transition-colors group-hover:bg-coral group-hover:text-white">
                          <Icon className="h-5 w-5" />
                        </span>
                        <h3 className="font-display text-base font-bold text-ivory">
                          {p.title}
                        </h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-ivory/65">
                        {p.desc}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
