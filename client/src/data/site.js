// Stüdyo içeriği: hizmetler, süreç, SSS, yorumlar, teknolojiler.
// Kişisel bilgiler ve proje listesi ./profile.js içinde tutulur.

export const brand = {
  name: 'Recep Öztürk',
  studio: 'rö/stüdyo',
  short: 'rö',
  descriptor: 'Tasarım & Yazılım Stüdyosu',
};

export const services = [
  {
    slug: 'web-tasarim', path: '/web-tasarim', no: '01', name: 'Web Tasarım', color: 'var(--tomato)', ink: '#fff',
    line: 'Hatırlanan, hızlı ve yönetilebilir kurumsal siteler.',
    tags: ['Arayüz', 'Responsive', 'Yönetim paneli', 'SEO temeli'],
    seo: { title: 'Web Tasarım | rö/stüdyo — Recep Öztürk', description: 'Şablonsuz, markaya özel, hızlı ve yönetilebilir kurumsal web sitesi tasarımı. Canlı site kurucuyla tasarım dilinizi şimdi deneyin.' },
  },
  {
    slug: 'ozel-yazilim', path: '/ozel-yazilim', no: '02', name: 'Özel Yazılım', color: 'var(--cobalt)', ink: '#fff',
    line: 'Excel tablolarını emekliye ayıran paneller ve iş akışları.',
    tags: ['Yönetim paneli', 'API', 'Veritabanı', 'Otomasyon'],
    seo: { title: 'Özel Yazılım Geliştirme | rö/stüdyo — Recep Öztürk', description: 'İşletmenize özel yönetim panelleri, teklif, stok ve randevu sistemleri. Çalışan bir panel örneğini sayfada deneyin.' },
  },
  {
    slug: 'e-ticaret', path: '/e-ticaret', no: '03', name: 'E-Ticaret Çözümleri', color: 'var(--sun)', ink: 'var(--ink)',
    line: 'Ürünü vitrine değil, sepete taşıyan mağazalar.',
    tags: ['Ürün deneyimi', 'Ödeme', 'Kargo', 'Kampanya'],
    seo: { title: 'E-Ticaret Çözümleri | rö/stüdyo — Recep Öztürk', description: 'Ürün kişiselleştirme, akıcı sepet ve ödeme akışıyla satış odaklı e-ticaret siteleri. Etkileşimli ürün deneyimini sayfada deneyin.' },
  },
  {
    slug: 'mobil-uygulama', path: '/mobil-uygulama', no: '04', name: 'Mobil Uygulama', color: 'var(--mint)', ink: 'var(--ink)',
    line: 'Başparmakla düşünülmüş, cepte yaşayan ürünler.',
    tags: ['iOS / SwiftUI', 'PWA', 'Prototip', 'Bildirim'],
    seo: { title: 'Mobil Uygulama Geliştirme | rö/stüdyo — Recep Öztürk', description: 'SwiftUI ve PWA ile mobil uygulama prototipleme ve geliştirme. Çalışan bir uygulama prototipini tarayıcıda deneyin.' },
  },
  {
    slug: 'dijital-pazarlama', path: '/dijital-pazarlama', no: '05', name: 'Dijital Pazarlama', color: 'var(--blush)', ink: 'var(--ink)',
    line: 'Bulunmak, tıklanmak, hatırlanmak — ölçülebilir şekilde.',
    tags: ['Teknik SEO', 'Google Ads', 'Analitik', 'İçerik'],
    seo: { title: 'Dijital Pazarlama & SEO | rö/stüdyo — Recep Öztürk', description: 'Teknik SEO, arama sonucu optimizasyonu ve reklam bütçesi planlama. Canlı SERP önizleme ve kampanya hesaplayıcısını kullanın.' },
  },
];

export const process = [
  { no: '01', name: 'Keşif', time: '2–4 gün', text: 'Markanızı, rakiplerinizi ve ziyaretçinizin gerçekte ne aradığını dinliyoruz. Çıktı: tek sayfalık net bir yol haritası.', out: 'Yol haritası' },
  { no: '02', name: 'Kurgu', time: '3–5 gün', text: 'Sayfa mimarisi, içerik hiyerarşisi ve kullanıcı akışları. Renkten önce mantık kurulur.', out: 'Site haritası + akışlar' },
  { no: '03', name: 'Tasarım', time: '1–2 hafta', text: 'Tipografi, renk ve hareket dili markaya göre sıfırdan çizilir. Hazır tema yok, revizyon turu var.', out: 'Görsel dil + ekranlar' },
  { no: '04', name: 'Kod', time: '1–3 hafta', text: 'Temiz, hızlı ve yönetilebilir altyapı. Mobil, SEO ve erişilebilirlik bu aşamada eklenmez — baştan içindedir.', out: 'Çalışan site + panel' },
  { no: '05', name: 'Yayın & Bakım', time: 'Sürekli', text: 'Alan adı, SSL, yedekleme ve canlıya alma. Yayından sonra da ölçer, düzeltir, büyütürüz.', out: 'Canlı ürün + destek' },
];

export const faqs = [
  { q: 'Bir kurumsal web sitesi ne kadar sürede hazır olur?', a: 'Kapsama göre değişmekle birlikte tipik bir kurumsal site 3–6 hafta, e-ticaret ve özel yazılım projeleri 6–10 hafta sürer. Keşif aşamasının sonunda size gün gün bir takvim veriyoruz.' },
  { q: 'Hazır tema kullanıyor musunuz?', a: 'Hayır. Her proje markanın ihtiyacına göre sıfırdan tasarlanır ve kodlanır. Bu, hem daha hızlı açılan sayfalar hem de rakiplerinizden ayrışan bir görünüm demektir.' },
  { q: 'Siteyi sonradan kendim güncelleyebilir miyim?', a: 'Evet. Projelerin çoğuna içerik, ürün, galeri ve form yönetimi yapabileceğiniz bir yönetim paneli dahildir. Küçük güncellemeler için kimseye bağımlı kalmazsınız.' },
  { q: 'Fiyatlandırma nasıl yapılıyor?', a: 'Sayfa sayısı, özel geliştirme ihtiyacı ve entegrasyonlara göre proje bazlı teklif veriyoruz. Keşif görüşmesi ücretsizdir; kapsam netleşmeden rakam söylemiyoruz.' },
  { q: 'Hosting, alan adı ve SSL işlerini siz mi hallediyorsunuz?', a: 'İsterseniz tamamını üstleniyoruz: alan adı, sunucu, SSL sertifikası, kurumsal e-posta ve düzenli yedekleme. Mevcut altyapınız varsa onun üzerinde de çalışabiliriz.' },
  { q: 'SEO hizmeti siteye dahil mi?', a: 'Teknik SEO temeli (semantik yapı, meta yönetimi, hız, site haritası) her projede standarttır. Anahtar kelime stratejisi ve içerik çalışması ayrı bir dijital pazarlama hizmeti olarak sunulur.' },
  { q: 'Yayından sonra destek veriyor musunuz?', a: 'Veriyoruz. Hata düzeltme, içerik güncellemesi, yeni bölüm ekleme ve performans iyileştirmeleri için yayın sonrası bakım paketlerimiz var.' },
];

// ÖNEMLİ: Aşağıdaki yorumlar ÖRNEK içeriktir (placeholder: true).
// Gerçek müşteri yorumlarıyla değiştirin ve placeholder alanını false yapın.
// placeholder: true olan yorumlar yalnızca geliştirme modunda (npm run dev) görünür,
// canlı build'de gösterilmez — gerçek olmayan yorum yayınlanmasın diye.
export const testimonials = [
  { placeholder: true, quote: 'Bize bir web sitesi değil, satış ekibimize yeni bir arkadaş teslim ettiler. Teklif formundan gelen talep sayısı ilk aydan belli oldu.', name: 'Müşteri adı', role: 'Genel Müdür', company: 'Sanayi firması' },
  { placeholder: true, quote: 'Panelden ürün eklemek artık beş dakika sürüyor. Eskiden her değişiklik için hafta bekliyorduk.', name: 'Müşteri adı', role: 'Pazarlama Sorumlusu', company: 'Gıda markası' },
  { placeholder: true, quote: 'Toplantıda konuştuğumuz fikri ertesi gün çalışan bir prototip olarak görmek bizi ikna etti.', name: 'Müşteri adı', role: 'Kurucu', company: 'Turizm işletmesi' },
];

export const tools = [
  { name: 'HTML5', group: 'Arayüz' }, { name: 'CSS / Sass', group: 'Arayüz' }, { name: 'JavaScript', group: 'Arayüz' }, { name: 'React', group: 'Arayüz' },
  { name: 'Responsive UI', group: 'Arayüz' }, { name: 'Framer Motion', group: 'Arayüz' },
  { name: 'Classic ASP', group: 'Sunucu' }, { name: 'Node.js', group: 'Sunucu' }, { name: 'C#', group: 'Sunucu' }, { name: 'Python', group: 'Sunucu' }, { name: 'REST API', group: 'Sunucu' },
  { name: 'MySQL', group: 'Veri' }, { name: 'SQL Server', group: 'Veri' }, { name: 'TensorFlow', group: 'Veri' },
  { name: 'Swift / SwiftUI', group: 'Mobil' }, { name: 'PWA', group: 'Mobil' },
  { name: 'Photoshop', group: 'Tasarım' }, { name: 'Inkscape', group: 'Tasarım' }, { name: 'Figma', group: 'Tasarım' },
  { name: 'Teknik SEO', group: 'Büyüme' }, { name: 'Google Analytics', group: 'Büyüme' }, { name: 'Git / CI', group: 'Büyüme' },
];

export const pageSeo = {
  '/': { title: 'rö/stüdyo — Recep Öztürk | Web Tasarım, Yazılım ve E-Ticaret', description: 'Düzce merkezli tasarım ve yazılım stüdyosu. 240+ canlı kurumsal proje; web tasarım, özel yazılım, e-ticaret, mobil uygulama ve dijital pazarlama.' },
  '/hakkimizda': { title: 'Hakkımızda | rö/stüdyo — Recep Öztürk', description: 'Ajans disipliniyle yetişmiş, tasarımı ve kodu aynı masada çözen bir stüdyo. Hikâyemiz, yaklaşımımız ve yetkinliklerimiz.' },
  '/projeler': { title: 'Projeler | rö/stüdyo — Recep Öztürk', description: 'Sanayiden yeme-içmeye, belediyelerden otellere 240+ canlı web projesi. Sektöre göre filtreleyin, hikâyelerini okuyun.' },
  '/iletisim': { title: 'İletişim | rö/stüdyo — Recep Öztürk', description: 'Projenizi anlatın; kapsamı birlikte netleştirelim. E-posta, telefon ve proje brifi formu.' },
  '/laboratuvar': { title: 'Laboratuvar | rö/stüdyo — Recep Öztürk', description: 'Canlı kod editörü, portfolyo asistanı ve küçük deneyler.' },
};
