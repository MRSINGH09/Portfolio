"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download } from "lucide-react";

export function FloatingResumeCta() {
  const [showFloatingCta, setShowFloatingCta] = useState(false);

  useEffect(() => {
    const heroResumeButton = document.querySelector<HTMLElement>("[data-hero-resume-cta]");

    if (!heroResumeButton) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowFloatingCta(!entry.isIntersecting);
      },
      {
        threshold: 0.2,
      },
    );

    observer.observe(heroResumeButton);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <AnimatePresence>
      {showFloatingCta ? (
        <motion.a
          href="/resume.pdf"
          download
          className="fixed bottom-5 right-5 z-50 inline-flex h-13 items-center gap-3 rounded-full border border-transparent bg-[linear-gradient(#0b1020,#0b1020)_padding-box,linear-gradient(135deg,rgba(196,181,253,0.75),rgba(147,197,253,0.68),rgba(94,234,212,0.58))_border-box] px-5 text-sm font-semibold text-white shadow-[0_18px_55px_rgba(15,23,42,0.44),0_0_30px_rgba(99,102,241,0.18)] backdrop-blur-2xl sm:bottom-6 sm:right-6 sm:h-14 sm:px-6 sm:text-base lg:bottom-8 lg:right-8"
          initial={{ opacity: 0, y: 22, scale: 0.9, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: 18, scale: 0.95, filter: "blur(4px)" }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{
            scale: 1.05,
            boxShadow: "0 22px 70px rgba(15,23,42,0.55), 0 0 46px rgba(99,102,241,0.3)",
          }}
          whileTap={{ scale: 0.97 }}
          aria-label="Download Resume"
        >
          <span className="grid size-8 place-items-center rounded-full bg-white/10 text-teal-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
            <Download className="size-4" />
          </span>
          <span>Download Resume</span>
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
