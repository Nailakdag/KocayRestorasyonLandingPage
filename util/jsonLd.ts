import { SERVICES } from "@/util/content";
import { COMPANY, CONTACT, SITE_URL } from "@/util/siteConfig";

/**
 * Arama sonuçları için yapılandırılmış veri. Sadece doğruladığımız bilgiler
 * yazılıyor — uydurma puan/yorum sayısı yok (manuel işlem riski).
 */
export function buildJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "GeneralContractor"],
        "@id": `${SITE_URL}/#organization`,
        name: COMPANY.name,
        legalName: COMPANY.legalName,
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        image: `${SITE_URL}/images/mekanik-oda-01.jpg`,
        description:
          "İstanbul merkezli mekanik tesisat firması. Konut projelerinde temiz su, pis atık su, yangın, sprinkler, merkezi ısıtma ve yerden ısıtma sistemleri uygulaması.",
        foundingDate: COMPANY.foundedLegal,
        slogan: COMPANY.claim,
        telephone: CONTACT.phoneDisplay,
        email: CONTACT.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: COMPANY.city,
          addressCountry: "TR",
        },
        areaServed: { "@type": "City", name: "İstanbul" },
        knowsAbout: SERVICES.map((service) => service.title),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: COMPANY.legalName,
        inLanguage: "tr-TR",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      ...SERVICES.map((service) => ({
        "@type": "Service",
        "@id": `${SITE_URL}/#${service.id}`,
        name: service.title,
        description: service.body,
        serviceType: service.title,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "City", name: "İstanbul" },
      })),
    ],
  };
}
