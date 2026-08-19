"use client";

import { Reveal } from "@/components/motion/Reveal";
import { WordReveal } from "@/components/motion/WordReveal";
import { cn } from "@/util/cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

/** Tüm bölümlerin ortak başlık bloğu: etiket + 3B açılan başlık + açıklama. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" ? "mx-auto text-center" : "", className ?? "max-w-[44rem]")}>
      <Reveal from="y" distance={16} duration={0.6}>
        <span className="inline-flex items-center gap-2 rounded-full border border-hairline-strong bg-aqua-300/10 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] text-aqua-300 uppercase">
          <span className="size-[5px] rounded-full bg-aqua-400" />
          {eyebrow}
        </span>
      </Reveal>

      <WordReveal
        lines={title}
        className="mt-4 text-[1.75rem] leading-[1.14] font-extrabold tracking-[-0.028em] text-fog sm:text-[2.1rem] md:text-[2.6rem]"
      />

      {description ? (
        <Reveal from="y" distance={18} delay={0.12}>
          <p className="mt-4 text-[15px] leading-[1.75] text-fog-muted md:text-base">{description}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
