"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { programs } from "@/data/content";
import { OptimizedImage } from "./optimized-image";
import { SectionLabel } from "./section-label";
import { Reveal, RevealGroup, RevealItem } from "./reveal";
import { cn } from "@/lib/utils";

export function Programs() {
  return (
    <section
      id="program"
      className="relative overflow-hidden bg-ice-blue py-20 md:py-28"
    >
      <div className="container-edge">
        {/* heading */}
        <div className="grid grid-cols-12 gap-y-4 lg:gap-x-8">
          <Reveal className="col-span-12 lg:col-span-8">
            <SectionLabel>{programs.label}</SectionLabel>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-charcoal sm:text-4xl md:text-5xl">
              {programs.heading}
            </h2>
          </Reveal>
          <Reveal
            delay={0.1}
            className="col-span-12 flex items-end lg:col-span-4 lg:justify-end"
          >
            <p className="max-w-xs text-sm leading-relaxed text-charcoal/60 lg:text-right">
              Empat pilihan program yang dirancang untuk menemani setiap tahap
              perjalanan belajar di air.
            </p>
          </Reveal>
        </div>

        {/* cards */}
        <RevealGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-16 lg:gap-8">
          {programs.items.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <RevealItem key={p.number}>
                <article
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-[0.85rem] border border-charcoal/10 bg-white shadow-[0_20px_50px_-30px_rgba(23,63,75,0.35)] transition-[border-color,box-shadow] duration-500 hover:border-coral/45 hover:shadow-[0_30px_60px_-25px_rgba(23,63,75,0.3)] md:flex-row",
                    flip && "md:flex-row-reverse"
                  )}
                >
                  {/* image */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-auto md:w-[44%]">
                    <OptimizedImage
                      src={p.image}
                      alt={p.name}
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent md:bg-gradient-to-r"
                    />
                    {/* number watermark */}
                    <span className="absolute left-4 top-3 font-display text-5xl font-extrabold leading-none text-white/95 drop-shadow-md md:left-auto md:right-4 md:text-6xl">
                      {p.number}
                    </span>
                  </div>

                  {/* content */}
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <span className="inline-flex w-fit items-center gap-1.5 border-l-2 border-coral pl-3 text-[0.7rem] font-semibold uppercase tracking-wider text-charcoal">
                      {p.label}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight text-charcoal md:text-2xl">
                      {p.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/65">
                      {p.description}
                    </p>
                    <Link
                      href="#konsultasi"
                      className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-coral transition-colors hover:text-coral-soft"
                    >
                      {programs.ctaLabel}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </article>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
