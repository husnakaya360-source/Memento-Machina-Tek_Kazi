# Önce altyapı, sonra bina: proje taslağı

Dec 20, 2026 · @Hüsna

## Özet

Projemiz, aynı caddenin su, elektrik, doğalgaz ve internet için ayrı ayrı kazılmasını bitirmeyi hedefliyor. Yeni mahallelerde altyapı kapasitesini aşan yapı ruhsatı baştan kilitlenir. Mevcut caddelerde kurumların kazı planları, kazı başlamadan en az 6 ay önce bir çakışma motorunda karşılaştırılır ve tek kazıda birleştirilir. Bugün ortalama bir kazı bir kuruma yaklaşık 169 bin TL’ye mal oluyor; aynı hendeği üç kurum paylaşınca kurum başına maliyet yaklaşık 121 bin TL’ye iniyor.

| Başlık | Açıklama |
| --- | --- |
| Proje adı | Önce Altyapı, Sonra Bina (demodaki adı: Tek Kazı) |
| Alan | Kentsel altyapı ve belediye hizmetleri |
| Sorun | Aynı yolun farklı kurumlarca tekrar tekrar kazılması: İstanbul’da yılda 47–55 bin kazı ruhsatı, günde ortalama 450 kazı |
| Çözüm | Yeni mahallede Altyapı Hazır Belgesi ve konut tavanı; mevcut caddede federatif çakışma motoru ve gizli eşleştirme |
| Farkımız | Mevcut yazılımlar kazıyı kaydedip ceza keser; biz tekrar kazıyı kazı başlamadan yakalarız |
| Kim yürütür | Büyükşehirlerde mevcut AYKOME kurulu, diğer illerde önce belediye, ileride il altyapı koordinasyon kurulu; Tek Kazı bu kurulların karar destek aracıdır |
| Ürün | Tek Kazı koordinasyon platformu; şimdilik örnek verilerle çalışan, tarayıcıda açılan bir demo |
| Maliyet etkisi | Ortalama bir kazı bugün bir kuruma ≈ 169 bin TL; üç kurum ortak kazınca kurum başına ≈ 121 bin TL (%28 az). 400 m’lik örnek sokakta toplam tasarruf %24. |
| Ekonomik işlevsellik | Platform, yılda yaklaşık 9 kazıyı ortak hendeğe katarak kendi bedelini çıkarır (yıllık 600 bin TL varsayımıyla); İstanbul’da yılda 47–55 bin kazı ruhsatı veriliyor |
| Başarı ölçütleri | Önlenen tekrar kazı oranı, yılda kurtarılan kapalı yol günü, asfalt onarımı ve trafikte yakıt/emisyon tasarrufu |

**Tek cümlelik mesajımız:** Yol bir kez kazılsın, yerin altı tek haritada görünsün, vatandaş tek yere başvursun.

## Problem: aynı yol tekrar tekrar kazılıyor

Bir caddenin altında birçok kurumun hattı yan yana durur ve her kurum kendi işi için yolu ayrı zamanda kazar. Bu, şehirlerde her gün yaşanan, ölçülebilir bir israftır.

**Bir sokağın hikâyesi**

1. Belediye yeni sokağı asfaltlar.
2. Su idaresi ana borusu için yolu kazar ve kapatır.
3. Ertesi yıl doğalgaz şirketi, sonra internet şirketi aynı yolu kazar.
4. Sokağa bina yapılınca su, elektrik ve doğalgaz bağlantısı için yol bir kez daha kazılır.
5. Yol yamalı kalır; toz, trafik ve gürültü vatandaşa, onarım masrafı kamuya kalır.

**Gerçek sayılar (İstanbul)**

[İbn Haldun Üniversitesi’nde 2020’de verilen bir yüksek lisans tezi](https://openaccess.ihu.edu.tr/bitstreams/e90049e4-ffe6-4635-9cad-4f4244e051fc/download), İBB’nin verdiği kazı ruhsatlarını şöyle aktarıyor:

| Yıl | Kazı ruhsatı | Kazı uzunluğu |
| --- | --- | --- |
| 2019 (tez yazılana kadar) | 55.233 | 2.342 km |
| 2018 | 50.946 | 2.610 km |
| 2017 | 47.648 | 3.669 km |

Aynı teze göre İBB’de günde ortalama 450 kazı yapılıyor. 2015’te 2.300 km yol toplam 136.800 gün trafiğe kapalı kalmış. Bu veriler 2015–2019 dönemine ait; güncel sayılar için belediyeye bilgi edinme başvurusu yapılmalı (Uygulama planı bölümü).

**Belediyeler de şikâyetçi**

- **Çeşme, 2023:** Belediye başkanı, elektrik dağıtım şirketinin kazıp kapatmadığı yollar için şirketi defalarca uyardıklarını ve ceza kestiklerini anlattı; sonunda açık kazıları belediye kendisi kapattı ([Cumhuriyet](https://www.cumhuriyet.com.tr/turkiye/baskan-orandan-elektrik-dagitim-firmasina-tepki-2092284)).
- **Süleymanpaşa, 2021:** Belediye başkanı, su idaresi TESKİ’nin kazıp bıraktığı sokakları gezip sert tepki gösterdi ([Sözcü](https://www.sozcu.com.tr/sehri-delik-desik-ettiler-baskan-cildirdi-aldiginiz-para-size-haram-wp6661597)).
- **Edremit, Aralık 2021:** Belediye dışındaki kurumların doğalgaz, fiber, elektrik ve telekom kazılarına ara verildi; bozulan yollar için 130 kişilik ekip 24 saat çalıştı ([Politikam](https://www.politikam.com/edremit-belediyesi-yol-seferberligi-baslatti)).
- **Kepez (Antalya):** Belediye başkanı, altyapısı bitmemiş sokağa asfalt dökmeyi “yetim hakkı” olarak nitelendiriyor ([Yeni Birlik](https://www.gazetebirlik.com/yasam/baskan-kocagozden-net-tavir-altyapisi-bitmeyen-sokaga-asfalt-dokmek-yetim-hakkidir/981590)).

Kazanlar her zaman belediyenin dışındaki şirketler değil. Büyükşehirlerde su idaresi belediyenin kendi kuruluşu; yani bazen belediyenin bir birimi, diğer birimin yaptığı yolu kazıyor.

**Sorunun sokaktaki bedeli: veriler**

| Alan | Veri | Kaynak |
| --- | --- | --- |
| Koordinasyon | İzmir’in su idaresi İZSU, 2023 ve 2024’te kendi belediyesinin AYKOME’sine ceza ödedi; gerekçe: güvenlik önlemi alınmaması, üst kaplama onarımının yapılmaması, çalışma alanının temizlenmemesi | [Sayıştay İZSU 2024 raporu](https://www.sayistay.gov.tr/reports/download/1aYBjXXYew-izmir-su-ve-kanalizasyon-idaresi-genel-mudurlugu) |
| Şikâyet | İBB Beyaz Masa, Ocak 2020: şikâyetlerin %22,9’u İSKİ, %19,1’i İGDAŞ ile ilgili | [Birgün, İBB İstatistik Ofisi](https://www.birgun.net/haber/istanbullular-en-cok-ulasim-igdas-ve-iski-den-sikayetci-290421) |
| Gürültü | Kırıcı 15 m mesafede 89 dBA, beton kesme 90 dBA; Türkiye’de yol işleri için gündüz şantiye sınırı 75 dBA, ölçülen şantiye gürültüsü ortalama 75–80 dBA | [FHWA](https://www.fhwa.dot.gov/ENVIRONMENT/noise/construction_noise/handbook/handbook09.cfm); [Uludağ Üniversitesi Müh. Fak. Dergisi, 2019](https://dergipark.org.tr/download/article-file/665112) |
| Trafik | İstanbul 2025’te sürücü başına yılda 118 saat kayıpla üst üste ikinci kez dünyanın en sıkışık şehri | INRIX 2025, [Hürriyet Daily News](https://hurriyetdailynews.com/istanbul-tops-global-traffic-ranking-as-drivers-lost-118-hours-to-congestion-216655) |
| Trafik, başka ülkede | İngiltere’de kazıların trafiğe maliyeti yılda ≈ 4 milyar £ | [İngiltere Ulaştırma Bakanlığı](https://www.gov.uk/government/news/government-to-crack-down-on-disruptive-street-works-to-cut-congestion-and-improve-roads) |
| Çarpık kentleşme | İmar barışında 3.599.867 yapı için başvuru; yapı kayıt belgesi alanlara abonelik kolaylığı, yani altyapı binadan sonra bağlanıyor | [Birgün, Bakanlığın TBMM yanıtı](https://www.birgun.net/haber/chp-li-murat-emir-demek-ki-devlet-uyumus-282396); [NTV](https://www.ntv.com.tr/ekonomi/imar-barisinda-odeme-icin-yarin-son-gun,bJ1t7fnCV0eQ1beX7DpbGw) |

## Sorunun kökü: neden bugüne kadar çözülemedi

Sorun bilinmeyen bir şey değil; koordinasyon için bir yapı zaten var. Ama bu yapı yalnızca büyükşehirlerde var, orada da iyi işlemiyor ve binaların altyapıdan önce gelmesini engellemiyor.

**1. Ortak masa yalnızca büyükşehirlerde var.** Kurumları aynı masaya oturtan AYKOME, [yönetmeliğe göre](https://www.resmigazete.gov.tr/eskiler/2006/06/20060615-3.htm) büyükşehir belediyesinin içinde kurulan bir merkez. Türkiye’de [30 il büyükşehir](https://mimoza.marmara.edu.tr/~earikboga/yayin/Büyüksehir2025.pdf); kalan 51 ilde kazı iznini belediye veriyor ama herkesi bağlayan zorunlu bir ortak masa bulamadık.

**2. Masa olan yerde de işler aksıyor.** Meclis’teki [kanun teklifinin gerekçesi](https://cdn.tbmm.gov.tr/KKBSPublicFile/D28/Y4/T2/WebOnergeMetni/3240971d-7da9-4bb4-a4e1-4f3352968114.pdf) dört neden sayıyor:

- Kurumlar yatırım programlarını zamanında paylaşmıyor.
- Güncel bir dijital altyapı haritası yok.
- Cezalar caydırıcı değil.
- İlçe belediyeleri ile merkezi kurumlar arasında koordinasyon eksik.

**3. Bugünkü sıra yanlış: önce bina, sonra boru.** İmar Kanunu, belediyelerin plandan sonraki üç ay içinde beş yıllık imar programı hazırlamasını istiyor. Ancak [2005 tarihli bir TBMM Dilekçe Komisyonu kararında](https://www.tbmm.gov.tr/Files/komisyonlar/dilekce/belge/kararlar/karar16.pdf) bu programların yıllarca geciktiği, küçük belediyelerde hiç hazırlanmadığı anlatılıyor. Bakanlık için hazırlanan [2017 tarihli bir rapor](https://webdosya.csb.gov.tr/db/altyapi/icerikler/1_mevcutdurumraporu-20180215130157.pdf) da parça parça yapılan plan değişikliklerinin mevcut altyapıyı yetersiz bıraktığını tespit ediyor.

**4. Her bina bağlantısı ayrı bir kazı.** Binalar farklı yıllarda yapıldığı için her biri su, elektrik ve doğalgaz bağlantısını ayrı ayrı istiyor. [Kocaeli’nin AYKOME yönetmeliğine](https://www.kocaeli.bel.tr/webfiles/userfiles/files/meclis-dokumanlari/karar-ozetleri/21-AYKOME%20%C3%87ALI%C5%9EMA%20Y%C3%96NETMEL%C4%B0%C4%9E%C4%B0-incelendi-son%20hali.pdf) göre bağlantı isteyen kişi talebini kuruma iletiyor, kazı iznini ise kurum alıyor. 30 metreden kısa bu kazıların izni de büyükşehirden değil ilçe belediyesinden çıkıyor.

**Sonuç:** Sorun teknik değil, düzen sorunu. Herkes kendi işini doğru yapıyor ama kimse işin sırasını ve tamamını yönetmiyor.

## Başarı ölçütleri: üç gösterge

Projenin başarısı “daha az trafik, daha az maliyet” gibi genel sözlerle değil, aşağıdaki üç göstergeyle ölçülür. Üçü de belediyenin bugün tuttuğu kayıtlardan hesaplanabilir. Pilot bölgede önce başlangıç değeri ölçülür, sonra her yıl karşılaştırılır.

| Gösterge | Nasıl hesaplanır | Veri kaynağı |
| --- | --- | --- |
| 1. Önlenen tekrar kazı (sayı ve %) | Sayı: çakışma motorunun birleştirdiği kazı sayısı. Oran: aynı yol parçasının 2 yıl içinde yeniden kazılma oranı, pilot öncesi ve sonrası karşılaştırılır. | AYKOME kazı ruhsatı kayıtları |
| 2. Yılda kurtarılan kapalı yol günü | Kapalı şerit-gün = kapanan şerit sayısı × kapalı kalınan gün. Birleştirilen her iş için ayrı kazıların toplamından ortak kazınınki çıkarılır. | Kazı ruhsatlarındaki süreler, trafik yönlendirme izinleri |
| 3. Kamu tasarrufu: asfalt onarımı, yakıt ve emisyon | Asfalt: önlenen kazı × kazı başına ortalama onarım bedeli. Yakıt: günlük araç × araç başına ek yakıt × kurtarılan kapalı gün. Emisyon: yakıt × litre başına CO₂. | Belediye asfalt onarım bütçesi, trafik sayımları |

**Başlangıç noktası:** İstanbul’da 2015’te kazılar yüzünden 2.300 km yol toplam 136.800 gün trafiğe kapalı kaldı. İkinci gösterge bu kaybı doğrudan küçültmeyi hedefler.

**Örnek hesap (varsayımlarla):** Günde 14.000 aracın geçtiği bir cadde, araç başına 0,1 litre ek yakıt. Cadde kapalı kaldığı her gün 1.400 litre fazla yakıt ve yaklaşık 3,3 ton CO₂ demek (litre başına 2,35 kg). Ortak kazı burada 10 kapalı günü önlerse 14.000 litre yakıt ve yaklaşık 33 ton CO₂ tasarruf edilir. Bu değerler varsayım; pilotta gerçek trafik sayımıyla hesaplanır.

**Önerilen pilot hedefi:** İlk iki yılda pilot bölgede tekrar kazı oranını yarıya indirmek. Kesin hedef, başlangıç ölçümünden sonra konur.

## Çözüm 1: yeni mahallelerde önce altyapı, sonra bina

Yeni yapılaşacak bir bölgede bütün hatlar bina yapılmadan, tek seferde döşenir. Kural basit: altyapı teslim edilmeden yapı ruhsatı verilmez.

**Yedi adım**

1. **3B harita:** Uydu ve drone görüntüleriyle bölgenin üç boyutlu modeli çıkarılır: eğim, dereler, mevcut yollar ve hatlar.
2. **Sondaj ve zemin etüdü:** Zeminin taşıma gücü, yeraltı suyu ve deprem riski raporlanır. Bu adım bugün de zorunlu: [Mekânsal Planlar Yapım Yönetmeliği’ne göre](https://www.alomaliye.com/2024/06/07/mekansal-planlar-yapim-yonetmeliginde-degisiklik-07-06-2024/) onaylı etüt olmadan imar planı yapılamıyor. Biz aynı raporu hatların güzergâhı ve derinliği için de kullanıyoruz.
3. **Konut tavanı:** Bölgeye kaç konut yapılabileceği, zeminin ve altyapının taşıyabileceği yüke göre hesaplanır. Su, kanalizasyon, elektrik ve doğalgaz için ayrı ayrı “en fazla kaç konut” bulunur; en küçüğü tavandır ve imar planına yazılır.
4. **Ortak tasarım:** Bütün hatlar bu tavana göre bir kez tasarlanır. Her parselin sınırına bağlantı ucu bırakılır; ileride gerekebilecek hatlar için boş boru konur.
5. **Tek kazı:** Koordinasyon merkezi kazıyı ihaleyle tek bir firmaya yaptırır. Kurumlar, kendilerine verilen döşeme günlerinde hatlarını aynı hendeğe döşer.
6. **Tarama ve teslim:** Hendek kapatılmadan taranır ve her hatın yeri dijital haritaya işlenir. Kurumlar hatlarını test eder, teslim tutanağı imzalanır.
7. **Ruhsat:** Merkez “Altyapı Hazır Belgesi” verir; belediye yapı ruhsatını bu belgeyle verir. Binalar parsel sınırındaki hazır uca bağlanır ve yol bir daha planlı olarak kazılmaz.

**Konut tavanına bir örnek (demodaki örnek değerlerle)**

| Kısıt | En fazla konut |
| --- | --- |
| Zemin ve imar (12 parsel × 4 kat × 3 daire) | 144 |
| Doğalgaz hattı | 150 |
| Atık su kanalı | 157 |
| Elektrik trafosu | 137 |
| İçme suyu | 114 (darboğaz) |

Zemin 144 konuta izin verse de su yalnızca 114 konuta yetiyor; bu yüzden ruhsat en fazla 114 konuta verilir. Sayılar örnektir, gerçek projede kurumların kapasite verisi kullanılır.

**Katı ve esnek kural:** Katı hâlde ruhsat ancak belgeden sonra verilir. Esnek hâlde ruhsat erken verilebilir, ama oturma izni (iskân) altyapı teslim edilene kadar verilmez. Sunumda katı kuralı savunuyoruz; esnek hâli “inşaat gecikir mi?” sorusuna yedek cevap olarak tutuyoruz.

## Çözüm 2: tek çatı ve mevcut caddeler için araçlar

Kurumları tek şirkette birleştirmiyoruz; her kurum kendi hattının ve müşterisinin sahibi olarak kalıyor. Birleştirdiğimiz şey, onların işinin planlanması, kazısı, kaydı ve başvurusu.

**Benzetme: alışveriş merkezi.** AVM’de her mağaza kendi markasını satar ama koridorları, güvenliği ve tadilat günlerini tek yönetim belirler. Koordinasyon merkezi AVM yönetimi, kurumlar mağazalar, ortak hendek de ortak koridordur.

| Tek ... | Ne demek? | Bugün nasıl? |
| --- | --- | --- |
| Tek masa | Bütün kurumlar yıllık planlarını aynı masaya koyar, kimin nerede ne zaman kazacağına birlikte karar verilir | Planlar geç ve eksik geliyor |
| Tek kazı | Yol bir kez açılır, her kurum hattını aynı hendeğe döşer, yol bir kez kapanır | Aynı yol dört kez açılıyor |
| Tek harita | Yerin altındaki bütün hatlar taranmış ve güncel olarak tek dijital haritada durur | Her kurumun kaydı kendinde; borular kazara kesilebiliyor |
| Tek kapı | Bina sahibi bağlantı için dört kuruma değil, tek yere başvurur | Dört ayrı kuruma ayrı başvuru yapılıyor |

**Mevcut caddeler için üç araç**

- **Gizli eşleştirme:** Kurumlar, özellikle birbirine rakip internet şirketleri, gelecek yılın kazı planlarını birbirine göstermek istemeyebilir. Sistem iki listeyi karşılaştırır ve yalnızca ortak sokakları gösterir; gerisini kimse görmez.
- **Taksi kuralı:** Ortak hendeğin maliyeti adil bölünür. Hendek parçalara ayrılır ve her parçanın maliyeti o parçayı kullanan kurumlar arasında eşit bölünür; taksiden farklı duraklarda inen yolcular gibi.
- **Görünmeyen fatura:** Her kazının trafikte kaybedilen zaman, yakıt ve karbon maliyeti hesaplanarak görünür kılınır. Böylece “az kazmak” bir tasarruf olarak ölçülebilir.

**Taksi kuralı örneği (örnek değerler, bin TL)**

| Kurum | Kullandığı uzunluk | Tek başına kazsa (bin TL) | Ortak kazıda payı (bin TL) |
| --- | --- | --- | --- |
| İnternet | 0–400 m | 1.317 | 1.058 |
| Su | 0–300 m | 988 | 729 |
| Doğalgaz | 0–200 m | 659 | 473 |
| **Toplam** |  | **2.964** | **2.260** |

Hendek parçaları 0–200 m için 1.418, 200–300 m için 513, 300–400 m için 329 bin TL tutuyor. Ortak kazı kurumlara toplam yaklaşık 704 bin TL (%24) kazandırıyor; her kurumun payı tek başına kazdığından %20–28 daha az. Tutarlar gerçek belediye birim fiyatlarıyla hesaplandı; ayrıntısı “Maliyet: ortak kazı neden daha ucuz” bölümünde.

**İnternette rekabet:** Su, elektrik ve doğalgazda her bölgede tek bir yetkili kurum var. İnternette ise birden fazla rakip şirket olduğu için hendeğe çok gözlü boş boru konur; her şirket kablosunu kendi gözünden yolu kırmadan geçirir.

### Tek Kazı platformu: teknik mimari

Tek Kazı, kurumların mevcut sistemlerini birbirine bağlayan bir koordinasyon platformu; yeni ve merkezi bir altyapı veri tabanı kurmaz. Her kurum kendi verisini kendi sisteminde tutar, platforma yalnızca izin verdiği bilgiyi gönderir.

*Diagram: Kurumlar verisini kendinde tutar, platform yalnızca planları eşleştirir (Tek Kazı teknik mimarisi · 5 kaynak, 3 katman)*

Kurumların planları ortak bir formata çevrilir, motor aynı sokaktaki işleri bulur ve resmî kararı her zaman AYKOME ile belediye verir.

**Bu yaklaşımın adı: federatif entegrasyon**

- Her kurum kendi veri tabanını kullanmaya devam eder; kayıtları değiştirilmez.
- İlk aşamada yalnızca koordinasyon bilgisi gerekir: kazı yapılacak bölge, iş türü, planlanan tarih, süre ve kurum.
- Boruların ve kabloların tam yeri gibi hassas bilgiler paylaşılmaz; her kurum yalnızca yetkisi olan veriyi görür.
- Rakip internet şirketleri için gizli eşleştirme kullanılır: planlar karşılaştırılır, yalnızca ortak sokaklar görünür.

**Neden böyle?** Kurumların verisini tek bir yere toplamayı istemek, “verimizi vermeyiz” itirazına takılır ve kritik altyapı için güvenlik riski doğurur. Federatif yapıda bu iki sorun da ortadan kalkar.

### İki teknik yenilik: çakışma motoru ve gizli eşleştirme

Bugünkü AYKOME yazılımları ve belediye CBS haritaları kazıyı çoğunlukla başvuru geldiğinde kaydeder. Tek Kazı ise aynı yolun ikinci kez kazılacağını kazı başlamadan yakalar. Bunu iki özellikle yapar.

**1. Federatif çakışma motoru**

- Kurumların mevcut sistemleri değişmez. Her kurum, kendi sisteminden bir API bağlantısıyla (ilk aşamada tablo yükleyerek) planlı işlerini gönderir.
- İşler kazıdan en az 6 ay önce bildirilir. Meclis’teki kanun teklifi de aynı 6 aylık bildirim süresini öneriyor.
- Motor, aynı yol parçasında birbirine yakın tarihli işleri ve belediyenin asfalt takvimini karşılaştırır. Örnek: su idaresi Mayıs’ta, doğalgaz Eylül’de aynı caddeyi kazacaksa ve belediye Ekim’de asfalt dökecekse, motor “bu üç işi birleştir, asfalttan önce bitir” önerisi üretir.
- Kararı motor değil, AYKOME kurulu verir. Motor kurulun önüne hazır bir çakışma listesi koyar.

**2. Gizli eşleştirme**

- Rakip internet operatörleri hangi sokaklara kablo döşeyeceğini birbirine göstermek istemez; bu, ortak kazının önündeki en büyük ticari engel.
- Her operatör sokak listesini platforma gönderir. Platform yalnızca iki listede de olan sokakları bulur ve iki tarafa “bu sokakta ortak kazı fırsatı var” der. Hiçbir operatör diğerinin listesinin geri kalanını görmez.
- İlk aşamada eşleştirmeyi güvenilir aracı olarak AYKOME yapar. İleri aşamada “özel küme kesişimi” (Private Set Intersection) denen şifreleme yöntemiyle platform bile listeleri açık görmeden kesişimi bulabilir.
- Demodaki “Gizli eşleştirme” sekmesi bu akışı örnek verilerle gösteriyor.

## Mevcut çözümlerden farkımız

**Tek cümleyle:** Mevcut yazılımlar kazı başvurusunu kaydeder ve kural dışı kazıya ceza keser. Biz ise yeni mahallede altyapı kapasitesini aşan ruhsatı baştan kilitliyor, mevcut caddede kazı başlamadan çakışmayı yakalıyoruz.

| Konu | Bugünkü sistem (AYKOME yazılımları, belediye CBS) | Tek Kazı |
| --- | --- | --- |
| Ne zaman devreye girer | Pratikte kazı başvurusu geldiğinde. Kurumlardan yıllık program istenir ama kanun teklifinin gerekçesine göre programlar zamanında paylaşılmıyor. | Kazıdan en az 6 ay önce, iş henüz plandayken |
| Yeni mahalle | Yapı ruhsatı, altyapının hazır olup olmamasından bağımsız verilir | Altyapı Hazır Belgesi olmadan ve konut tavanı aşılırsa ruhsat verilmez |
| Yeni asfalt | Asfalttan sonra kazan kurumdan zemin tahrip bedeli alınır | Bekleyen işler asfalttan önceye çekilir |
| Kurumların verisi | Başvuru formuna elle girilir | Kurumun kendi sisteminden, yalnızca 5 bilgi alınır |
| Rakip şirketler | Planlarını paylaşmaz, ortak kazı olmaz | Gizli eşleştirme: yalnızca ortak sokaklar görünür |
| Maliyet | Her kurum kendi kazısını baştan sona öder | Ortak hendek, kullanılan mesafeye göre bölüşülür (taksi kuralı) |

Kısacası bugünkü sistem sorunu kazıdan sonra cezalandırıyor; Tek Kazı tekrar kazının oluşmasını önlüyor.

## Kim ne yapar: roller ve koordinasyon merkezi

Modelde beş rol var; işi koordinasyon merkezi yönetiyor, hatları ise yine kurumlar döşüyor. Bu alanda “yatırımcı” kelimesi borsa yatırımcısı anlamına gelmiyor; [AYKOME yönetmeliklerinde](https://www.erzurum.bel.tr/site/dosya/dosya/301020231634041c3992f27cd944e597cfa3822c65c17e.pdf) yerin altına yatırım yapan kamu kurumlarına ve özel şirketlere deniyor.

| Rol | Kim? | Bugün ne yapıyor? | Modelimizde ne yapıyor? |
| --- | --- | --- | --- |
| Yolun sahibi | Belediye | Kazı izni verir, yolu onarır | Altyapı Hazır Belgesi olmadan yapı ruhsatı vermez |
| Ortak masa | AYKOME veya il koordinasyon kurulu | Kurumların planlarını birleştirir, kazı izni verir | Kazıyı tek seferde yaptırır, haritayı tutar, belgeyi verir |
| Yatırımcı kuruluşlar | Su idaresi, elektrik ve doğalgaz dağıtım şirketleri, internet operatörleri | Her biri ayrı zamanda kendi kazısını yapar | Ortak hendeğe hattını döşer, hendeğin payını öder |
| Binayı yapan | Müteahhit veya arsa sahibi | Bina bitince bağlantı ister, yeni kazı açılır | Ruhsat alırken bağlantı ucunun bedelini öder |
| Vatandaş | Sokakta yaşayanlar | Toz, trafik ve gürültüye katlanır | Yolu bir kez kazılmış bulur, tek yere başvurur |

**Koordinasyon merkezi nerede kurulur?** Büyükşehirlerde yeni bir kurum kurulmaz; mevcut AYKOME güçlendirilir. Büyükşehir olmayan illerde ise aynı işi yapacak bir il kurulu gerekir. Meclis’teki [kanun teklifi](https://cdn.tbmm.gov.tr/KKBSPublicFile/D28/Y4/T2/WebOnergeMetni/3240971d-7da9-4bb4-a4e1-4f3352968114.pdf) de bu yapıyı öneriyor: büyükşehirde mevcut merkez kurula dönüşüyor, diğer illerde kurul il belediyesi ya da il özel idaresi içinde yer alıyor.

**Merkezin yaptıkları**

- Ortak planı ve kazı takvimini çıkarır.
- Kazıyı ihaleyle tek bir firmaya yaptırır ve sahada denetler.
- Kurumlara hendekte döşeme günü verir.
- Hendeği kapatmadan taratır ve dijital haritaya işler.
- Hendeğin maliyetini taksi kuralıyla kurumlara böler.
- Altyapı Hazır Belgesi’ni verir.
- Bağlantı başvurularını tek kapıdan alıp kurumlara dağıtır.

**Merkezin yapmadıkları**

- Elektrik, su ya da gaz satmaz; faturayı kurumlar kesmeye devam eder.
- Kurumların borusunu veya kablosunu sahiplenmez.
- Tarifeleri belirlemez.
- Arızalı hattı onarmaz; onarımı hattın sahibi yapar, merkez kaydını tutar.

**Merkez neden kazıyı kendisi yaptırıyor?** Bugün her kurum kendi firmasıyla kazıyor ve sorumluluk dağılıyor. Tek firma, tek takvim ve tek sorumlu olunca hendek bir kez açılır, bir kez kapanır. Benzetmeyle: hasta bir kez ameliyat edilir; cerrah, anestezi uzmanı ve hemşire aynı ameliyatta kendi işini yapar.

### Kurumlar arası koordinasyon modeli: kamu yetkisi ve platform

Resmî yetki belediyede ve AYKOME’de kalır; Tek Kazı platformu bu yetkiyi kullanan ekibe teknoloji ve süreç desteği verir. Platform kurumları hukuken zorlayan bir makam değil, birlikte çalışmalarını kolaylaştıran bir araçtır.

| Konu | Kimde kalır? |
| --- | --- |
| Kazı izni, ortak takvimin onayı, Altyapı Hazır Belgesi, yapı ruhsatı, denetim, uyuşmazlıkların çözümü | Belediye ve AYKOME (kamu yetkisi) |
| Plan eşleştirme, çakışma tespiti, konut tavanı hesabı, takvim önerisi, tarama kayıtlarının takibi, raporlama | Tek Kazı platformu |
| Plan paylaşımı, kendi hattının malzemesi ve döşemesi | Altyapı kurumları |
| Ortak hendeğin maliyeti | Kurumlar arasında, taksi kuralıyla |

**Mevcut bir caddede örnek senaryo**

1. Belediye bir mahallenin yollarını yenilemeyi planlar ve sisteme girer.
2. Su idaresi aynı bölgedeki boru yenileme planını, internet operatörü de fiber planını bildirir.
3. Platform üç işin aynı sokaklarda olduğunu tespit eder ve ortak bir takvim önerir.
4. AYKOME öneriyi değerlendirip onaylar; kurumlar takvime göre hatlarını döşer.
5. Asfalt en son dökülür ve yol bir kez kapanır.

**Yeni bir mahallede**

Platform konut tavanını hesaplar, döşeme günlerini planlar ve hendek taramalarını kayıt altına alır. Hangi kurumun hattını test ettiğini de izler. Altyapı Hazır Belgesi’ni vermek ve ruhsatı durdurmak ise belediyenin ve AYKOME’nin yetkisidir; platform yalnızca bu kararın dayanacağı bilgiyi hazırlar.

**Mevcut sistemlerin üzerine kurulur.** Bazı AYKOME’lerin zaten dijital başvuru sistemi var; örneğin [Kocaeli’de](https://www.kocaeli.bel.tr/files/uploads/documents/1737613272_aykome-calisma-yonetmeligi_-11112022-tarih-607-karar-nodoc.doc) AYKOME üyesi kurumlar başvurularını YBS adı verilen sistemden yapmak zorunda. Platform bu sistemlerin yerine geçmez; onların üzerine planlama ve eşleştirme katmanı ekler.

### Minimum veri ve yasal çerçeve

Model bugün başlatılabilir: kurumlardan ticari ya da kişisel veri istemiyor ve mevcut AYKOME yetkisiyle çalışıyor. Uygulamaya karşı en sık söylenecek iki itiraz “kurumlar veri paylaşmaz” ve “yasa değişikliği gerekir”; ikisinin cevabı aşağıda.

**Minimum veri ilkesi:** Çakışmayı bulmak için yalnızca beş bilgi yeterli.

| Alınan bilgi | Alınmayan bilgi |
| --- | --- |
| Sokak ya da yol parçası | Boru çapı, kablo kapasitesi |
| İş türü (su, doğalgaz, elektrik, internet) | Abone ve müşteri bilgisi |
| Başlangıç ayı | Ticari yatırım planının ayrıntısı |
| Tahmini süre | Hatların ayrıntılı teknik çizimleri |
| Kurum | Fiyat ve ihale bilgisi |

Abone bilgisi alınmadığı için sistemde kişisel veri işlenmez. Kurumların ticari sırrı sayılabilecek bilgiler de sistemin dışında kalır.

**Yasa değişikliği beklemeden:** Büyükşehirlerde AYKOME kurulu, kurumların kazı programlarını koordine etmekle zaten görevli ve kararları kurumları bağlıyor. Tek Kazı bu kurulun karar destek aracı olarak çalışır: çakışma listesini hazırlar, kararı kurul verir. Büyükşehir olmayan illerde belediye, kazı izni verdiği kurumlarla protokol yaparak başlayabilir.

**Düzenleme gerekebilecek tek parça:** Yeni mahalledeki “Altyapı Hazır Belgesi olmadan ruhsat yok” kuralının kalıcı olması için yönetmelik düzenlemesi gerekebilir. Pilotta bu kural belediyenin imar planı notu ve kurumlarla yapılan protokolle denenir; bunun mümkün olup olmadığı bir imar hukukçusuna danışılmalı.

## Maliyet: ortak kazı neden daha ucuz

Gerçek belediye birim fiyatlarıyla hesaplandığında ortak kazı, doğrudan inşaat maliyetinde yaklaşık %24 tasarruf sağlıyor. Asfalt ömrü ve trafik kayıpları eklenince fark büyüyor. Aşağıdaki tablo 400 metrelik örnek sokağın özeti.

| Gösterge | Üç ayrı kazı | Tek ortak kazı | Fark |
| --- | --- | --- | --- |
| Doğrudan inşaat maliyeti | ≈ 2.964 bin TL | ≈ 2.260 bin TL | ≈ 704 bin TL (%24) |
| Asfalta açılan alan | 540 m² | 390 m² | 150 m² (%28) |
| Kazılan toprak | 648 m³ | 525 m³ | 123 m³ (%19) |
| Asfalttaki ayrı yama sayısı | 3 | 1 | 2 yama daha az |
| Yolun kapalı kaldığı gün (varsayım) | 30 | 14 | 16 gün |
| Trafikte ek yakıt (günde 14.000 araç, varsayım) | 42.000 L | 19.600 L | 22.400 L |
| Trafikten gelen CO₂ | ≈ 99 ton | ≈ 46 ton | ≈ 53 ton |

**Neden ucuzluyor?** Kazının parasının büyük kısmı borudan değil, yolu açıp kapatmaktan gelir. Avrupa Birliği’nin tahminine göre yol kazmak gibi inşaat işleri, internet altyapısı kurmanın maliyetinin [%80’ine kadarını](https://eur-lex.europa.eu/EN/legal-content/summary/actions-to-reduce-the-costs-of-deployment-of-high-speed-electronic-communications-networks.html) oluşturuyor.

| İş kalemi | Üç ayrı kazıda | Tek ortak kazıda |
| --- | --- | --- |
| Asfaltı kesmek ve kırmak | 3 kez | 1 kez |
| Toprağı kazıp taşımak | 3 ayrı hendek, 648 m³ | 1 geniş hendek, 525 m³ |
| Dolgu ve sıkıştırma | 3 kez | 1 kez |
| Asfalt yaması | 3 ayrı yama, 540 m² | 1 yama, 390 m² |
| Ruhsat, keşif, trafik düzenlemesi, şantiye kurulumu | 3 kez | 1 kez |

**Kullandığımız birim fiyatlar (gerçek belediye tarifeleri)**

| Kalem | Birim fiyat | Kaynak |
| --- | --- | --- |
| Altyapı kurumları için kazı ve nakli | 619,48 TL/m³ | [Bursa Osmangazi Belediyesi gelir tarifesi](https://www.osmangazi.bel.tr/storage/app/media/raporlar/2026-yili-gelir-tarife-cetveli/2026-gtc-v8.pdf), 2025 |
| Alt temel dolgu | 1.485,67 TL/m³ | Aynı tarife, 2025 |
| Asfalt yolda BSK yama | 2.962,16 TL/m² | Aynı tarife, 2025 |
| Zemin tahrip bedeli, üst kaplaması yenilenmemiş asfalt | 2.112,96 TL/m² | [Denizli Büyükşehir Belediyesi ücret tarifesi](https://www2.denizli.bel.tr/userfiles/file/2026%20Y%C4%B1l%C4%B1%20%C3%9Ccret%20Tarife.pdf?v9=), 2026 |
| Zemin tahrip bedeli, üst kaplaması yenilenmiş asfalt | 2.992,14 TL/m² | Aynı tarife, 2026 |

Denizli’deki iki satır önemli: yeni yapılmış asfaltı kazmanın bedeli, eski asfalta göre %42 daha yüksek. Yani belediyeler, yeni asfaltın kazılmasının ek zarar verdiğini kendi tarifelerinde zaten kabul ediyor.

**Örnek sokak hesabı**

Sokak 400 m: su 0–300 m, internet 0–400 m, doğalgaz 0–200 m. Hendek ölçüleri varsayım; fiyatlar Osmangazi tarifesinden. Metre başına maliyet şöyle hesaplanıyor:

```latex
\text{Metre başına maliyet} = \text{genişlik} \times \text{derinlik} \times (\text{kazı ve nakli} + \text{dolgu}) + \text{genişlik} \times \text{asfalt yama}
```

| Hendek tipi | Genişlik × derinlik | Kazı hacmi (m³/m) | Kazı, nakil ve dolgu | Asfalt yama | Metre başına |
| --- | --- | --- | --- | --- | --- |
| Tek hat | 0,6 × 1,2 m | 0,72 | 1.516 TL | 1.777 TL | 3.293 TL |
| İki hat | 0,9 × 1,3 m | 1,17 | 2.463 TL | 2.666 TL | 5.129 TL |
| Üç hat | 1,2 × 1,4 m | 1,68 | 3.537 TL | 3.555 TL | 7.091 TL |

| Senaryo ve bölüm | Hendek tipi | Uzunluk | Tutar |
| --- | --- | --- | --- |
| Üç ayrı kazı | Tek hat | 900 m (300 + 400 + 200) | ≈ 2.964 bin TL |
| Ortak kazı, 0–200 m | Üç hat | 200 m | ≈ 1.418 bin TL |
| Ortak kazı, 200–300 m | İki hat | 100 m | ≈ 513 bin TL |
| Ortak kazı, 300–400 m | Tek hat | 100 m | ≈ 329 bin TL |
| **Ortak kazı toplamı** |  |  | **≈ 2.260 bin TL** |
| **Fark** |  |  | **≈ 704 bin TL (%24)** |

Kurumların bu tutarı nasıl paylaştığı Çözüm 2’deki taksi kuralı tablosunda. Hesap bilerek temkinli tutuldu; aşağıdaki maliyetler hesaba katılmadı.

**Hesaba girmeyen görünmeyen maliyetler**

| Hesaba katılmayan maliyet | Bulgu | Kaynak |
| --- | --- | --- |
| Asfalt ömrü kaybı | Yeni asfalt 15–20 yıl dayanır; bir kez kesilince ömrü ≈ 8 yıla iner, birkaç kesik ömrü %50 kısaltabilir | [Iowa State Üniversitesi, TR-566](https://publications.iowa.gov/19991/7/TR-566%20Tech%20Brief.pdf) |
| Kazılan bölgede ömür kaybı | ABD şehir çalışmalarında %6 ile %64–66 arası | [Davis, 2022](https://cityofdavis.org/home/showpublisheddocument/18335/638145747888300000); [Los Angeles, 2018](https://cityclerk.lacity.org/onlinedocs/2014/14-1571_misc_7_04-18-2018.pdf) |
| Yeni asfaltı kesme farkı | İkinci ve üçüncü kazı yeni asfaltı keserse zemin tahrip bedeli %42 artar | Denizli BB 2026 tarifesi |
| Her kazının sabit masrafları | Ruhsat, keşif, dosya işlemi, trafik düzenlemesi ve şantiye kurulumu her ayrı kazıda yeniden ödenir | Belediye gelir tarifeleri |

**Dünyadaki kanıt**

| Kaynak | Bulgu | Bizim için anlamı |
| --- | --- | --- |
| [ABD Sayıştayı, GAO-12-687R (2012)](https://www.gao.gov/products/GAO-12-687R) | Yol çalışmasıyla aynı anda boru döşemede %25–33 tasarruf (San Francisco ve bir eyalet karayolu idaresinin tahmini); Utah kırsalında mil başına ≈ %15,5 | Bizim %24 hesabımız bu aralığın hemen altında, yani temkinli |
| Aynı rapor, Utah örneği | 19,36 millik yol projesinde boru ve fiber döşeme toplam bütçenin ≈ %7’si | Hendeğe yedek boru koymak ucuz |
| [AB 2014/61 Direktifi](https://eur-lex.europa.eu/EN/legal-content/summary/actions-to-reduce-the-costs-of-deployment-of-high-speed-electronic-communications-networks.html) | İnşaat işleri altyapı kurulum maliyetinin %80’ine kadarı; kurumlar planlanan kazı bilgilerini (konum, iş türü, başlangıç, süre, iletişim) paylaşmalı | Bizim 5 bilgilik minimum veri listemiz bununla neredeyse aynı |

**Ölçek: İstanbul için kaba bir tahmin**

| Adım | Değer | Dayanak |
| --- | --- | --- |
| İBB’nin izin verdiği kazı uzunluğu (2018) | 2.610 km (50.946 ruhsat) | Enönü, 2020 |
| Hendek genişliği | 0,6 m | Varsayım |
| Asfaltta açılan alan | ≈ 1,57 milyon m² | 2.610 km × 0,6 m |
| Asfalt yama birim fiyatı | 2.962,16 TL/m² | Osmangazi, 2025 |
| Yalnızca yama maliyeti | ≈ 4,6 milyar TL / yıl | Alan × fiyat |
| Kazı metrelerinin %10’u önlenirse | ≈ 460 milyon TL / yıl tasarruf | Yama maliyetinin %10’u |

Bu, İstanbul’un 2018 kazı uzunluğunu başka bir şehrin 2025 fiyatıyla birleştiren kaba bir ölçek hesabı; gerçek değer için İBB’den güncel veri istenmeli.

### Bir kazının maliyeti ve platformun geri ödemesi

Bugün ortalama bir kazı bir kuruma yaklaşık 169 bin TL’ye mal oluyor. Platform, temkinli hesapla yılda yaklaşık 9 kazıyı ortak hendeğe katarak kendi bedelini çıkarıyor. Ortalama kazı uzunluğu, İBB’nin 2018 verisinden hesaplandı: 2.610 km ÷ 50.946 ruhsat ≈ 51 m.

| Durum | Kurum başına metre maliyeti | 51 m’lik ortalama kazıda kurum başına | Tasarruf |
| --- | --- | --- | --- |
| Kurum tek başına kazar | 3.293 TL | ≈ 169 bin TL | – |
| 2 kurum ortak kazar | ≈ 2.565 TL | ≈ 131 bin TL | %22 |
| 3 kurum ortak kazar | ≈ 2.364 TL | ≈ 121 bin TL | %28 |

Ortalama kazı uzunluğu yıldan yıla değişiyor (2017–2019 arası 42–77 m). Bu yüzden tek bir kazının maliyeti kabaca 140–250 bin TL aralığında. Rakamlar yalnızca yolu açıp kapatma maliyeti; boru, kablo ve döşeme ekibinin parası her durumda ayrıca ödenir.

| Geri ödeme kalemi | Değer | Not |
| --- | --- | --- |
| Platformun yıllık hizmet bedeli | 600 bin TL | Varsayım, piyasa araştırmasıyla doğrulanmadı |
| Kurulum bedeli | 300 bin TL, ilk yıl bir kez | Varsayım |
| Bir kazıyı ortak hendeğe katmanın tasarrufu | ≈ 71 bin TL | 51 m’de üç ayrı kazı ≈ 506 bin TL, ortak kazı ≈ 363 bin TL; 143 bin TL’lik fark, birleştirilen 2 kazıya bölünür |
| Bir kazıyı tamamen önlemenin tasarrufu | ≈ 169 bin TL | Örneğin yeni kablo, yedek borudan kazısız çekilirse |
| Kendini amorti etmek için gereken | Yılda ≈ 9 birleştirme (ilk yıl ≈ 13) ya da ≈ 4 tamamen önlenen kazı | 600 bin ÷ 71 bin; ilk yıl 900 bin ÷ 71 bin |
| Karşılaştırma | İstanbul’da yılda 47–55 bin kazı ruhsatı (2017–2019) | Enönü, 2020 |

Bu hesap asfalt ömrü kaybını, her kazının sabit masraflarını ve trafikteki kayıpları içermiyor; gerçek geri ödeme daha hızlı olur. Belediyeye anlatılacak cümle: “Platformun yıllık bedeli, yılda 9 kazıyı birleştirmekle karşılanıyor; İstanbul’da yılda 50 binden fazla kazı ruhsatı veriliyor.”

## Finansman: para kimden, ne zaman gelir

Modelin en zor sorusu para, çünkü altyapı binalardan ve abonelerden önce yapılıyor. Çözümümüz masrafı üç katmana ayırmak ve ödemeyi zamana yaymak.

| Katman | Neyi kapsar | Kim öder | Ne zaman |
| --- | --- | --- | --- |
| Ortak hendek | Kazı, dolgu, tarama, asfalt | Önce merkezin altyapı fonu; sonra kurumlar paylarını taksi kuralıyla fona geri öder | Fon kazı yılında, kurumlar hatlar devreye girince |
| Kurumun kendi hattı | Su ve gaz boruları, elektrik ve fiber kabloları | Her kurum kendi bütçesinden, bugün olduğu gibi | Takvimdeki yılda; elektrik için EPDK onaylı beş yıllık plana önceden yazılarak |
| Parsel uçları ve boş borular | Her parselin sınırına kadar bağlantı ucu, gelecek hatlar için yedek boru | Arsa sahibi veya müteahhit | Yapı ruhsatı alınırken |

**Para kaynakları**

- **Harcamalara katılma payı (bugün var):** [2464 sayılı Belediye Gelirleri Kanunu](https://sayistay.gov.tr/files/4888_der71m4.pdf), belediyenin yol, su ve kanalizasyon harcamalarını bu hizmetten yararlanan taşınmaz sahiplerinden almasına izin veriyor. Ancak [pay, taşınmazın vergi değerinin yüzde 2’siyle sınırlı](https://www.fatiharas.com/kanalizasyon-katilim-payi/); tek başına yetmez.
- **Değer artış payı (bugün var, yönü değişmeli):** Plan değişikliğiyle arsanın kazandığı değerin [yüzde 90’ı devlete ödeniyor](https://www.alomaliye.com/2025/11/22/imar-plani-degisikligine-dair-deger-artis-payi-uygulama-yonetmeligi/). Büyükşehirlerde bu para dörde bölünüyor: büyükşehir, ilçe belediyesi, kentsel dönüşüm hesabı ve genel bütçe yaklaşık yüzde 25’er pay alıyor. Önerimiz: belediyelere düşen payın, yoğunluğu artan bölgenin altyapısına ayrılması.
- **Altyapı döner fonu (yeni):** Merkez ilk kazıyı bu fondan öder. Para kurumların hendek payları, bağlantı ucu bedelleri ve katılma paylarıyla geri döner; fon sıradaki bölgeye geçer. Başlangıç sermayesi belediye bütçesinden veya İller Bankası gibi bir kamu kredisinden gelebilir.

**Benzetme:** Apartmanın çatısı aktığında yönetici tamiri kasadan öder, daireler paylarını aidatla geri koyar. Altyapı fonu da böyle bir kasa: önce öder, sonra toplar, sonra bir sonraki işe geçer.

**Başka bir ülkede işleyen örnek:** Almanya’da yol gibi erişim altyapısının [en az yüzde 10’unu belediye üstleniyor](https://www.gesetze-im-internet.de/bbaug/__129.html); kalanı arsa sahiplerinden katkı payı olarak alınabiliyor.

**Arsa sahibi neden kabul eder?** Altyapısı hazır arsada inşaat hemen başlar ve bağlantı için aylarca beklenmez. Ödenen para, bugün dağınık ve sürprizli ödenen bağlantı masraflarının tek seferlik ve önceden bilinen hâlidir.

### Ekonomik model: platform nasıl para kazanır?

Platformun ana müşterisi belediyedir; gelir, kurulum bedeli ile yıllık hizmet bedelinden gelir. Altyapının parası ile platformun parası birbirinden ayrıdır: Tek Kazı boru, kablo ya da hendek finanse etmez.

| Gelir kalemi | Ne karşılığında? | Ne zaman? |
| --- | --- | --- |
| Kurulum ve entegrasyon bedeli | Belediyenin kazı sistemine ve kurumların verilerine bağlanmak | İlk yıl, bir kez |
| Yıllık platform ve koordinasyon hizmeti | Plan eşleştirme, takvim önerisi, raporlama, teknik destek | Her yıl |
| Ek hizmetler | Özel raporlar, ilave entegrasyonlar, uzun dönem altyapı planlama desteği | İhtiyaca göre |

Fiyatlar henüz kesinleşmedi. Çalışma varsayımımız kurulum için 300 bin TL, yıllık hizmet için 600 bin TL; bu sayılar piyasa araştırmasıyla doğrulanmadı, sunumda “varsayım” diye söylenmeli.

**Belediye neden ödesin?** Yıllık bedel, önlenen tekrar kazılarla kendini ödemeli. Hesap basit:

- Kendini ödemek için gereken birleştirme sayısı = yıllık bedel ÷ bir kazıyı ortak hendeğe katmanın tasarrufu = 600 bin TL ÷ ≈ 71 bin TL ≈ **yılda 9 kazı** (kurulum dahil ilk yıl ≈ 13).
- Bir kazı tamamen önlenirse (örneğin yedek borudan kazısız kablo çekilirse) tasarruf ≈ 169 bin TL; o zaman yılda ≈ 4 kazı yeter.
- Birim fiyatlar gerçek belediye tarifelerinden; hesabın ayrıntısı “Bir kazının maliyeti ve platformun geri ödemesi” bölümünde. Pilot ilde o şehrin kendi tarifesiyle yeniden hesaplanmalı.

**Belediyenin gizli çıkar çatışması.** Belediye her kazıdan harç ve zemin tahrip bedeli alıyor; kazı azalırsa bu gelir de düşer. Cevabımız: bu bedeller zaten yolu onarmak için alınıyor ve kazı azaldıkça onarım masrafı da düşüyor. Asıl kazanç; asfaltın daha uzun dayanması, trafik ve vatandaş şikâyetlerinin azalması.

**Neden başka gelir modellerini seçmedik?**

| Model | Değerlendirme |
| --- | --- |
| Kazı başına komisyon | Kazı arttıkça kazanan bir şirket, kazıyı azaltma amacımızla çelişir. Reddettik. |
| Vatandaştan ücret | Vatandaş zaten belediye hizmeti için vergi ödüyor. Uygun değil. |
| Kurumlardan yüksek üyelik ücreti | Katılımı zorlaştırır. İlk aşamada uygun değil. |
| Belediyeden kurulum ve yıllık hizmet bedeli | Hem başlangıç hem sürdürülebilir gelir sağlıyor. Seçtiğimiz model. |

**Herkes ne kazanıyor?**

| Taraf | Kazancı |
| --- | --- |
| Belediye | Daha az yol onarımı, daha az şikâyet, daha iyi şehir planlaması |
| Altyapı kurumları | Daha az kazı masrafı ve ortak hendekte paylaşılan maliyet |
| Tek Kazı | Kurulum ve yıllık hizmet geliri |

**Büyüme yolu**

1. **Ücretsiz pilot:** Bir belediyeyle iş birliği protokolü imzalanır, tek bir mahallede pilot yapılır. Bir belediye yıllık hizmeti ancak kamu ihale kurallarına uyarak satın alabileceği için ilk adım ücretsizdir.
2. **Ölçüm:** Önlenen tekrar kazı, ortaklaştırılan iş sayısı, onarım maliyeti ve trafik kesintisi ölçülür.
3. **Ücretli sözleşme:** Pilot başarılı olursa belediyeye ihale yoluyla yıllık hizmet sunulur.
4. **Yaygınlaşma:** Aynı platform başka belediyelere uyarlanır.

**Ticari mesajımız:** Belediyelere yeni bir sistem satmıyoruz; var olan sistemlerin birlikte çalışmasını sağlayarak gereksiz harcamaları azaltıyoruz.

## Yasal dayanak, benzer örnekler ve farkımız

Modelin parçalarının çoğu Türkiye’de ve dünyada zaten var; eksik olan, hepsini tek bir sıraya bağlayan kural. Yeni olan iki şey için kanun değişikliği gerekiyor.

**Meclis’teki kanun teklifi (yasa değil, teklif)**

[Kentsel Altyapı Çalışmalarının Koordinasyonu, Dijital Yönetimi ve Denetimi Hakkında Kanun Teklifi](https://cdn.tbmm.gov.tr/KKBSPublicFile/D28/Y4/T2/WebOnergeMetni/3240971d-7da9-4bb4-a4e1-4f3352968114.pdf), İYİ Parti Kocaeli Milletvekili Lütfü Türkkan tarafından 25 Haziran 2026’da sunuldu (esas no 2/3741). Komisyonda görüşüldüğüne dair bir bilgi bulamadık; sunumdan önce durumu TBMM sitesinden kontrol edilmeli.

| Madde | Ne diyor? | Bizim için anlamı |
| --- | --- | --- |
| 6 | Büyükşehirde mevcut merkez kurula dönüşür; diğer illerde kurul il belediyesi veya il özel idaresi içinde kurulur. Kararlar belediyeler, kurumlar ve lisanslı şirketler için bağlayıcı | “Tek masa” her ilde ve bağlayıcı olur |
| 10 | Yeni yol yapılacaksa kurumlara 6 ay önce haber verilir; kurumlar o güzergâh için 5 yıllık planlarını bildirir. Bildirmeyip yol bittikten sonraki 3 yıl içinde kazan kurum, standart zemin restorasyon bedelinin 5 katını öder | Bu bir kazı yasağı değil, para cezası. Sunumda “yasak” denmemeli |
| 11 ve 14 | Acil arızada başvuru 48 saat içinde yapılabilir ve ceza uygulanmaz; ama acil durum gerçeğe aykırı beyan edilirse ceza uygulanır | Acil arızalar modelimizin kuralına takılmaz |

**Gereken iki yeni hüküm**

1. **Ruhsatı altyapıya bağlamak:** İmar Kanunu’na “yeni gelişme alanlarında Altyapı Hazır Belgesi olmadan yapı ruhsatı verilmez” hükmü eklenmeli. Teklifte böyle bir hüküm göremedik.
2. **Merkeze kazı yetkisi vermek:** Merkezin yeni bölgelerde ortak hendeği ihale edebilmesi ve maliyeti kurumlara bölüştürebilmesi için açık bir yetki gerekir.

**Benzer örnekler ve farkımız**

| Örnek | Ne yapıyor? | Farkımız |
| --- | --- | --- |
| Zemin etüdü şartı (Türkiye) | [Onaylı etüt olmadan imar planı yapılamıyor](https://www.alomaliye.com/2024/06/07/mekansal-planlar-yapim-yonetmeliginde-degisiklik-07-06-2024/) | Aynı raporu hatların güzergâhı için de kullanıyoruz |
| Organize sanayi bölgeleri (Türkiye) | [4562 sayılı Kanun](https://orgtr.org/organize-sanayi-bolgeleri-kanunu-4562-sayili-kanun/), altyapıyı kurmayı da yapı ruhsatı vermeyi de OSB’ye bırakıyor | “Altyapı ve ruhsat tek elde” mantığını konut bölgelerine taşıyoruz |
| Almanya, Yapı Kanunu 30. madde | [Altyapısı güvence altında olmayan yapıya izin verilmiyor](https://www.gesetze-im-internet.de/bbaug/__30.html) | En yakın örnek; biz tek kazıyı ve koordinasyon merkezini ekliyoruz |
| Singapur, Marina Bay ortak hizmet tüneli | Bölgedeki binalara elektrik, su ve iletişim hatlarını taşıyan [4 km’lik yeraltı tüneli](https://mnd.gov.sg/newsroom/speeches/view/speech-by-minister-lawrence-wong-at-the-commissioning-of-the-marina-bay-district-cooling-network) | Tünel pahalı; biz çoğu bölge için daha ucuz ortak hendek ve boş boru öneriyoruz |
| AB, 2014/61 sayılı direktif | [Kurumlar arasında kazı bilgisinin paylaşılmasını ve ortak kazıyı düzenliyor](https://eur-lex.europa.eu/eli/dir/2014/61/oj/eng) | Mevcut caddelere odaklı; biz yeni bölgeyi en baştan planlıyoruz |

## Prototip (demo) ve 5 dakikalık sunum akışı

Modeli anlatmak için tarayıcıda çalışan, örnek verilerle hazırlanmış bir demo var. Demo tek bir HTML dosyası olarak internetsiz açılabiliyor; harita yüklenmese de bütün sahneler çalışıyor.

**Demonun özellikleri**

- Adı “Tek Kazı”, örnek konumu Ankara Etimesgut’ta 300 m × 250 m’lik bir gelişme alanı.
- Harita için OpenStreetMap kullanılıyor; üzerindeki kazı, parsel ve kurum verileri örnek (simülasyon).
- Her panelde “Örnek veri” rozeti var. Tüm TL değerleri sunumdan önce güncellenmeli.
- Hesap fonksiyonları testlerle kontrol ediliyor; taksi kuralı örneği eski temsilî değerlerle 160 / 240 / 100 sonucunu veriyor. Sunumdan önce gerçek fiyatlı yeni değerlere (internet 1.058, su 729, doğalgaz 473 bin TL) güncellenmeli.
- Klavye kısayolları: 1–5 sahne seçimi, oklar adım geçişi, R sıfırlama.

**Sunum akışı**

Sunum 3 dakika, ardından jüri 2 dakika soru soruyor. Slayt slayt konuşma metni, ezber kartı, olası sorular ve prova planı ayrı sekmede: Sunum ve jüri hazırlığı. Canlı demoya en fazla 60–90 saniye ayırın; en güçlü üç sahne çakışma motoru, gizli eşleştirme ve başarı ölçütleri panosu.

Açılışta demodaki örnek sayılardan önce gerçek bir sayı söylemek güçlü olur: “İstanbul’da günde ortalama 450 kazı yapılıyor.”

**Demoda yapılacak düzeltmeler**

- [ ] Konut tavanı ruhsata bağlanacak: belge ve ruhsat ekranında “en fazla 114 konut” yazacak.
- [ ] “Yol 5 yıl boyunca kazılmaz” yerine “planlı kazı yapılmaz (acil arıza hariç)” yazılacak.
- [ ] Modelin maliyeti sabit sayı olmaktan çıkıp bir formülle hesaplanacak.
- [ ] Görünmeyen faturada araç başına ek yakıt 0,22 litreden 0,1 litreye düşürülecek.
- [ ] Su idaresi kartı “Su ve kanalizasyon” olacak.
- [ ] İnternetsiz modda harita mahalleyi dolduracak şekilde yakınlaşacak.

## Zorluklar ve cevaplarımız

Modelin zayıf noktalarını biz önceden söylersek jüri onları bize karşı kullanamaz. En olası sekiz itiraz ve cevabımız:

| Zorluk | Neden önemli? | Cevabımız |
| --- | --- | --- |
| Eski mahalleler | Şehirlerin çoğu zaten yapılmış; oralarda sıfırdan başlanamaz | “Önce altyapı” kuralı yeni gelişme alanları ve toplu kentsel dönüşüm alanları için. Mevcut caddelerde tek masa, ortak kazı ve taksi kuralı kullanılır |
| Atıl yatırım | Borular döşenir ama evler yıllarca gelmeyebilir | Bölge etaplara bölünür; bir etaba parsellerin çoğu için ruhsat başvurusu gelince başlanır. Henüz gerekmeyen hatlar için yalnızca ucuz boş boru konur |
| Yoğunluk artışı | Sonradan kat artışı olursa borular yetmez, eski sorun geri döner | Konut tavanı plana yazılır. Tavanı aşan plan değişikliği altyapı etki analizi olmadan onaylanmaz; ek kapasitenin parası değer artış payından karşılanır |
| İnşaatın gecikmesi | Altyapı bitmeden ruhsat çıkmazsa konut üretimi yavaşlar | Esnek kural: ruhsat erken verilir, ama oturma izni altyapı teslim edilince verilir |
| Acil arızalar | Boru patlar, beklemek mümkün değil | Acil onarım kurala takılmaz ama kaydı zorunlu; hat onarımdan sonra yeniden taranıp haritaya işlenir |
| Takvime uymayan kurum | Bir kurum hazır değilse ortak kazı ya bekler ya onsuz yapılır | Kablo hatları için boş boru bırakılır, kablo sonra kazmadan çekilir. Planlarını bildirmeyip sonradan kazan kurum, kanun teklifindeki gibi 5 kat bedel öder |
| Yetki | Merkez, özel şirketlere de bağlayıcı takvim verebilmeli | Kanun teklifi kurul kararlarını lisanslı şirketler için de bağlayıcı yapıyor. Ruhsatı altyapıya bağlayan hüküm için İmar Kanunu değişikliği gerekiyor |
| Konut fiyatı | Bağlantı ve katılma payları fiyata yansıyabilir | Bu masraflar bugün de ödeniyor, ama dağınık ve sürprizli. Model onları tek seferlik ve önceden bilinen bir kaleme çevirir |

## Uygulama planı, pilot ve başarı ölçütleri

Model tüm Türkiye’de bir anda uygulanmaz; önce tek bir pilot bölgede denenir ve ölçülür. Pilot için en uygun yer, bir büyükşehirde sıfırdan yapılaşacak bir gelişme alanı ya da toplu yapılan bir kentsel dönüşüm alanıdır.

**Aşamalar**

1. **Hazırlık (ekip):** Kendi şehrimizden gerçek veri toplamak, demoyu düzeltmek, sunumu hazırlamak.
2. **Pilot önerisi:** Bir büyükşehir AYKOME’sine ve kurumlara modeli sunmak; pilot bölgeyi birlikte seçmek.
3. **Pilot uygulama:** Seçilen bölgede yedi adımı uygulamak; kanun değişikliği gelene kadar kurumlar arasında imzalanan bir protokolle çalışmak.
4. **Değerlendirme:** Pilotu benzer bir mahalleyle karşılaştırmak, sonuçlara göre mevzuat önerisi hazırlamak.

**Pilotta neyi ölçüyoruz:** Üç ana gösterge, “Başarı ölçütleri: üç gösterge” bölümündekilerdir (önlenen tekrar kazı, kurtarılan kapalı yol günü, kamu tasarrufu). Bunlara ek olarak iki destekleyici gösterge izlenir:

| Destekleyici gösterge | Neyi gösterir | Veri nereden |
| --- | --- | --- |
| Kazıyla ilgili şikâyet sayısı | Gürültü ve görüntü kirliliğinin azalması | Belediye Beyaz Masa ve CİMER başvuruları |
| Ruhsattan abone bağlantısına geçen gün | Yeni binaların hizmete daha hızlı kavuşması | Kurumların abonelik kayıtları |

Sadece “önce-sonra” bakmak yanıltıcı olabilir; o yıllarda başka şeyler de değişmiş olabilir. Bu yüzden pilot bölge, aynı yıllarda gelişen benzer bir mahalleyle karşılaştırılır.

**Ekibin şimdi yapacağı işler**

- [ ] Belediyeye CİMER veya bilgi edinme başvurusu: son 3 yıldaki kazı ruhsatı sayısı, toplam kazı uzunluğu, aynı caddede 2 yıl içinde tekrar kazılan yer sayısı.
- [ ] Kendi şehrimizden 2–3 güncel, fotoğraflı “kazılan yol” haberi bulmak.
- [ ] Kanun teklifinin güncel durumunu TBMM sitesinden kontrol etmek.
- [ ] Demodaki TL değerlerini güncellemek ve düzeltme listesini tamamlamak.
- [ ] Sunumu internetsiz bilgisayarda prova etmek.

## Jüri soru-cevap hazırlığı

Aşağıdaki cevaplar kısa tutuldu; her biri sunumda tek nefeste söylenebilir.

- **“AYKOME ve belediye CBS haritaları zaten var, nesi yeni?”** Mevcut sistemler kazıyı başvuru gelince kaydeder ve kural dışı kazıya ceza keser. Biz tekrar kazıyı kazı başlamadan yakalıyoruz: çakışma motoru 6 ay önceden bildirilen işleri karşılaştırır, gizli eşleştirme rakip şirketleri planlarını açmadan buluşturur. Yeni mahallede de altyapı kapasitesini aşan ruhsat baştan kilitlenir.
- **“Kurumlar, özel şirketler verisini paylaşmaz.”** Paylaşmaları gerekmiyor. Sistem yalnızca beş bilgi alıyor: sokak, iş türü, başlangıç ayı, süre ve kurum. Boru çapı, kablo kapasitesi, abone bilgisi alınmıyor.
- **“Bunun için yasa değişikliği gerekmez mi?”** Mevcut caddeler için gerekmez: AYKOME kurulu kazı programlarını koordine etmekle zaten görevli, Tek Kazı onun karar destek aracı. Yalnızca yeni mahalledeki ruhsat kuralının kalıcı olması için yönetmelik düzenlemesi gerekebilir; pilotta imar planı notu ve protokolle deneriz.
- **“Başarıyı neyle ölçeceksiniz?”** Üç göstergeyle: önlenen tekrar kazı oranı, yılda kurtarılan kapalı yol günü, asfalt onarımı ve trafikte yakıt/emisyon tasarrufu.
- **“Ortak hendek daha geniş, gerçekten ucuz mu?”** Evet. Gerçek belediye birim fiyatlarıyla 400 m’lik örnek sokakta üç ayrı kazı 2,96 milyon TL, ortak kazı 2,26 milyon TL tutuyor (%24 daha az). Hendek genişliyor ama asfaltı kırmak, kazmak, doldurmak ve yeniden asfaltlamak bir kez yapılıyor. ABD Sayıştayı’nın raporundaki %25–33’lük tasarrufla da uyumlu.
- **“Proje ekonomik olarak işlevsel mi?”** Evet. 169 bin TL projenin maliyeti değil, bugün her kazıda zaten harcanan para; proje bunu azaltıyor. Platformun yıllık bedeli (600 bin TL varsayımıyla), yılda yaklaşık 9 kazıyı ortak hendeğe katmakla karşılanıyor; İstanbul’da yılda 50 binden fazla kazı ruhsatı veriliyor.
- **“Bir kazı ne kadar tutuyor?”** Ortalama 51 metrelik bir kazının yolu açıp kapatma maliyeti bir kuruma yaklaşık 169 bin TL. Aynı hendeği üç kurum paylaşınca kurum başına yaklaşık 121 bin TL’ye iniyor.
- **“Kazı azalırsa belediyenin harç geliri düşmez mi?”** O bedeller kâr için değil, bozulan yolu onarmak için alınıyor. Kazı azalınca onarım masrafı da azalıyor, asfalt daha uzun dayanıyor ve şikâyetler düşüyor.
- **“Yeni bir kurum mu kuruyorsunuz?”** Büyükşehirlerde hayır, mevcut AYKOME güçlendirilir. Diğer illerde, kanun teklifinde de önerildiği gibi bir il kurulu gerekir.
- **“Elektrik, su ve gazı tek şirkette mi birleştiriyorsunuz?”** Hayır. Her kurum kendi hattının ve müşterisinin sahibi kalıyor; biz yalnızca planı, kazıyı, haritayı ve başvuruyu tek çatıda topluyoruz.
- **“Evler yokken boruların parasını kim öder?”** Hendeği önce altyapı fonu öder; kurumlar paylarını, arsa sahipleri de bağlantı ucu bedelini ruhsat sırasında geri koyar. Her kurum kendi borusunu yine kendi bütçesinden öder.
- **“Bu bir yasa mı?”** Hayır, Meclis’e sunulmuş bir kanun teklifi. Teklifte 3 yıllık kazı yasağı yok; planlarını bildirmeden kazan kuruma 5 kat bedel var.
- **“Boru patlarsa ne olacak?”** Acil arızalar kurala takılmaz. Onarım hemen yapılır; sonrasında kayıt tutulur ve hat yeniden haritaya işlenir.
- **“Eski mahalleler ne olacak?”** “Önce altyapı” kuralı yeni bölgeler için. Eski caddelerde tek masa, ortak kazı ve taksi kuralı kullanılır.
- **“Demodaki sayılar gerçek mi?”** Hayır, demo örnek verilerle çalışıyor ve ekranda bunu yazıyor. Gerçek sayılar için İstanbul verisini ve kendi şehrimizden istediğimiz bilgileri kullanıyoruz.
- **“Gizli eşleştirme gerçek şifreleme mi?”** Demodaki ekran mantığı gösteren bir simülasyon. Gerçek uygulamada bu iş için hazır açık kaynak kütüphaneler var.
- **“İnternet şirketleri rakip, nasıl anlaşacaklar?”** Hendeğe çok gözlü boş boru konur. Her şirket kendi gözünden kablosunu yolu kırmadan geçirir.

**Kapanış cümlesi:** “Kazı izni her belediyede var, ama bütün kurumları aynı masaya oturtan düzen yok. Biz yolu bir kez kazdırıyor, yerin altını tek haritada topluyor ve vatandaşa tek kapı açıyoruz.”

## Kaynaklar

1. [Kentsel Altyapı Çalışmalarının Koordinasyonu, Dijital Yönetimi ve Denetimi Hakkında Kanun Teklifi (2/3741)](https://cdn.tbmm.gov.tr/KKBSPublicFile/D28/Y4/T2/WebOnergeMetni/3240971d-7da9-4bb4-a4e1-4f3352968114.pdf), TBMM, 25 Haziran 2026
2. [Raşit Enönü, Kentsel Yönetimlerde Altyapı Yönetim Bilgi Sisteminin Oluşturulması: İstanbul Büyükşehir Belediyesi Örneği](https://openaccess.ihu.edu.tr/bitstreams/e90049e4-ffe6-4635-9cad-4f4244e051fc/download), yüksek lisans tezi, İbn Haldun Üniversitesi, 2020
3. [Büyükşehir Belediyeleri Koordinasyon Merkezleri Yönetmeliği](https://www.resmigazete.gov.tr/eskiler/2006/06/20060615-3.htm), Resmî Gazete, 15 Haziran 2006
4. [Marmara Üniversitesi, büyükşehir sistemi üzerine yayın (2025)](https://mimoza.marmara.edu.tr/~earikboga/yayin/Büyüksehir2025.pdf)
5. [Erzurum Büyükşehir Belediyesi AYKOME yönetmeliği](https://www.erzurum.bel.tr/site/dosya/dosya/301020231634041c3992f27cd944e597cfa3822c65c17e.pdf)
6. [Kocaeli Büyükşehir Belediyesi AYKOME çalışma yönetmeliği](https://www.kocaeli.bel.tr/webfiles/userfiles/files/meclis-dokumanlari/karar-ozetleri/21-AYKOME%20%C3%87ALI%C5%9EMA%20Y%C3%96NETMEL%C4%B0%C4%9E%C4%B0-incelendi-son%20hali.pdf)
7. [TBMM Dilekçe Komisyonu, Karar No. 16](https://www.tbmm.gov.tr/Files/komisyonlar/dilekce/belge/kararlar/karar16.pdf), 29 Temmuz 2005
8. [Yıldız Teknik Üniversitesi ve Çevre ve Şehircilik Bakanlığı, Kentsel Altyapı Etki Analizi Modeli Projesi, Mevcut Durum Raporu](https://webdosya.csb.gov.tr/db/altyapi/icerikler/1_mevcutdurumraporu-20180215130157.pdf), Mayıs 2017
9. [Mekânsal Planlar Yapım Yönetmeliğinde Değişiklik](https://www.alomaliye.com/2024/06/07/mekansal-planlar-yapim-yonetmeliginde-degisiklik-07-06-2024/), Resmî Gazete, 7 Haziran 2024
10. [İmar Planı Değişikliğine Dair Değer Artış Payı Uygulama Yönetmeliği](https://www.alomaliye.com/2025/11/22/imar-plani-degisikligine-dair-deger-artis-payi-uygulama-yonetmeligi/), Resmî Gazete, 22 Kasım 2025
11. [Sayıştay Dergisi, belediye gelirleri ve harcamalara katılma payı üzerine makale](https://sayistay.gov.tr/files/4888_der71m4.pdf)
12. [Kanalizasyon katılım payı (2464 sayılı Kanun üzerine hukuk yazısı)](https://www.fatiharas.com/kanalizasyon-katilim-payi/)
13. [4562 sayılı Organize Sanayi Bölgeleri Kanunu](https://orgtr.org/organize-sanayi-bolgeleri-kanunu-4562-sayili-kanun/)
14. [Baugesetzbuch (BauGB), § 30](https://www.gesetze-im-internet.de/bbaug/__30.html)
15. [Baugesetzbuch (BauGB), § 129](https://www.gesetze-im-internet.de/bbaug/__129.html)
16. [Singapur Ulusal Kalkınma Bakanlığı, Marina Bay açılış konuşması](https://mnd.gov.sg/newsroom/speeches/view/speech-by-minister-lawrence-wong-at-the-commissioning-of-the-marina-bay-district-cooling-network), 2016
17. [Directive 2014/61/EU](https://eur-lex.europa.eu/eli/dir/2014/61/oj/eng)
18. [Çeşme Belediye Başkanı’nın elektrik dağıtım firmasına tepkisi](https://www.cumhuriyet.com.tr/turkiye/baskan-orandan-elektrik-dagitim-firmasina-tepki-2092284), Cumhuriyet, 20 Haziran 2023
19. [Süleymanpaşa Belediye Başkanı’nın TESKİ kazılarına tepkisi](https://www.sozcu.com.tr/sehri-delik-desik-ettiler-baskan-cildirdi-aldiginiz-para-size-haram-wp6661597), Sözcü, 21 Eylül 2021
20. [Edremit Belediyesi yol seferberliği](https://www.politikam.com/edremit-belediyesi-yol-seferberligi-baslatti), Politikam, 9 Aralık 2021
21. [Kepez Belediye Başkanı: altyapısı bitmeyen sokağa asfalt dökmek yetim hakkıdır](https://www.gazetebirlik.com/yasam/baskan-kocagozden-net-tavir-altyapisi-bitmeyen-sokaga-asfalt-dokmek-yetim-hakkidir/981590), Yeni Birlik
22. [Bursa Osmangazi Belediyesi 2026 yılı gelir tarife cetveli (AYKOME birim fiyatları, 2025 değerleri)](https://www.osmangazi.bel.tr/storage/app/media/raporlar/2026-yili-gelir-tarife-cetveli/2026-gtc-v8.pdf)
23. [Denizli Büyükşehir Belediyesi 2026 yılı ücret tarifesi (zemin tahrip bedelleri)](https://www2.denizli.bel.tr/userfiles/file/2026%20Y%C4%B1l%C4%B1%20%C3%9Ccret%20Tarife.pdf?v9=)
24. [U.S. GAO, Broadband Conduit Deployment, GAO-12-687R](https://www.gao.gov/products/GAO-12-687R), 2012
25. [AB, yüksek hızlı iletişim ağlarının kurulum maliyetini azaltma direktifi özeti](https://eur-lex.europa.eu/EN/legal-content/summary/actions-to-reduce-the-costs-of-deployment-of-high-speed-electronic-communications-networks.html)
26. [Iowa State University, Investigation of Improved Utility Cut Repair Techniques, TR-566 Tech Brief](https://publications.iowa.gov/19991/7/TR-566%20Tech%20Brief.pdf)
27. [City of Davis, utility cut pavement damage study, final report](https://cityofdavis.org/home/showpublisheddocument/18335/638145747888300000), Kasım 2022
28. [City of Los Angeles, utility cut damage study](https://cityclerk.lacity.org/onlinedocs/2014/14-1571_misc_7_04-18-2018.pdf), 2018
