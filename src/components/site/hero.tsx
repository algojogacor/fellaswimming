"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { hero } from "@/data/content";
import { OptimizedImage } from "./optimized-image";
import { SectionLabel } from "./section-label";

export function Hero() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-ivory pt-16 pb-16 md:pt-20 md:pb-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-64 ripple-texture"
      />

      <div className="container-edge relative">
        {/* top row: label + meta */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between"
        >
          <SectionLabel>{hero.label}</SectionLabel>
          <span className="hidden items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-charcoal/40 md:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-coral" />
            Belajar bertahap
          </span>
        </motion.div>

        {/* Main grid */}
        <div className="mt-7 grid grid-cols-12 gap-y-10 md:mt-10 lg:gap-x-8">
          {/* Headline */}
          <div className="col-span-12 lg:col-span-8">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[2.6rem] font-extrabold leading-[0.98] tracking-tight text-charcoal sm:text-6xl lg:text-[5.2rem] xl:text-[5.8rem]"
            >
              Bukan Sekadar{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-coral">Bisa Berenang.</span>
              </span>{" "}
              Saatnya Lebih Percaya Diri di Air.
            </motion.h1>
          </div>

          {/* Image column */}
          <div className="col-span-12 lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative ml-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[1.1rem] outline outline-1 outline-black/10 shadow-[0_24px_55px_-32px_rgba(23,63,75,0.5)] lg:aspect-[3/4.2]"
            >
              <OptimizedImage
                src={hero.image}
                alt="Coach mengajar anak berenang di kolam renang"
                priority
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-charcoal/45 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="border-t border-white/50 pt-3 text-sm font-medium leading-snug text-white">
                  Pendampingan yang adaptif untuk setiap tahap belajar.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Description + CTAs */}
        <div className="mt-12 grid grid-cols-12 gap-y-10 lg:mt-16 lg:gap-x-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="col-span-12 lg:col-span-6 lg:col-start-1"
          >
            <p className="max-w-xl text-base leading-relaxed text-charcoal/70 md:text-lg">
              {hero.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={hero.primaryCta.href}
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-coral px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(23,63,75,0.36)] transition-[background-color,transform,box-shadow] hover:-translate-y-0.5 hover:bg-coral-soft active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
              >
                {hero.primaryCta.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href={hero.secondaryCta.href}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-charcoal/20 bg-white/60 px-7 py-3.5 text-sm font-semibold text-charcoal transition-[background-color,border-color,transform] hover:border-charcoal/40 hover:bg-white active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
              >
                {hero.secondaryCta.label}
              </Link>
            </div>
          </motion.div>

          {/* Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="col-span-12 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-6 lg:col-start-7"
          >
            {hero.highlights.map((h, i) => (
              <div
                key={h.title}
                className="group relative border-t border-charcoal/15 bg-transparent py-5 transition-[border-color] hover:border-coral"
              >
                <span className="font-display text-xs font-bold text-coral">
                  0{i + 1}
                </span>
                <h3 className="mt-2 font-display text-sm font-bold text-charcoal">
                  {h.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-charcoal/60">
                  {h.desc}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* scroll hint */}
      <div className="container-edge relative mt-14 hidden md:block">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-charcoal/40">
          <ChevronDown className="h-4 w-4 animate-bounce" />
          Gulir untuk menjelajah
        </div>
      </div>
    </section>
  );
}
