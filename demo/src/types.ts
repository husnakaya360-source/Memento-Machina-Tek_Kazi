// Uygulama genelinde kullanılan temel veri tipleri

export type SceneId = 'scene1' | 'scene2' | 'scene3' | 'secret' | 'closing';

export type SoilZoneType = 'uygun' | 'onlemli' | 'uygun_degil';

export type UtilityId = 'su' | 'elektrik' | 'dogalgaz' | 'internet';

export type UtilityStatus = 'bekliyor' | 'dosendi' | 'test_edildi';

// Yerel metre cinsinden koordinat noktası (x: doğuya metre, y: kuzeye metre)
export interface LocalPoint {
  x: number;
  y: number;
}

export interface SoilZoneData {
  id: SoilZoneType;
  label: string;
  shortLabel: string;
  description: string;
  color: string;
  polygon: LocalPoint[];
}

export interface AreaData {
  widthMeters: number;
  heightMeters: number;
  boundary: LocalPoint[];
  creekLine: LocalPoint[];
  zones: SoilZoneData[];
}

export interface StreetSegmentData {
  id: string;
  name: string;
  points: LocalPoint[];
  widthMeters: number;
}

export interface StreetsData {
  streets: StreetSegmentData[];
  // Ortak hendeğin animasyon sırasına göre çizim yolu
  trenchPath: LocalPoint[][];
}

export interface ParcelData {
  id: string;
  label: string;
  zone: SoilZoneType;
  buildable: boolean;
  buildYear: 1 | 2 | 3 | null;
  // Dikdörtgen sınırlar (yerel metre)
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  // Parsel ön sınırındaki ortak hendek bağlantı ucu
  stubPoint: LocalPoint;
  // Bağlantı ucunun sokak üzerindeki hendek birleşim noktası
  trenchTapPoint: LocalPoint;
}

export interface BoreholeData {
  id: string;
  code: string;
  zone: SoilZoneType;
  point: LocalPoint;
  soilClass: string;
  groundwaterDepthM: number;
  note: string;
}

export interface UtilityProviderData {
  id: UtilityId;
  name: string;
  shortName: string;
  color: string;
  dayRange: string;
  startDay: number;
  endDay: number;
  pipeLabel: string;
}

export interface PsiInstitutionData {
  name: string;
  streets: string[];
}

export interface PsiData {
  institutionA: PsiInstitutionData;
  institutionB: PsiInstitutionData;
}

// Sahne 1 girdileri
export interface HiddenInvoiceInputs {
  streetName: string;
  institutionName: string;
  days: number;
  visibleCostTL: number;
  dailyVehicles: number;
  extraDelayMinutes: number;
  valueOfHourTL: number;
  extraFuelPerVehicleL: number;
  fuelPricePerL_TL: number;
  co2KgPerL: number;
}

export interface HiddenInvoiceResult {
  excavationCount: number;
  totalDays: number;
  visibleCostTL: number;
  lostVehicleHours: number;
  lostTimeValueTL: number;
  extraFuelLiters: number;
  extraFuelCostTL: number;
  extraCo2Kg: number;
  hiddenTotalTL: number;
  grandTotalTL: number;
}

// Sahne 2 Adım 3: Konut tavanı girdileri
export interface HousingCapInputs {
  buildableParcelCount: number;
  allowedFloors: number;
  apartmentsPerFloor: number;
  dailyWaterCapacityL: number;
  waterPerPersonPerDayL: number;
  householdSize: number;
  sewerCapacityL: number;
  wastewaterPerHouseholdL: number;
  transformerPowerKva: number;
  simultaneityFactor: number;
  powerPerHouseholdKva: number;
  gasLineCapacityM3h: number;
  peakGasPerHouseholdM3h: number;
}

export interface HousingCapConstraint {
  id: 'zemin' | 'su' | 'atik_su' | 'elektrik' | 'dogalgaz';
  label: string;
  maxUnits: number;
  isBottleneck: boolean;
  color: string;
  formulaSummary: string;
}

export interface HousingCapResult {
  constraints: HousingCapConstraint[];
  capUnits: number;
  bottleneckIds: HousingCapConstraint['id'][];
}

// Sahne 2 sonu: 5 yıllık karşılaştırma
export interface ComparisonInputs {
  buildingCount: number;
  mainLineUtilitiesCount: number;
  connectionUtilitiesCount: number;
  capacityUpgradeExcavations: number;
  laneDaysPerMainExcavation: number;
  laneDaysPerConnectionExcavation: number;
  laneDaysPerCapacityExcavation: number;
  costPerMainExcavationTL: number;
  costPerConnectionExcavationTL: number;
  costPerCapacityExcavationTL: number;
  modelLaneDays: number;
  modelTotalCostTL: number;
}

export interface ComparisonResult {
  today: {
    excavations: number;
    laneDays: number;
    estimatedCostTL: number;
    breakdown: {
      mainLines: number;
      buildingConnections: number;
      capacityUpgrade: number;
    };
  };
  model: {
    excavations: number;
    laneDays: number;
    estimatedCostTL: number;
  };
  savings: {
    excavationsSaved: number;
    laneDaysSaved: number;
    costSavedTL: number;
  };
}

// Sahne 3: Taksi kuralı
export interface TrenchSegment {
  id: string;
  label: string;
  startM: number;
  endM: number;
  costThousandTL: number;
}

export interface TaxiParticipant {
  id: string;
  name: string;
  shortName: string;
  color: string;
  // Kurumun kullandığı son segment indeksi (0'dan başlar, dahil)
  endSegmentIndex: number;
}

export interface TaxiSegmentBreakdown {
  segment: TrenchSegment;
  users: TaxiParticipant[];
  userCount: number;
  sharePerUser: number;
}

export interface TaxiParticipantResult {
  participant: TaxiParticipant;
  usedMetersLabel: string;
  soloCost: number;
  sharedCost: number;
  savings: number;
}

export interface TaxiRuleResult {
  segmentBreakdowns: TaxiSegmentBreakdown[];
  participantResults: TaxiParticipantResult[];
  totalSoloCost: number;
  totalSharedCost: number;
  activeTrenchCost: number;
  totalTrenchCost: number;
  totalSavings: number;
  // Tüm aktif parça maliyetlerinin toplamı, kurum paylarının toplamına eşit mi?
  isBalanced: boolean;
  unusedSegmentCount: number;
}
