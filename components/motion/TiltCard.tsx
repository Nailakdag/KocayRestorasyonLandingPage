"use client";

import { motion, useMotionTemplate, useReducedMotion, useSpring } from "framer-motion";
import { useCallback, useRef, type PointerEvent, type ReactNode } from "react";
import { useCanHover } from "@/util/useMediaQuery";

type TiltCardProps = {
  children: ReactNode;
  /** Maksimum eğim açısı (derece). */
  max?: number;
  /** İmleci takip eden ışık halesi. */
  glare?: boolean;
  glareColor?: string;
  className?: string;
};

/**
 * İmlecin konumuna göre kartı 3B eğer ve imleci takip eden bir ışık halesi
 * ekler. Dokunmatik cihazlarda ve reduced-motion tercihinde tamamen kapanır —
 * telefonda parmak takibi eğim değil, sadece titreme üretir.
 */
export function TiltCard({
  children,
  max = 9,
  glare = true,
  glareColor = "rgba(132, 214, 247, 0.22)",
  className,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const canHover = useCanHover();

  const rotateX = useSpring(0, { stiffness: 220, damping: 22, mass: 0.4 });
  const rotateY = useSpring(0, { stiffness: 220, damping: 22, mass: 0.4 });
  const glareX = useSpring(50, { stiffness: 180, damping: 24 });
  const glareY = useSpring(50, { stiffness: 180, damping: 24 });
  const glareOpacity = useSpring(0, { stiffness: 180, damping: 24 });

  const glareBg = useMotionTemplate`radial-gradient(340px circle at ${glareX}% ${glareY}%, ${glareColor}, transparent 62%)`;

  const active = canHover && !reduce;

  const onMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      const node = ref.current;
      if (!node || !active) return;
      const rect = node.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      rotateY.set((px - 0.5) * max * 2);
      rotateX.set(-(py - 0.5) * max * 2);
      glareX.set(px * 100);
      glareY.set(py * 100);
      glareOpacity.set(1);
    },
    [active, max, rotateX, rotateY, glareX, glareY, glareOpacity],
  );

  const onLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
    glareOpacity.set(0);
  }, [rotateX, rotateY, glareOpacity]);

  return (
    <div className={className} style={{ perspective: "1000px" }}>
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="relative h-full"
        style={{
          rotateX: active ? rotateX : undefined,
          rotateY: active ? rotateY : undefined,
          transformStyle: "preserve-3d",
        }}
      >
        {children}
        {glare && active ? (
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
            style={{ background: glareBg, opacity: glareOpacity }}
          />
        ) : null}
      </motion.div>
    </div>
  );
}
