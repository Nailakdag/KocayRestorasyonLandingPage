"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { FiArrowUp } from "react-icons/fi";

/** 70vh'den sonra belirip başa dönen düğme. */
export default function BackToTop() {
  const [show, setShow] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => {
    const next = value > window.innerHeight * 0.7;
    setShow((current) => (current === next ? current : next));
  });

  return (
    <AnimatePresence>
      {show ? (
        <motion.button
          type="button"
          aria-label="Sayfa başına dön"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          initial={{ opacity: 0, scale: 0.8, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 12 }}
          transition={{ duration: 0.25 }}
          className="fixed right-5 bottom-5 z-[110] flex size-[46px] cursor-pointer items-center justify-center rounded-[14px] border border-hairline-strong bg-ink/85 text-aqua-300 shadow-card backdrop-blur-[14px] transition-colors hover:bg-navy-700/90 hover:text-fog md:right-8 md:bottom-8"
        >
          <FiArrowUp className="size-5" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
