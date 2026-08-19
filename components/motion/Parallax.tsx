"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

type ParallaxProps = {
  children: ReactNode;
  /** Piksel cinsinden toplam kayma. Negatif değer ters yöne gider. */
  offset?: number;
  /** Kaydırma ile birlikte hafif ölçek büyümesi. */
  zoom?: number;
  className?: string;
};

/**
 * Sahne içindeki katmanları farklı hızlarda kaydırarak derinlik üretir.
 * Scroll değeri yay ile yumuşatıldığı için trackpad'in ani sıçramaları
 * animasyona geçmez.
 */
export function Parallax({ children, offset = 80, zoom = 0, className }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const eased = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });

  const y = useTransform(eased, [0, 1], [offset, -offset]);
  const scale = useTransform(eased, [0, 0.5, 1], [1, 1 + zoom, 1]);

  if (reduce) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, scale: zoom ? scale : undefined }}>{children}</motion.div>
    </div>
  );
}
