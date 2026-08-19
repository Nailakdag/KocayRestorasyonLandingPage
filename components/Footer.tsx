import Image from "next/image";
import { SERVICES } from "@/util/content";
import { COMPANY, CONTACT, NAV_LINKS } from "@/util/siteConfig";

/** Sunucuda render edilen statik alt bilgi — istemci JS'i gerektirmiyor. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-navy-950">
      <div className="mx-auto max-w-[1280px] px-4 py-14 md:px-6 md:py-18 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr] md:gap-12">
          <div>
            <div className="flex items-center gap-3">
              <span className="shrink-0 rounded-[14px] bg-white p-1.5 leading-none">
                <Image src="/logo.png" alt={`${COMPANY.name} logosu`} width={46} height={46} />
              </span>
              <span>
                <span className="block font-heading text-lg font-extrabold tracking-[0.06em] text-fog">
                  KOÇAY
                </span>
                <span className="block text-[10px] font-semibold tracking-[0.18em] text-aqua-300 uppercase">
                  Restorasyon İnşaat
                </span>
              </span>
            </div>
            <p className="mt-5 max-w-[26rem] text-[13px] leading-[1.8] text-fog-muted">
              {COMPANY.legalName} — {COMPANY.city} merkezli mekanik tesisat uygulamaları.{" "}
              {COMPANY.craftSince} yılından bu yana süregelen üç kuşaklık ustalık, güncel mühendislik
              altyapısıyla birlikte çalışıyor.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-[11px] font-bold tracking-[0.18em] text-steel-dark uppercase">Sayfa</h2>
            <nav className="flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[13px] text-fog-muted transition-colors hover:text-aqua-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="mb-4 text-[11px] font-bold tracking-[0.18em] text-steel-dark uppercase">
              Hizmetler
            </h2>
            <nav className="flex flex-col gap-2.5">
              {SERVICES.slice(0, 6).map((service) => (
                <a
                  key={service.id}
                  href="#hizmetler"
                  className="text-[13px] text-fog-muted transition-colors hover:text-aqua-300"
                >
                  {service.title}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-6 md:mt-14 md:flex-row md:items-center">
          <p className="text-xs text-steel-dark">
            © {year} {COMPANY.legalName}. Tüm hakları saklıdır.
          </p>
          <div className="flex flex-wrap gap-5">
            <a href={CONTACT.phoneHref} className="text-xs text-fog-muted hover:text-aqua-300">
              {CONTACT.phoneDisplay}
            </a>
            <a href={`mailto:${CONTACT.email}`} className="text-xs text-fog-muted hover:text-aqua-300">
              {CONTACT.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
