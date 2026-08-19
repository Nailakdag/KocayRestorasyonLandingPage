"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState, type MouseEvent } from "react";
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from "react-icons/fi";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/util/cn";
import { GALLERY, GALLERY_CATEGORIES } from "@/util/content";
import { EASE_OUT } from "@/util/motion";

/**
 * Tamamlanan uygulamalar. Kareler eşit satır yüksekliğinde bir mozaik olarak
 * diziliyor (bazı kareler iki kolon kaplar), filtre değiştiğinde framer'ın
 * layout animasyonuyla yerlerine kayıyorlar. Tıklanınca tam ekran görüntüleyici
 * açılıyor — klavye ile de gezilebiliyor.
 */
export default function Gallery() {
  const [filter, setFilter] = useState<string>("Tümü");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const items = useMemo(
    () => (filter === "Tümü" ? GALLERY : GALLERY.filter((item) => item.category === filter)),
    [filter],
  );

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (direction: 1 | -1) => {
      setOpenIndex((current) => {
        if (current === null) return current;
        return (current + direction + items.length) % items.length;
      });
    },
    [items.length],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, close, step]);

  const active = openIndex === null ? null : items[openIndex];

  return (
    <section id="projeler" className="relative bg-ink">
      <div className="mx-auto max-w-[1280px] px-4 py-20 md:px-6 md:py-28 lg:px-8">
        <SectionHeading
          eyebrow="Projelerimiz"
          title="Sahadan uygulama kareleri"
          description="Kaba imalat, mekanik oda, yangın grubu ve yerden ısıtma aşamalarından fotoğraflar. Kapatılmadan önce çekilmiş kareler; işin nasıl bırakıldığını gösteriyor."
        />

        <div className="mt-8 flex flex-wrap gap-2 md:mt-10">
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = filter === category;
            return (
              <button
                type="button"
                key={category}
                onClick={() => setFilter(category)}
                className={cn(
                  "cursor-pointer rounded-full border px-4 py-2 text-[13px] font-bold transition-all duration-200 hover:border-hairline-strong hover:text-fog",
                  isActive
                    ? "border-aqua-400 bg-aqua-400/15 text-aqua-300"
                    : "border-hairline bg-white/[0.03] text-fog-muted",
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid auto-rows-[150px] grid-flow-row-dense grid-cols-2 gap-2.5 sm:auto-rows-[200px] md:auto-rows-[230px] md:grid-cols-3 md:gap-4 lg:auto-rows-[250px] lg:grid-cols-4">
          <AnimatePresence initial={false}>
            {items.map((item, index) => (
              <motion.button
                type="button"
                key={item.src}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                onClick={() => setOpenIndex(index)}
                aria-label={`${item.title} — büyüt`}
                className={cn(
                  "group relative cursor-zoom-in overflow-hidden rounded-[14px] border border-hairline text-left hover:border-hairline-strong md:rounded-[18px]",
                  // Geniş kareler iki kolon kaplar; telefonda da mozaik korunuyor.
                  item.span ? "col-span-2" : "col-span-1",
                )}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 992px) 50vw, 33vw"
                  quality={62}
                  className="zoom-target object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                <div className="absolute inset-0 bg-linear-to-b from-transparent from-40% to-ink/90 opacity-85 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-0 flex flex-col justify-end gap-1 p-3 md:p-4">
                  <span className="text-[10px] font-bold tracking-[0.16em] text-aqua-300 uppercase">
                    {item.category}
                  </span>
                  <span className="text-xs leading-[1.35] font-bold text-fog md:text-[13px]">
                    {item.title}
                  </span>
                </div>
                <span className="absolute top-3 right-3 flex size-[30px] items-center justify-center rounded-[10px] border border-hairline bg-ink/70 text-aqua-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <FiMaximize2 className="size-3.5" />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Tam ekran görüntüleyici */}
      <AnimatePresence>
        {active ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={close}
            className="fixed inset-0 z-[150] flex flex-col bg-[#030a12]/95 backdrop-blur-[18px]"
          >
            <div className="flex shrink-0 items-center justify-between px-4 py-4 md:px-8">
              <div>
                <span className="block text-[10px] font-bold tracking-[0.18em] text-aqua-300 uppercase">
                  {active.category}
                </span>
                <span className="block font-heading text-sm font-extrabold text-fog md:text-base">
                  {active.title}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="mr-2 font-mono text-xs font-bold text-steel">
                  {(openIndex ?? 0) + 1} / {items.length}
                </span>
                <LightboxButton label="Kapat" onClick={close} icon={FiX} />
              </div>
            </div>

            <div className="flex min-h-0 flex-1 items-center justify-center gap-2 px-2 pb-6 md:gap-5 md:px-6">
              <LightboxButton
                label="Önceki"
                onClick={(event) => {
                  event.stopPropagation();
                  step(-1);
                }}
                icon={FiChevronLeft}
              />
              <motion.div
                key={active.src}
                initial={{ opacity: 0, scale: 0.97, rotateY: reduce ? 0 : -6 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                onClick={(event) => event.stopPropagation()}
                style={{ perspective: "1000px" }}
                className="relative h-full max-w-[1100px] flex-1"
              >
                <Image src={active.src} alt={active.alt} fill sizes="100vw" className="object-contain" />
              </motion.div>
              <LightboxButton
                label="Sonraki"
                onClick={(event) => {
                  event.stopPropagation();
                  step(1);
                }}
                icon={FiChevronRight}
              />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

function LightboxButton({
  label,
  onClick,
  icon: Icon,
}: {
  label: string;
  onClick: (event: MouseEvent) => void;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex size-[38px] shrink-0 cursor-pointer items-center justify-center rounded-xl border border-hairline bg-white/5 text-fog transition-[background-color,border-color] duration-200 hover:border-aqua-400 hover:bg-white/12 md:size-[46px]"
    >
      <Icon className="size-[18px] md:size-5" />
    </button>
  );
}
