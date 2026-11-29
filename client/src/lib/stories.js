import { sectorOf, domainOf } from './projects';

// Sektöre göre proje anlatısı. Ölçülmemiş sonuç/metrik uydurmaz; yapılan işin kapsamını anlatır.
const T = {
  'Sanayi & Üretim': {
    need: 'Üretim gücünü, ürün gamını ve sertifikalarını yurt içi ve yurt dışındaki satın almacılara net biçimde anlatmak.',
    idea: 'Katalog mantığında, teknik bilginin kaybolmadığı ama göz yormayan bir ürün mimarisi kuruldu. Teklif almak her sayfadan bir tık uzakta.',
    build: ['Kategori → ürün → teknik detay akışı', 'Panelden yönetilen ürün kataloğu ve galeriler', 'Teklif / iletişim formu ve harita', 'Çok dilli yapıya uygun içerik iskeleti'],
    tone: 'güven',
  },
  'Yapı & Mekân': {
    need: 'Tamamlanan işleri ve malzeme kalitesini büyük görsellerle göstermek; ziyaretçiyi showroom ya da keşif randevusuna yönlendirmek.',
    idea: 'Fotoğrafı merkeze alan, proje galerilerinin hikâyeyi taşıdığı sakin bir yerleşim. Metin az, görsel güçlü.',
    build: ['Proje / referans galerileri', 'Ürün ve hizmet sayfaları', 'Konum, iletişim ve hızlı arama butonları', 'Mobilde parmakla gezilebilen görsel akış'],
    tone: 'zanaat',
  },
  'Yeme & İçme': {
    need: 'İştah açan bir ilk izlenim; menüye, şubelere ve siparişe en kısa yoldan ulaşmak.',
    idea: 'Ürün fotoğraflarını sahneye taşıyan, mobilde tek elle kullanılabilen sıcak bir arayüz. Menü panelden güncellenir.',
    build: ['Panelden yönetilen menü ve ürünler', 'Şube / konum ve çalışma saatleri', 'Sipariş, rezervasyon veya WhatsApp yönlendirmesi', 'Sosyal medya ile uyumlu görsel dil'],
    tone: 'lezzet',
  },
  'Turizm & Etkinlik': {
    need: 'Mekânın atmosferini ekrana taşımak ve ziyaretçiyi rezervasyona ikna etmek.',
    idea: 'Büyük görseller, net fiyat / paket bilgisi ve her ekranda görünür bir rezervasyon çağrısı.',
    build: ['Oda, salon veya paket tanıtım sayfaları', 'Galeri ve video alanları', 'Rezervasyon / talep formu', 'Konum ve ulaşım bilgisi'],
    tone: 'deneyim',
  },
  'Lojistik & Otomotiv': {
    need: 'Hizmet ağını, filo ve kapasiteyi anlatmak; kurumsal müşterilerden hızlı teklif toplamak.',
    idea: 'Hizmetleri kısa, taranabilir bloklara bölen; teklif formunu öne çıkaran işlevsel bir yapı.',
    build: ['Hizmet ve filo sayfaları', 'Teklif / araç talep formu', 'Kurumsal bilgi ve belgeler', 'Hızlı iletişim kısayolları'],
    tone: 'hız',
  },
  'Sağlık & Yaşam': {
    need: 'Güven veren, sade ve kolay anlaşılır bir dil; randevu ve iletişime engelsiz erişim.',
    idea: 'Ferah boşluklar, okunaklı tipografi ve erişilebilirliği önceleyen bir arayüz.',
    build: ['Hizmet / uzmanlık sayfaları', 'Randevu ve iletişim yönlendirmesi', 'Blog / bilgilendirme içerikleri', 'Mobil öncelikli yerleşim'],
    tone: 'güven',
  },
  'Kamu & Sivil Toplum': {
    need: 'Duyuru, haber ve hizmetleri vatandaşa / üyeye hızla ulaştırmak; içerik ekibinin siteyi kendi başına yönetmesi.',
    idea: 'Yoğun içeriği düzenli kategorilere ayıran, panelden kolayca güncellenen bir bilgi mimarisi.',
    build: ['Haber, duyuru ve etkinlik modülleri', 'Yönetim paneli ile içerik yönetimi', 'Kurumsal bilgi ve e-hizmet bağlantıları', 'Erişilebilir, mobil uyumlu arayüz'],
    tone: 'erişim',
  },
  'Finans & Danışmanlık': {
    need: 'Uzmanlığı sade bir dille anlatmak ve potansiyel müşteriyi görüşme talebine yönlendirmek.',
    idea: 'Ciddi ama soğuk olmayan; hizmetleri net başlıklarla sunan, güven unsurlarını öne çıkaran bir düzen.',
    build: ['Hizmet ve uzmanlık sayfaları', 'İletişim / teklif formu', 'Kurumsal tanıtım ve ekip alanı', 'Teknik SEO temeli'],
    tone: 'güven',
  },
  'Marka & Kişisel': {
    need: 'Markanın ya da kişinin hikâyesini akılda kalacak biçimde anlatmak.',
    idea: 'Kişiliği öne çıkaran tipografi ve içerik kurgusuyla sade ama karakterli bir yapı.',
    build: ['Tanıtım ve hikâye sayfaları', 'Galeri / portfolyo alanı', 'İletişim ve sosyal medya bağlantıları', 'Responsive arayüz'],
    tone: 'kimlik',
  },
};

export function storyOf(p) {
  const sector = sectorOf(p);
  const t = T[sector] || T['Marka & Kişisel'];
  return {
    sector,
    summary: `${p.title} için ${t.tone} odaklı, panelden yönetilen kurumsal web sitesi.`,
    need: t.need,
    idea: t.idea,
    build: t.build,
    live: domainOf(p.url),
  };
}
