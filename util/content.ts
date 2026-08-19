/**
 * Bütün metin içeriği burada. Hakkımızda paragrafları kocayrestorasyon.com
 * /hakkimizda sayfasından birebir alındı; hizmet ve süreç başlıkları aynı
 * metnin saydığı iş kalemlerinden türetildi. Uydurma referans/rakam yok.
 */

export const HERO = {
  eyebrow: "İstanbul · Mekanik Tesisat",
  titleLines: ["Doğru mühendislik,", "kaliteli uygulama,", "güvenilir teslim."],
  description:
    "Konut projelerinde temiz su, atık su, yangın, sprinkler, merkezi ısıtma ve yerden ısıtma sistemlerini; sahadaki üç kuşaklık ustalıkla güncel mühendislik altyapısını birleştirerek kuruyoruz.",
  primaryCta: { label: "Proje için teklif al", href: "#iletisim" },
  secondaryCta: { label: "Uygulamalarımızı gör", href: "#projeler" },
};

export const STATS = [
  {
    value: 2000,
    prefix: "",
    suffix: "",
    label: "yılından bu yana saha ustalığı",
    note: "Aile mesleği olarak kesintisiz",
  },
  { value: 3, prefix: "", suffix: " kuşak", label: "aktarılan mekanik tesisat birikimi", note: "Dededen toruna" },
  { value: 200, prefix: "100–", suffix: "", label: "daire ölçeğinde konut projeleri", note: "İnşaat firmalarına anahtar teslim" },
  { value: 6, prefix: "", suffix: "", label: "ana sistemde tek elden uygulama", note: "Su, atık, yangın, ısıtma" },
];

export const ABOUT = {
  eyebrow: "Hakkımızda",
  title: "Köklü bir aile geleneğinin mühendislikle buluştuğu yer",
  paragraphs: [
    "Koçay, mekanik tesisat alanında köklü bir aile geleneğinin devamı olarak kurulmuştur. Resmi kuruluşu 2024 yılına dayansa da, firmamızın sektördeki bilgi birikimi ve tecrübesi 2000 yılından bu yana aktif olarak süregelen bir ustalığa dayanmaktadır. Aile mesleği olarak üç kuşaktır devam eden bu birikim, bugün Koçay'ın çalışma anlayışının temelini oluşturmaktadır.",
    "İstanbul merkezli faaliyet gösteren firmamız; konut projelerinde temiz su tesisatı, pis atık su sistemleri, yangın tesisatı, sprinkler sistemleri, merkezi ısıtma ve yerden ısıtma sistemleri başta olmak üzere mekanik tesisatın birçok alanında hizmet vermektedir. Özellikle 100–200 daire ölçeğindeki konut projelerinde, inşaat firmalarına güvenilir ve sürdürülebilir çözümler sunmaktayız.",
    "Koçay'ın en güçlü tarafı; sahadaki uzun yıllara dayanan ustalık ile mühendislik altyapısını bir araya getirmesidir. Geleneksel ustalık deneyimi, güncel mühendislik yaklaşımıyla birleşerek projelerde hem teknik doğruluk hem de yüksek uygulama kalitesi sağlamaktadır.",
    "Her projeye aynı özenle yaklaşan ekibimiz için temel öncelik; doğru mühendislik, kaliteli uygulama ve güvenilir iş teslimidir. Bu anlayış sayesinde Koçay, çalıştığı projelerde sağlam altyapılar kurmayı ve uzun yıllar sorunsuz çalışacak sistemler oluşturmayı hedeflemektedir.",
  ],
  pillars: [
    { title: "Saha ustalığı", body: "Üç kuşaktır aktarılan uygulama disiplini; detayın nerede sorun çıkardığını bilerek imalat." },
    { title: "Mühendislik altyapısı", body: "Hesap, çap seçimi, basınç ve debi kontrolü; projeye uygun teknik doğruluk." },
    { title: "Sürdürülebilir teslim", body: "Uzun yıllar sorunsuz çalışacak, bakımı kolay ve erişilebilir sistem kurgusu." },
  ],
  images: [
    { src: "/images/mekanik-oda-01.jpg", alt: "Mekanik oda kolektör ve sirkülasyon pompa grubu" },
    { src: "/images/yerden-isitma-03.jpg", alt: "Daire içi yerden ısıtma serpantin uygulaması" },
    { src: "/images/santiye-temel-01.jpg", alt: "Konut projesi temel donatı aşamasında şantiye" },
  ],
};

export type Service = {
  id: string;
  title: string;
  body: string;
  icon: "water" | "waste" | "fire" | "sprinkler" | "boiler" | "floor" | "pump" | "pool";
  image: string;
  imageAlt: string;
  bullets: string[];
};

export const SERVICES: Service[] = [
  {
    id: "temiz-su",
    title: "Temiz Su Tesisatı",
    body: "Kolon şaftından daire içi dağıtıma kadar basınç dengeli, hijyenik temiz su hattı imalatı.",
    icon: "water",
    image: "/images/temiz-su-saft-01.jpg",
    imageAlt: "Kat şaftında temiz su kolon ve dağıtım hattı",
    bullets: ["PPRC / PEX kolon ve dağıtım", "Kat vanaları ve şaft düzeni", "Basınç ve sızdırmazlık testi"],
  },
  {
    id: "atik-su",
    title: "Pis & Atık Su Sistemleri",
    body: "Doğru eğim ve havalandırma ile tıkanmayan, sessiz çalışan atık su ve drenaj hatları.",
    icon: "waste",
    image: "/images/atik-su-01.jpg",
    imageAlt: "Bina şaftında pis su kolon hattı imalatı",
    bullets: ["Kolon ve branşman imalatı", "Havalandırma ve ters koku önlemi", "Yağmur suyu ve drenaj"],
  },
  {
    id: "yangin",
    title: "Yangın Tesisatı",
    body: "Yangın pompa grubu, hidrant ve dolap hatlarıyla yönetmeliğe uygun yangın altyapısı.",
    icon: "fire",
    image: "/images/yangin-pompa-01.jpg",
    imageAlt: "Yangın pompa grubu ve genleşme tankı",
    bullets: ["Yangın pompa dairesi", "Kolon ve hidrant hatları", "Yangın dolabı bağlantıları"],
  },
  {
    id: "sprinkler",
    title: "Sprinkler Sistemleri",
    body: "Otopark ve ortak alanlarda hesaplı yerleşimle tam kapsama sağlayan sprinkler ağı.",
    icon: "sprinkler",
    image: "/images/sprinkler-01.jpg",
    imageAlt: "Kapalı otoparkta sprinkler hattı ve başlıkları",
    bullets: ["Ana hat ve branşman askı sistemi", "Başlık yerleşim planı", "Basınç testi ve devreye alma"],
  },
  {
    id: "merkezi-isitma",
    title: "Merkezi Isıtma",
    body: "Kazan dairesinden daire istasyonuna kadar dengeli, ölçülebilir merkezi ısıtma kurgusu.",
    icon: "boiler",
    image: "/images/merkezi-isitma-01.jpg",
    imageAlt: "Kazan dairesi kolektör, pompa ve denge tankı grubu",
    bullets: ["Kazan dairesi ve kolektör", "Kalorimetre / daire istasyonu", "Hidrolik denge ayarı"],
  },
  {
    id: "yerden-isitma",
    title: "Yerden Isıtma",
    body: "Serpantin aralığı hesaplanmış, ısı kaybına göre bölgelenmiş konforlu yerden ısıtma.",
    icon: "floor",
    image: "/images/yerden-isitma-01.jpg",
    imageAlt: "Daire zemininde yerden ısıtma serpantin serimi",
    bullets: ["Isı kaybına göre devre planı", "Kolektör ve oda bölgelendirme", "Şap öncesi basınç altında test"],
  },
  {
    id: "hidrofor",
    title: "Hidrofor & Basınçlandırma",
    body: "Bina yüksekliğine göre seçilen frekans kontrollü hidrofor ve basınç zonlama.",
    icon: "pump",
    image: "/images/hidrofor-01.jpg",
    imageAlt: "Bina hidrofor grubu ve genleşme tankı",
    bullets: ["Debi / basma yüksekliği seçimi", "Zon ayrımı ve redüktör", "Depo ve emiş hattı"],
  },
  {
    id: "havuz",
    title: "Havuz Mekanik Tesisatı",
    body: "Filtrasyon, dezenfeksiyon ve sirkülasyonun birlikte çalıştığı havuz mekanik odası.",
    icon: "pool",
    image: "/images/havuz-mekanik-01.jpg",
    imageAlt: "Havuz filtrasyon ve sirkülasyon mekanik odası",
    bullets: ["Kum filtre ve sirkülasyon", "Denge deposu bağlantıları", "Dozaj ve otomasyon hattı"],
  },
];

/** Suyun / ısının bina içindeki yolculuğu — scroll ile ilerleyen sahne. */
export const JOURNEY = {
  eyebrow: "Sistem Akışı",
  title: "Bir damla suyun bina içindeki yolculuğu",
  description:
    "Mekanik tesisat, tek tek parçalar değil uçtan uca çalışan bir bütündür. Sayfayı kaydırdıkça hattın nasıl kurulduğunu izleyin.",
  steps: [
    {
      id: "sehir-suyu",
      index: "01",
      title: "Şebeke girişi & depo",
      body: "Şehir suyu sayaç ve emniyet grubundan geçip yeraltı deposuna alınır; kesintide binayı taşıyacak hacim burada tutulur.",
      tag: "Giriş",
    },
    {
      id: "hidrofor",
      index: "02",
      title: "Hidrofor & basınçlandırma",
      body: "Frekans kontrollü hidrofor, en üst kattaki musluğun bile aynı basınçta akmasını sağlar. Zon ayrımı ile alt katlar korunur.",
      tag: "Basınç",
    },
    {
      id: "kolon",
      index: "03",
      title: "Kolon ve şaft dağıtımı",
      body: "Kolonlar şaft içinde askı ve sabitleme düzeniyle yükselir; her katta vana ile ayrılabilen branşmanlar bırakılır.",
      tag: "Dağıtım",
    },
    {
      id: "daire",
      index: "04",
      title: "Daire içi tesisat",
      body: "Manifolddan çıkan hatlar banyo, mutfak ve ıslak hacimlere ulaşır; gömme rezervuar ve batarya çıkışları hazırlanır.",
      tag: "Daire",
    },
    {
      id: "isitma",
      index: "05",
      title: "Isıtma devresi",
      body: "Kazan dairesi kolektörü ile daire istasyonu arasındaki devre dengelenir; yerden ısıtma serpantinleri bölge bölge ayarlanır.",
      tag: "Konfor",
    },
    {
      id: "test",
      index: "06",
      title: "Test, devreye alma & teslim",
      body: "Basınç testi, debi ölçümü, yangın pompası fonksiyon testi ve as-built teslim. Sistem yıllarca sorunsuz çalışmak üzere bırakılır.",
      tag: "Teslim",
    },
  ],
};

export type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  category: string;
  span?: boolean;
};

export const GALLERY_CATEGORIES = [
  "Tümü",
  "Isıtma",
  "Temiz & Atık Su",
  "Yangın",
  "Mekanik Oda",
  "Şantiye",
] as const;

export const GALLERY: GalleryItem[] = [
  { src: "/images/yerden-isitma-01.jpg", alt: "Geniş salonda yerden ısıtma serpantin serimi", title: "Yerden ısıtma serpantin serimi", category: "Isıtma", span: true },
  { src: "/images/mekanik-oda-01.jpg", alt: "Mekanik oda kolektör ve pompa grubu", title: "Kolektör ve sirkülasyon grubu", category: "Mekanik Oda" },
  { src: "/images/yangin-pompa-01.jpg", alt: "Kırmızı yangın pompa grubu", title: "Yangın pompa dairesi", category: "Yangın" },
  { src: "/images/yerden-isitma-04.jpg", alt: "Şap öncesi yerden ısıtma hattı", title: "Şap öncesi son kontrol", category: "Isıtma" },
  { src: "/images/kalorimetre-01.jpg", alt: "Daire istasyonu ve kalorimetre panosu", title: "Kalorimetre / daire istasyonu", category: "Isıtma", span: true },
  { src: "/images/temiz-su-saft-01.jpg", alt: "Kat şaftında temiz su kolonları", title: "Kat şaft dağıtımı", category: "Temiz & Atık Su" },
  { src: "/images/sprinkler-01.jpg", alt: "Otoparkta sprinkler hattı", title: "Otopark sprinkler hattı", category: "Yangın" },
  { src: "/images/hidrofor-01.jpg", alt: "Hidrofor grubu ve genleşme tankı", title: "Hidrofor grubu", category: "Mekanik Oda" },
  { src: "/images/banyo-tesisat-01.jpg", alt: "Gömme rezervuar ve banyo tesisat kabası", title: "Gömme rezervuar kabası", category: "Temiz & Atık Su" },
  { src: "/images/kolektor-01.jpg", alt: "Isıtma kolektörü ve pompa hattı", title: "Isıtma kolektörü", category: "Mekanik Oda", span: true },
  { src: "/images/havuz-mekanik-01.jpg", alt: "Havuz filtrasyon odası", title: "Havuz mekanik odası", category: "Mekanik Oda" },
  { src: "/images/yangin-hatti-01.jpg", alt: "Otoparkta yangın ana hattı", title: "Yangın ana hattı", category: "Yangın" },
  { src: "/images/yerden-isitma-05.jpg", alt: "Daire içi yerden ısıtma devreleri", title: "Daire içi devreler", category: "Isıtma" },
  { src: "/images/atik-su-01.jpg", alt: "Pis su kolon hattı", title: "Pis su kolonu", category: "Temiz & Atık Su" },
  { src: "/images/santiye-temel-01.jpg", alt: "Konut projesi temel donatı aşaması", title: "Temel aşaması altyapı", category: "Şantiye", span: true },
  { src: "/images/mekanik-oda-02.jpg", alt: "Mekanik oda genel görünüm", title: "Mekanik oda genel görünüm", category: "Mekanik Oda" },
  { src: "/images/banyo-tesisat-02.jpg", alt: "Islak hacim tesisat kabası", title: "Islak hacim kabası", category: "Temiz & Atık Su" },
  { src: "/images/yangin-pompa-02.jpg", alt: "Yangın pompa grubu ve kollektör", title: "Pompa grubu detay", category: "Yangın" },
  { src: "/images/yerden-isitma-02.jpg", alt: "Serpantin aralık detayı", title: "Serpantin aralık detayı", category: "Isıtma" },
  { src: "/images/yerden-isitma-03.jpg", alt: "Oda bazlı yerden ısıtma bölgelendirme", title: "Oda bazlı bölgelendirme", category: "Isıtma" },
  { src: "/images/merkezi-isitma-01.jpg", alt: "Kazan dairesi ve denge tankı", title: "Kazan dairesi", category: "Mekanik Oda" },
];

export const WHY_US = {
  eyebrow: "Neden Koçay",
  title: "İnşaat firmalarının tekrar çağırdığı iş disiplini",
  items: [
    {
      no: "01",
      title: "Tek muhatap, tek sorumluluk",
      body: "Temiz sudan yangına kadar mekanik tesisatın tamamı tek ekipte. Koordinasyon boşluğundan doğan gecikme ve sorumluluk tartışması olmuyor.",
    },
    {
      no: "02",
      title: "Programa uyan imalat",
      body: "Kaba imalat, şap ve ince iş takvimine göre planlanır; diğer taşeronların önünü tıkamayan bir sıralama ile çalışırız.",
    },
    {
      no: "03",
      title: "Kapatmadan önce test",
      body: "Her hat, kapatılmadan önce basınç altında bekletilir ve test edilir. Duvar veya şap sonrası sürprize yer bırakmıyoruz.",
    },
    {
      no: "04",
      title: "Bakımı düşünülmüş kurgu",
      body: "Vana, süzgeç ve kolektörler erişilebilir bırakılır; yıllar sonra müdahale gerektiğinde sistem sökülmek zorunda kalmaz.",
    },
  ],
};

export const CONTACT_SECTION = {
  eyebrow: "İletişim",
  title: "Projenizin mekanik tesisatını konuşalım",
  description:
    "Mimari ve mekanik projeniz elinizdeyse metrekare, daire sayısı ve teslim takvimini paylaşın; kapsamı netleştirip fiyatlandırma için geri dönüş yapalım.",
  formNote:
    "Form gönderildiğinde bilgiler e-posta uygulamanızda hazır bir mesaja dönüştürülür — sunucuya veri kaydedilmez.",
  fields: {
    name: "Ad Soyad",
    company: "Firma",
    phone: "Telefon",
    email: "E-posta",
    projectType: "Proje tipi",
    message: "Proje detayı",
  },
  projectTypes: [
    "Konut projesi (100–200 daire)",
    "Konut projesi (100 daire altı)",
    "Villa / müstakil yapı",
    "Ticari / ofis yapısı",
    "Tadilat / yenileme",
    "Diğer",
  ],
  submit: "Talebi gönder",
};
