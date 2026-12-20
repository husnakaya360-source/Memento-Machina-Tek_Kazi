"""Tek Kazı maliyet hesabı.

Taslakta ve sunumda geçen bütün maliyet rakamlarını gerçek belediye birim
fiyatlarından yeniden üretir. Çalıştırmak için: python3 maliyet_hesabi.py
Testler için: python3 -m unittest maliyet_hesabi.py

Birim fiyatlar: Bursa Osmangazi Belediyesi 2026 yılı gelir tarife cetveli
(AYKOME kalemleri, 2025 değerleri). Hendek ölçüleri varsayımdır.
"""

import unittest

# --- Birim fiyatlar (TL) -------------------------------------------------
KAZI_VE_NAKIL_TL_M3 = 619.48      # Altyapı kurumları için kazı yapılması ve nakli
DOLGU_TL_M3 = 1485.67             # Alt temel dolgu yapılması
ASFALT_YAMA_TL_M2 = 2962.16       # Asfalt kaplama yollarda BSK yama bedeli

# Denizli Büyükşehir Belediyesi 2026 zemin tahrip bedelleri (TL/m²)
ASFALT_YENILENMEMIS_TL_M2 = 2112.96
ASFALT_YENILENMIS_TL_M2 = 2992.14

# --- Hendek ölçüleri (varsayım): genişlik, derinlik (m) ------------------
HENDEK = {
    1: (0.6, 1.2),   # tek hat
    2: (0.9, 1.3),   # iki hat
    3: (1.2, 1.4),   # üç hat
}


def metre_maliyeti(hat_sayisi: int) -> float:
    """Bir metre hendeğin kazı, nakil, dolgu ve asfalt yama maliyeti (TL)."""
    genislik, derinlik = HENDEK[hat_sayisi]
    hacim = genislik * derinlik
    return hacim * (KAZI_VE_NAKIL_TL_M3 + DOLGU_TL_M3) + genislik * ASFALT_YAMA_TL_M2


# --- 400 m örnek sokak ------------------------------------------------------
# Su 0–300 m, internet 0–400 m, doğalgaz 0–200 m
KURUM_UZUNLUK = {"Su": 300, "İnternet": 400, "Doğalgaz": 200}
# Ortak hendek parçaları: (başlangıç, bitiş, kullanan kurumlar)
PARCALAR = [
    (0, 200, ["Su", "İnternet", "Doğalgaz"]),
    (200, 300, ["Su", "İnternet"]),
    (300, 400, ["İnternet"]),
]


def ayri_kazi():
    """Her kurum kendi hendeğini ayrı kazarsa kurum başına ve toplam maliyet."""
    tek = metre_maliyeti(1)
    kurumlar = {k: m * tek for k, m in KURUM_UZUNLUK.items()}
    return kurumlar, sum(kurumlar.values())


def ortak_kazi():
    """Tek ortak hendek: parça maliyetleri ve taksi kuralıyla kurum payları."""
    paylar = {k: 0.0 for k in KURUM_UZUNLUK}
    parca_tutarlari = []
    for bas, bit, kurumlar in PARCALAR:
        tutar = (bit - bas) * metre_maliyeti(len(kurumlar))
        parca_tutarlari.append(((bas, bit), tutar))
        for k in kurumlar:
            paylar[k] += tutar / len(kurumlar)
    return parca_tutarlari, paylar, sum(t for _, t in parca_tutarlari)


# --- Ortalama bir kazı (İBB 2018) ----------------------------------------
IBB_2018_KAZI_KM = 2610
IBB_2018_RUHSAT = 50946
ORTALAMA_KAZI_M = IBB_2018_KAZI_KM * 1000 / IBB_2018_RUHSAT  # ≈ 51,2 m


def kurum_basina_kazi(kurum_sayisi: int, uzunluk: float = ORTALAMA_KAZI_M) -> float:
    """Ortalama bir kazının kurum başına maliyeti (TL)."""
    return uzunluk * metre_maliyeti(kurum_sayisi) / kurum_sayisi


def birlestirme_tasarrufu(uzunluk: float = ORTALAMA_KAZI_M) -> float:
    """Bir kazıyı ortak hendeğe katmanın tasarrufu: 3 ayrı kazı ile ortak kazı farkı, 2 kazıya bölünür."""
    fark = 3 * uzunluk * metre_maliyeti(1) - uzunluk * metre_maliyeti(3)
    return fark / 2


# --- Platform geri ödemesi -------------------------------------------------
YILLIK_BEDEL_TL = 600_000     # Tek Kazı fiyat teklifi: yıllık hizmet bedeli
KURULUM_BEDELI_TL = 300_000   # Tek Kazı fiyat teklifi: kurulum bedeli


def geri_odeme_kazi_sayisi(yillik_bedel: float = YILLIK_BEDEL_TL) -> float:
    return yillik_bedel / birlestirme_tasarrufu()


# --- İstanbul ölçek tahmini (kaba) ---------------------------------------
def istanbul_yama_maliyeti(genislik: float = 0.6) -> float:
    return IBB_2018_KAZI_KM * 1000 * genislik * ASFALT_YAMA_TL_M2


# --- Trafik varsayımları -------------------------------------------------
GUNLUK_ARAC = 14_000
ARAC_BASINA_EK_YAKIT_L = 0.1
CO2_KG_L = 2.35
AYRI_KAPALI_GUN = 30   # 3 kazı x 10 gün
ORTAK_KAPALI_GUN = 14


def trafik():
    kurtarilan = AYRI_KAPALI_GUN - ORTAK_KAPALI_GUN
    yakit = GUNLUK_ARAC * ARAC_BASINA_EK_YAKIT_L * kurtarilan
    return kurtarilan, yakit, yakit * CO2_KG_L / 1000


def tl(x: float) -> str:
    return f"{x:,.0f}".replace(",", ".") + " TL"


def rapor() -> None:
    print("Metre başına hendek maliyeti")
    for n in (1, 2, 3):
        print(f"  {n} hat: {tl(metre_maliyeti(n))}")

    kurumlar, ayri_toplam = ayri_kazi()
    parcalar, paylar, ortak_toplam = ortak_kazi()
    print("\n400 m örnek sokak")
    print(f"  Üç ayrı kazı: {tl(ayri_toplam)}")
    for (bas, bit), tutar in parcalar:
        print(f"  Ortak hendek {bas}-{bit} m: {tl(tutar)}")
    print(f"  Ortak kazı toplamı: {tl(ortak_toplam)}")
    fark = ayri_toplam - ortak_toplam
    print(f"  Fark: {tl(fark)} (%{fark / ayri_toplam * 100:.1f})")
    print("\nTaksi kuralıyla kurum payları")
    for k in KURUM_UZUNLUK:
        print(f"  {k}: tek başına {tl(kurumlar[k])} -> ortak {tl(paylar[k])}")

    print(f"\nOrtalama kazı uzunluğu (İBB 2018): {ORTALAMA_KAZI_M:.1f} m")
    for n in (1, 2, 3):
        print(f"  {n} kurum: kurum başına {tl(kurum_basina_kazi(n))}")
    print(f"  Bir kazıyı ortak hendeğe katmanın tasarrufu: {tl(birlestirme_tasarrufu())}")
    print(f"  Platform geri ödemesi: yılda {geri_odeme_kazi_sayisi():.1f} kazı "
          f"(ilk yıl {(YILLIK_BEDEL_TL + KURULUM_BEDELI_TL) / birlestirme_tasarrufu():.1f})")

    print(f"\nYeni asfaltı kazmanın fazladan bedeli (Denizli 2026): "
          f"%{(ASFALT_YENILENMIS_TL_M2 / ASFALT_YENILENMEMIS_TL_M2 - 1) * 100:.0f}")
    yama = istanbul_yama_maliyeti()
    print(f"İstanbul (2018 uzunluk, 2025 fiyat) yama maliyeti: {tl(yama)}; %10'u: {tl(yama * 0.1)}")
    gun, yakit, co2 = trafik()
    print(f"Trafik: {gun} gün daha az kapalı yol -> {yakit:,.0f} L yakıt, {co2:.1f} ton CO2")


class Testler(unittest.TestCase):
    def test_metre_maliyetleri(self):
        self.assertAlmostEqual(metre_maliyeti(1), 3293.0, delta=1)
        self.assertAlmostEqual(metre_maliyeti(2), 5129.0, delta=1)
        self.assertAlmostEqual(metre_maliyeti(3), 7091.2, delta=1)

    def test_ornek_sokak(self):
        _, ayri = ayri_kazi()
        _, paylar, ortak = ortak_kazi()
        self.assertAlmostEqual(ayri / 1000, 2964, delta=1)
        self.assertAlmostEqual(ortak / 1000, 2260, delta=1)
        self.assertAlmostEqual((ayri - ortak) / ayri, 0.237, delta=0.002)
        self.assertAlmostEqual(paylar["İnternet"] / 1000, 1058, delta=1)
        self.assertAlmostEqual(paylar["Su"] / 1000, 729, delta=1)
        self.assertAlmostEqual(paylar["Doğalgaz"] / 1000, 473, delta=1)

    def test_ortalama_kazi(self):
        self.assertAlmostEqual(ORTALAMA_KAZI_M, 51.2, delta=0.1)
        self.assertAlmostEqual(kurum_basina_kazi(1) / 1000, 169, delta=1)
        self.assertAlmostEqual(kurum_basina_kazi(2) / 1000, 131, delta=1)
        self.assertAlmostEqual(kurum_basina_kazi(3) / 1000, 121, delta=1)
        self.assertAlmostEqual(birlestirme_tasarrufu() / 1000, 71, delta=1)

    def test_geri_odeme(self):
        self.assertLess(geri_odeme_kazi_sayisi(), 9)
        self.assertGreater(geri_odeme_kazi_sayisi(), 8)

    def test_trafik(self):
        gun, yakit, co2 = trafik()
        self.assertEqual(gun, 16)
        self.assertAlmostEqual(yakit, 22400)
        self.assertAlmostEqual(co2, 52.64, delta=0.01)


if __name__ == "__main__":
    rapor()
