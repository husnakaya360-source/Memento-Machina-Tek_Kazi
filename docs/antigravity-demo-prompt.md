# Antigravity için demo geliştirme talimatı

Bu metin, `demo/` klasöründeki Tek Kazı demosunu projenin son haline getirmek için Google Antigravity'ye verilecek talimattır. Antigravity'de proje klasörü açıkken yapıştırılır; önce plan istenir, onaydan sonra kodlanır.

````text
# Görev: "Tek Kazı" demosunu projenin son haline göre güncelle

## Bağlam
Teknoloji: Vite + React 18 + TypeScript, Tailwind, react-leaflet, vite-plugin-singlefile, Vitest.
Projeyi SIFIRDAN YAZMA. Mevcut dosya yapısını, testleri, config.ts yaklaşımını ve tek dosyalık
(dist/index.html) internetsiz çalışan build'i koru. Tüm arayüz Türkçe.

Proje: Aynı yolun su, kanalizasyon, elektrik, doğalgaz ve internet için farklı kurumlarca tekrar
tekrar kazılmasını önleyen bir koordinasyon platformu. Ana mesaj: "Yol bir kez kazılsın."
Demo jüriye canlı gösterilecek; en fazla 60–90 saniye. Her sahne TEK mesaj, büyük yazı, 1920×1080.

ÖNCE bir uygulama planı hazırla ve onayımı bekle. Onaydan sonra kodla.
Bitince tarayıcı kaydı ile tüm sahneleri baştan sona göster.

## Jürinin 4 kriteri → demonun kanıtlaması gerekenler
1. Toplumsal değer: 3 ölçülebilir gösterge (KPI) ekranda, formülüyle hesaplanmalı.
2. Yenilikçilik: (a) federatif çakışma motoru, (b) gizli eşleştirme çalışır halde görünmeli.
3. Uygulanabilirlik: kurumlardan yalnızca 5 bilgi alındığı ve kararı AYKOME kurulunun verdiği görünmeli.
4. Özgünlük: yeni mahallede altyapı kapasitesini aşan ruhsatın kilitlendiği gösterilmeli.
   Tek cümle: "Mevcut yazılımlar kazıyı kaydedip ceza keser; biz tekrar kazıyı kazı başlamadan yakalarız."

## Sahneler (1–7 kısayolları, oklar = adım, R = sıfırla)

### 1. Gizli fatura (Scene1HiddenInvoice, düzelt)
- Bir caddenin bir yılda 3 kez kazılması: Mart su, Temmuz doğalgaz, Ekim internet.
- Görünen maliyet + görünmeyen maliyet (kayıp zaman, ek yakıt, CO₂).
- DÜZELT: araç başına ek yakıt 0.22 L → 0.1 L; CO₂ 2,35 kg/L. Varsayımlar config.ts'te ve ekranda "Varsayım" etiketiyle.

### 2. Önce altyapı, sonra bina (Scene2InfraFirst, düzelt)
- Konut tavanı = su, kanalizasyon, elektrik, doğalgaz ve zemin kapasitelerinin EN KÜÇÜĞÜ; darboğaz vurgulansın.
- DÜZELT: kanalizasyon kartlarda ve belgede eksik; ekle.
- DÜZELT: konut tavanı ruhsata bağlı değil. Ruhsat talebi ekledikçe konut sayısı artsın; tavan aşılırsa
  ruhsat butonu kilitlensin ve gerekçe yazsın ("Su kapasitesi aşıldı: 114 / 114 konut").
- Ruhsat ancak hatlar test edilip hendek tarandıktan sonra açılsın → "Altyapı Hazır Belgesi".
- DÜZELT: "Yol 5 yıl kazılmaz" yerine "Planlı kazı yapılmaz; acil arızalar hariç."

### 3. Çakışma motoru (YENİ)
- İş bildirimi YALNIZCA 5 alan: yolParcasiId, isTuru (su | kanalizasyon | elektrik | dogalgaz | internet),
  baslangicAyi (YYYY-MM), sureGun, kurum (+ id, bildirimTarihi).
- "Alınmayan veri" kutusu: boru çapı, kablo kapasitesi, abone bilgisi, ticari plan, ihale/fiyat.
- Solda harita, sağda gantt; belediyenin asfalt planı ayrı satır. Her kurumda "bağlı sistem" rozeti.
- detectConflicts(plans, asphaltPlans, { windowMonths: 6, minNoticeMonths: 6 }):
  a) aynı parçada başlangıçları ≤ 6 ay arayla olan işler → birleşme önerisi
  b) asfalttan sonra başlayacak iş → "Asfalttan önceye çek"
  c) kazıdan < 6 ay önce bildirilen iş → "Geç bildirim"
- Örnek: Cumhuriyet Caddesi; su Mayıs, doğalgaz Eylül, asfalt Ekim → "Birleştir, asfalttan önce bitir."
- "AYKOME kuruluna gönder" → kurul kararı ayrı adım; "Kararı motor değil, AYKOME kurulu verir."
- Onaylanınca kazı sayısı 3 → 1; sonuç KPI sahnesine aksın.

### 4. Taksi kuralı (Scene3TaxiRule, GERÇEK FİYATLARLA güncelle)
- Birim fiyatlar (Bursa Osmangazi 2025): kazı ve nakli 619,48 TL/m³, dolgu 1.485,67 TL/m³, asfalt yama 2.962,16 TL/m².
- Hendek (varsayım): tek hat 0,6×1,2 m, iki hat 0,9×1,3 m, üç hat 1,2×1,4 m.
  Metre maliyeti = genişlik×derinlik×(kazı+dolgu) + genişlik×yama → 3.293 / 5.129 / 7.091 TL.
- 400 m sokak: su 0–300 m, internet 0–400 m, doğalgaz 0–200 m.
- Ayrı kazı: internet 1.317, su 988, doğalgaz 659 = 2.964 bin TL.
- Ortak hendek: 0–200 m = 1.418, 200–300 m = 513, 300–400 m = 329 → 2.260 bin TL (%24 az).
- Paylar: internet 1.058, su 729, doğalgaz 473 bin TL. Testleri bu değerlere göre güncelle.
- Bir kazı (ortalama 51 m): kurum tek başına 169, 2 kurum ortak 131, 3 kurum ortak 121 bin TL (kurum başına).
- Türkçe sayı biçimi: binlik ayraç nokta (1,220 değil 1.220).

### 5. Gizli eşleştirme (TabSecretMatching, güçlendir)
- İki operatör kendi sokak listesini gönderir; her biri yalnızca kendi listesini ve ortak sokakları görür.
- Web Crypto SHA-256 + ortak tuz ile özetleyip karşılaştır (internetsiz).
- Etiket: "Simülasyon. Gerçek uygulamada özel küme kesişimi (PSI); ilk aşamada eşleştirmeyi güvenilir aracı olarak AYKOME yapar."

### 6. Başarı ölçütleri panosu (YENİ)
Senaryonun ÖNCE/SONRA verisinden HESAPLANSIN:
1. Önlenen tekrar kazı (sayı + %).
2. Yılda kurtarılan kapalı yol günü (şerit-gün).
3. Kamu tasarrufu: asfalt + yakıt (günlük araç × 0,1 L × gün) + CO₂ (× 2,35 kg/L).
- "Nasıl hesaplandı?" alanı. DÜZELT: DEFAULT_COMPARISON_CONFIG'deki sabit model değerlerini kaldır.
- Platform geri ödemesi: 600 bin TL yıllık bedel (varsayım) ÷ 71 bin TL birleştirme tasarrufu ≈ yılda 9 kazı.
- Referans: "İstanbul 2015: 2.300 km yol toplam 136.800 gün trafiğe kapalı kaldı (Enönü, 2020)."

### 7. Kapanış
"Yol bir kez kazılsın." + farkımız tek cümle + 3 satır karşılaştırma
(kazıdan 6 ay önce · Altyapı Hazır Belgesi · gizli eşleştirme).

## Genel kurallar
- Her panelde "Örnek veri" rozeti; tüm sayılar config.ts'te.
- Yedek vektör harita ekranın en az %60'ı; en küçük yazı 18 px; renk + etiket birlikte.

## Testler ve kabul kriterleri
- detectConflicts, konut tavanı/ruhsat kilidi, gizli eşleştirme, KPI ve yeni taksi değerleri için Vitest testleri.
- tsc 0 hata, tüm testler geçiyor, npm run build tek dist/index.html, internetsiz 7 sahne çalışıyor.
- Sonunda 60 saniyelik Türkçe demo konuşma metni yaz.
````
