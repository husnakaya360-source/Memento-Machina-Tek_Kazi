import { COLOR_PALETTE } from '../config';
import type {
  HousingCapConstraint,
  HousingCapInputs,
  HousingCapResult,
} from '../types';

function safeFloorDivide(numerator: number, denominator: number): number {
  if (denominator <= 0 || numerator <= 0) {
    return 0;
  }
  return Math.floor(numerator / denominator);
}

/**
 * Sahne 2 — Adım 3: Beş ayrı altyapı/zemin kısıtı için en fazla konut sayısını
 * hesaplar ve en düşük kapasiteli kısıtı "Darboğaz" olarak işaretler.
 */
export function calculateHousingCap(inputs: HousingCapInputs): HousingCapResult {
  // 1. Zemin kısıtı: uygun parsel sayısı × izin verilen kat × kattaki daire
  const zeminUnits = Math.max(
    0,
    Math.floor(
      inputs.buildableParcelCount *
        inputs.allowedFloors *
        inputs.apartmentsPerFloor,
    ),
  );

  // 2. Su kısıtı: günlük su kapasitesi ÷ (kişi başı günlük tüketim × hane büyüklüğü)
  const dailyWaterPerHousehold =
    inputs.waterPerPersonPerDayL * inputs.householdSize;
  const suUnits = safeFloorDivide(
    inputs.dailyWaterCapacityL,
    dailyWaterPerHousehold,
  );

  // 3. Atık su kısıtı: kanal kapasitesi ÷ hane başına atık su
  const atikSuUnits = safeFloorDivide(
    inputs.sewerCapacityL,
    inputs.wastewaterPerHouseholdL,
  );

  // 4. Elektrik kısıtı: trafo gücü × eşzamanlılık katsayısı ÷ hane başına güç
  const elektrikUnits = safeFloorDivide(
    inputs.transformerPowerKva * inputs.simultaneityFactor,
    inputs.powerPerHouseholdKva,
  );

  // 5. Doğalgaz kısıtı: hat kapasitesi ÷ hane başına en yüksek tüketim
  const dogalgazUnits = safeFloorDivide(
    inputs.gasLineCapacityM3h,
    inputs.peakGasPerHouseholdM3h,
  );

  const rawConstraints: Omit<HousingCapConstraint, 'isBottleneck'>[] = [
    {
      id: 'zemin',
      label: 'Zemin (İmar)',
      maxUnits: zeminUnits,
      color: COLOR_PALETTE.soilSuitable,
      formulaSummary: `${inputs.buildableParcelCount} parsel × ${inputs.allowedFloors} kat × ${inputs.apartmentsPerFloor} daire`,
    },
    {
      id: 'su',
      label: 'İçme Suyu',
      maxUnits: suUnits,
      color: COLOR_PALETTE.water,
      formulaSummary: `${inputs.dailyWaterCapacityL.toLocaleString('tr-TR')} L ÷ (${inputs.waterPerPersonPerDayL} L × ${inputs.householdSize} kişi)`,
    },
    {
      id: 'atik_su',
      label: 'Atık Su Kanalı',
      maxUnits: atikSuUnits,
      color: COLOR_PALETTE.wastewater,
      formulaSummary: `${inputs.sewerCapacityL.toLocaleString('tr-TR')} L ÷ ${inputs.wastewaterPerHouseholdL} L/hane`,
    },
    {
      id: 'elektrik',
      label: 'Elektrik Trafosu',
      maxUnits: elektrikUnits,
      color: COLOR_PALETTE.electricity,
      formulaSummary: `${inputs.transformerPowerKva} kVA × ${inputs.simultaneityFactor.toFixed(2)} ÷ ${inputs.powerPerHouseholdKva} kVA`,
    },
    {
      id: 'dogalgaz',
      label: 'Doğalgaz Hattı',
      maxUnits: dogalgazUnits,
      color: COLOR_PALETTE.gas,
      formulaSummary: `${inputs.gasLineCapacityM3h} m³/sa ÷ ${inputs.peakGasPerHouseholdM3h} m³/sa`,
    },
  ];

  // Konut tavanı tüm kısıtların en küçüğüdür
  const capUnits = Math.min(...rawConstraints.map((item) => item.maxUnits));

  const constraints: HousingCapConstraint[] = rawConstraints.map((item) => ({
    ...item,
    isBottleneck: item.maxUnits === capUnits,
  }));

  const bottleneckIds = constraints
    .filter((item) => item.isBottleneck)
    .map((item) => item.id);

  return {
    constraints,
    capUnits,
    bottleneckIds,
  };
}
