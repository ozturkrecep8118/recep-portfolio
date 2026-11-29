// Kişisel site içeriği. Kişisel bilgiler ve proje listesi ./profile.js, öne çıkan projeler ./cases.js,
// notlar ./notes.js içindedir.

export const brand = {
  name: 'Recep Öztürk',
  short: 'RÖ',
  descriptor: 'Bilgisayar Mühendisi · Web Geliştirici',
};

// Ana sayfadaki “şu an” panosu. Güncel tutun.
export const now = {
  status: 'Yeni projelere ve iş fırsatlarına açığım',
  learning: 'React ve Node.js ile modern arayüzler',
  building: 'Bu site ve yönetim paneli şablonum',
};

export const nav = [
  { to: '/projeler', label: 'Projeler' },
  { to: '/hakkimda', label: 'Hakkımda' },
  { to: '/notlar', label: 'Notlar' },
  { to: '/iletisim', label: 'İletişim' },
];
// Menüde olmayan ama altbilgiden ulaşılan sayfalar.
export const navExtra = [
  { to: '/uzmanlik', label: 'Uzmanlık & demolar' },
  { to: '/laboratuvar', label: 'Laboratuvar' },
];

// Uzmanlık alanları — her birinin sayfada çalışan bir demosu var.
export const areas = [
  {
    id: 'arayuz', no: '01', name: 'Arayüz & web tasarımı', color: 'var(--tomato)', demo: 'site',
    verb: 'Arayüz çizer, kodlarım',
    lead: 'Şablon kullanmadan; markanın karakterine göre çizilmiş, mobilde de aynı ciddiyetle çalışan arayüzler.',
    did: ['240+ kurumsal sitenin ön yüz geliştirmesinde görev aldım', 'Responsive uyarlamalar ve tasarımdan koda aktarım', 'Photoshop ve Inkscape ile görsel hazırlık'],
    tools: ['HTML', 'CSS', 'JavaScript', 'React', 'Photoshop'],
  },
  {
    id: 'panel', no: '02', name: 'Yönetim panelleri & arka uç', color: 'var(--cobalt)', demo: 'panel',
    verb: 'Panel ve veritabanı kurarım',
    lead: 'İçeriği koddan değil panelden yönetilen siteler; temiz veritabanı tasarımı ve sade iş akışları.',
    did: ['Classic ASP ve MySQL ile dinamik sayfa yapıları', 'Yönetim paneli entegrasyonları ve veritabanı tasarımı', 'React + Express + MySQL ile çok dilli bir panel şablonu'],
    tools: ['Classic ASP', 'MySQL', 'Node.js', 'SQL Server', 'REST API'],
  },
  {
    id: 'urun', no: '03', name: 'Katalog & e-ticaret deneyimi', color: 'var(--sun)', demo: 'shop',
    verb: 'Ürünleri vitrine çıkarırım',
    lead: 'Onlarca ürünü aranabilir, anlaşılır ve teklife ya da sepete giden kısa bir yola dönüştürmek.',
    did: ['Çok kategorili ürün katalogları (ör. Çabuk Tedarik, Pronom Makine)', 'Teklif ve başvuru formları', 'Ürün sayfalarında hızlı iletişim akışları'],
    tools: ['JavaScript', 'Classic ASP', 'MySQL', 'Responsive UI'],
  },
  {
    id: 'mobil', no: '04', name: 'Mobil uygulama', color: 'var(--mint)', demo: 'app',
    verb: 'Cebe sığan şeyler denerim',
    lead: 'Başparmakla düşünülmüş prototipler; SwiftUI ile native, gerektiğinde PWA ile web üzerinden.',
    did: ['Düzce Üniversitesi’nde Swift stajı', 'SwiftUI ile iOS geliştirme sertifikası', 'Tarayıcıda çalışan uygulama prototipleri'],
    tools: ['Swift', 'SwiftUI', 'PWA', 'JavaScript'],
  },
  {
    id: 'gorunurluk', no: '05', name: 'SEO & yayına alma', color: 'var(--blush)', demo: 'serp',
    verb: 'Yayına alır, bulunur kılarım',
    lead: 'Bir site ancak bulunabildiği ve ayakta kaldığı sürece yaşar: semantik yapı, meta düzeni, hız ve canlıya alma.',
    did: ['Projelerin canlıya alma süreçlerini yürüttüm', 'Başlık, açıklama ve site haritası düzeni', 'Bu sitenin her sayfası için statik SEO çıktısı'],
    tools: ['Teknik SEO', 'Google Analytics', 'Git', 'GitHub Actions'],
  },
];

// Teknoloji haritası — Uzmanlık sayfasındaki kâşif bu veriyi kullanır.
// level yalnızca profile.js’teki yetkinliklerde vardır.
export const techs = [
  { name: 'HTML', group: 'Arayüz', level: 95, since: 2020, where: ['240+ kurumsal site', 'Bu site'], with: ['CSS', 'JavaScript'] },
  { name: 'CSS', group: 'Arayüz', level: 95, since: 2020, where: ['240+ kurumsal site', 'Bu sitenin tasarım sistemi'], with: ['HTML', 'Responsive UI'] },
  { name: 'JavaScript', group: 'Arayüz', level: 90, since: 2021, where: ['Ajans projelerinde etkileşimler', 'Bu sitedeki tüm demolar'], with: ['React', 'HTML'] },
  { name: 'Responsive UI', group: 'Arayüz', level: 92, since: 2022, where: ['Tüm ajans projeleri', 'Bu site'], with: ['CSS'] },
  { name: 'React', group: 'Arayüz', since: 2025, where: ['Bu site', 'Yönetim paneli şablonu'], with: ['JavaScript', 'Node.js'] },
  { name: 'Classic ASP', group: 'Sunucu', level: 88, since: 2024, where: ['Serbay Interactive projeleri', 'Dinamik sayfa yapıları'], with: ['MySQL'] },
  { name: 'Node.js', group: 'Sunucu', since: 2025, where: ['Yönetim paneli şablonu (Express API)'], with: ['React', 'MySQL', 'REST API'] },
  { name: 'REST API', group: 'Sunucu', since: 2025, where: ['Panel şablonu', 'Bu sitenin proje ve iletişim uçları'], with: ['Node.js'] },
  { name: 'C#', group: 'Sunucu', level: 70, since: 2021, where: ['Üniversite projeleri'], with: ['SQL Server'] },
  { name: 'Python', group: 'Veri', level: 70, since: 2021, where: ['Veri bilimi çalışmaları'], with: ['TensorFlow'] },
  { name: 'MySQL', group: 'Veri', level: 86, since: 2024, where: ['Ajans projelerinin veritabanları', 'Panel şablonu'], with: ['Classic ASP', 'Node.js'] },
  { name: 'SQL Server', group: 'Veri', since: 2022, where: ['“Her Yönüyle SQL Server” sertifikası'], with: ['C#'] },
  { name: 'TensorFlow', group: 'Veri', since: 2023, where: ['“Veri Bilimi için Python ve TensorFlow” sertifikası'], with: ['Python'] },
  { name: 'Swift', group: 'Mobil', level: 70, since: 2023, where: ['Düzce Üniversitesi Swift stajı'], with: ['SwiftUI'] },
  { name: 'SwiftUI', group: 'Mobil', since: 2023, where: ['“SwiftUI ile iOS Mobil Geliştirme” sertifikası'], with: ['Swift'] },
  { name: 'C', group: 'Temel', level: 70, since: 2020, where: ['Bilgisayar mühendisliği dersleri'], with: [] },
  { name: 'Photoshop', group: 'Tasarım', level: 75, since: 2021, where: ['Proje görselleri ve arayüz hazırlığı'], with: ['Inkscape'] },
  { name: 'Inkscape', group: 'Tasarım', level: 75, since: 2021, where: ['Vektör ikon ve logo çalışmaları'], with: ['Photoshop'] },
  { name: 'Teknik SEO', group: 'Yayın', level: 80, since: 2024, where: ['Ajans projelerinin yapılandırması', 'Bu site'], with: ['HTML'] },
  { name: 'Git', group: 'Yayın', since: 2024, where: ['Bu site ve panel şablonu'], with: ['GitHub Actions'] },
  { name: 'GitHub Actions', group: 'Yayın', since: 2025, where: ['Bu sitenin otomatik yayını'], with: ['Git'] },
];

// “Üzerinde çalıştığım fikirler” — gerçek yan projeler.
export const ideas = [
  { name: 'Yönetim paneli şablonu', state: 'Geliştiriliyor', text: 'React + Express + MySQL ile çok dilli, rol yetkili, içerik modüllü bir yönetim paneli. Kurumsal sitelerin tekrar eden ihtiyaçlarını tek çatıda toplama denemesi.', tags: ['React', 'Node.js', 'MySQL'] },
  { name: 'Bu site', state: 'Yayında', text: 'Kendi dijital atölyem: adımdan üretilen imza, ziyaretçinin remixleyebildiği tema motoru ve tarayıcıda çalışan demolar.', tags: ['React', 'Framer Motion', 'GitHub Actions'] },
  { name: 'Laboratuvar', state: 'Sürekli', text: 'Canlı kod editörü, portfolyo asistanı ve küçük oyunlar. Aklıma gelen fikirleri hızlıca denediğim alan.', tags: ['JavaScript', 'Canvas'] },
];

export const pageSeo = {
  '/': { title: 'Recep Öztürk — Projeler | Web Geliştirici', description: 'Recep Öztürk’ün proje galerisi: Kefeli Sanat, Esmak Makine, Aluform, Pronom, DMall ve 240+ kurumsal web projesi; gerçek masaüstü ve mobil görünümleriyle.' },
  '/hakkimda': { title: 'Hakkımda | Recep Öztürk', description: 'Düzce’de yaşayan bilgisayar mühendisi. Nasıl çalıştığım, problem çözme yaklaşımım, deneyimim ve üzerinde çalıştığım fikirler.' },
  '/projeler': { title: 'Projeler | Recep Öztürk', description: 'Öne çıkan proje hikâyeleri ve görev aldığım 240+ canlı web projesinin arşivi.' },
  '/uzmanlik': { title: 'Uzmanlık Alanlarım | Recep Öztürk', description: 'Arayüz, yönetim paneli, katalog/e-ticaret, mobil ve SEO — her alan için tarayıcıda çalışan bir demo ve teknoloji kâşifi.' },
  '/notlar': { title: 'Notlar | Recep Öztürk', description: 'Web geliştirme, panel tasarımı ve yayına alma üzerine kısa notlar.' },
  '/iletisim': { title: 'İletişim | Recep Öztürk', description: 'Bir proje, iş fırsatı ya da sadece merhaba için bana yazın.' },
  '/laboratuvar': { title: 'Laboratuvar | Recep Öztürk', description: 'Dijital imza üretici, canlı kod editörü, portfolyo asistanı ve küçük oyunlar.' },
};
