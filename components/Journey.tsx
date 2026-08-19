"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useCallback, useRef, useState } from "react";
import { JOURNEY_NODES, VIEWBOX } from "@/components/svg/geometry";
import { PipeScene } from "@/components/svg/PipeScene";
import { cn } from "@/util/cn";
import { JOURNEY } from "@/util/content";
import { EASE_OUT } from "@/util/motion";
import { useIsWide } from "@/util/useMediaQuery";

/**
 * Sayfanın omurgası: uzun bir kaydırma alanı boyunca sabit kalan bir sahne.
 * Scroll ilerlemesi hem boruyu çizer, hem içindeki damlayı yürütür, hem de
 * kamerayı damlanın peşinden hafifçe kaydırır — "sistemin içinde dolaşmak"
 * hissi buradan geliyor.
 *
 * Kamera hareketi yalnızca geniş ekranda ve reduced-motion kapalıyken açılır;
 * telefonda sahne bütün olarak görünür, metin panosu altta akar.
 *
 * NOT: Bu bölümün çalışması için hiçbir üst öğede `overflow: hidden`
 * olmamalı — kaydırma bağlamı açtığı için sticky viewport'a değil o öğeye
 * yapışır. Kök seviyede `overflow-x: clip` kullanıyoruz (globals.css).
 */
export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const lengthRef = useRef(0);

  const isWide = useIsWide();
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Yay ile yumuşatma: trackpad'in ani sıçramaları damlayı zıplatmasın.
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 30, mass: 0.35 });

  const dropletX = useMotionValue(0);
  const dropletY = useMotionValue(VIEWBOX.h);
  const [activeIndex, setActiveIndex] = useState(0);

  const onPathReady = useCallback(
    (node: SVGPathElement | null) => {
      pathRef.current = node;
      if (!node) return;
      lengthRef.current = node.getTotalLength();
      const start = node.getPointAtLength(0);
      dropletX.set(start.x);
      dropletY.set(start.y);
    },
    [dropletX, dropletY],
  );

  useMotionValueEvent(progress, "change", (value) => {
    const path = pathRef.current;
    if (path && lengthRef.current) {
      const clamped = Math.min(Math.max(value, 0), 1);
      const point = path.getPointAtLength(clamped * lengthRef.current);
      dropletX.set(point.x);
      dropletY.set(point.y);
    }

    let next = 0;
    for (let i = 0; i < JOURNEY_NODES.length; i += 1) {
      if (value >= JOURNEY_NODES[i].at - 0.045) next = i;
    }
    setActiveIndex((current) => (current === next ? current : next));
  });

  /*
   * --- Kamera --------------------------------------------------------------
   * Geniş ekranda kamera hem yaklaşıyor hem 3B eğiliyor ve sonda tüm sistemi
   * göstermek için geri çekiliyor. Telefonda sahne şeridi zaten kısa olduğu
   * için sabit ve daha güçlü bir yakınlaşma kullanıp yalnızca damlayı takip
   * ediyoruz — 1200x700'lük çizimi 390px'e sığdırmak okunmaz bir minyatür
   * üretiyordu.
   */
  const camActive = !reduce;
  const camScale = useTransform(
    progress,
    [0, 0.06, 0.86, 1],
    isWide ? [1.04, 1.34, 1.34, 1.0] : [1.7, 2.0, 2.0, 1.5],
  );
  const camRotateY = useTransform(progress, [0, 0.5, 1], [11, -4, 0]);
  const camRotateX = useTransform(progress, [0, 1], [6, 0]);

  // Yakınlaştırma varken kadraj boş kalmasın: pan, kaplama sınırına kısılır.
  const camX = useTransform(() => {
    const s = camScale.get();
    const limit = ((s - 1) / 2) * 100;
    const wanted = -s * (dropletX.get() / VIEWBOX.w - 0.5) * 100;
    return `${Math.min(Math.max(wanted, -limit), limit)}%`;
  });
  const camY = useTransform(() => {
    const s = camScale.get();
    const limit = ((s - 1) / 2) * 100;
    const wanted = -s * (dropletY.get() / VIEWBOX.h - 0.5) * 100;
    return `${Math.min(Math.max(wanted, -limit), limit)}%`;
  });

  const step = JOURNEY.steps[activeIndex];

  return (
    <section id="surec" ref={sectionRef} className="relative h-[300vh] md:h-[420vh]">
      <div
        className="sticky top-0 h-svh overflow-hidden bg-ink"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 60% at 20% 10%, rgba(26,78,122,0.35) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 90% 90%, rgba(94,22,34,0.35) 0%, transparent 60%)",
        }}
      >
        {/* Sahne */}
        <div
          className="absolute inset-x-2 top-[76px] bottom-[33vh] flex items-center justify-center overflow-hidden md:inset-0 md:px-6"
          style={{ perspective: "1400px" }}
        >
          <motion.div
            className="w-full max-w-[1400px]"
            style={{
              aspectRatio: `${VIEWBOX.w} / ${VIEWBOX.h}`,
              ...(camActive
                ? {
                    scale: camScale,
                    x: camX,
                    y: camY,
                    ...(isWide
                      ? { rotateY: camRotateY, rotateX: camRotateX, transformStyle: "preserve-3d" }
                      : {}),
                  }
                : {}),
            }}
          >
            <PipeScene
              progress={progress}
              dropletX={dropletX}
              dropletY={dropletY}
              onPathReady={onPathReady}
              activeIndex={activeIndex}
              showLabels={isWide}
            />
          </motion.div>
        </div>

        {/*
          Metin bloklarının arkasına okunurluk perdesi. Telefonda başlık üstte,
          pano altta olduğu için dikey; geniş ekranda ikisi de solda olduğu için
          soldan sağa açılan yatay bir perde.
        */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-b from-ink/92 via-transparent to-ink/92 md:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[46%] bg-linear-to-r from-ink/85 via-ink/45 to-transparent md:block"
        />

        {/* Bölüm başlığı */}
        <div className="pointer-events-none absolute inset-x-4 top-[72px] md:top-10 md:right-auto md:left-10 md:max-w-[26rem]">
          <span className="inline-flex items-center rounded-full border border-hairline-strong bg-aqua-300/12 px-3 py-1 text-xs font-bold tracking-[0.16em] text-aqua-300 uppercase">
            {JOURNEY.eyebrow}
          </span>
          <h2 className="mt-3 text-xl leading-[1.15] font-extrabold tracking-[-0.02em] text-fog sm:text-2xl md:text-3xl">
            {JOURNEY.title}
          </h2>
          <p className="mt-3 hidden max-w-[24rem] text-sm text-fog-muted md:block">
            {JOURNEY.description}
          </p>
        </div>

        {/* Adım panosu */}
        <div className="absolute inset-x-4 bottom-4 md:right-auto md:bottom-10 md:left-10 md:max-w-[30rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 22, rotateX: reduce ? 0 : -14 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -16, rotateX: reduce ? 0 : 10 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              style={{ perspective: "900px", transformStyle: "preserve-3d" }}
              className="rounded-card border border-hairline bg-ink/72 p-4 shadow-card backdrop-blur-[16px] md:p-6"
            >
              <div className="mb-2 flex items-center gap-3">
                <span className="font-mono text-2xl leading-none font-bold text-aqua-400 md:text-3xl">
                  {step.index}
                </span>
                <span className="rounded-full border border-wine-300/30 bg-wine-500/20 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em] text-wine-300 uppercase">
                  {step.tag}
                </span>
              </div>
              <h3 className="font-heading text-lg font-extrabold tracking-[-0.01em] text-fog md:text-xl">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-[1.7] text-fog-muted md:text-[15px]">{step.body}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Sağ ray: adım listesi */}
        <div className="pointer-events-none absolute top-1/2 right-6 hidden -translate-y-1/2 flex-col gap-3 lg:flex">
          {JOURNEY.steps.map((item, index) => (
            <div
              key={item.id}
              className={cn(
                "flex items-center justify-end gap-3 transition-opacity duration-300",
                index === activeIndex ? "opacity-100" : "opacity-40",
              )}
            >
              <span
                className={cn(
                  "text-xs tracking-[0.06em] uppercase transition-colors",
                  index === activeIndex ? "font-bold text-aqua-300" : "font-medium text-fog-muted",
                )}
              >
                {item.tag}
              </span>
              <span
                className={cn(
                  "h-[2px] transition-all duration-300",
                  index === activeIndex ? "w-[30px] bg-aqua-400" : "w-[14px] bg-steel-dark",
                )}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
