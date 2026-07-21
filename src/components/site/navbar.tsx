"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Waves } from "lucide-react";
import { nav } from "@/data/content";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock body scroll when menu open
  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-ivory/85 backdrop-blur-xl shadow-[0_1px_0_0_rgba(28,28,26,0.06)]"
          : "bg-transparent"
      )}
    >
      <nav
        aria-label="Navigasi utama"
        className="container-edge flex h-16 items-center justify-between md:h-20"
      >
        {/* Wordmark */}
        <Link
          href="#beranda"
          className="group flex items-center gap-2.5"
          aria-label="Fella Swimming — kembali ke beranda"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-charcoal text-ivory">
            <Waves className="h-4.5 w-4.5" strokeWidth={2.5} />
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-coral" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-extrabold tracking-tight text-charcoal">
              Fella
            </span>
            <span className="text-[0.625rem] font-semibold uppercase tracking-[0.3em] text-coral">
              Swimming
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {nav.links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group relative px-3.5 py-2 text-sm font-medium text-charcoal/80 transition-colors hover:text-charcoal"
              >
                {link.label}
                <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-coral transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <Link
            href={nav.cta.href}
            className="inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(242,107,74,0.6)] transition-all hover:bg-coral-soft hover:shadow-[0_12px_28px_-8px_rgba(242,107,74,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
          >
            {nav.cta.label}
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href={nav.cta.href}
            className="inline-flex items-center rounded-full bg-coral px-4 py-2 text-xs font-semibold text-white shadow-sm"
          >
            {nav.cta.label}
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Buka menu navigasi"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 bg-ivory/60 text-charcoal backdrop-blur"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="absolute right-0 top-0 h-full w-[84%] max-w-sm bg-ivory grain"
            >
              <div className="flex h-16 items-center justify-between border-b border-charcoal/10 px-5">
                <span className="font-display text-lg font-extrabold text-charcoal">
                  Menu
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Tutup menu navigasi"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 text-charcoal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ul className="flex flex-col px-2 py-4">
                {nav.links.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-2xl px-4 py-4 text-lg font-semibold text-charcoal transition-colors hover:bg-mint/40"
                    >
                      {link.label}
                      <span className="text-sm text-charcoal/30">
                        0{i + 1}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="px-5 pt-2">
                <Link
                  href={nav.cta.href}
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-coral px-5 py-3.5 text-sm font-semibold text-white shadow-lg"
                >
                  {nav.cta.label}
                </Link>
                <p className="mt-4 text-center text-xs text-charcoal/50">
                  Fella Swimming · Belajar renang dengan percaya diri
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
