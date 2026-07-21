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

        {/* editorial program index */}
        <RevealGroup className="mt-12 grid grid-cols-1 gap-x-12 md:grid-cols-2 lg:mt-16">
          {programs.items.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <RevealItem key={p.number}>
                <article
                  className={cn(
                    "group flex h-full flex-col border-t border-charcoal/15 py-6 transition-[border-color] duration-500 hover:border-coral md:flex-row md:gap-6",
                    flip && "md:flex-row-reverse"
                  )}
                >
                  {/* image */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden outline outline-1 outline-black/10 md:aspect-[4/5] md:w-[42%]">
                    <OptimizedImage
                      src={p.image}
                      alt={p.name}
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  {/* content */}
                  <div className="flex flex-1 flex-col pt-5 md:pt-1">
                    <span className="inline-flex w-fit items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-coral">
                      <span>{p.number}</span>
                      <span className="h-px w-5 bg-coral/60" />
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
                      className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-5 text-sm font-semibold text-coral transition-colors hover:text-coral-soft"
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
