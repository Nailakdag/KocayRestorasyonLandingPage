import About from "@/components/About";
import BackToTop from "@/components/BackToTop";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Journey from "@/components/Journey";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import WhyUs from "@/components/WhyUs";
import { ScrollProgress } from "@/components/motion/ScrollProgress";

/**
 * Sayfa kurgusu. Sıralama bilinçli: önce iddia (Hero), sonra kanıt (Stats,
 * Hakkımızda), sonra kapsam (Hizmetler), sonra sistemin nasıl çalıştığı
 * (Journey — sabitlenen 3B sahne), sonra saha (Projeler), sonra fark (Neden
 * Koçay) ve en sonda eylem (İletişim).
 *
 * Burada `overflow-hidden` YOK: Journey'nin sticky sahnesini kırıyor. Yatay
 * taşma kökte `overflow-x: clip` ile kesiliyor.
 */
export function HomePage() {
  return (
    <main className="bg-ink">
      <ScrollProgress />
      <Header />
      <Hero />
      <Stats />
      <About />
      <Services />
      <Journey />
      <Gallery />
      <WhyUs />
      <Contact />
      <Footer />
      <BackToTop />
    </main>
  );
}
