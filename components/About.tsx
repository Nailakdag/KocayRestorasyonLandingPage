"use client";

import Image from "next/image";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { GearRing } from "@/components/svg/GearRing";
import { ABOUT } from "@/util/content";

/**
 * Hakkımızda. Metin kocayrestorasyon.com'daki kurumsal anlatının aynısı;
 * yanındaki üç fotoğraf farklı hızlarda kayarak sayfaya derinlik veriyor.
 */
export default function About() {
  return (
    <section id="hakkimizda" className="relative overflow-hidden bg-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[120px] -left-[140px] opacity-[0.16]"
      >
        <GearRing size={420} spin={140} reverse />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-4 py-20 md:px-6 md:py-28 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow={ABOUT.eyebrow} title={ABOUT.title} className="max-w-[36rem]" />

            <div className="mt-8 flex max-w-[38rem] flex-col gap-5">
              {ABOUT.paragraphs.map((paragraph, index) => (
                <Reveal key={index} from="y" distance={22} delay={index * 0.05}>
                  <p
                    className={
                      index === 0
                        ? "text-[15px] leading-[1.85] text-fog md:text-base"
                        : "text-[15px] leading-[1.85] text-fog-muted md:text-base"
                    }
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {ABOUT.pillars.map((pillar, index) => (
                <Reveal
                  key={pillar.title}
                  from="rotateX"
                  angle={18}
                  distance={28}
                  delay={index * 0.08}
                  className="h-full"
                >
                  <div className="h-full rounded-2xl border border-hairline bg-raised p-5 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-hairline-strong">
                    <span className="mb-3.5 block h-[2px] w-[26px] bg-aqua-400" />
                    <h3 className="mb-2 font-heading text-[15px] font-extrabold text-fog">{pillar.title}</h3>
                    <p className="text-[13px] leading-[1.7] text-fog-muted">{pillar.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Fotoğraf kolonu — her kart farklı paralaks hızıyla */}
          <div className="grid gap-4 lg:block">
            <Parallax offset={38} className="lg:mb-5">
              <div className="relative h-[230px] overflow-hidden rounded-card border border-hairline-strong shadow-card sm:h-[300px] lg:h-[290px]">
                <Image
                  src={ABOUT.images[0].src}
                  alt={ABOUT.images[0].alt}
                  fill
                  sizes="(max-width: 992px) 92vw, 40vw"
                  className="object-cover"
                />
              </div>
            </Parallax>

            <Parallax offset={-26} className="lg:mb-5 lg:ml-12">
              <div className="relative h-[200px] overflow-hidden rounded-card border border-hairline-strong shadow-card sm:h-[260px] lg:h-[230px]">
                <Image
                  src={ABOUT.images[1].src}
                  alt={ABOUT.images[1].alt}
                  fill
                  sizes="(max-width: 992px) 92vw, 34vw"
                  className="object-cover"
                />
              </div>
            </Parallax>

            <Parallax offset={52} className="lg:mr-10">
              <div className="relative h-[200px] overflow-hidden rounded-card border border-hairline-strong shadow-card sm:h-[260px] lg:h-[215px]">
                <Image
                  src={ABOUT.images[2].src}
                  alt={ABOUT.images[2].alt}
                  fill
                  sizes="(max-width: 992px) 92vw, 36vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-b from-transparent from-45% to-ink/80" />
                <p className="absolute inset-x-5 bottom-4 text-xs tracking-[0.04em] text-fog-muted">
                  Kaba imalattan teslime kadar aynı ekip, aynı standart.
                </p>
              </div>
            </Parallax>
          </div>
        </div>
      </div>
    </section>
  );
}
