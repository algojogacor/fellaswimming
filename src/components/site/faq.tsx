"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faq } from "@/data/content";
import { SectionLabel } from "./section-label";
import { Reveal } from "./reveal";

export function Faq() {
  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-ivory py-20 md:py-28"
    >
      <div className="container-edge">
        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-12">
          {/* heading column */}
          <div className="col-span-12 lg:col-span-5">
            <Reveal>
              <SectionLabel>FAQ</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-charcoal sm:text-4xl md:text-5xl">
                {faq.heading}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-charcoal/60">
                Pertanyaan yang sering diajukan sebelum memulai program. Untuk
                informasi yang lebih spesifik, admin siap membantu.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-8 border-l-2 border-coral pl-4 text-sm leading-relaxed text-charcoal/70">
                Masih ada yang ingin ditanyakan? Admin Fella Swimming siap
                membantu melalui tombol konsultasi.
              </p>
            </Reveal>
          </div>

          {/* accordion column */}
          <div className="col-span-12 lg:col-span-7">
            <Reveal delay={0.1}>
              <Accordion
                type="single"
                collapsible
                defaultValue="item-0"
                className="w-full"
              >
                {faq.items.map((item, i) => (
                  <AccordionItem
                    key={i}
                    value={`item-${i}`}
                    className="border-t border-charcoal/15 px-0 transition-colors last:border-b data-[state=open]:border-coral"
                  >
                    <AccordionTrigger className="py-5 text-left font-display text-base font-bold text-charcoal hover:no-underline">
                      <span className="flex items-start gap-3">
                        <span className="font-display text-xs font-extrabold tracking-[0.12em] text-coral">
                          0{i + 1}
                        </span>
                        <span className="flex-1">{item.q}</span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="max-w-2xl pb-6 pl-8 text-sm leading-relaxed text-charcoal/70">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
