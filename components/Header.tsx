"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FiMenu, FiPhone, FiX } from "react-icons/fi";
import { cn } from "@/util/cn";
import { EASE_OUT } from "@/util/motion";
import { COMPANY, CONTACT, NAV_LINKS } from "@/util/siteConfig";

/**
 * Sabit üst çubuk. İki davranışı var: 40px'ten sonra camlaşıp daralır, ve
 * görünürdeki bölümü menüde işaretler (IntersectionObserver ile scroll-spy).
 * Mobil menü tam ekran açılan, 3B devrilen bir liste.
 */
export default function Header() {
  const [condensed, setCondensed] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => {
    setCondensed((current) => {
      const next = value > 40;
      return current === next ? current : next;
    });
  });

  // Menü açıkken arka planın kaymasını engelle.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.href.replace("#", ""))).filter(
      (node): node is HTMLElement => Boolean(node),
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.2, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[120] border-b transition-[background-color,backdrop-filter,border-color] duration-300",
          condensed
            ? "border-hairline bg-ink/80 backdrop-blur-[18px]"
            : "border-transparent bg-transparent",
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 transition-[padding] duration-300 md:px-6 lg:px-8",
            condensed ? "py-2.5 md:py-3" : "py-3.5 md:py-5",
          )}
        >
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <span className="shrink-0 rounded-[14px] bg-white p-[5px] leading-none shadow-[0_10px_30px_-14px_rgba(0,0,0,0.8)]">
              <Image
                src="/logo.png"
                alt={`${COMPANY.name} logosu`}
                width={40}
                height={40}
                priority
                className={cn("transition-all duration-300", condensed ? "size-[34px]" : "size-10")}
              />
            </span>
            <span className="min-w-0">
              <span className="block font-heading text-base leading-[1.1] font-extrabold tracking-[0.06em] whitespace-nowrap text-fog md:text-lg">
                KOÇAY
              </span>
              <span className="block truncate text-[9px] font-semibold tracking-[0.2em] text-aqua-300 uppercase md:text-[10px]">
                Restorasyon İnşaat
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm font-semibold transition-colors hover:bg-white/5 hover:text-fog",
                    isActive ? "text-fog" : "text-fog-muted",
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute bottom-[2px] left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-aqua-400 transition-all duration-300",
                      isActive ? "w-4" : "w-0",
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={CONTACT.phoneHref}
              className="hidden items-center gap-2 rounded-full bg-linear-to-r from-wine-600 to-wine-500 px-4 py-2.5 text-sm font-bold text-white shadow-[0_12px_30px_-14px_rgba(155,43,60,0.9)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-14px_rgba(155,43,60,1)] md:flex"
            >
              <FiPhone className="size-4" />
              Hemen Ara
            </a>
            <button
              type="button"
              aria-label="Menüyü aç"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="flex size-[42px] cursor-pointer items-center justify-center rounded-xl border border-hairline bg-white/5 text-fog lg:hidden"
            >
              <FiMenu className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[130] flex flex-col bg-ink/97 backdrop-blur-[22px]"
          >
            <div className="flex items-center justify-between px-5 py-4">
              <span className="font-heading text-sm font-extrabold tracking-[0.1em] text-aqua-300">MENÜ</span>
              <button
                type="button"
                aria-label="Menüyü kapat"
                onClick={() => setOpen(false)}
                className="flex size-[42px] cursor-pointer items-center justify-center rounded-xl border border-hairline text-fog"
              >
                <FiX className="size-5" />
              </button>
            </div>

            <div className="flex-1 px-5 pt-6" style={{ perspective: "900px" }}>
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 26, rotateX: -25 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ duration: 0.45, delay: 0.06 * index, ease: EASE_OUT }}
                  style={{ transformOrigin: "50% 0%" }}
                  className="block border-b border-hairline py-4"
                >
                  <span className="font-heading text-2xl font-extrabold text-fog">{link.label}</span>
                </motion.a>
              ))}
            </div>

            <div className="px-5 pb-8">
              <a
                href={CONTACT.phoneHref}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-wine-600 to-wine-500 py-4 font-bold text-white"
              >
                <FiPhone className="size-[18px]" />
                {CONTACT.phoneDisplay}
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
