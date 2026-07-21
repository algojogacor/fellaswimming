"use client";

import Link from "next/link";
import { Check, HelpCircle } from "lucide-react";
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

        {/* format comparison */}
        <RevealGroup className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-16 lg:gap-6">
          {classFormats.items.map((item) => (
            <RevealItem key={item.name} className="h-full">
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-[0.9rem] border bg-white/70 p-7 shadow-[0_18px_45px_-38px_rgba(23,63,75,0.5)] transition-[border-color,box-shadow,transform] duration-500 md:p-8",
                  item.recommended
                    ? "border-coral/55 bg-white text-charcoal shadow-[0_22px_52px_-36px_rgba(23,63,75,0.45)]"
                    : "border-charcoal/12 text-charcoal hover:-translate-y-0.5 hover:border-coral/50 hover:shadow-[0_24px_54px_-38px_rgba(23,63,75,0.48)]"
                )}
              >
                <h3
                  className={cn(
                    "font-display text-2xl font-extrabold leading-tight",
                    "text-charcoal"
                  )}
                >
                  {item.name}
                </h3>
                <p
                  className={cn(
                    "mt-3 text-sm leading-relaxed",
                    "text-charcoal/60"
                  )}
                >
                  {item.desc}
                </p>

                <div
                  className={cn(
                    "my-6 h-px w-full",
                    "bg-charcoal/10"
                  )}
                />

                <ul className="flex flex-col gap-3">
                  {item.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span
                        className={cn(
                          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                          item.recommended ? "bg-coral text-white" : "bg-mint/60 text-charcoal"
                        )}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span
                        className={cn(
                          "text-sm leading-snug",
                          "text-charcoal/75"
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
                    "mt-8 inline-flex min-h-11 items-center gap-2 self-start border-b border-current py-2 text-sm font-semibold transition-[color,transform] active:scale-[0.96]",
                    item.recommended
                      ? "text-coral hover:text-coral-soft"
                      : "text-charcoal hover:text-coral"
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
