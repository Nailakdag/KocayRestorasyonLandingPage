/**
 * Single source of truth for identity, canonical origin and contact channels.
 *
 * NOT: telefon / e-posta / adres alanları şu an PLACEHOLDER. Mevcut
 * kocayrestorasyon.com sitesinde iletişim sayfası boş olduğu için gerçek
 * bilgiler alınamadı — doğru değerler geldiğinde SADECE bu dosya güncellenir,
 * tüm bileşenler (Header, Contact, Footer, JSON-LD) buradan besleniyor.
 */
export const SITE_URL = "https://www.kocayrestorasyon.com";

export const COMPANY = {
  shortName: "KOÇAY",
  name: "Koçay Restorasyon",
  legalName: "Koçay Restorasyon İnşaat San. Tic. Ltd. Şti.",
  tagline: "Mekanik Tesisat Uygulamaları",
  claim: "Üç kuşaklık ustalık, güncel mühendislik.",
  foundedLegal: "2024",
  craftSince: "2000",
  city: "İstanbul",
} as const;

export const CONTACT = {
  // TODO: gerçek numarayla değiştir
  phoneDisplay: "+90 (5XX) XXX XX XX",
  phoneHref: "tel:+905XXXXXXXXX",
  whatsappHref: "https://wa.me/905XXXXXXXXX",
  // TODO: gerçek e-posta ile değiştir
  email: "info@kocayrestorasyon.com",
  addressLine: "İstanbul, Türkiye",
  addressDetail: "Merkez ofis adresi eklenecek",
  workingHours: "Pazartesi – Cumartesi · 08:30 – 18:30",
} as const;

export const NAV_LINKS = [
  { label: "Hakkımızda", href: "#hakkimizda" },
  { label: "Hizmetlerimiz", href: "#hizmetler" },
  { label: "Sistem Akışı", href: "#surec" },
  { label: "Projelerimiz", href: "#projeler" },
  { label: "İletişim", href: "#iletisim" },
] as const;
