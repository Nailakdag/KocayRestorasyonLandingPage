import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Montserrat } from "next/font/google";
import { COMPANY, SITE_URL } from "@/util/siteConfig";
import "./globals.css";

/**
 * Başlıklar Montserrat — logodaki geometrik büyük harf dizgisine en yakın
 * karşılık. Gövde Inter, teknik rakamlar JetBrains Mono. Üçü de next/font ile
 * self-host ediliyor, harici istek yok.
 *
 * Ağırlıklar ve alt kümeler ölçülerek kısıldı: her fazla ağırlık × alt küme
 * ilk yüke ~35 KB ekliyor. Montserrat yalnızca 700/800'de kullanılıyor,
 * mono'da ise sadece rakam var — bu yüzden latin-ext'e ihtiyacı yok.
 * (Türkçe ğ/ş/ı/İ latin-ext'te; başlık ve gövdede zorunlu.)
 */
const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${COMPANY.legalName} | Mekanik Tesisat Uygulamaları`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    "Koçay Restorasyon İnşaat San. Tic. Ltd. Şti. — İstanbul merkezli mekanik tesisat firması. Konut projelerinde temiz su, pis atık su, yangın, sprinkler, merkezi ısıtma ve yerden ısıtma sistemleri. 2000'den bu yana üç kuşaklık ustalık.",
  keywords: [
    "mekanik tesisat",
    "İstanbul mekanik tesisat firması",
    "temiz su tesisatı",
    "pis su tesisatı",
    "yangın tesisatı",
    "sprinkler sistemi",
    "merkezi ısıtma",
    "yerden ısıtma",
    "hidrofor",
    "konut projesi tesisat",
    "Koçay Restorasyon",
  ],
  applicationName: COMPANY.legalName,
  authors: [{ name: COMPANY.legalName, url: SITE_URL }],
  creator: COMPANY.legalName,
  publisher: COMPANY.legalName,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: COMPANY.legalName,
    title: `${COMPANY.legalName} | Mekanik Tesisat Uygulamaları`,
    description:
      "İstanbul merkezli mekanik tesisat: temiz su, atık su, yangın, sprinkler, merkezi ısıtma ve yerden ısıtma sistemleri. 100–200 daire ölçeğinde konut projeleri.",
    images: [{ url: "/images/mekanik-oda-01.jpg", width: 1200, height: 900, alt: COMPANY.legalName }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.legalName}`,
    description: "İstanbul merkezli mekanik tesisat uygulamaları — 2000'den bu yana üç kuşaklık ustalık.",
    images: ["/images/mekanik-oda-01.jpg"],
  },
  // Favicon'lar app/icon.png ve app/apple-icon.png dosyalarından otomatik
  // üretiliyor; ham logo.png'yi favicon olarak vermek ilk yüke 95 KB ekliyordu.
};

export const viewport: Viewport = {
  themeColor: "#061523",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${montserrat.variable} ${inter.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
