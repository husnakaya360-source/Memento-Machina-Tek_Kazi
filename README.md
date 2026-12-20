# Tek Kazı: Önce Altyapı, Sonra Bina

**KODROTA Hackathon · HSD MAKÜ Ideathon**

Aynı caddenin su, kanalizasyon, elektrik, doğalgaz ve internet için farklı kurumlarca ayrı ayrı, tekrar tekrar kazılmasını bitiren bir kentsel altyapı koordinasyon modeli ve platformu.

> **Yol bir kez kazılsın, yerin altı tek haritada görünsün, vatandaş tek yere başvursun.**

| | |
| --- | --- |
| **Sorun** | Aynı yolun farklı kurumlarca tekrar tekrar kazılması. İstanbul’da yılda 47–55 bin kazı ruhsatı, günde ortalama 450 kazı. |
| **Çözüm** | Yeni mahallede *önce altyapı, sonra bina*: Altyapı Hazır Belgesi ve konut tavanı. Mevcut caddede federatif çakışma motoru ve gizli eşleştirme ile tek kazı. |
| **Farkımız** | Mevcut yazılımlar kazıyı kaydedip ceza keser; biz tekrar kazıyı kazı başlamadan yakalarız. |
| **Maliyet** | Ortalama bir kazı bir kuruma ≈ 169 bin TL; üç kurum ortak kazınca kurum başına ≈ 121 bin TL (%28 az). |
| **Ekonomik işlevsellik** | Platform, yılda yaklaşık 9 kazıyı ortak hendeğe katarak kendi bedelini çıkarır (600 bin TL yıllık bedel varsayımıyla). |
| **Kim yürütür** | Büyükşehirlerde mevcut AYKOME kurulu, diğer illerde önce belediye. Tek Kazı bu kurulların karar destek aracıdır; yeni bir kurum değildir. |

## İçindekiler

1. [Sorun](#1-sorun)
2. [Çözüm](#2-çözüm)
3. [Tek Kazı platformu](#3-tek-kazı-platformu)
4. [Mevcut çözümlerden farkımız](#4-mevcut-çözümlerden-farkımız)
5. [Maliyet: ortak kazı neden daha ucuz](#5-maliyet-ortak-kazı-neden-daha-ucuz)
6. [Ekonomik model ve geri ödeme](#6-ekonomik-model-ve-geri-ödeme)
7. [Kazanımlar ve veriler](#7-kazanımlar-ve-veriler)
8. [Başarı ölçütleri](#8-başarı-ölçütleri)
9. [Yasal çerçeve ve uygulanabilirlik](#9-yasal-çerçeve-ve-uygulanabilirlik)
10. [Uygulama planı](#10-uygulama-planı)
11. [Demo](#11-demo)
12. [Repo yapısı](#12-repo-yapısı)
13. [Kaynaklar](#13-kaynaklar)

---

## 1. Sorun

Bir caddenin altında birçok kurumun hattı yan yana durur ve her kurum kendi işi için yolu ayrı zamanda kazar.

**Bir sokağın hikâyesi:** Belediye yeni sokağı asfaltlar. Mart’ta su idaresi ana borusu için yolu kazar ve yamar. Temmuz’da doğalgaz, Ekim’de internet şirketi aynı yolu yeniden açar. Sokağa bina yapılınca bağlantılar için yol bir kez daha kazılır. Yol yamalı kalır; toz, gürültü ve trafik vatandaşa, onarım masrafı kamuya kalır.

**Gerçek sayılar (İstanbul, İBB verisi):**

| Yıl | Kazı ruhsatı | Kazı uzunluğu |
| --- | --- | --- |
| 2017 | 47.648 | 3.669 km |
| 2018 | 50.946 | 2.610 km |
| 2019 (tez yazılana kadar) | 55.233 | 2.342 km |

İBB’de günde ortalama 450 kazı yapılıyor. 2015’te kazılar yüzünden 2.300 km yol toplam 136.800 gün trafiğe kapalı kaldı (Enönü, 2020).

**Sorunun kökü teknik değil, koordinasyon:**

- Ortak, bağlayıcı masa (AYKOME) yalnızca 30 büyükşehirde var.
- Meclis’teki kanun teklifinin (2/3741) gerekçesine göre kurumların programları zamanında paylaşılmıyor, dijital altyapı envanteri yok, yaptırımlar caydırıcı değil.
- İzmir’in su idaresi İZSU, 2023 ve 2024 Sayıştay raporlarında kendi belediyesinin AYKOME’sine ceza ödediği için bulgu aldı (güvenlik önlemi alınmaması, üst kaplama onarımının yapılmaması, alanın temizlenmemesi).
- Belediyeler şikâyetçi: Çeşme (2023), Süleymanpaşa (2021), Edremit (2021, 130 kişilik ekip 24 saat yol onardı), Kepez (“altyapısı bitmeyen sokağa asfalt dökmek yetim hakkıdır”).
- Bugün önce bina yapılıyor, altyapı sonradan bağlanıyor: imar barışında 3.599.867 yapı için başvuru yapıldı ve bu yapılara abonelik kolaylığı sağlandı.

## 2. Çözüm

### Çözüm 1: Yeni mahallede önce altyapı, sonra bina

1. **3B harita:** Uydu ve drone görüntüleriyle bölgenin üç boyutlu modeli.
2. **Sondaj ve zemin etüdü:** Zaten zorunlu; aynı rapor hat güzergâhı ve derinliği için de kullanılır.
3. **Konut tavanı:** Su, kanalizasyon, elektrik, doğalgaz ve zemin için ayrı ayrı “en fazla kaç konut” hesaplanır; en küçüğü tavandır ve imar planına yazılır.
4. **Ortak tasarım:** Bütün hatlar tavana göre bir kez tasarlanır; her parsel sınırına bağlantı ucu, gelecek hatlar için boş boru bırakılır.
5. **Tek kazı:** Koordinasyon merkezi kazıyı tek firmaya yaptırır; kurumlar hatlarını aynı hendeğe döşer.
6. **Tarama ve teslim:** Hendek kapatılmadan taranır, her hat dijital haritaya işlenir, hatlar test edilir.
7. **Ruhsat:** Merkez “Altyapı Hazır Belgesi” verir; belediye yapı ruhsatını bu belgeyle verir.

### Çözüm 2: Mevcut şehirde tek masa, tek kazı, tek harita, tek kapı

| İlke | Ne demek |
| --- | --- |
| Tek masa | Kurumlar kazı planlarını ortak takvime girer; çakışmalar önceden görünür. |
| Tek kazı | Aynı sokaktaki işler tek hendekte birleşir; yol bir kez açılıp kapanır. |
| Tek harita | Yer altındaki hatlar tek dijital haritada görünür. |
| Tek kapı | Vatandaş ve müteahhit başvurusunu tek yere yapar. |

Kurumlar birleştirilmiyor: her kurum kendi hattının ve müşterisinin sahibi kalıyor. Ortak hendeğin maliyeti **taksi kuralıyla** bölünür: hendek parçalara ayrılır, her parçanın bedeli o parçayı kullanan kurumlar arasında eşit paylaşılır.

### Ortak hendek nasıl kazılır?

Plan → tek ekip kazar → hatlar sırayla yerleşir (en derinde kanalizasyon ve su, sonra doğalgaz ve elektrik, en üstte internet; güvenlik mesafeleri yönetmeliğe göre) → her kurum kendi hattını döşer ya da denetler → yedek boru bırakılır → test ve haritaya işleme → hendek bir kez doldurulur, asfalt bir kez dökülür. Acil arızalar koordinasyonu beklemez; onarımdan sonra kayda geçer.

## 3. Tek Kazı platformu

**Federatif mimari:** Her kurum kendi veri tabanını kullanmaya devam eder. Platform yalnızca koordinasyon bilgisini işler. Resmî kararı her zaman AYKOME kurulu ve belediye verir.

### İki teknik yenilik

**1. Federatif çakışma motoru**
- Kurumlar planlı işlerini kendi sistemlerinden API ile (ilk aşamada tablo yükleyerek) gönderir; sistemleri değişmez.
- İşler kazıdan en az 6 ay önce bildirilir (kanun teklifi de aynı süreyi öneriyor).
- Motor aynı yol parçasındaki yakın tarihli işleri ve belediyenin asfalt takvimini karşılaştırır. Örnek: su Mayıs’ta, doğalgaz Eylül’de aynı caddeyi kazacak, belediye Ekim’de asfalt dökecekse motor “bu işleri birleştir, asfalttan önce bitir” önerisi üretir.
- Kararı motor değil, AYKOME kurulu verir.

**2. Gizli eşleştirme**
- Rakip internet operatörleri sokak listelerini birbirine göstermeden gönderir; platform yalnızca kesişen sokakları bulur ve iki tarafa “ortak kazı fırsatı” bildirir.
- İlk aşamada eşleştirmeyi güvenilir aracı olarak AYKOME yapar; ileri aşamada özel küme kesişimi (Private Set Intersection) ile platform bile listeleri açık görmez.
- Hendeğe çok gözlü boş boru konur; her şirket kablosunu kendi gözünden geçirir.

### Minimum veri ilkesi

| Alınan bilgi | Alınmayan bilgi |
| --- | --- |
| Sokak ya da yol parçası | Boru çapı, kablo kapasitesi |
| İş türü | Abone ve müşteri bilgisi |
| Başlangıç ayı | Ticari yatırım planının ayrıntısı |
| Tahmini süre | Hatların ayrıntılı teknik çizimleri |
| Kurum | Fiyat ve ihale bilgisi |

Abone bilgisi alınmadığı için kişisel veri işlenmez. AB 2014/61 Direktifi’nin kurumlardan istediği bilgi listesi (konum ve iş türü, ilgili şebeke, başlangıç ve süre, iletişim) bununla neredeyse aynıdır.

## 4. Mevcut çözümlerden farkımız

| Konu | Bugünkü sistem (AYKOME yazılımları, belediye CBS) | Tek Kazı |
| --- | --- | --- |
| Ne zaman devreye girer | Pratikte kazı başvurusu geldiğinde | Kazıdan en az 6 ay önce, iş plandayken |
| Yeni mahalle | Yapı ruhsatı altyapıdan bağımsız verilir | Altyapı Hazır Belgesi yoksa ve konut tavanı aşılırsa ruhsat verilmez |
| Yeni asfalt | Asfalttan sonra kazandan zemin tahrip bedeli alınır | Bekleyen işler asfalttan önceye çekilir |
| Kurumların verisi | Başvuru formuna elle girilir | Kurumun kendi sisteminden, yalnızca 5 bilgi |
| Rakip şirketler | Planlarını paylaşmaz, ortak kazı olmaz | Gizli eşleştirme ile yalnızca ortak sokaklar görünür |
| Maliyet | Her kurum kendi kazısını baştan sona öder | Ortak hendek, taksi kuralıyla bölüşülür |

## 5. Maliyet: ortak kazı neden daha ucuz

Kazının parasının büyük kısmı borudan değil, yolu açıp kapatmaktan gelir: asfaltı kırmak, kazmak, taşımak, doldurmak ve yeniden asfaltlamak. Ortak kazıda bu işler bir kez yapılır. Bütün hesaplar [`maliyet/maliyet_hesabi.py`](maliyet/maliyet_hesabi.py) ile yeniden üretilebilir (`python3 maliyet/maliyet_hesabi.py`).

**Birim fiyatlar (gerçek belediye tarifeleri)**

| Kalem | Birim fiyat | Kaynak |
| --- | --- | --- |
| Kazı ve nakli | 619,48 TL/m³ | Bursa Osmangazi Belediyesi, 2025 |
| Alt temel dolgu | 1.485,67 TL/m³ | Bursa Osmangazi Belediyesi, 2025 |
| Asfalt yolda BSK yama | 2.962,16 TL/m² | Bursa Osmangazi Belediyesi, 2025 |
| Zemin tahrip bedeli, yenilenmemiş asfalt | 2.112,96 TL/m² | Denizli Büyükşehir Belediyesi, 2026 |
| Zemin tahrip bedeli, yenilenmiş asfalt | 2.992,14 TL/m² | Denizli Büyükşehir Belediyesi, 2026 |

Yeni yapılmış asfaltı kazmak, eski asfalta göre %42 daha pahalı.

**Hendek tipleri (ölçüler varsayım)**

| Hendek | Genişlik × derinlik | Metre başına |
| --- | --- | --- |
| Tek hat | 0,6 × 1,2 m | 3.293 TL |
| İki hat | 0,9 × 1,3 m | 5.129 TL |
| Üç hat | 1,2 × 1,4 m | 7.091 TL |

**400 m’lik örnek sokak** (su 0–300 m, internet 0–400 m, doğalgaz 0–200 m)

| Gösterge | Üç ayrı kazı | Tek ortak kazı | Fark |
| --- | --- | --- | --- |
| Doğrudan inşaat maliyeti | ≈ 2.964 bin TL | ≈ 2.260 bin TL | ≈ 704 bin TL (%24) |
| Asfalta açılan alan | 540 m² | 390 m² | %28 az |
| Kazılan toprak | 648 m³ | 525 m³ | %19 az |
| Yolun kapalı kaldığı gün (varsayım) | 30 | 14 | 16 gün |
| Trafikte ek yakıt (günde 14.000 araç, varsayım) | 42.000 L | 19.600 L | 22.400 L |
| Trafikten gelen CO₂ | ≈ 99 ton | ≈ 46 ton | ≈ 53 ton |

**Taksi kuralıyla kurum payları (bin TL)**

| Kurum | Kullandığı uzunluk | Tek başına kazsa | Ortak kazıda payı |
| --- | --- | --- | --- |
| İnternet | 0–400 m | 1.317 | 1.058 |
| Su | 0–300 m | 988 | 729 |
| Doğalgaz | 0–200 m | 659 | 473 |
| **Toplam** | | **2.964** | **2.260** |

**Bir kazının maliyeti** (ortalama uzunluk: İBB 2018, 2.610 km ÷ 50.946 ruhsat ≈ 51 m)

| Durum | Kurum başına metre maliyeti | 51 m’lik kazıda kurum başına | Tasarruf |
| --- | --- | --- | --- |
| Tek başına | 3.293 TL | ≈ 169 bin TL | – |
| 2 kurum ortak | ≈ 2.565 TL | ≈ 131 bin TL | %22 |
| 3 kurum ortak | ≈ 2.364 TL | ≈ 121 bin TL | %28 |

**Hesaba katılmayan (temkinli bırakılan) maliyetler:** Kesilen asfaltın ömrü 15–20 yıldan yaklaşık 8 yıla iner, birkaç kesik ömrü %50 kısaltabilir (Iowa State Üniversitesi). ABD’deki şehir çalışmalarında kazılan bölgelerde ömür kaybı %6 (Davis) ile %64–66 (Los Angeles) arasında. Her ayrı kazının ruhsat, keşif ve trafik düzenleme masrafı da hesaba katılmadı.

**Dünyadaki kanıt:** ABD Sayıştayı (GAO-12-687R) ortak kazıda yoğun şehirlerde %25–33 tasarruf buldu; bizim %24 bu aralığın hemen altında, yani temkinli. AB’ye göre yol kazmak gibi inşaat işleri altyapı kurulum maliyetinin %80’ine kadarını oluşturuyor.

**İstanbul ölçeği (kaba tahmin):** 2.610 km kazı × 0,6 m × 2.962,16 TL/m² ≈ yalnızca yamada 4,6 milyar TL. Kazı metrelerinin her %10’u önlendiğinde yılda ≈ 460 milyon TL tasarruf.

## 6. Ekonomik model ve geri ödeme

Platformun müşterisi belediyedir. Tek Kazı boru, kablo ya da hendek finanse etmez.

| Kalem | Değer | Not |
| --- | --- | --- |
| Kurulum bedeli | 300 bin TL, ilk yıl bir kez | Varsayım, doğrulanmadı |
| Yıllık hizmet bedeli | 600 bin TL | Varsayım, doğrulanmadı |
| Bir kazıyı ortak hendeğe katmanın tasarrufu | ≈ 71 bin TL | 51 m’de üç ayrı kazı ≈ 506 bin, ortak ≈ 363 bin TL; fark iki kazıya bölünür |
| Bir kazıyı tamamen önlemenin tasarrufu | ≈ 169 bin TL | Örneğin yeni kablo yedek borudan kazısız çekilirse |
| Kendini amorti etmek için gereken | Yılda ≈ 9 birleştirme (ilk yıl ≈ 13) | İstanbul’da yılda 47–55 bin kazı ruhsatı |

- **Ücretsiz pilot → protokol → ihale:** Belediye hizmeti ancak kamu ihalesiyle alabileceği için ilk adım ücretsiz pilottur.
- **Kazı başına komisyon yok:** Amacımız daha az kazı; kazıdan para kazanmak çıkar çatışması yaratır.
- **Hendek finansmanı (3 katman):** Ortak hendeği önce altyapı döner fonu öder, kurumlar paylarını taksi kuralıyla geri koyar. Her kurum kendi borusunu kendi bütçesinden öder. Parsel bağlantı uçlarını arsa sahibi veya müteahhit yapı ruhsatı alırken öder.
- **Belediyenin harç geliri:** Zemin tahrip bedeli yolu onarmak için alınır; kazı azalınca onarım masrafı da azalır.

## 7. Kazanımlar ve veriler

| Kazanım | Veri | Kaynak |
| --- | --- | --- |
| Koordinasyon | İstanbul’da yılda 50.000+ kazı ruhsatı tek takvimde toplanır | Enönü, 2020 |
| 3 iş tek seferde | Üç şantiye dönemi yerine bir; ortak kazıda %25–33 tasarruf | GAO-12-687R |
| Daha düşük maliyet | Kurum başına kazı 169 → 121 bin TL (%28 az) | Belediye birim fiyatları |
| Daha az gürültü | Kırıcı 15 m mesafede 89 dBA, beton kesme 90 dBA; yol işleri için gündüz şantiye sınırı 75 dBA; ölçülen şantiye gürültüsü ortalama 75–80 dBA | FHWA; Uludağ Üniv. Müh. Fak. Dergisi, 2019 |
| Daha az görüntü kirliliği ve şikâyet | İBB Beyaz Masa, Ocak 2020: şikâyetlerin %22,9’u İSKİ, %19,1’i İGDAŞ ile ilgili | İBB İstatistik Ofisi (Birgün) |
| Minimum trafik aksaklığı | İstanbul 2025’te yılda 118 saat kayıpla dünyanın en sıkışık şehri; İngiltere’de kazıların trafiğe maliyeti yılda ≈ 4 milyar £ | INRIX 2025; İngiltere Ulaştırma Bakanlığı |
| Çarpık kentleşmeye son | İmar barışında 3.599.867 yapı için başvuru; Altyapı Hazır Belgesi olmadan ruhsat yok | Bakanlığın TBMM yanıtı |
| Tek harita | İngiltere’de kazılarda yanlışlıkla boru/kablo vurulması yılda 60.000 kez, maliyeti 2,4 milyar £ | İngiltere Ulaştırma Bakanlığı, 2025 |

## 8. Başarı ölçütleri

| Gösterge | Nasıl hesaplanır | Veri kaynağı |
| --- | --- | --- |
| 1. Önlenen tekrar kazı (sayı ve %) | Çakışma motorunun birleştirdiği kazı sayısı; aynı yol parçasının 2 yıl içinde yeniden kazılma oranı (pilot öncesi ve sonrası) | AYKOME kazı ruhsatı kayıtları |
| 2. Yılda kurtarılan kapalı yol günü | Kapalı şerit-gün = kapanan şerit × gün; ayrı kazılar toplamı − ortak kazı | Kazı ruhsatlarındaki süreler |
| 3. Kamu tasarrufu | Asfalt: önlenen kazı × onarım bedeli. Yakıt: günlük araç × araç başına ek yakıt × kurtarılan gün. CO₂: yakıt × 2,35 kg/L | Belediye bütçesi, trafik sayımları |

Destekleyici göstergeler: kazıyla ilgili şikâyet sayısı (Beyaz Masa, CİMER) ve ruhsattan abone bağlantısına geçen gün. Önerilen pilot hedefi: ilk iki yılda tekrar kazı oranını yarıya indirmek.

## 9. Yasal çerçeve ve uygulanabilirlik

- **Mevcut caddeler için yasa değişikliği gerekmez.** Büyükşehirlerde AYKOME kurulu kazı programlarını koordine etmekle zaten görevli ve kararları kurumları bağlıyor (Büyükşehir Belediyeleri Koordinasyon Merkezleri Yönetmeliği, 2006). Tek Kazı kurulun karar destek aracıdır.
- **Büyükşehir olmayan illerde** belediye, kazı izni verdiği kurumlarla protokol yaparak başlayabilir.
- **Yeni mahalle kuralı** (Altyapı Hazır Belgesi olmadan ruhsat yok) kalıcı olacaksa yönetmelik düzenlemesi gerekebilir; pilotta imar planı notu ve protokolle denenir. Bunun için imar hukukçusu görüşü alınmalı.
- **Meclis’teki kanun teklifi 2/3741** (25 Haziran 2026): ulusal altyapı bilgi sistemi, dijital portal, 6 ay önceden bildirim; bildirmeden kazana standart zemin restorasyon bedelinin 5 katı. Teklif bir yasak getirmiyor ve henüz yasalaşmadı.
- **Benzer örnekler:** Organize sanayi bölgelerinde altyapı önce yapılır, fabrika ruhsatı sonra verilir (4562 sayılı Kanun). Almanya’da altyapı güvence altına alınmadan inşaata izin verilmez (BauGB §30). Singapur Marina Bay’de ortak hizmet tüneli var.

## 10. Uygulama planı

1. **Pilot:** Bir yeni imar bölgesinde belediyeyle ücretsiz deneme; önce başlangıç ölçümü.
2. **Protokol:** Sonuçlar üç göstergeyle ölçülür; belediyeyle hizmet protokolü.
3. **Yaygınlaştırma:** Diğer ilçe ve illere; büyükşehirlerde mevcut AYKOME sistemine entegrasyon.

Pilot bölge, aynı yıllarda gelişen benzer bir mahalleyle karşılaştırılır; böylece “önce-sonra” farkı başka etkenlerle karışmaz.

## 11. Demo

[`demo/`](demo/) klasöründe tarayıcıda çalışan, internetsiz açılabilen etkileşimli demo var (Vite + React 18 + TypeScript, Tailwind, react-leaflet, Vitest). **Demodaki bütün veriler örnektir** ve ekranda “Örnek veri” rozetiyle işaretlidir.

```bash
cd demo
npm install
npm run dev      # geliştirme sunucusu
npm test         # birim testleri
npm run build    # tek dosyalık dist/index.html
```

Hazır derlenmiş tek dosya: [`demo/dist/index.html`](demo/dist/index.html); indirip tarayıcıda açmanız yeterli.

Sahneler: görünmeyen fatura, önce altyapı sonra bina (konut tavanı ve ruhsat kilidi), taksi kuralı, gizli eşleştirme, kapanış. Demonun bir sonraki sürümü (çakışma motoru sahnesi, başarı ölçütleri panosu, gerçek fiyatlı taksi değerleri) için hazırlanan geliştirme talimatı: [`docs/antigravity-demo-prompt.md`](docs/antigravity-demo-prompt.md).

## 12. Repo yapısı

```
tek-kazi/
├── README.md                         Bu dosya: projenin özeti
├── docs/
│   ├── proje-taslagi.md              Ayrıntılı proje taslağı (tüm bölümler ve kaynaklar)
│   ├── proje-taslagi.pdf             Taslağın PDF hali
│   ├── sunum-ve-juri-hazirligi.md    3 dk konuşma metni, veri kartları, jüri soruları, prova planı
│   └── antigravity-demo-prompt.md    Demonun güncel sürümü için geliştirme talimatı
├── sunum/
│   ├── Tek_Kazi_Ideathon_Sunum.pdf   Jüri sunumu (PDF, teslim edilen)
│   └── Tek_Kazi_Ideathon_Sunum.pptx  Jüri sunumu (PowerPoint, konuşma notlarıyla)
├── maliyet/
│   ├── maliyet_hesabi.py             Tüm maliyet rakamlarını üreten hesap ve testleri
│   ├── birim_fiyatlar.csv            Kullanılan belediye birim fiyatları ve kaynakları
│   └── hesap_ciktisi.txt             Hesabın çıktısı
└── demo/                             Etkileşimli tarayıcı demosu (kaynak kod + dist/index.html)
```

## 13. Kaynaklar

**Sorun ve veriler**
- R. Enönü, *Kentsel Yönetimlerde Altyapı Yönetim Bilgi Sisteminin Oluşturulması: İBB Örneği*, YL tezi, İbn Haldun Üniversitesi, 2020 — https://openaccess.ihu.edu.tr/bitstreams/e90049e4-ffe6-4635-9cad-4f4244e051fc/download
- Kentsel Altyapı Çalışmalarının Koordinasyonu, Dijital Yönetimi ve Denetimi Hakkında Kanun Teklifi (2/3741), TBMM, 2026 — https://cdn.tbmm.gov.tr/KKBSPublicFile/D28/Y4/T2/WebOnergeMetni/3240971d-7da9-4bb4-a4e1-4f3352968114.pdf
- Sayıştay, İZSU 2023 ve 2024 Düzenlilik Denetim Raporları — https://sayistay.gov.tr/reports/download/OqY77K4YN1-izmir-su-ve-kanalizasyon-idaresi-genel-mudurlugu · https://www.sayistay.gov.tr/reports/download/1aYBjXXYew-izmir-su-ve-kanalizasyon-idaresi-genel-mudurlugu
- Büyükşehir Belediyeleri Koordinasyon Merkezleri Yönetmeliği, Resmî Gazete, 15.06.2006 — https://www.resmigazete.gov.tr/eskiler/2006/06/20060615-3.htm
- Çeşme (Cumhuriyet, 2023) — https://www.cumhuriyet.com.tr/turkiye/baskan-orandan-elektrik-dagitim-firmasina-tepki-2092284
- Süleymanpaşa (Sözcü, 2021) — https://www.sozcu.com.tr/sehri-delik-desik-ettiler-baskan-cildirdi-aldiginiz-para-size-haram-wp6661597
- Edremit (Politikam, 2021) — https://www.politikam.com/edremit-belediyesi-yol-seferberligi-baslatti
- Kepez (Yeni Birlik) — https://www.gazetebirlik.com/yasam/baskan-kocagozden-net-tavir-altyapisi-bitmeyen-sokaga-asfalt-dokmek-yetim-hakkidir/981590

**Maliyet**
- Bursa Osmangazi Belediyesi gelir tarife cetveli — https://www.osmangazi.bel.tr/storage/app/media/raporlar/2026-yili-gelir-tarife-cetveli/2026-gtc-v8.pdf
- Denizli Büyükşehir Belediyesi 2026 ücret tarifesi — https://www2.denizli.bel.tr/userfiles/file/2026%20Y%C4%B1l%C4%B1%20%C3%9Ccret%20Tarife.pdf?v9=
- U.S. GAO, *Broadband Conduit Deployment*, GAO-12-687R, 2012 — https://www.gao.gov/products/GAO-12-687R
- AB 2014/61 Direktifi özeti — https://eur-lex.europa.eu/EN/legal-content/summary/actions-to-reduce-the-costs-of-deployment-of-high-speed-electronic-communications-networks.html
- Iowa State University, TR-566 Tech Brief — https://publications.iowa.gov/19991/7/TR-566%20Tech%20Brief.pdf
- City of Davis, utility cut study, 2022 — https://cityofdavis.org/home/showpublisheddocument/18335/638145747888300000
- City of Los Angeles, utility cut study, 2018 — https://cityclerk.lacity.org/onlinedocs/2014/14-1571_misc_7_04-18-2018.pdf

**Gürültü, trafik, şikâyet, kentleşme**
- FHWA Construction Noise Handbook, Tablo 9.1 — https://www.fhwa.dot.gov/ENVIRONMENT/noise/construction_noise/handbook/handbook09.cfm
- Uludağ Üniversitesi Mühendislik Fakültesi Dergisi, şantiye gürültüsü, 2019 — https://dergipark.org.tr/download/article-file/665112
- İstanbul Mahallî Çevre Kurulu kararı (akşam/gece şantiye sınırları) — https://webdosya.csb.gov.tr/db/istanbul/icerikler/225-i-mc-k-karar-20221109135207.pdf
- INRIX 2025 (Hürriyet Daily News) — https://hurriyetdailynews.com/istanbul-tops-global-traffic-ranking-as-drivers-lost-118-hours-to-congestion-216655
- TomTom Traffic Index, İstanbul — https://www.tomtom.com/traffic-index/city/istanbul/
- İngiltere Ulaştırma Bakanlığı, street works — https://www.gov.uk/government/news/government-to-crack-down-on-disruptive-street-works-to-cut-congestion-and-improve-roads · https://www.gov.uk/government/news/thousands-of-miles-of-roadworks-lifted-ahead-of-easter-as-drivers-set-to-be-500-better-off
- İBB Beyaz Masa, Ocak 2020 (Birgün) — https://www.birgun.net/haber/istanbullular-en-cok-ulasim-igdas-ve-iski-den-sikayetci-290421
- İmar barışı, Bakanlığın TBMM yanıtı (Birgün) — https://www.birgun.net/haber/chp-li-murat-emir-demek-ki-devlet-uyumus-282396
- İmar barışı abonelik kolaylığı (NTV) — https://www.ntv.com.tr/ekonomi/imar-barisinda-odeme-icin-yarin-son-gun,bJ1t7fnCV0eQ1beX7DpbGw

**Yasal ve benzer örnekler**
- Mekânsal Planlar Yapım Yönetmeliği değişikliği, 7 Haziran 2024 — https://www.alomaliye.com/2024/06/07/mekansal-planlar-yapim-yonetmeliginde-degisiklik-07-06-2024/
- 4562 sayılı Organize Sanayi Bölgeleri Kanunu — https://orgtr.org/organize-sanayi-bolgeleri-kanunu-4562-sayili-kanun/
- Baugesetzbuch §30 ve §129 — https://www.gesetze-im-internet.de/bbaug/__30.html · https://www.gesetze-im-internet.de/bbaug/__129.html

Tam kaynak listesi: [`docs/proje-taslagi.md`](docs/proje-taslagi.md).

---

**Not:** Demodaki veriler örnektir. Maliyet hesabındaki hendek ölçüleri, trafik varsayımları ve platform bedelleri varsayımdır ve belgelerde öyle işaretlenmiştir. İngiltere ve ABD verileri yurt dışından alınmış karşılaştırma verileridir.
