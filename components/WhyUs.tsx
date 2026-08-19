"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { WHY_US } from "@/util/content";

/**
 * Neden Koçay. Arka planda tek bir saha fotoğrafı scroll boyunca yavaşça
 * yaklaşıyor; önündeki numaralı maddeler sırayla 3B açılıyor.
 */
export default function WhyUs() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-navy-900">
      <motion.div aria-hidden="true" className="absolute inset-0" style={{ scale, y }}>
        <Image
          src="/images/kolektor-01.jpg"
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 1280px"
          quality={40}
          className="object-cover opacity-[0.16]"
        />
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-navy-800/95 via-ink/85 to-navy-800/95"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 py-20 md:px-6 md:py-28 lg:px-8">
        <SectionHeading
          eyebrow={WHY_US.eyebrow}
          title={WHY_US.title}
          align="center"
          className="mx-auto max-w-[40rem]"
        />

        <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 md:gap-6">
          {WHY_US.items.map((item, index) => (
            <Reveal
              key={item.no}
              from="rotateY"
              angle={14}
              distance={30}
              delay={(index % 2) * 0.1}
              amount={0.25}
              className="h-full"
            >
              <div className="flex h-full items-start gap-4 rounded-card border border-hairline bg-ink/60 p-5 backdrop-blur-[10px] transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-hairline-strong md:gap-5 md:p-7">
                <span className="shrink-0 font-mono text-2xl leading-none font-bold text-wine-300/85 md:text-3xl">
                  {item.no}
                </span>
                <div>
                  <h3 className="mb-2 font-heading text-base font-extrabold tracking-[-0.01em] text-fog md:text-lg">
                    {item.title}
                  </h3>
                  <p className="text-[13px] leading-[1.75] text-fog-muted md:text-sm">{item.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
