"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Sayfanın üstünde ilerleme çizgisi — uzun scroll'da konum hissi verir. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  return (
    <motion.div
      className="pointer-events-none fixed inset-x-0 top-0 z-[200] h-[3px] origin-left bg-linear-to-r from-wine-600 via-aqua-400 to-aqua-300"
      style={{ scaleX }}
    />
  );
}
