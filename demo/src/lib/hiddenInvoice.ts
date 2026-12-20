import type { HiddenInvoiceInputs, HiddenInvoiceResult } from '../types';

/**
 * Sahne 1: Tek kazı veya birden fazla ayrı kurum kazısı için
 * görünen (kazı + asfalt) ve görünmeyen (zaman, yakıt, CO₂) maliyetleri hesaplar.
 * Saf fonksiyondur; yan etki ve rastgelelik içermez.
 */
export function calculateHiddenInvoice(
  inputs: HiddenInvoiceInputs,
  excavationCount = 1,
): HiddenInvoiceResult {
  const safeCount = Math.max(1, Math.floor(excavationCount));
  const safeDays = Math.max(0, inputs.days);
  const totalDays = safeDays * safeCount;

  const visibleCostTL = Math.max(0, inputs.visibleCostTL) * safeCount;

  // Trafikte kaybedilen araç-saat = günlük araç × ek gecikme (dk) ÷ 60 × gün sayısı
  const lostVehicleHours =
    Math.max(0, inputs.dailyVehicles) *
    (Math.max(0, inputs.extraDelayMinutes) / 60) *
    totalDays;

  // Kaybedilen zamanın ekonomik değeri (TL)
  const lostTimeValueTL = lostVehicleHours * Math.max(0, inputs.valueOfHourTL);

  // Ek yakıt tüketimi (litre) = günlük araç × araç başı ek yakıt × gün sayısı
  const extraFuelLiters =
    Math.max(0, inputs.dailyVehicles) *
    Math.max(0, inputs.extraFuelPerVehicleL) *
    totalDays;

  // Ek yakıt maliyeti (TL)
  const extraFuelCostTL = extraFuelLiters * Math.max(0, inputs.fuelPricePerL_TL);

  // Ek karbon salımı (kg CO₂)
  const extraCo2Kg = extraFuelLiters * Math.max(0, inputs.co2KgPerL);

  const hiddenTotalTL = lostTimeValueTL + extraFuelCostTL;
  const grandTotalTL = visibleCostTL + hiddenTotalTL;

  return {
    excavationCount: safeCount,
    totalDays,
    visibleCostTL,
    lostVehicleHours,
    lostTimeValueTL,
    extraFuelLiters,
    extraFuelCostTL,
    extraCo2Kg,
    hiddenTotalTL,
    grandTotalTL,
  };
}
