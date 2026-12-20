# Tek Kazı — "Önce Altyapı, Sonra Bina" Etkileşimli Jüri Demosu

Bu uygulama, 5 dakikalık jüri sunumu için geliştirilmiş, sunucusuz ve internet bağlantısı olmadan da çalışabilen etkileşimli tarayıcı demosudur.

- **Proje adı:** Tek Kazı
- **Demo konumu:** Ankara, Etimesgut (~300 m × 250 m örnek gelişme alanı)
- **Koordinasyon yapısı:** Altyapı Koordinasyon Merkezi

---

## 1. Kurulum ve Çalıştırma

### Gereksinimler
- Node.js (LTS önerilir) ve npm

### Bağımlılıkların Kurulumu
```bash
npm install
```

### Geliştirme Sunucusu
```bash
npm run dev
```
Komut çalıştıktan sonra tarayıcıda terminalde görünen yerel adresi (örn. `http://localhost:5173`) açın.

### Birim Testleri (Vitest)
Saf hesaplama fonksiyonlarını (Konut Tavanı, Taksi Kuralı, Görünmeyen Fatura ve 5 Yıllık Karşılaştırma) doğrulamak için:
```bash
npm test
```

---

## 2. Tek Dosyalık Çevrimdışı Derleme (`dist/index.html`)

Sunum salonunda internet kesintisine karşı tüm uygulamayı tek bir HTML dosyası olarak üretmek için:
```bash
npm run build
```
Bu komut sonunda `dist/index.html` dosyası oluşur. Bu dosyayı doğrudan bir USB belleğe kopyalayıp herhangi bir modern tarayıcıda **internet olmadan** çift tıklayarak açabilirsiniz.

> **Çevrimdışı harita desteği:** OpenStreetMap karolarına erişilemediğinde harita otomatik olarak temiz bir vektör ızgara arka planına geçer; bölge sınırı, zemin bölgeleri, sokaklar, parseller, ortak hendek ve binalar eksiksiz çizilmeye devam eder.

---

## 3. Sunum Öncesi Özelleştirme

Tüm ayarlar ve örnek varsayımlar tek dosyada toplanmıştır: **`src/config.ts`**

- **Proje adı / konum / tarih:** `PROJECT_CONFIG`
- **Harita başlangıç koordinatları (`originLat`, `originLng`):** `MAP_CONFIG` (bu koordinatlar değiştiğinde 300 m × 250 m'lik tüm mahalle otomatik taşınır)
- **TL cinsinden örnek maliyetler:** Dosya içinde `ÖRNEK - sunumdan önce güncellenecek` yorumuyla işaretlenmiştir.
- **Bağlantı kazısı gerektiren kurum sayısı:** `DEFAULT_COMPARISON_CONFIG.connectionUtilitiesCount`
- **Örnek coğrafi ve kurum verileri:** `src/data/*.json`

---

## 4. Klavye Kısayolları

| Tuş | İşlev |
| --- | --- |
| `1` | Sahne 1: Görünmeyen Fatura |
| `2` | Sahne 2: Yeni Mahalle (Önce Altyapı, Sonra Bina) |
| `3` | Sahne 3: Para, Taksi Kuralı |
| `4` | Ek Sekme: Gizli Eşleştirme (Soru-Cevap) |
| `5` | Kapanış Ekranı |
| `→` | Sonraki adım / sonraki sahne |
| `←` | Önceki adım / önceki sahne |
| `R` | Tüm demoyu başlangıç değerlerine sıfırla |

Üst çubuktaki **Tam Ekran** ve **Sunum Modu** düğmeleri 1920×1080 projeksiyon ekranı için optimize edilmiştir.

---

## 5. 5 Dakikalık Sunum Akışı (Tuş Tuş Rehber)

1. **0:00 – 0:35 • Sahne 1 (`1` tuşu): Görünmeyen Fatura**
   - Açılışta tek kazı için sayaç animasyonu otomatik dolar (`450.000 TL` görünen, `4.687.200 TL` görünmeyen).
   - **"Bu caddeyi 4 kurum ayrı ayrı kazarsa"** düğmesine basın (`48 gün`, toplam `20.548.800 TL`).
   - *(İsteğe bağlı)* Jüri sorarsa **"Varsayımlar"** panelini açıp girdilerin değiştirilebilir olduğunu gösterin.

2. **0:35 – 3:15 • Sahne 2 (`→` veya `2` tuşu): Yeni Mahalle — Önce Altyapı, Sonra Bina**
   - **Adım 1 (3B Harita):** Alan sınırını ve temsili 3B kot modelini gösterin → `→`
   - **Adım 2 (Zemin Etüdü):** Haritadan `S-07` (dere yatağı) veya `S-01` sondajına tıklayıp raporu gösterin; kırmızı 3 parselin kapalı kalacağını vurgulayın → `→`
   - **Adım 3 (Konut Tavanı):** Varsayılan darboğazın **İçme Suyu (114 konut)** olduğunu gösterin; **Trafo gücü** kaydırıcısını sola çekip darboğazın anında **Elektrik Trafosu**'na kaydığını gösterin → `→`
   - **Adım 4 (Ortak Tasarım):** Haritada parsel sınırındaki 4'lü bağlantı uçlarını ve sağda **Kaldırım altı kesiti (temsili)** SVG çizimindeki 2 boş yedek boruyu gösterin → `→`
   - **Adım 5 (Tek Kazı):** Hendek açım animasyonu ve gün sayacı işlerken 4 kurum kartını `"Test edildi"` yapın (hızlı geçiş için **"Tümünü test edildi yap"** bağlantısı kullanılabilir) → `→`
   - **Adım 6 (Tarama ve Teslim):** **"Hendeği tara ve kaydet"** düğmesine basıp **Teslim Tutanağı**'nı gösterin → `→`
   - **Adım 7 (Ruhsat ve 5 Yıllık Karşılaştırma):**
     - *(İpucu: Kilit kuralını göstermek isterseniz Adım 6'yı tamamlamadan `7`ye basıp kilitli düğmenin üzerine gelin: "Altyapı Hazır Belgesi olmadan yapı ruhsatı verilemez.")*
     - Koşullar tamamlanınca **Altyapı Hazır Belgesi**'ni gösterip **"Yapı ruhsatı ver"** düğmesine basın.
     - 12 binanın Yıl 1–3 boyunca parsel ucundan bağlandığını ve **"Bina bağlantısı için açılan yol kazısı: 0"** sayacını vurgulayın.
     - Alt kısımdaki 5 yıllık karşılaştırmayı (`53 kazı → 1 kazı`, `182 → 24 şerit-gün`) özetleyin.

3. **3:15 – 4:25 • Sahne 3 (`→` veya `3` tuşu): Para, Taksi Kuralı**
   - Taksi benzetmesini okuyun, yatay cadde şeridinde `300 ÷ 3 = 100`, `120 ÷ 2 = 60`, `80 ÷ 1 = 80` dağılımını gösterin.
   - Tabloda **Su 160, İnternet 240, Doğalgaz 100** (toplam `500`, tasarruf `720 bin TL`) ve `"Payların toplamı = hendek maliyeti ✓"` satırını vurgulayın.
   - Jüri isterse bir parça maliyetini veya iniş durağını değiştirip eşitliğin bozulmadığını canlı gösterin.

4. **4:25 – 5:00 • Kapanış (`5` tuşu)**
   - **"Önce altyapı, sonra bina."** ekranındaki 3 özet sayıyla sunumu bitirin.

5. **Soru-Cevap • Ek Sekme (`4` tuşu): Gizli Eşleştirme**
   - *"Kurumlar planlarını birbirine göstermek istemezse?"* sorusu gelince `4` tuşuna basın.
   - **"Normal paylaşım"** ile **"Gizli eşleştirme"** arasında geçiş yapıp yalnızca 3 ortak sokağın açıldığını ve bunun mantığı gösteren bir simülasyon olduğunu belirtin.
   - Bir sonraki sunum için `R` tuşuna basıp her şeyi sıfırlayın.
