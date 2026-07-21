"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Waves } from "lucide-react";
import { finalCta, WHATSAPP_URL } from "@/data/content";
import { Reveal } from "./reveal";

export function FinalCta() {
  return (
    <section
      id="konsultasi"
      className="relative overflow-hidden bg-coral py-20 text-white md:py-28"
    >
      {/* decorative wave shapes */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 20%, rgba(255,255,255,0.25) 0%, transparent 40%), radial-gradient(circle at 90% 80%, rgba(28,28,26,0.15) 0%, transparent 45%)",
        }}
      />
      {/* large wave svg */}
      <svg
        aria-hidden
        className="pointer-events-none absolute -bottom-1 left-0 right-0 h-24 w-full text-charcoal"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,60 C150,100 350,20 600,60 C850,100 1050,20 1200,60 L1200,120 L0,120 Z"
          fill="currentColor"
        />
      </svg>
      {/* floating circles */}
      <motion.div
        aria-hidden
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[8%] top-[15%] h-20 w-20 rounded-full border-2 border-white/30"
      />
      <motion.div
        aria-hidden
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute left-[6%] bottom-[25%] h-12 w-12 rounded-full bg-white/15"
      />

      <div className="container-edge relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-charcoal/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur">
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
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-8 py-4 text-sm font-semibold text-white shadow-[0_16px_40px_-12px_rgba(28,28,26,0.6)] transition-all hover:-translate-y-0.5 hover:bg-charcoal/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-coral sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                {finalCta.primaryCta.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href={finalCta.secondaryCta.href}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-white/70 bg-white/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-coral sm:w-auto"
              >
                {finalCta.secondaryCta.label}
              </Link>
            </div>
          </Reveal>

          {/* replace note */}
          <Reveal delay={0.2}>
            <p className="mt-6 text-xs text-white/60">
              Tautan WhatsApp akan aktif setelah dikonfirmasi oleh klien.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
