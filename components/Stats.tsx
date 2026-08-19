"use client";

import { Counter } from "@/components/motion/Counter";
import { Reveal } from "@/components/motion/Reveal";
import { STATS } from "@/util/content";

/** Hero'nun altına oturan, gerçek verilere dayanan rakam şeridi. */
export default function Stats() {
  return (
    <section className="relative border-y border-hairline bg-navy-900">
      <div className="mx-auto max-w-[1280px] px-4 py-10 md:px-6 md:py-14 lg:px-8">
        <div className="grid grid-cols-2 gap-6 md:gap-8 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <Reveal
              key={stat.label}
              from="rotateX"
              angle={16}
              distance={26}
              delay={index * 0.09}
              amount={0.3}
              className="h-full"
            >
              <div className="h-full border-l-2 border-hairline-strong pl-3 md:pl-5">
                <span className="block font-heading text-[1.9rem] leading-none font-extrabold tracking-[-0.03em] text-fog md:text-[2.6rem]">
                  <Counter to={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </span>
                <span className="mt-2.5 block text-[13px] leading-[1.5] text-fog-muted md:text-sm">
                  {stat.label}
                </span>
                <span className="mt-1.5 block text-[11px] tracking-[0.1em] text-steel-dark uppercase">
                  {stat.note}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
