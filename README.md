# Koçay Restorasyon İnşaat — Landing Page

İstanbul merkezli mekanik tesisat firması için tek sayfalık tanıtım sitesi.
Next.js 16 (App Router) + Tailwind CSS 4 + framer-motion. Tamamen statik
(SSG) üretiliyor; sunucu tarafı iş mantığı yok.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # statik üretim
npm start       # üretim sunucusu
npm run lint
```

## Mimari

Yapı BabyWallieLandingPage'den alındı; UI katmanı Chakra yerine Tailwind.

```
app/
  layout.tsx        # metadata, viewport, next/font (Montserrat + Inter + JetBrains Mono)
  page.tsx          # JSON-LD + HomePage
  globals.css       # @theme jetonları, base ve component katmanı
  icon.png          # favicon (64px) — ham logo favicon olarak 95 KB ekliyordu
  apple-icon.png    # 180px
  robots.ts / sitemap.ts / not-found.tsx
pages-lib/
  HomePage.tsx      # bölüm sıralaması (server component)
components/
  Header · Hero · Stats · About · Services · Journey · Gallery · WhyUs · Contact · Footer
  motion/           # Reveal · WordReveal · Parallax · TiltCard · Counter · ScrollProgress
  svg/              # PipeScene · geometry · ServiceIcon · GearRing
util/
  siteConfig.ts     # kimlik + iletişim kanalları (TEK kaynak)
  content.ts        # bütün metin içeriği
  jsonLd.ts · motion.ts · cn.ts · useMediaQuery.ts
public/images/      # sahadan 21 fotoğraf, 1600px / q55
```

### Renk ve tipografi

Palet doğrudan logodan türetildi ve `app/globals.css` içindeki `@theme`
bloğunda tanımlı:

| Jeton | Kaynak |
|---|---|
| `ink`, `navy-500…950` | çatı ve gökdelen silueti |
| `aqua-100…500` | logonun açık mavi halkası |
| `wine-300…700` | bordo dişli çark |
| `steel`, `fog` | nötr metin ve çizgiler |

İsimler Tailwind'in varsayılan paletiyle bilinçli olarak çakışmıyor
(`sky` yerine `aqua`), böylece "bu bizim mi?" belirsizliği doğmuyor.

Başlıklar Montserrat (logodaki geometrik dizgiye en yakın karşılık), gövde
Inter, teknik rakamlar JetBrains Mono. Üçü de `next/font` ile self-host.

## Sistem Akışı bölümü (`components/Journey.tsx`)

Sayfanın omurgası. 420vh yüksekliğinde bir alan boyunca sabit kalan bir sahne;
scroll ilerlemesi tek bir motion value'ya bağlanıp üç işi birlikte yürütüyor:

1. `PipeScene` içindeki boru `pathLength` ile çiziliyor,
2. `getPointAtLength` ile damla borunun içinde yürüyor,
3. kamera (CSS transform) damlayı takip ediyor — yakınlaşma, kaydırma ve hafif
   3B eğim. Sonda geri çekilip bütün sistemi gösteriyor.

Geometri elle yazılmadı: `components/svg/geometry.ts` ortogonal bir nokta
listesini yuvarlatılmış dirseklerle path'e çeviriyor (`roundedPolyline`).
Duraklar `at` (güzergâh oranı) ile tanımlı; metin panosu, sağ ray ve SVG
etiketleri aynı orandan besleniyor, bu yüzden hiç kaymıyorlar.

**Dikkat:** Bu bölümün üstündeki hiçbir öğede `overflow: hidden` olmamalı —
kaydırma bağlamı açtığı için sticky sahne viewport'a değil o öğeye yapışır.
Yatay taşma kökte `overflow-x: clip` ile kesiliyor (`globals.css`).

## Bilinen tuzaklar (tekrar düşmemek için)

- **Sıfır alanlı bbox + gradient:** `objectBoundingBox` birimli bir
  `linearGradient`, yatay/dikey çizgide (bbox yüksekliği 0) hiç boyanmaz.
  Hizmet ikonlarının düz çizgileri ve kat döşemeleri bu yüzden görünmüyordu;
  ikisi de `gradientUnits="userSpaceOnUse"` kullanıyor.
- **Reveal ve stagger:** Kart ızgaralarında üst konteynerden variant devretmek
  yerine her `Reveal` kendi viewport tetiğini kuruyor, sıra `delay`'den geliyor.
  Araya giren sarmalayıcılarla devretme çocukları "hidden"da bırakıyordu.
- **Hareket tercihi:** Bütün scroll efektleri dekoratif. `prefers-reduced-motion`
  açıkken kamera, paralaks, tilt ve çizim animasyonları kapanıyor.

## Performans

Tamamen statik; ilk boyama yerelde ~130 ms. Üretim yükü (gzip, 1440px):

| | Boyut |
|---|---|
| HTML | 24 KB |
| JS | 222 KB (React 19 + Next 16 istemci çalışma zamanı ağırlıklı) |
| CSS | 10 KB |
| Font | 253 KB (5 dosya, `display: swap` — render'ı bloklamıyor) |
| Görsel | 458 KB (hero + ilk ekran, AVIF/WebP) |

Dekoratif arka planlar (hero, Neden Koçay, hizmet kartı hover'ı) `quality={40}`
ile servis ediliyor; izin verilen kalite değerleri `next.config.ts` içinde.

## Yapılacak: gerçek iletişim bilgileri

`util/siteConfig.ts` içindeki `CONTACT` alanları **placeholder**. Mevcut
kocayrestorasyon.com'da iletişim sayfası boş olduğu için gerçek değerler
alınamadı. Doğru bilgiler geldiğinde yalnızca bu dosya güncellenir — Header,
İletişim, Footer ve JSON-LD hepsi buradan besleniyor:

```ts
phoneDisplay, phoneHref, whatsappHref, email, addressLine, addressDetail
```

Ayrıca `SITE_URL` yayına alınacak alan adına göre ayarlanmalı (canonical,
sitemap, robots ve JSON-LD bu değeri kullanıyor).

## İçerik notları

- Hakkımızda metni kocayrestorasyon.com/hakkimizda sayfasından birebir alındı.
- Hizmet, süreç ve galeri başlıkları aynı metnin saydığı iş kalemlerinden ve
  fotoğrafların içeriğinden türetildi.
- Uydurma referans, müşteri yorumu veya rakam yok. "Referanslarımız" bölümü
  gerçek firma isimleri gelene kadar açılmadı; yerine ölçülebilir farkı anlatan
  "Neden Koçay" bölümü var.
- İletişim formunun sunucusu yok: alanlar derli toplu bir e-posta gövdesine
  çevrilip kullanıcının posta uygulamasında açılıyor (`Contact.tsx` → `onSubmit`).
  Sunucu tarafı istenirse yalnızca o fonksiyon bir API çağrısıyla değişir.
