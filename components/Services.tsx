"use client";

import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceIcon } from "@/components/svg/ServiceIcon";
import { SERVICES } from "@/util/content";

/**
 * Hizmet kartları. Her kart imleci 3B takip ediyor, ikonu görünürken kendini
 * çiziyor ve arkada o hizmetin sahadaki fotoğrafı hover'da açılıyor.
 */
export default function Services() {
  return (
    <section id="hizmetler" className="relative bg-navy-900">
      <div aria-hidden="true" className="blueprint-grid-soft absolute inset-0" />

      <div className="relative mx-auto max-w-[1280px] px-4 py-20 md:px-6 md:py-28 lg:px-8">
        <SectionHeading
          eyebrow="Hizmetlerimiz"
          title="Mekanik tesisatın tamamı tek elden"
          description="Konut projelerinde temiz sudan yangına, merkezi ısıtmadan havuz mekaniğine kadar sekiz ana başlıkta uygulama yapıyoruz. Her biri ayrı taşerona bölünmediği için sorumluluk da tek noktada kalıyor."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 md:gap-5 lg:grid-cols-4">
          {SERVICES.map((service, index) => (
            <Reveal
              key={service.id}
              from="rotateX"
              angle={16}
              distance={34}
              delay={(index % 4) * 0.08}
              amount={0.2}
              className="h-full"
            >
              <TiltCard max={8} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-card border border-hairline bg-white/[0.03] p-5 transition-[border-color,box-shadow] duration-300 hover:border-hairline-strong hover:shadow-glow md:p-6 lg:min-h-[310px]">
                  {/* Hover'da açılan saha fotoğrafı */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 scale-[1.08] opacity-0 transition-[opacity,transform] duration-500 group-hover:scale-100 group-hover:opacity-30"
                  >
                    <Image
                      src={service.image}
                      alt=""
                      fill
                      sizes="(max-width: 992px) 50vw, 25vw"
                      quality={40}
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-linear-to-b from-navy-900/50 to-navy-900/95 to-70%" />
                  </div>

                  <div className="relative">
                    <div className="mb-4 -ml-1">
                      <ServiceIcon name={service.icon} size={52} />
                    </div>
                    <h3 className="mb-2.5 font-heading text-base font-extrabold tracking-[-0.01em] text-fog md:text-[17px]">
                      {service.title}
                    </h3>
                    <p className="mb-4 text-[13px] leading-[1.7] text-fog-muted">{service.body}</p>
                    <ul className="grid gap-1.5">
                      {service.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <span className="mt-[6px] size-[5px] shrink-0 rounded-full bg-wine-500" />
                          <span className="text-xs leading-[1.55] text-steel">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
