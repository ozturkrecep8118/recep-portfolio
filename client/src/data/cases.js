// Öne çıkan projeler. Özellikler, projelerin canlı sitelerinde görünen bölümlerden derlendi.
// Rolünüzü ve geliştirdiğiniz özellikleri kendi deneyiminize göre düzenleyebilirsiniz.

const ajans = 'Serbay Interactive ekibinde ön yüz geliştirme, yönetim paneli entegrasyonu ve yayın';
const stack = ['HTML', 'CSS', 'JavaScript', 'Classic ASP', 'MySQL'];

export const cases = [
  {
    title: 'Kefeli Sanat',
    tagline: 'Bir tiyatro topluluğunun sahnesini ekrana taşımak.',
    kind: 'Kültür & sanat',
    color: 'var(--tomato)',
    purpose: 'Düzce merkezli tiyatro topluluğunun oyunlarını, oyun takvimini ve atölyelerini seyirciye tek yerden duyurmak; yeni oyuncuları topluluğa davet etmek.',
    features: ['Her oyun için ayrı tanıtım sayfası (Demir Ökçe, Nikah Şekeri, Trivia Quiz Gecesi…)', 'Güncellenebilir oyun takvimi', 'Ekip ve oyuncu sayfaları', 'Çocuk Kulübü ve Genç Sahne atölyeleri', 'Video ve medya galerisi, blog', '“Bize katıl” başvuru akışı'],
    role: ajans, stack,
  },
  {
    title: 'Esmak Makine',
    tagline: 'İki ayrı sanayi kolunu tek bir dilde anlatmak.',
    kind: 'Sanayi',
    color: 'var(--cobalt)',
    purpose: 'Endüstriyel boya teknolojileri ile ticari araç bileşenleri gibi iki farklı iş kolunu, teknik bilgiyi kaybetmeden ve ziyaretçiyi yormadan sunmak.',
    features: ['İki ana ürün ağacı: boya teknolojileri ve ticari araç bileşenleri', 'Toz boya, yaş boya, robotik boyama ve anahtar teslim boyahane sayfaları', 'Temsil edilen marka sayfaları (Sames, Duco, PPG…)', 'Teknik servis bölümü', 'Referanslar, haberler ve blog', 'Konum ve hızlı iletişim'],
    role: ajans, stack,
  },
  {
    title: 'Aluform Pekintaş',
    tagline: 'Panel üreticisinin teknik dünyasını düzenlemek.',
    kind: 'Yapı malzemeleri',
    color: 'var(--ink)',
    purpose: 'Alüminyum ve taşyünü panel ürünlerini; teknik dokümanları, kalite belgeleri ve büyük ölçekli proje referanslarıyla birlikte sunmak.',
    features: ['Ürün aileleri (Aluform Platinum, taşyünü ve soğuk depo panelleri…)', 'Teknik dokümanlar, katalog ve garanti şartları', 'Kalite, laboratuvar ve sertifika sayfaları', 'Proje referansları', 'Haberler, blog ve bültenler', 'Teklif formu ve KVKK sayfaları'],
    role: ajans, stack,
  },
  {
    title: 'Pronom Makine',
    tagline: 'Makine kataloğunu bir mühendis gibi düzenlemek.',
    kind: 'Makine imalatı',
    color: 'var(--mint)',
    purpose: 'Pres, test makinesi ve robotik sistemlerden oluşan geniş bir ürün gamını; projelendirmeden montaja uzanan hizmet süreciyle birlikte anlatmak.',
    features: ['Kategorili ürün kataloğu (hidrolik presler, test makineleri, robotik sistemler…)', 'Projelendirme → tasarım → imalat → montaj hizmet akışı', 'Belgeler, kalite ve çevre politikaları', 'İş ve staj başvuru formu', 'Foto galeri, tanıtım filmi ve basın kiti', 'İndirilebilir katalog'],
    role: ajans, stack,
  },
  {
    title: 'DMall Alışveriş ve Yaşam Merkezi',
    short: 'DMall',
    tagline: 'Bir AVM’yi mağaza mağaza gezilebilir kılmak.',
    kind: 'Perakende & yaşam',
    color: 'var(--sun)',
    purpose: 'Ziyaretçinin mağazaları, yeme-içme noktalarını, kampanya ve etkinlikleri gelmeden önce keşfedebileceği; kiracı adaylarının da başvurabileceği bir merkez sitesi.',
    features: ['Mağaza rehberi ve marka sayfaları', 'Lezzet (yeme-içme) rehberi', 'Kampanyalar ve etkinlikler', 'Mağaza kiralama başvurusu', 'Kariyer bölümü', 'Harita ve ulaşım bilgisi'],
    role: ajans, stack,
  },
  {
    title: 'Sofort Kueche',
    short: 'Sofort Küche',
    tagline: 'Yedi günde mutfak vaadini ekrana taşımak.',
    kind: 'Mutfak & mobilya · Almanya',
    color: 'var(--blush)',
    purpose: 'Almanya’da hizmet veren bir mutfak firmasının danışmanlıktan montaja uzanan sürecini ve ürün seçeneklerini Almanca olarak anlatmak; ziyaretçiyi teklif talebine yönlendirmek.',
    features: ['Almanca içerik yapısı', 'Hizmet akışı: danışmanlık, ölçü, teslimat ve montaj, özel üretim', 'Ürün bölümleri: mutfak modelleri, kapaklar, kulplar, tezgâhlar', 'Referanslar ve haberler', 'Teklif talebi ve WhatsApp ile hızlı iletişim', 'Fotoğraf galerisi'],
    role: ajans, stack,
  },
  {
    title: 'Çabuk Tedarik',
    tagline: '40’tan fazla baskılı ürünü aranabilir kılmak.',
    noShots: true, // ekran görüntüsü servisi bu siteden görüntü alamıyor
    kind: 'Ambalaj & matbaa',
    color: 'var(--paper-3)',
    purpose: 'Logolu bardaktan ıslak mendile kadar onlarca baskılı ürünü kategorilere ayırmak ve müşteriyi en kısa yoldan teklife ulaştırmak.',
    features: ['40+ ürünlük kategori yapısı', 'Her ürün için ayrı, aramaya uygun sayfa', 'WhatsApp üzerinden hızlı teklif', 'Bölgesel arama için yapılandırılmış başlık ve açıklamalar', 'Mobilde hızlı gezinme'],
    role: ajans, stack,
  },
];

export const caseByTitle = Object.fromEntries(cases.map(c => [c.title, c]));
