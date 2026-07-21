"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function Navbar() {
  const [showBackToTop, setShowBackToTop] = React.useState(false);

  React.useEffect(() => {
    const updatePageState = () => {
      setShowBackToTop(window.scrollY > 480);
    };

    updatePageState();
    window.addEventListener("scroll", updatePageState, { passive: true });
    window.addEventListener("resize", updatePageState);

    return () => {
      window.removeEventListener("scroll", updatePageState);
      window.removeEventListener("resize", updatePageState);
    };
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <>
      <AnimatePresence initial={false}>
        {showBackToTop && (
          <motion.button
            type="button"
            aria-label="Kembali ke atas"
            initial={{ opacity: 0, scale: 0.25, filter: "blur(4px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.25, filter: "blur(4px)" }}
            transition={{ type: "spring", duration: 0.3, bounce: 0 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={scrollToTop}
            className="fixed bottom-9 right-7 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-charcoal text-ivory shadow-[0_14px_30px_-14px_rgba(23,63,75,0.7)] transition-colors hover:bg-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-ivory sm:bottom-10 sm:right-9"
          >
            <ArrowUp className="h-4 w-4" strokeWidth={2.4} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
