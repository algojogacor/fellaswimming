"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { gallery } from "@/data/content";
import { OptimizedImage } from "./optimized-image";
import { SectionLabel } from "./section-label";
import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

const spanMap: Record<string, string> = {
  tall: "md:col-span-1 md:row-span-2",
  wide: "md:col-span-2 md:row-span-1",
  normal: "md:col-span-1 md:row-span-1",
  featured: "md:col-span-2 md:row-span-2",
};

export function Gallery() {
  return (
    <section
      id="galeri"
      className="relative overflow-hidden bg-gradient-to-b from-ivory to-mint/15 py-20 md:py-28"
    >
      <div className="container-edge">
        {/* heading */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <SectionLabel>{gallery.label}</SectionLabel>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-charcoal sm:text-4xl md:text-5xl">
              {gallery.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="md:pb-2">
            <span className="hidden items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-charcoal/40 md:flex">
              Geser untuk menjelajah
            </span>
          </Reveal>
        </div>

        {/* Desktop: asymmetric masonry grid */}
        <div className="mt-12 hidden md:block">
          <div className="grid grid-flow-dense grid-cols-4 auto-rows-[200px] gap-4 lg:gap-5">
            {gallery.items.map((item, i) => {
              const isFeatured = i === 0;
              const spanClass = isFeatured
                ? spanMap.featured
                : spanMap[item.span] ?? spanMap.normal;
              return (
                <motion.figure
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className={cn(
                    "group relative overflow-hidden rounded-2xl shadow-[0_20px_40px_-30px_rgba(28,28,26,0.5)]",
                    spanClass
                  )}
                >
                  <OptimizedImage
                    src={item.src}
                    alt={item.caption}
                    className="transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <figcaption className="absolute bottom-0 left-0 right-0 translate-y-2 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="font-display text-sm font-semibold text-white">
                      {item.caption}
                    </span>
                    <span className="mt-1 block text-[0.65rem] uppercase tracking-wider text-coral">
                      0{i + 1} / 0{gallery.items.length}
                    </span>
                  </figcaption>
                  {isFeatured && (
                    <span className="absolute right-3 top-3 rounded-full bg-coral px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white">
                      Unggulan
                    </span>
                  )}
                </motion.figure>
              );
            })}
          </div>
        </div>

        {/* Mobile: swipeable cards */}
        <div className="mt-10 md:hidden">
          <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 scrollbar-thin">
            {gallery.items.map((item, i) => (
              <motion.figure
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="relative aspect-[3/4] w-[78%] shrink-0 snap-center overflow-hidden rounded-2xl shadow-xl"
              >
                <OptimizedImage src={item.src} alt={item.caption} />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent"
                />
                <figcaption className="absolute bottom-0 left-0 right-0 p-4">
                  <span className="font-display text-sm font-semibold text-white">
                    {item.caption}
                  </span>
                  <span className="mt-1 block text-[0.65rem] uppercase tracking-wider text-coral">
                    0{i + 1} / 0{gallery.items.length}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
          <p className="mt-3 text-center text-xs text-charcoal/40">
            Geser untuk melihat lebih banyak
          </p>
        </div>
      </div>
    </section>
  );
}
