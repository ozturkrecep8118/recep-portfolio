// Notlar / blog. Bu yazılar başlangıç taslaklarıdır — kendi deneyiminizle düzenleyin, yenilerini ekleyin.
// Blok türleri: { h }, { p }, { ul: [] }, { quote }, { tip }

export const notes = [
  {
    slug: 'yayina-almadan-once-kontrol-listem',
    title: 'Bir siteyi yayına almadan önce kontrol listem',
    date: '2026-11-18',
    tags: ['Yayın', 'SEO'],
    color: 'var(--sun)',
    excerpt: 'Canlıya alma günü sürprizlerle geçmesin diye her projede baştan sona yürüdüğüm on maddelik liste.',
    body: [
      { p: 'Ajansta onlarca siteyi canlıya alırken şunu öğrendim: sorunların çoğu kodda değil, unutulan küçük ayrıntılarda çıkar. Bu yüzden her yayından önce aynı listeyi yürüyorum.' },
      { h: 'Teknik taraf' },
      { ul: ['Alan adı hem www’li hem www’siz açılıyor ve tek adrese yönleniyor mu?', 'SSL sertifikası aktif mi, http istekleri https’e gidiyor mu?', 'Her sayfanın kendine ait bir başlığı (title) ve açıklaması var mı?', 'Olmayan bir adres girildiğinde düzgün bir 404 sayfası çıkıyor mu?', 'Site haritası ve robots.txt hazır mı?'] },
      { h: 'Kullanıcı tarafı' },
      { ul: ['Formlar gerçekten e-posta gönderiyor mu? Kendi adresime test mesajı atıyorum.', 'Telefon numaraları mobilde tıklanınca arama başlatıyor mu?', 'En büyük görsel kaç KB? 300 KB’ı geçen her görseli yeniden sıkıştırıyorum.', 'Menü küçük bir telefonda (360px) taşmadan açılıyor mu?', 'Yönetim panelinden bir içerik değiştirip sitede göründüğünü kontrol ediyorum.'] },
      { tip: 'Listeyi bir kez yazmak yetmiyor; her projede baştan işaretlemek gerekiyor. Alışkanlık hâline gelince yayın günü sıkıcı derecede sakin geçiyor — ki iyi olan da bu.' },
    ],
  },
  {
    slug: 'panel-tasarlarken-musteriyi-dusunmek',
    title: 'Yönetim paneli tasarlarken müşteriyi düşünmek',
    date: '2026-10-29',
    tags: ['Panel', 'Arayüz'],
    color: 'var(--cobalt)',
    excerpt: 'Panelin asıl kullanıcısı geliştirici değil, haftada bir haber ekleyen kişi. Bunu unutunca her şey zorlaşıyor.',
    body: [
      { p: 'Bir yönetim panelini kodlarken doğal olarak kendimiz için tasarlama eğilimindeyiz: her alan görünür, her ayar açık. Oysa paneli en çok kullanacak kişi çoğu zaman yılda birkaç kez giriş yapan bir pazarlama çalışanı ya da işletme sahibi.' },
      { h: 'İşe yarayan birkaç kural' },
      { ul: ['Alan adlarını teknik değil, sitedeki karşılığıyla yaz: “meta_desc” değil, “Google’da görünen açıklama”.', 'Kaydet butonu her zaman aynı yerde dursun.', 'Görsel yüklerken ideal ölçüyü yanına yaz; kullanıcı tahmin etmek zorunda kalmasın.', 'Silme işlemleri geri alınabilsin ya da en azından bir kez sorulsun.', 'Çok dilli sitelerde eksik çeviriyi açıkça işaretle.'] },
      { quote: 'İyi bir panel, kullanıcısının bir sonraki girişinde ne yapacağını hatırlamasına gerek bırakmaz.' },
      { p: 'Kendi panel şablonumu geliştirirken bu kuralları baştan koymaya çalışıyorum. Sonuç daha az özellik değil, daha az soru.' },
    ],
  },
  {
    slug: 'gorselleri-hafifletmenin-pratik-yollari',
    title: 'Görselleri hafifletmenin pratik yolları',
    date: '2026-10-07',
    tags: ['Performans'],
    color: 'var(--mint)',
    excerpt: 'Yavaş açılan kurumsal sitelerin bir numaralı sebebi genellikle tek bir dev görsel. Benim kullandığım basit yöntemler.',
    body: [
      { p: 'Kurumsal bir sitenin yavaşlığını incelediğimde suçlu çoğu zaman karmaşık bir kod değil, ana sayfadaki 4–5 MB’lık bir slider görseli oluyor. İyi haber: bunu düzeltmek kolay.' },
      { h: 'Yaptıklarım' },
      { ul: ['Görseli gösterileceği en büyük genişliğe göre kırpıyorum; 1920px’ten büyük görsel nadiren gerekir.', 'Fotoğraflar için WebP, logo ve ikonlar için SVG kullanıyorum.', 'Ekranın altında kalan görsellere loading="lazy" ekliyorum.', 'width ve height değerlerini yazıp sayfanın yüklenirken zıplamasını önlüyorum.', 'Panelde yükleme sırasında otomatik boyutlandırma yapılmasını sağlıyorum.'] },
      { tip: 'Bu sitedeki proje görselleri de tembel yükleniyor ve yüklenene kadar yerine renkli bir poster duruyor — boş kutu yerine.' },
    ],
  },
  {
    slug: 'ilk-uc-saniye',
    title: 'Kurumsal bir sitenin ilk üç saniyesi',
    date: '2026-09-15',
    tags: ['Arayüz', 'İçerik'],
    color: 'var(--tomato)',
    excerpt: 'Ziyaretçi ilk ekranda üç soruya cevap arıyor. Tasarıma başlamadan önce bu cevapları yazıyorum.',
    body: [
      { p: 'Bir siteye giren kişi bilinçli ya da bilinçsiz şu üç soruyu sorar: Burası ne? Benim için ne var? Şimdi ne yapmalıyım?' },
      { p: 'Ajansta farklı sektörlerden yüzlerce ana sayfa kurarken gördüm ki bu soruların cevabı belirsizse en güzel tasarım bile kurtarmıyor. Bu yüzden renge, yazı tipine geçmeden önce ilk ekranın metnini yazıyorum.' },
      { h: 'Benim için iyi bir ilk ekran' },
      { ul: ['Tek, net bir başlık: firmanın ne yaptığını jargon kullanmadan söyler.', 'Bir destek cümlesi: kime ve nasıl fayda sağladığını anlatır.', 'Tek bir ana buton: teklif al, ara, ürünleri gör — hangisi en önemliyse.', 'Gerçek bir görsel: stok fotoğraf yerine işin kendisi.'] },
      { quote: 'Önce cümleyi kur, sonra sayfayı.' },
    ],
  },
];

export function readingMinutes(note) {
  const words = note.body.map(b => b.p || b.h || b.quote || b.tip || (b.ul || []).join(' ')).join(' ').split(/\s+/).length;
  return Math.max(1, Math.round(words / 180));
}
export function formatDate(iso) {
  return new Date(iso + 'T12:00:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
}
