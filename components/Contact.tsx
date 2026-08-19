"use client";

import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { FiArrowUpRight, FiClock, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { GearRing } from "@/components/svg/GearRing";
import { CONTACT_SECTION } from "@/util/content";
import { CONTACT } from "@/util/siteConfig";

/**
 * İletişim. Backend yok: form gönderildiğinde alanlar derli toplu bir e-posta
 * gövdesine çevrilip kullanıcının posta uygulamasında açılıyor. Böylece hiçbir
 * veri üçüncü bir servise gitmiyor; sunucu tarafı gerektiğinde `onSubmit`
 * içindeki mailto kurgusu bir API çağrısıyla değiştirilebilir.
 */
export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();

    const body = [
      `Ad Soyad: ${get("name")}`,
      `Firma: ${get("company") || "-"}`,
      `Telefon: ${get("phone")}`,
      `E-posta: ${get("email") || "-"}`,
      `Proje tipi: ${get("projectType")}`,
      "",
      "Proje detayı:",
      get("message"),
    ].join("\n");

    const subject = `Teklif talebi — ${get("name")}${get("company") ? ` / ${get("company")}` : ""}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const channels = [
    { icon: FiPhone, label: "Telefon", value: CONTACT.phoneDisplay, href: CONTACT.phoneHref },
    { icon: FiMail, label: "E-posta", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: FiMapPin, label: "Konum", value: CONTACT.addressLine, href: undefined },
    { icon: FiClock, label: "Çalışma saatleri", value: CONTACT.workingHours, href: undefined },
  ];

  return (
    <section id="iletisim" className="relative overflow-hidden bg-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[140px] -bottom-[160px] opacity-[0.14]"
      >
        <GearRing size={440} spin={180} />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-4 py-20 md:px-6 md:py-28 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow={CONTACT_SECTION.eyebrow}
              title={CONTACT_SECTION.title}
              description={CONTACT_SECTION.description}
              className="max-w-[30rem]"
            />

            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              {channels.map((channel, index) => {
                const Icon = channel.icon;
                const inner = (
                  <>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-aqua-400/12 text-aqua-300">
                      <Icon className="size-[17px]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-bold tracking-[0.16em] text-steel-dark uppercase">
                        {channel.label}
                      </span>
                      <span className="mt-1 block text-[13px] font-semibold break-words text-fog md:text-sm">
                        {channel.value}
                      </span>
                    </span>
                  </>
                );
                const base =
                  "flex h-full items-start gap-3 rounded-2xl border border-hairline bg-raised p-4 transition-[border-color,transform] duration-200";

                return (
                  <Reveal
                    key={channel.label}
                    from="y"
                    distance={20}
                    delay={index * 0.06}
                    className="h-full"
                  >
                    {channel.href ? (
                      <a
                        href={channel.href}
                        className={`${base} hover:-translate-y-[3px] hover:border-aqua-400`}
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className={base}>{inner}</div>
                    )}
                  </Reveal>
                );
              })}
            </div>

            <Reveal from="y" distance={20} delay={0.24} className="mt-4">
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-2xl bg-linear-to-r from-wine-700 to-wine-600 px-5 py-4 transition-[transform,box-shadow] duration-200 hover:-translate-y-[3px] hover:shadow-[0_20px_46px_-20px_rgba(155,43,60,1)]"
              >
                <span>
                  <span className="block font-heading text-[15px] font-extrabold text-white">
                    {"WhatsApp'tan yazın"}
                  </span>
                  <span className="mt-0.5 block text-xs text-white/75">
                    Proje dosyanızı doğrudan iletebilirsiniz
                  </span>
                </span>
                <FiArrowUpRight className="size-5 text-white" />
              </a>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal from="rotateX" angle={12} distance={38}>
            <form
              onSubmit={onSubmit}
              className="rounded-card border border-hairline bg-navy-800/60 p-5 shadow-card backdrop-blur-[16px] md:p-8"
            >
              <h3 className="mb-1 font-heading text-lg font-extrabold text-fog md:text-xl">
                Teklif formu
              </h3>
              <p className="mb-6 text-[13px] text-fog-muted">{CONTACT_SECTION.formNote}</p>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={CONTACT_SECTION.fields.name} required>
                  <input name="name" required placeholder="Adınız ve soyadınız" className="field" />
                </Field>
                <Field label={CONTACT_SECTION.fields.company}>
                  <input name="company" placeholder="Firma adı (varsa)" className="field" />
                </Field>
                <Field label={CONTACT_SECTION.fields.phone} required>
                  <input name="phone" type="tel" required placeholder="05XX XXX XX XX" className="field" />
                </Field>
                <Field label={CONTACT_SECTION.fields.email}>
                  <input name="email" type="email" placeholder="ornek@firma.com" className="field" />
                </Field>
              </div>

              <div className="mt-4">
                <Field label={CONTACT_SECTION.fields.projectType} required>
                  <select
                    name="projectType"
                    required
                    defaultValue={CONTACT_SECTION.projectTypes[0]}
                    className="field field-select"
                  >
                    {CONTACT_SECTION.projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className="mt-4">
                <Field label={CONTACT_SECTION.fields.message} required>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Daire sayısı, metrekare, hangi sistemler, teslim takvimi..."
                    className="field min-h-[120px] resize-y"
                  />
                </Field>
              </div>

              <button
                type="submit"
                className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-linear-to-r from-aqua-500 to-aqua-400 py-4 text-[15px] font-extrabold text-[#062033] shadow-[0_18px_44px_-20px_rgba(47,168,224,0.9)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_26px_56px_-20px_rgba(47,168,224,1)]"
              >
                {CONTACT_SECTION.submit}
                <FiArrowUpRight className="size-[18px]" />
              </button>

              {sent ? (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 rounded-xl border border-hairline-strong bg-aqua-400/10 px-4 py-3 text-[13px] text-aqua-300"
                >
                  E-posta uygulamanız hazır mesajla açıldı. Açılmadıysa doğrudan{" "}
                  <a href={`mailto:${CONTACT.email}`} className="underline">
                    {CONTACT.email}
                  </a>{" "}
                  adresine yazabilirsiniz.
                </motion.p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[11px] font-bold tracking-[0.12em] text-steel uppercase">
        {label}
        {required ? <span className="text-wine-300"> *</span> : null}
      </span>
      {children}
    </label>
  );
}
