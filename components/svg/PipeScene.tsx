"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { memo } from "react";
import { BUILDING, JOURNEY_NODES, JOURNEY_PATH, VIEWBOX } from "./geometry";

/**
 * Sahnenin kendisi: binanın kesiti, güzergâh borusu ve boru içinde ilerleyen
 * su damlası. Tüm hareket dışarıdan gelen `progress` (0–1) motion value'suna
 * bağlı — bileşen kendi başına animasyon başlatmaz, scroll neyi söylerse onu
 * çizer.
 */

type PipeSceneProps = {
  progress: MotionValue<number>;
  dropletX: MotionValue<number>;
  dropletY: MotionValue<number>;
  onPathReady: (node: SVGPathElement | null) => void;
  activeIndex: number;
  showLabels: boolean;
};

const NODE_LABELS = ["Şebeke & Depo", "Hidrofor", "Kolon / Şaft", "Daire İçi", "Isıtma Devresi", "Test & Teslim"];

export const PipeScene = memo(function PipeScene({
  progress,
  dropletX,
  dropletY,
  onPathReady,
  activeIndex,
  showLabels,
}: PipeSceneProps) {
  return (
    <svg
      viewBox={`0 0 ${VIEWBOX.w} ${VIEWBOX.h}`}
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Binanın mekanik tesisat kesiti: şebeke girişinden yerden ısıtma serpantinine kadar su ve ısı hattı"
      style={{ overflow: "visible" }}
    >
      <defs>
        <linearGradient id="pipeFlow" gradientUnits="userSpaceOnUse" x1="0" y1="700" x2="1200" y2="0">
          <stop offset="0%" stopColor="#7A1E2C" />
          <stop offset="45%" stopColor="#2FA8E0" />
          <stop offset="100%" stopColor="#84D6F7" />
        </linearGradient>
        {/* Kat döşemeleri yatay çizgi: sıfır yükseklikli bbox'ta objectBoundingBox
            gradient boyanmıyor, bu yüzden kullanıcı koordinatlarında tanımlı. */}
        <linearGradient
          id="slabFade"
          gradientUnits="userSpaceOnUse"
          x1={BUILDING.x}
          y1="0"
          x2={BUILDING.x + BUILDING.w}
          y2="0"
        >
          <stop offset="0%" stopColor="#84D6F7" stopOpacity="0.05" />
          <stop offset="50%" stopColor="#84D6F7" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#84D6F7" stopOpacity="0.05" />
        </linearGradient>
        <radialGradient id="dropletGlow">
          <stop offset="0%" stopColor="#DCF1FC" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#4FBFF0" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#4FBFF0" stopOpacity="0" />
        </radialGradient>
        <pattern id="blueprint" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#84D6F7" strokeOpacity="0.07" strokeWidth="1" />
        </pattern>
      </defs>

      {/* Zemin ve arka plan ızgarası */}
      <rect x="0" y="0" width={VIEWBOX.w} height={VIEWBOX.h} fill="url(#blueprint)" />
      <line x1="0" y1="610" x2={VIEWBOX.w} y2="610" stroke="#84D6F7" strokeOpacity="0.3" strokeWidth="2" />
      <rect x="0" y="610" width={VIEWBOX.w} height="90" fill="#08203A" fillOpacity="0.55" />

      {/* Bina kabuğu ve kat döşemeleri */}
      <g>
        <rect
          x={BUILDING.x}
          y={BUILDING.y}
          width={BUILDING.w}
          height={BUILDING.h}
          rx="10"
          fill="rgba(255,255,255,0.02)"
          stroke="#84D6F7"
          strokeOpacity="0.22"
          strokeWidth="2"
        />
        {BUILDING.slabs.map((y) => (
          <line key={y} x1={BUILDING.x} y1={y} x2={BUILDING.x + BUILDING.w} y2={y} stroke="url(#slabFade)" strokeWidth="3" />
        ))}
        {/* Şaft koridoru */}
        <rect
          x={BUILDING.shaftX - 26}
          y={BUILDING.y + 20}
          width="52"
          height={BUILDING.h - 20}
          fill="rgba(132,214,247,0.04)"
          stroke="#84D6F7"
          strokeOpacity="0.14"
          strokeDasharray="6 8"
        />
        {/* Çatı silueti — logodaki üçgen çatı motifi */}
        <path
          d={`M ${BUILDING.x - 6} ${BUILDING.y} L ${BUILDING.x + 150} ${BUILDING.y - 62} L ${BUILDING.x + 306} ${BUILDING.y}`}
          fill="none"
          stroke="#84D6F7"
          strokeOpacity="0.3"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Gökdelen motifi */}
        {[0, 1, 2].map((i) => (
          <rect
            key={i}
            x={BUILDING.x + 400 + i * 74}
            y={BUILDING.y - 40 - i * 26}
            width="56"
            height={40 + i * 26}
            fill="rgba(132,214,247,0.05)"
            stroke="#84D6F7"
            strokeOpacity="0.2"
          />
        ))}
      </g>

      {/* Şebeke sayacı */}
      <g stroke="#84D6F7" strokeOpacity="0.4" fill="none" strokeWidth="2">
        <rect x="150" y="636" width="46" height="26" rx="4" fill="rgba(132,214,247,0.06)" />
        <circle cx="173" cy="649" r="6" />
      </g>

      {/* Su deposu */}
      <g>
        <rect x="228" y="600" width="128" height="72" rx="8" fill="rgba(47,168,224,0.09)" stroke="#4FBFF0" strokeOpacity="0.35" strokeWidth="2" />
        <path d="M 234 640 H 350" stroke="#4FBFF0" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="4 6" />
      </g>

      {/* Hidrofor grubu */}
      <g>
        <rect x="418" y="604" width="66" height="64" rx="6" fill="rgba(132,214,247,0.05)" stroke="#84D6F7" strokeOpacity="0.3" strokeWidth="2" />
        <circle cx="440" cy="646" r="12" fill="none" stroke="#4FBFF0" strokeOpacity="0.55" strokeWidth="2" />
        <circle cx="466" cy="646" r="12" fill="none" stroke="#4FBFF0" strokeOpacity="0.55" strokeWidth="2" />
      </g>

      {/* Daire içi armatürler — üst kat */}
      <g stroke="#84D6F7" strokeOpacity="0.32" strokeWidth="2" fill="none">
        <rect x="700" y="150" width="34" height="48" rx="5" />
        <path d="M 604 200 v -26 h 22" />
        <circle cx="626" cy="170" r="5" />
      </g>

      {/* Isı kolektörü */}
      <g stroke="#84D6F7" strokeOpacity="0.32" strokeWidth="2" fill="none">
        <rect x="742" y="352" width="96" height="56" rx="6" fill="rgba(132,214,247,0.05)" />
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={758 + i * 22} y1="352" x2={758 + i * 22} y2="336" />
        ))}
      </g>

      {/* Yerden ısıtma odası */}
      <rect x="860" y="490" width="320" height="112" rx="8" fill="rgba(122,30,44,0.07)" stroke="#D98A96" strokeOpacity="0.24" strokeWidth="2" />

      {/* Sürekli dolaşım hissi: düşük opaklıkta kesikli hat */}
      <path
        className="pipe-ambient"
        d={JOURNEY_PATH}
        fill="none"
        stroke="#84D6F7"
        strokeOpacity="0.14"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Boru gövdesi — scroll ile çizilir */}
      <motion.path
        ref={onPathReady}
        d={JOURNEY_PATH}
        fill="none"
        stroke="url(#pipeFlow)"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ pathLength: progress, filter: "drop-shadow(0 0 12px rgba(47,168,224,0.35))" }}
      />

      {/* Adım işaretleri */}
      {JOURNEY_NODES.map((node, index) => (
        <PipeNode
          key={node.id}
          progress={progress}
          x={node.x}
          y={node.y}
          at={node.at}
          nextAt={JOURNEY_NODES[index + 1]?.at ?? 1.2}
          side={node.side}
          index={index}
          label={NODE_LABELS[index]}
          isActive={index === activeIndex}
          showLabel={showLabels}
        />
      ))}

      {/* Boruda ilerleyen damla ve kuyruğu */}
      <motion.g style={{ x: dropletX, y: dropletY }}>
        <circle r="34" fill="url(#dropletGlow)" />
        <circle r="9" fill="#DCF1FC" />
        <circle r="9" fill="none" stroke="#4FBFF0" strokeWidth="2" strokeOpacity="0.9" />
      </motion.g>
    </svg>
  );
});

type PipeNodeProps = {
  progress: MotionValue<number>;
  x: number;
  y: number;
  at: number;
  /** Sonraki durağın oranı — etiket geride kalınca solsun diye. */
  nextAt: number;
  side: number;
  index: number;
  label: string;
  isActive: boolean;
  showLabel: boolean;
};

/**
 * Damla üzerinden geçtikçe yanan durak. Her durak kendi hook'larını kurar,
 * bu yüzden ayrı bir bileşen — map içinde hook çağırmıyoruz.
 */
function PipeNode({ progress, x, y, at, nextAt, side, index, label, isActive, showLabel }: PipeNodeProps) {
  const lit = useTransform(progress, [at - 0.05, at], [0, 1], { clamp: true });
  const ring = useTransform(progress, [at - 0.05, at, at + 0.08], [0.6, 1.35, 1], { clamp: true });
  // Damla bir sonraki durağı geçtikten sonra eski etiket kadraja yük olmasın.
  const labelOpacity = useTransform(
    progress,
    [at - 0.05, at, nextAt + 0.02, nextAt + 0.1],
    [0, 1, 1, 0.22],
    { clamp: true },
  );
  const labelSide = side;

  return (
    <g>
      <circle cx={x} cy={y} r="7" fill="#08203A" stroke="#84D6F7" strokeOpacity="0.4" strokeWidth="2" />
      <motion.circle cx={x} cy={y} r="7" fill="#4FBFF0" style={{ opacity: lit }} />
      <motion.circle
        cx={x}
        cy={y}
        r="16"
        fill="none"
        stroke="#4FBFF0"
        strokeWidth="2"
        style={{ opacity: lit, scale: ring, transformOrigin: `${x}px ${y}px` }}
      />
      {showLabel ? (
        <motion.g style={{ opacity: labelOpacity }}>
          <line
            x1={x + labelSide * 12}
            y1={y}
            x2={x + labelSide * 44}
            y2={y - 30}
            stroke="#84D6F7"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <text
            x={x + labelSide * 50}
            y={y - 34}
            fill={isActive ? "#DCF1FC" : "#A9BED2"}
            fontSize="15"
            fontWeight={isActive ? 700 : 500}
            textAnchor={labelSide === 1 ? "start" : "end"}
            style={{ letterSpacing: "0.02em" }}
          >
            {String(index + 1).padStart(2, "0")} · {label}
          </text>
        </motion.g>
      ) : null}
    </g>
  );
}
