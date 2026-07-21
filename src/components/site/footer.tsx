"use client";

import Link from "next/link";
import { Instagram, MessageCircle, MapPin, ArrowUp } from "lucide-react";
import { footer, siteConfig } from "@/data/content";

export function Footer() {
  return (
    <footer className="relative bg-charcoal text-ivory">
      <div className="container-edge py-14 md:py-20">
        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-8">
          {/* brand */}
          <div className="col-span-12 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-coral text-white">
                <span className="font-display text-base font-extrabold">F</span>
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-xl font-extrabold tracking-tight text-ivory">
                  {footer.brand}
                </span>
                <span className="text-[0.625rem] font-semibold uppercase tracking-[0.3em] text-coral">
                  Swimming
                </span>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/60">
              {footer.description}
            </p>

            {/* socials */}
            <div className="mt-6 flex items-center gap-3">
              <Link
                href={footer.social.instagram}
                aria-label="Instagram Fella Swimming"
                className="flex h-11 w-11 items-center justify-center rounded-md border border-ivory/15 transition-colors hover:border-coral hover:bg-coral"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link
                href={footer.social.whatsapp}
                aria-label="WhatsApp Fella Swimming"
                className="flex h-11 w-11 items-center justify-center rounded-md border border-ivory/15 transition-colors hover:border-coral hover:bg-coral"
              >
                <MessageCircle className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* nav links */}
          <div className="col-span-6 lg:col-span-3 lg:col-start-7">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-coral">
              Navigasi
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {footer.nav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-ivory/70 transition-colors hover:text-ivory"
                  >
                    <span className="h-px w-0 bg-coral transition-[width] duration-300 group-hover:w-4" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* service area */}
          <div className="col-span-6 lg:col-span-3 lg:col-start-10">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-coral">
              Area Layanan
            </h3>
            <div className="mt-4 flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ivory/50" />
              <p className="text-sm leading-relaxed text-ivory/60">
                {footer.serviceArea}
              </p>
            </div>
            <Link
              href="#konsultasi"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md bg-coral px-5 py-2.5 text-sm font-semibold text-white transition-[background-color,transform] hover:bg-coral-soft active:scale-[0.96]"
            >
              <MessageCircle className="h-4 w-4" />
              Konsultasi Sekarang
            </Link>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-6 md:flex-row">
          <p className="text-xs text-ivory/50">{siteConfig.copyright}</p>
          <Link
            href="#beranda"
            className="inline-flex items-center gap-2 text-xs font-medium text-ivory/60 transition-colors hover:text-coral"
          >
            Kembali ke atas
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-ivory/15 transition-colors hover:border-coral">
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
