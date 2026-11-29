import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSeo } from '../../components/Seo';
import { SplitLines, Reveal, ease } from '../../components/motion';
import { NextService } from '../../components/serviceKit';
import { FAQ, CtaBand } from '../../components/sections';
import AppPrototype from '../../components/demos/AppPrototype';
import { services } from '../../data/site';

const svc = services[3];

const notes = {
  bugun: ['Tek bakışta durum', 'Ana ekran tek bir soruya cevap verir: “Bugün ne kadar içtim?” Kayıt butonları başparmak bölgesinde, geri alma her zaman mümkün.'],
  aliskanlik: ['Küçük ödüller', 'Tamamlanan rutin görsel olarak geri çekilir; seri sayacı motivasyonu canlı tutar. Dokunma alanları en az 44px.'],
  istatistik: ['Bağlamlı veri', 'Grafik hedef çizgisiyle birlikte okunur: rakam değil, “hedefe ne kadar yakınım” anlatılır.'],
  ayarlar: ['Kontrol kullanıcıda', 'Hedef, tema ve bildirim tek ekranda. Koyu tema sistem tercihine de bağlanabilir.'],
};

const quiz = [
  { q: 'Uygulama mağazada (App Store / Google Play) yer almalı mı?', a: [['Evet, şart', { native: 2, cross: 2 }], ['Önemli değil', { pwa: 3 }]] },
  { q: 'Kullanıcılarınızın çoğu hangi cihazda?', a: [['Ağırlıkla iPhone', { native: 2 }], ['Karışık', { cross: 2, pwa: 1 }], ['Bilmiyorum', { pwa: 1, cross: 1 }]] },
  { q: 'Kamera, bildirim, konum gibi cihaz özellikleri ne kadar kritik?', a: [['Çok kritik', { native: 2, cross: 1 }], ['Biraz', { cross: 1, pwa: 1 }], ['Gerekmiyor', { pwa: 2 }]] },
  { q: 'Önceliğiniz hangisi?', a: [['En hızlı lansman', { pwa: 2 }], ['En iyi performans', { native: 2 }], ['İki platform, tek kod', { cross: 2 }]] },
];
const results = {
  pwa: ['Progressive Web App', 'Tarayıcıdan yüklenen, ana ekrana eklenebilen, çevrimdışı çalışabilen uygulama. En hızlı ve en ekonomik yol; mağaza onayı beklemez.'],
  native: ['Native iOS (SwiftUI)', 'Apple ekosisteminde en akıcı deneyim ve cihaz özelliklerine tam erişim. iPhone ağırlıklı kitleler için ideal.'],
  cross: ['Çapraz platform', 'Tek kod tabanıyla iOS ve Android. Mağazada yer almak ve iki platformu birlikte yönetmek isteyenler için dengeli seçim.'],
};
function PathQuiz() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState({ pwa: 0, native: 0, cross: 0 });
  const pick = (w) => { const s = { ...score }; Object.entries(w).forEach(([k, v]) => { s[k] += v; }); setScore(s); setStep(step + 1); };
  const done = step >= quiz.length;
  const best = Object.entries(score).sort((a, b) => b[1] - a[1])[0][0];
  const reset = () => { setStep(0); setScore({ pwa: 0, native: 0, cross: 0 }); };
  return (
    <div className="quiz">
      <div className="quiz-progress" aria-hidden="true">{quiz.map((_, i) => <i key={i} className={i < step ? 'is-on' : ''} />)}</div>
      <AnimatePresence mode="wait">
        {!done ? (
          <motion.div key={step} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: .35, ease }}>
            <span className="mono">Soru {step + 1} / {quiz.length}</span>
            <h3 className="quiz-q">{quiz[step].q}</h3>
            <div className="quiz-a">{quiz[step].a.map(([t, w]) => <button type="button" key={t} className="quiz-btn" onClick={() => pick(w)}>{t}</button>)}</div>
          </motion.div>
        ) : (
          <motion.div key="r" className="quiz-result" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .45, ease }}>
            <span className="mono">Önerimiz</span>
            <h3 className="quiz-q">{results[best][0]}</h3>
            <p>{results[best][1]}</p>
            <div className="quiz-scores">{Object.entries(score).map(([k, v]) => <span key={k} className={k === best ? 'is-best' : ''}>{results[k][0]} <b>{v}</b></span>)}</div>
            <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>Yeniden dene</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function MobilePage() {
  useSeo({ ...svc.seo, path: svc.path });
  const [screen, setScreen] = useState('bugun');
  const [t, d] = notes[screen];
  return (
    <div className="svc-page svc-mob">
      <section className="page-hero mob-hero">
        <div className="wrap mob-grid">
          <div className="mob-copy">
            <span className="kicker">Hizmet {svc.no} — {svc.name}</span>
            <SplitLines as="h1" immediate delay={.3} className="display-l" lines={['Cepte', 'yaşayan', 'ürünler.']} />
            <Reveal delay={.6}><p className="lead">Fikri önce tıklanabilir bir prototipe, sonra mağazaya hazır bir uygulamaya dönüştürüyoruz. Bu telefon gerçekten çalışıyor — dokunun, kaydedin, sekmeler arasında gezinin.</p></Reveal>
            <div className="mob-note" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div key={screen} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .3 }}>
                  <span className="mono">Tasarım notu · {screen === 'bugun' ? 'Bugün' : screen === 'aliskanlik' ? 'Rutin' : screen === 'istatistik' ? 'Hafta' : 'Ayarlar'}</span>
                  <strong>{t}</strong><p>{d}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <motion.div className="mob-phone" initial={{ y: 80, rotate: 6, opacity: 0 }} animate={{ y: 0, rotate: -3, opacity: 1 }} transition={{ duration: 1.1, ease, delay: .4 }}>
            <div className="mob-blob" aria-hidden="true" />
            <AppPrototype onScreen={setScreen} />
          </motion.div>
        </div>
      </section>

      <section className="section thumb-sec">
        <div className="wrap thumb-grid">
          <div className="thumb-art" aria-hidden="true">
            <div className="thumb-phone"><i className="z1" /><i className="z2" /><i className="z3" /></div>
            <div className="thumb-legend"><span><i className="z1" />Rahat</span><span><i className="z2" />Uzanma</span><span><i className="z3" />Zor</span></div>
          </div>
          <div>
            <div className="sec-index"><b>01</b><span>Başparmak kuralı</span></div>
            <SplitLines className="display-m" lines={['Ekranı değil,', 'eli tasarlarız.']} />
            <ul className="thumb-list">
              {[['Birincil aksiyonlar alt bölgede', 'Kaydet, ekle, öde — tek elle, rahat bölgede.'], ['Yıkıcı aksiyonlar uzakta', 'Sil, çıkış, iptal — yanlışlıkla dokunulmayacak yerde.'], ['44px minimum dokunma alanı', 'Apple ve Google yönergelerine uygun hedef boyutları.'], ['Geri bildirim her dokunuşta', 'Mikro animasyon ve dokunsal titreşimle “anladım” deriz.']].map(([a, b]) => <li key={a}><strong>{a}</strong><span>{b}</span></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section quiz-sec">
        <div className="wrap quiz-grid">
          <div>
            <div className="sec-index"><b>02</b><span>Yol haritası</span></div>
            <SplitLines className="display-m" lines={['Native mi,', 'PWA mı?']} />
            <p className="lead">Dört soruda projenize uygun teknik yolu bulalım. Kesin karar keşif görüşmesinde verilir ama iyi bir başlangıç.</p>
          </div>
          <Reveal><PathQuiz /></Reveal>
        </div>
      </section>

      <section className="section-tight mob-steps">
        <div className="wrap ms-grid">
          {[['Prototip', '1–2 hafta', 'Tıklanabilir akış; kullanıcıyla test edilir.'], ['Tasarım', '1–2 hafta', 'Ekranlar, durumlar, karanlık tema, ikonlar.'], ['Geliştirme', '4–8 hafta', 'SwiftUI / PWA; API ve panel bağlantıları.'], ['Mağaza & yayın', '1 hafta', 'App Store / Play hazırlığı, test sürümü, lansman.']].map(([a, b, c], i) => (
            <Reveal key={a} delay={i * .07} className="ms"><span className="mono">{String(i + 1).padStart(2, '0')} · {b}</span><h3>{a}</h3><p>{c}</p></Reveal>
          ))}
        </div>
      </section>

      <FAQ items={[
        { q: 'iOS ve Android için ayrı ayrı mı geliştiriyorsunuz?', a: 'Projeye göre değişir: iPhone ağırlıklı kitlelerde SwiftUI ile native, iki platform hedefleniyorsa çapraz platform, hızlı lansman için PWA öneriyoruz.' },
        { q: 'Uygulamamın bir web sitesi / paneli de olacak mı?', a: 'Çoğu uygulama içerik ve kullanıcıları yönetmek için bir panele ihtiyaç duyar. Panel ve API’yi aynı ekip olarak birlikte kuruyoruz.' },
        { q: 'Mağaza yayın sürecini siz mi yürütüyorsunuz?', a: 'Evet. Geliştirici hesabı sizin adınıza açılır; mağaza görselleri, açıklamalar ve inceleme sürecini biz hazırlarız.' },
      ]} title={['Mobil', 'üzerine.']} />
      <CtaBand color="var(--mint)" title={['Fikriniz', 'cebe sığar.']} />
      <NextService current={svc.slug} />
    </div>
  );
}
