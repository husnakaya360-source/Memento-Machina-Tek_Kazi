import type {
  ComparisonInputs,
  HiddenInvoiceInputs,
  HousingCapInputs,
  TaxiParticipant,
  TrenchSegment,
} from './types';

// =============================================================================
// PROJE VE DEMO KONUMU AYARLARI
// Sunum öncesinde proje adını, şehir/ilçe bilgisini ve harita koordinatlarını
// buradan tek noktadan değiştirebilirsiniz.
// =============================================================================

export const PROJECT_CONFIG = {
  // Uygulama başlığı ve belgelerde görünen proje adı
  projectName: 'Tek Kazı',
  // Alt başlık / slogan
  subtitle: 'Önce Altyapı, Sonra Bina',
  // Demoda koordinasyonu yürüten yapının genel adı
  coordinationCenterName: 'Altyapı Koordinasyon Merkezi',
  // Demo konumu etiketi (il, ilçe)
  locationLabel: 'Ankara, Etimesgut',
  // Örnek yeni mahalle / gelişme alanı adı
  neighborhoodName: 'Batı Kenar Gelişme Alanı (Örnek)',
  // Belge ve tutanaklarda gösterilecek sabit örnek tarih (rastgelelik yok)
  demoDateLabel: '20.12.2026',
};

// =============================================================================
// HARİTA KOORDİNATLARI (~300 m x 250 m yapılaşmamış kenar alan)
// Ankara, Etimesgut batı kenarında (Bağlıca-Yapracık sınırı) örnek bir açık alan.
// originLat / originLng değiştirildiğinde tüm parseller, sokaklar ve sondajlar
// otomatik olarak yeni konuma taşınır.
// =============================================================================

export const MAP_CONFIG = {
  // 300 m x 250 m alanın güneybatı başlangıç enlemi (derece)
  originLat: 39.8965,
  // 300 m x 250 m alanın güneybatı başlangıç boylamı (derece)
  originLng: 32.5935,
  // Harita başlangıç yakınlaştırma düzeyi
  initialZoom: 17,
  // Alan boyutları (metre)
  areaWidthMeters: 300,
  areaHeightMeters: 250,
  // OpenStreetMap karo sunucusu adresi
  tileUrl: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  // Zorunlu OpenStreetMap atıf metni
  attributionText: '© OpenStreetMap katkıda bulunanlar',
};

// =============================================================================
// RENK KÖRLÜĞÜNE UYGUN RENK PALETİ (Okabe-Ito uyumlu, yüksek kontrastlı)
// Her renk, arayüzde mutlaka metin etiketiyle birlikte kullanılır.
// =============================================================================

export const COLOR_PALETTE = {
  // Zemin etüdü bölgeleri
  soilSuitable: '#009E73', // Mavimsi yeşil — Uygun
  soilPrecaution: '#E69F00', // Turuncu/amber — Önlemli
  soilUnsuitable: '#D55E00', // Kırmızımsı turuncu — Yapılaşmaya uygun değil
  // Altyapı kurumları
  water: '#0072B2', // Koyu mavi — Su idaresi
  electricity: '#E69F00', // Amber — Elektrik dağıtım şirketi
  gas: '#D55E00', // Vermilion — Doğalgaz dağıtım şirketi
  internet: '#CC79A7', // Mor/eflatun — İnternet operatörleri
  wastewater: '#56B4E9', // Açık gök mavisi — Atık su
  // Ortak hendek durumları
  trenchPlanned: '#334155', // Planlanan ortak hendek
  trenchExcavating: '#B45309', // Açılan hendek
  trenchRecorded: '#0072B2', // Taranıp kaydedilen hendek
};

// =============================================================================
// SAHNE 1: GÖRÜNMEYEN FATURA VARSAYIMLARI
// =============================================================================

export const DEFAULT_HIDDEN_INVOICE_INPUTS: HiddenInvoiceInputs = {
  // Örnek kazının yapıldığı cadde adı
  streetName: 'İstasyon Bulvarı (Örnek Cadde)',
  // İlk örnekte kazıyı yapan genel kurum adı
  institutionName: 'Su idaresi',
  // Tek bir kazının caddeyi etkilediği gün sayısı
  days: 12,
  // Kazı ve asfalt onarımının doğrudan görünen maliyeti (TL) — ÖRNEK - sunumdan önce güncellenecek
  visibleCostTL: 450000,
  // Caddeden günde geçen ortalama araç sayısı
  dailyVehicles: 14000,
  // Çalışma nedeniyle araç başına ortalama ek trafik gecikmesi (dakika)
  extraDelayMinutes: 6,
  // Trafikte kaybedilen 1 araç-saatin ekonomik değeri (TL) — ÖRNEK - sunumdan önce güncellenecek
  valueOfHourTL: 180,
  // Dur-kalk ve bekleme nedeniyle araç başına ek yakıt tüketimi (litre)
  extraFuelPerVehicleL: 0.22,
  // Yakıtın ortalama litre fiyatı (TL) — ÖRNEK - sunumdan önce güncellenecek
  fuelPricePerL_TL: 45,
  // 1 litre yakıt yanması sonucu oluşan ortalama CO₂ emisyonu (kg/litre)
  co2KgPerL: 2.35,
};

// "4 kurum ayrı ayrı kazarsa" düğmesinin kullandığı kurum sayısı
export const SEPARATE_UTILITIES_COUNT = 4;

// =============================================================================
// SAHNE 2 — ADIM 3: KONUT TAVANI VARSAYIMLARI
// Varsayılan değerlerde "Su" kısıtı (114 konut) darboğaz olarak öne çıkar.
// =============================================================================

export const DEFAULT_HOUSING_CAP_INPUTS: HousingCapInputs = {
  // Haritadaki yapılaşmaya uygun + önlemli parsel sayısı (otomatik senkronize edilir)
  buildableParcelCount: 12,
  // Parsel başına izin verilen en fazla kat sayısı
  allowedFloors: 4,
  // Her katta yer alan ortalama daire sayısı
  apartmentsPerFloor: 3,
  // Bölgeye tahsis edilen günlük temiz su kapasitesi (litre/gün)
  dailyWaterCapacityL: 72000,
  // Kişi başı günlük ortalama su tüketimi (litre/kişi/gün)
  waterPerPersonPerDayL: 180,
  // Hane başına ortalama kişi sayısı
  householdSize: 3.5,
  // Bölge kanalizasyon hattının günlük taşıma kapasitesi (litre/gün)
  sewerCapacityL: 85000,
  // Hane başına günlük ortalama atık su üretimi (litre/hane/gün)
  wastewaterPerHouseholdL: 540,
  // Bölgeye kurulan trafo gücü (kVA)
  transformerPowerKva: 630,
  // Tüm hanelerin aynı anda tepe yük çekmeme katsayısı (0-1 arası)
  simultaneityFactor: 0.7,
  // Hane başına tepe elektrik gücü ihtiyacı (kVA)
  powerPerHouseholdKva: 3.2,
  // Doğalgaz ana hattının saatlik kapasitesi (m³/saat)
  gasLineCapacityM3h: 360,
  // Hane başına en yüksek saatlik doğalgaz tüketimi (m³/saat)
  peakGasPerHouseholdM3h: 2.4,
};

// =============================================================================
// SAHNE 2 SONU: 5 YILLIK KARŞILAŞTIRMA PANELİ VARSAYIMLARI
// =============================================================================

export const DEFAULT_COMPARISON_CONFIG: Omit<ComparisonInputs, 'buildingCount'> = {
  // Bugünkü yöntemde ana hat için ayrı ayrı kazı yapan kurum sayısı (su, elektrik, doğalgaz, internet)
  mainLineUtilitiesCount: 4,
  // Her yeni bina için ayrıca bağlantı kazısı açan kurum sayısı (buradan değiştirilebilir)
  connectionUtilitiesCount: 4,
  // 5 yıl içinde sonradan eklenen kapasite artırım kazısı sayısı
  capacityUpgradeExcavations: 1,
  // Ana hat kazısı başına yolun kapalı kaldığı şerit-gün sayısı
  laneDaysPerMainExcavation: 18,
  // Tek bir bina bağlantı kazısının yolu kapattığı şerit-gün sayısı
  laneDaysPerConnectionExcavation: 2,
  // Sonradan yapılan kapasite artırım kazısının şerit-gün sayısı
  laneDaysPerCapacityExcavation: 14,
  // Tek bir ana hat kazısının tahmini maliyeti (TL) — ÖRNEK - sunumdan önce güncellenecek
  costPerMainExcavationTL: 950000,
  // Tek bir bina bağlantı kazısının tahmini maliyeti (TL) — ÖRNEK - sunumdan önce güncellenecek
  costPerConnectionExcavationTL: 65000,
  // Kapasite artırım kazısının tahmini maliyeti (TL) — ÖRNEK - sunumdan önce güncellenecek
  costPerCapacityExcavationTL: 800000,
  // Bizim modeldeki tek seferlik ortak kazının toplam şerit-gün sayısı
  modelLaneDays: 24,
  // Bizim modeldeki tek seferlik ortak kazının tahmini toplam maliyeti (TL) — ÖRNEK - sunumdan önce güncellenecek
  modelTotalCostTL: 2150000,
};

// =============================================================================
// SAHNE 3: TAKSİ KURALI VARSAYILAN ÖRNEĞİ (BİN TL)
// Dokümandaki birebir sayılar:
//   Parçalar: 0-200 m = 300, 200-300 m = 120, 300-400 m = 80 (Toplam 500 bin TL)
//   Tek başına: Su 420, İnternet 500, Doğalgaz 300 (Toplam 1.220 bin TL)
//   Ortak kazı payları: Su 160, İnternet 240, Doğalgaz 100 (Toplam 500 bin TL)
//   Toplam tasarruf: 720 bin TL
// =============================================================================

export const DEFAULT_TAXI_SEGMENTS: TrenchSegment[] = [
  {
    id: 'seg-1',
    label: '0–200 m',
    startM: 0,
    endM: 200,
    // 0-200 m parçasının hendek maliyeti (bin TL) — ÖRNEK - sunumdan önce güncellenecek
    costThousandTL: 300,
  },
  {
    id: 'seg-2',
    label: '200–300 m',
    startM: 200,
    endM: 300,
    // 200-300 m parçasının hendek maliyeti (bin TL) — ÖRNEK - sunumdan önce güncellenecek
    costThousandTL: 120,
  },
  {
    id: 'seg-3',
    label: '300–400 m',
    startM: 300,
    endM: 400,
    // 300-400 m parçasının hendek maliyeti (bin TL) — ÖRNEK - sunumdan önce güncellenecek
    costThousandTL: 80,
  },
];

export const DEFAULT_TAXI_PARTICIPANTS: TaxiParticipant[] = [
  {
    id: 'su',
    name: 'Su idaresi',
    shortName: 'Su',
    color: COLOR_PALETTE.water,
    // 0–300 m (indeks 0 ve 1)
    endSegmentIndex: 1,
  },
  {
    id: 'internet',
    name: 'İnternet operatörleri',
    shortName: 'İnternet',
    color: COLOR_PALETTE.internet,
    // 0–400 m (indeks 0, 1 ve 2)
    endSegmentIndex: 2,
  },
  {
    id: 'dogalgaz',
    name: 'Doğalgaz dağıtım şirketi',
    shortName: 'Doğalgaz',
    color: COLOR_PALETTE.gas,
    // 0–200 m (yalnızca indeks 0)
    endSegmentIndex: 0,
  },
];

// =============================================================================
// SAHNE 2 — 7 ADIM BAŞLIKLARI
// =============================================================================

export const SCENE2_STEPS = [
  { number: 1, title: '3B Harita', shortTitle: '3B Harita' },
  { number: 2, title: 'Zemin Etüdü', shortTitle: 'Zemin' },
  { number: 3, title: 'Konut Tavanı', shortTitle: 'Konut Tavanı' },
  { number: 4, title: 'Ortak Tasarım', shortTitle: 'Tasarım' },
  { number: 5, title: 'Tek Kazı', shortTitle: 'Tek Kazı' },
  { number: 6, title: 'Tarama ve Teslim', shortTitle: 'Tarama' },
  { number: 7, title: 'Ruhsat ve Bağlantı', shortTitle: 'Ruhsat' },
] as const;
