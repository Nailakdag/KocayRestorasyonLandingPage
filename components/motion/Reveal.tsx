"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_OUT } from "@/util/motion";

type Axis = "x" | "y" | "rotateX" | "rotateY" | "scale";

export type RevealProps = {
  children: ReactNode;
  /** Görünüme girerken uygulanacak 3B dönüş ekseni. */
  from?: Axis;
  distance?: number;
  /** Derece cinsinden başlangıç dönüşü (rotateX / rotateY için). */
  angle?: number;
  delay?: number;
  duration?: number;
  once?: boolean;
  /** Ekranın ne kadarı göründüğünde tetiklensin (0–1). */
  amount?: number;
  perspective?: number;
  className?: string;
};

/**
 * Tek bir öğeyi 3B derinlikle görünüme sokar. Her örnek kendi viewport tetiğini
 * kurar; ızgaralarda sıralı açılma için `delay`'i indeksten türetin. (Üst
 * konteynerden variant devretmeyi denedik; araya giren sarmalayıcılar yüzünden
 * çocuklar "hidden"da takılıyordu.)
 */
export function Reveal({
  children,
  from = "rotateX",
  distance = 34,
  angle = 12,
  delay = 0,
  duration = 0.75,
  once = true,
  amount = 0.25,
  perspective = 1200,
  className,
}: RevealProps) {
  const reduce = useReducedMotion();

  const hidden: Record<string, number> = { opacity: 0 };
  const shown: Record<string, number> = { opacity: 1 };

  if (!reduce) {
    switch (from) {
      case "x":
        hidden.x = distance;
        shown.x = 0;
        break;
      case "y":
        hidden.y = distance;
        shown.y = 0;
        break;
      case "rotateY":
        hidden.rotateY = -angle;
        hidden.x = distance * 0.5;
        shown.rotateY = 0;
        shown.x = 0;
        break;
      case "scale":
        hidden.scale = 0.92;
        shown.scale = 1;
        break;
      default:
        hidden.rotateX = angle;
        hidden.y = distance;
        shown.rotateX = 0;
        shown.y = 0;
    }
  }

  const variants: Variants = {
    hidden,
    visible: { ...shown, transition: { duration, ease: EASE_OUT, delay } },
  };

  return (
    <div className={className} style={{ perspective: `${perspective}px` }}>
      <motion.div
        className="h-full"
        variants={variants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount }}
        style={{ transformStyle: "preserve-3d", willChange: "transform, opacity" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
