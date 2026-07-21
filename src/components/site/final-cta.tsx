"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle, Waves } from "lucide-react";
import { finalCta, WHATSAPP_URL } from "@/data/content";
import { Reveal } from "./reveal";

export function FinalCta() {
  return (
    <section
      id="konsultasi"
      className="relative overflow-hidden bg-charcoal py-20 text-white md:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-48 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(115deg, rgba(103,200,215,0.34), transparent 56%)",
        }}
      />

      <div className="container-edge relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 border-b border-mint/60 pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-mint">
              <Waves className="h-3.5 w-3.5" />
              Mulai Perjalananmu
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-5xl md:text-6xl">
              {finalCta.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
              {finalCta.body}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href={WHATSAPP_URL}
                target={WHATSAPP_URL === "#" ? undefined : "_blank"}
                rel={WHATSAPP_URL === "#" ? undefined : "noopener noreferrer"}
                className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-coral px-8 py-4 text-sm font-semibold text-white shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)] transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-coral-soft active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                {finalCta.primaryCta.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href={finalCta.secondaryCta.href}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md border border-white/60 px-8 py-4 text-sm font-semibold text-white transition-[background-color,transform] hover:bg-white/10 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal sm:w-auto"
              >
                {finalCta.secondaryCta.label}
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
