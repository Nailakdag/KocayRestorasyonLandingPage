"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import { TiltCard } from "@/components/motion/TiltCard";
import { WordReveal } from "@/components/motion/WordReveal";
import { GearRing } from "@/components/svg/GearRing";
import { HERO } from "@/util/content";
import { EASE_OUT } from "@/util/motion";
import { COMPANY } from "@/util/siteConfig";

/**
 * Açılış sahnesi. Sağdaki fotoğraf destesi 3B perspektifte duruyor; sayfa
 * aşağı kaydıkça bütün sahne hafifçe geriye devrilip soluyor, böylece bir
 * sonraki bölüm öne çıkıyor.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const sceneRotate = useTransform(scrollYProgress, [0, 1], [0, -9]);
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const sceneOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.18]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex items-center overflow-hidden bg-ink pt-[104px] pb-16 md:min-h-svh md:pt-[120px] md:pb-20"
    >
      {/* Arka plan fotoğrafı — çok düşük opaklıkta, paralaks ile */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        style={reduce ? undefined : { y: bgY, scale: bgScale }}
      >
        <Image
          src="/images/santiye-temel-01.jpg"
          alt=""
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1280px"
          quality={40}
          className="object-cover opacity-[0.22]"
        />
      </motion.div>

      {/* Teknik çizim ızgarası + renk yıkamaları */}
      <div aria-hidden="true" className="blueprint-grid absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(ellipse 70% 60% at 8% 10%, rgba(26,78,122,0.55) 0%, transparent 60%)",
            "radial-gradient(ellipse 60% 55% at 95% 85%, rgba(94,22,34,0.5) 0%, transparent 58%)",
            "linear-gradient(180deg, rgba(6,21,35,0.55) 0%, rgba(6,21,35,0.35) 45%, rgba(6,21,35,0.95) 100%)",
          ].join(", "),
        }}
      />

      <div
        aria-hidden="true"
        className="absolute -top-[60px] -right-[90px] opacity-25 md:top-[6%] md:right-[2%] md:opacity-50"
      >
        <GearRing size={340} spin={200} opacity={0.55} />
      </div>

      <motion.div
        className="relative mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8"
        style={
          reduce
            ? undefined
            : { rotateX: sceneRotate, y: sceneY, opacity: sceneOpacity, transformStyle: "preserve-3d" }
        }
      >
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          {/* Metin kolonu */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-hairline-strong bg-aqua-300/10 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] text-aqua-300 uppercase">
                <span className="size-1.5 rounded-full bg-aqua-400" />
                {HERO.eyebrow}
              </span>
            </motion.div>

            <WordReveal
              as="h1"
              lines={HERO.titleLines}
              accentLines={[2]}
              className="mt-5 text-[2.35rem] leading-[1.04] font-extrabold tracking-[-0.035em] text-fog sm:text-[3.1rem] md:text-[3.7rem] lg:text-[4.1rem]"
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: EASE_OUT }}
            >
              <p className="mt-6 max-w-[34rem] text-[15px] leading-[1.75] text-fog-muted md:text-[17px]">
                {HERO.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={HERO.primaryCta.href}
                  className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-aqua-500 to-aqua-400 px-6 py-3.5 text-sm font-extrabold text-[#062033] shadow-[0_18px_44px_-18px_rgba(47,168,224,0.85)] transition-[transform,box-shadow] duration-200 hover:-translate-y-[3px] hover:shadow-[0_26px_60px_-18px_rgba(47,168,224,1)] md:text-[15px]"
                >
                  {HERO.primaryCta.label}
                  <FiArrowUpRight className="size-[18px]" />
                </a>
                <a
                  href={HERO.secondaryCta.href}
                  className="inline-flex items-center gap-2 rounded-full border border-hairline-strong bg-white/[0.04] px-6 py-3.5 text-sm font-bold text-fog transition-[background-color,transform,border-color] duration-200 hover:-translate-y-[3px] hover:border-aqua-400 hover:bg-white/[0.09] md:text-[15px]"
                >
                  {HERO.secondaryCta.label}
                </a>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-5 md:gap-8">
                <div>
                  <span className="block font-mono text-2xl leading-none font-bold text-aqua-300">
                    {COMPANY.craftSince}
                  </span>
                  <span className="mt-1 block text-xs tracking-[0.04em] text-steel">
                    yılından beri saha ustalığı
                  </span>
                </div>
                <span className="hidden h-[34px] w-px bg-hairline sm:block" />
                <div>
                  <span className="block font-mono text-2xl leading-none font-bold text-aqua-300">3</span>
                  <span className="mt-1 block text-xs tracking-[0.04em] text-steel">
                    kuşak aile mesleği
                  </span>
                </div>
                <span className="hidden h-[34px] w-px bg-hairline sm:block" />
                <div>
                  <span className="block font-heading text-2xl leading-none font-extrabold tracking-[-0.01em] text-aqua-300">
                    İstanbul
                  </span>
                  <span className="mt-1 block text-xs tracking-[0.04em] text-steel">
                    merkezli, saha odaklı
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 3B fotoğraf destesi */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotateY: reduce ? 0 : -14 }}
            animate={{ opacity: 1, y: 0, rotateY: reduce ? 0 : -7 }}
            transition={{ duration: 1, delay: 0.2, ease: EASE_OUT }}
            style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
            className="relative h-[360px] sm:h-[440px] lg:h-[520px]"
          >
            <TiltCard max={7} className="absolute inset-0 h-full">
              <div className="absolute top-[4%] left-[2%] h-[72%] w-[78%] overflow-hidden rounded-card border border-hairline-strong shadow-lift lg:top-[2%] lg:left-[6%] lg:h-[76%] lg:w-[76%]">
                <Image
                  src="/images/mekanik-oda-01.jpg"
                  alt="Mekanik oda kolektör ve sirkülasyon pompa grubu"
                  fill
                  priority
                  sizes="(max-width: 992px) 90vw, 45vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-[160deg,rgba(6,21,35,0)_40%,rgba(6,21,35,0.75)_100%]" />
              </div>

              <div
                className="absolute right-0 bottom-0 h-[44%] w-[52%] overflow-hidden rounded-card border border-hairline-strong shadow-lift lg:bottom-[4%] lg:w-[48%]"
                style={{ transform: "translateZ(48px)" }}
              >
                <Image
                  src="/images/yerden-isitma-01.jpg"
                  alt="Yerden ısıtma serpantin serimi"
                  fill
                  sizes="(max-width: 992px) 55vw, 24vw"
                  className="object-cover"
                />
              </div>

              <div
                className="absolute top-0 right-[2%] flex flex-col gap-0.5 rounded-2xl border border-hairline-strong bg-ink/85 px-4 py-3 shadow-card backdrop-blur-[14px] lg:-top-[2%] lg:-right-[2%]"
                style={{ transform: "translateZ(74px)" }}
              >
                <span className="text-[10px] font-bold tracking-[0.18em] text-aqua-300 uppercase">
                  Uygulama Ölçeği
                </span>
                <span className="font-heading text-xl leading-[1.1] font-extrabold text-fog">
                  100–200 daire
                </span>
                <span className="text-[11px] text-steel">konut projeleri</span>
              </div>
            </TiltCard>
          </motion.div>
        </div>

        <div className="mt-12 hidden items-center gap-2 text-xs tracking-[0.14em] text-steel uppercase md:mt-14 md:flex">
          <motion.span
            animate={reduce ? undefined : { y: [0, 7, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex"
          >
            <FiArrowDown className="size-4" />
          </motion.span>
          Kaydırarak sistemi keşfedin
        </div>
      </motion.div>
    </section>
  );
}
