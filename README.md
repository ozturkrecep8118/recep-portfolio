# Recep Öztürk Portfolio

Modern, çok sayfalı, etkileşimli kişisel web sitesi. React + Vite frontend, Express + MySQL backend içerir.

## Özellikler
- Çok sayfalı yapı: Ana Sayfa, Hakkımda, Projeler, Kod Laboratuvarı, Oyunlar, İletişim, Panel
- Canlı HTML/CSS/JS playground
- Yerleşik AI asistan (CV/proje bilgisine dayalı)
- Canvas mini oyun (Snake)
- MySQL veritabanı: ecep
- Panel girişi ve proje/mesaj yönetimi API'si
- CV bilgileri ve siteler listesinden tespit edilen Recep Öztürk projeleri

## Kurulum
1. MySQL'de ecep veritabanını kullanır (script oluşturabilir).
2. server/.env içindeki bilgileri kontrol et.
3. Bağımlılıklar:
   `ash
   npm install
   npm --prefix server install
   npm --prefix client install
   `
4. Veritabanı şema/seed:
   `ash
   npm --prefix server run db:init
   `
5. Geliştirme:
   `ash
   npm run dev
   `

## Panel
- Kullanıcı: ecep
- Şifre: Recep123!

## Not
PDF ve görsel kaynaklar workspace içindeki dosyalardan projeye aktarılmıştır; görsel client/public/recep.jpg ve server/uploads/recep.jpg olarak kullanılır.
