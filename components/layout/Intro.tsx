"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Mark, Wordmark } from "@/components/ui/Brand";

declare global {
  interface Window {
    __gaiaIntroDone?: boolean;
  }
}

const EVENT = "gaia:intro-done";

/** True once the opening curtain has lifted (immediately on client-side navigations). */
export function useIntroReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (window.__gaiaIntroDone) {
      setReady(true);
      return;
    }
    const on = () => setReady(true);
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  return ready;
}

/** Opening curtain: the flower-of-life blooms, the wordmark draws in, then the curtain lifts. */
export default function Intro() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => setShow(false), reduce ? 50 : 1500);
    return () => window.clearTimeout(t);
  }, []);

  const done = () => {
    window.__gaiaIntroDone = true;
    window.dispatchEvent(new Event(EVENT));
  };

  return (
    <AnimatePresence onExitComplete={done}>
      {show && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-7 bg-ink text-gold"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            initial={{ scale: 0.4, rotate: -60, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <Mark className="h-20 md:h-24" />
          </motion.div>
          <motion.div
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 0% 0 0)" }}
            transition={{ duration: 1, delay: 0.35, ease: [0.65, 0, 0.35, 1] }}
          >
            <Wordmark className="h-3.5 md:h-4" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
