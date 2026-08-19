"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Service } from "@/util/content";

/**
 * Hizmet ikonları hazır bir setten değil, elle çizildi: her biri o hizmetin
 * sahadaki gerçek parçasını gösteriyor (dirsekli kolon, sifon, sprinkler
 * başlığı, kolektör, serpantin...). Görünüme girdiğinde çizgiler kendini
 * çizer — reduced-motion'da doğrudan tam hâliyle görünür.
 */

const ICONS: Record<Service["icon"], string[]> = {
  // Dirsekli temiz su kolonu + musluk çıkışı
  water: [
    "M14 52 v-30 a8 8 0 0 1 8-8 h14",
    "M36 14 h8 a8 8 0 0 1 8 8 v10",
    "M52 32 h-8",
    "M10 52 h8",
    "M22 30 h-16",
  ],
  // Sifonlu atık su hattı
  waste: [
    "M18 8 v22",
    "M18 30 a10 10 0 0 0 10 10 h4",
    "M32 40 a10 10 0 0 1 10 10 v6",
    "M42 56 h10",
    "M10 8 h16",
    "M46 20 h10 v-8",
  ],
  // Yangın: alev + hidrant kolu
  fire: [
    "M32 8 c8 10 14 16 14 26 a14 14 0 0 1-28 0 c0-6 4-10 8-16 c2 6 6 8 6 8 c2-6 0-12 0-18 z",
    "M22 56 h20",
    "M32 48 v8",
  ],
  // Sprinkler başlığı ve püskürtme
  sprinkler: [
    "M8 14 h48",
    "M32 14 v12",
    "M24 26 h16",
    "M32 30 v6",
    "M20 44 l-4 10",
    "M32 40 v14",
    "M44 44 l4 10",
  ],
  // Kazan gövdesi + baca ve bağlantılar
  boiler: [
    "M16 12 h32 a4 4 0 0 1 4 4 v28 a4 4 0 0 1-4 4 h-32 a4 4 0 0 1-4-4 v-28 a4 4 0 0 1 4-4 z",
    "M22 22 h20",
    "M22 32 h12",
    "M20 48 v8",
    "M44 48 v8",
    "M32 12 v-6",
  ],
  // Yerden ısıtma serpantini
  floor: [
    "M12 18 h32 a8 8 0 0 1 0 16 h-28 a8 8 0 0 0 0 16 h32",
    "M8 10 h48",
    "M8 58 h48",
  ],
  // Pompa gövdesi + emme/basma
  pump: [
    "M32 22 a12 12 0 1 0 0 24 a12 12 0 0 0 0-24 z",
    "M32 28 l8 6 l-8 6 z",
    "M20 34 h-12",
    "M44 34 h12 v-14",
    "M26 52 h12",
  ],
  // Havuz: dalga + filtre tankı
  pool: [
    "M8 40 c6-6 10-6 16 0 c6 6 10 6 16 0 c6-6 10-6 16 0",
    "M8 52 c6-6 10-6 16 0 c6 6 10 6 16 0 c6-6 10-6 16 0",
    "M20 28 a10 10 0 0 1 20 0 v-2",
    "M30 10 h4 v18 h-4 z",
  ],
};

export function ServiceIcon({ name, size = 56 }: { name: Service["icon"]; size?: number }) {
  const reduce = useReducedMotion();
  const paths = ICONS[name];

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        {/*
          gradientUnits="userSpaceOnUse" şart: objectBoundingBox birimlerinde
          yatay/dikey bir çizginin sınırlayıcı kutusu sıfır alanlı olur ve tarayıcı
          o elemanı hiç boyamaz — ikonların düz çizgileri görünmez kalıyordu.
        */}
        <linearGradient
          id={`icon-${name}`}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="64"
          y2="64"
        >
          <stop offset="0%" stopColor="#84D6F7" />
          <stop offset="100%" stopColor="#2FA8E0" />
        </linearGradient>
      </defs>
      {paths.map((d, index) => (
        <motion.path
          key={d}
          d={d}
          stroke={`url(#icon-${name})`}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduce ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </svg>
  );
}
