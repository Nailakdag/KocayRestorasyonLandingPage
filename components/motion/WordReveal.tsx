"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ElementType } from "react";
import { cn } from "@/util/cn";
import { EASE_OUT } from "@/util/motion";

type WordRevealProps = {
  /** Her eleman ayrı satır olarak render edilir. */
  lines: readonly string[] | string;
  as?: ElementType;
  delay?: number;
  stagger?: number;
  /** Belirtilen satır indeksleri vurgu rengiyle çizilir. */
  accentLines?: readonly number[];
  accentClassName?: string;
  once?: boolean;
  className?: string;
};

/**
 * Başlıkları kelime kelime 3B döndürerek açar: her kelime kendi satır
 * maskesinin arkasından rotateX ile öne devrilir. Devingen ama okunurluğu
 * bozmaz; reduced-motion'da tek seferde belirir.
 */
export function WordReveal({
  lines,
  as = "h2",
  delay = 0,
  stagger = 0.055,
  accentLines = [],
  accentClassName = "text-aqua-400",
  once = true,
  className,
}: WordRevealProps) {
  const reduce = useReducedMotion();
  const rows = typeof lines === "string" ? [lines] : lines;
  const Wrapper = motion[as as "h2"] ?? motion.h2;

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: reduce ? 0 : stagger, delayChildren: delay } },
  };

  const word: Variants = {
    hidden: reduce
      ? { opacity: 0 }
      : { opacity: 0, y: "0.65em", rotateX: -78, transformOrigin: "50% 100%" },
    visible: { opacity: 1, y: "0em", rotateX: 0, transition: { duration: 0.85, ease: EASE_OUT } },
  };

  return (
    <Wrapper
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.4 }}
      style={{ perspective: "900px" }}
    >
      {rows.map((row, rowIdx) => (
        <span
          key={`${row}-${rowIdx}`}
          className={cn("block", accentLines.includes(rowIdx) && accentClassName)}
        >
          {row.split(" ").map((w, wordIdx) => (
            <span
              key={`${rowIdx}-${wordIdx}-${w}`}
              className="mr-[0.28em] inline-block overflow-hidden pb-[0.08em] align-bottom"
            >
              <motion.span
                variants={word}
                className="inline-block"
                style={{ willChange: "transform, opacity" }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </span>
      ))}
    </Wrapper>
  );
}
