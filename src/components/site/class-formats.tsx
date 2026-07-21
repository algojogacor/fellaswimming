"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Star, HelpCircle } from "lucide-react";
import { classFormats } from "@/data/content";
import { SectionLabel } from "./section-label";
import { Reveal, RevealGroup, RevealItem } from "./reveal";
import { cn } from "@/lib/utils";

export function ClassFormats() {
  return (
    <section className="relative overflow-hidden bg-ivory py-20 md:py-28">
      <div className="container-edge">
        {/* heading */}
        <div className="max-w-3xl">
          <Reveal>
            <SectionLabel>{classFormats.label}</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-charcoal sm:text-4xl md:text-5xl">
              {classFormats.heading}
            </h2>
          </Reveal>
        </div>

        {/* cards */}
        <RevealGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-16 lg:gap-7">
          {classFormats.items.map((item) => (
            <RevealItem key={item.name} className="h-full">
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-[1.75rem] p-7 transition-all duration-500",
                  item.recommended
                    ? "bg-charcoal text-ivory shadow-[0_30px_60px_-25px_rgba(28,28,26,0.5)] md:-translate-y-3"
                    : "border border-charcoal/10 bg-white text-charcoal hover:border-coral/40"
                )}
              >
                {item.recommended && (
                  <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-coral px-4 py-1.5 text-[0.7rem] font-bold uppercase tracking-wider text-white shadow-lg">
                    <Star className="h-3 w-3 fill-white" />
                    Populer
                  </span>
                )}

                <h3
                  className={cn(
                    "font-display text-2xl font-extrabold leading-tight",
                    item.recommended ? "text-ivory" : "text-charcoal"
                  )}
                >
                  {item.name}
                </h3>
                <p
                  className={cn(
                    "mt-3 text-sm leading-relaxed",
                    item.recommended ? "text-ivory/70" : "text-charcoal/60"
                  )}
                >
                  {item.desc}
                </p>

                <div
                  className={cn(
                    "my-6 h-px w-full",
                    item.recommended ? "bg-ivory/15" : "bg-charcoal/10"
                  )}
                />

                <ul className="flex flex-col gap-3">
                  {item.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span
                        className={cn(
                          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                          item.recommended
                            ? "bg-coral text-white"
                            : "bg-mint/60 text-charcoal"
                        )}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span
                        className={cn(
                          "text-sm leading-snug",
                          item.recommended ? "text-ivory/85" : "text-charcoal/75"
                        )}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="#konsultasi"
                  className={cn(
                    "mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all",
                    item.recommended
                      ? "bg-coral text-white hover:bg-coral-soft"
                      : "border border-charcoal/20 text-charcoal hover:border-coral hover:text-coral"
                  )}
                >
                  <HelpCircle className="h-4 w-4" />
                  {classFormats.ctaLabel}
                </Link>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
