"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Logodaki bordo dişli çark, kaydırmaya bağlı dönen bir SVG olarak yeniden
 * çizildi. Dişler tek tek yazılmadı; açı adımıyla üretiliyor.
 */
function gearPath(teeth: number, rOuter: number, rInner: number, toothWidth: number) {
  const parts: string[] = [];
  for (let i = 0; i < teeth; i += 1) {
    const angle = (i / teeth) * Math.PI * 2;
    const half = (toothWidth / 2) * (Math.PI / 180);
    const a1 = angle - half;
    const a2 = angle + half;
    const p = (r: number, a: number) => `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`;
    parts.push(`M ${p(rInner, a1)} L ${p(rOuter, a1)} L ${p(rOuter, a2)} L ${p(rInner, a2)} Z`);
  }
  return parts.join(" ");
}

const TEETH = gearPath(22, 50, 41, 9);

type GearRingProps = {
  size?: number;
  /** Kaydırmaya bağlı toplam dönüş (derece). */
  spin?: number;
  reverse?: boolean;
  opacity?: number;
};

export function GearRing({ size = 260, spin = 220, reverse = false, opacity = 1 }: GearRingProps) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const eased = useSpring(scrollYProgress, { stiffness: 60, damping: 24, mass: 0.5 });
  const rotate = useTransform(eased, [0, 1], [0, reverse ? -spin : spin]);

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="-56 -56 112 112"
      fill="none"
      aria-hidden="true"
      style={{ rotate: reduce ? 0 : rotate, opacity, overflow: "visible" }}
    >
      <path d={TEETH} fill="#7A1E2C" fillOpacity="0.85" />
      <circle r="41" fill="none" stroke="#5E1622" strokeWidth="9" />
      <circle r="31" fill="none" stroke="#4FBFF0" strokeWidth="5" strokeOpacity="0.9" />
      <circle r="24" fill="none" stroke="#84D6F7" strokeWidth="1.5" strokeOpacity="0.5" strokeDasharray="3 6" />
    </motion.svg>
  );
}
