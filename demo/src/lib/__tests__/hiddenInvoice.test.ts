import { describe, expect, it } from 'vitest';
import { DEFAULT_HIDDEN_INVOICE_INPUTS } from '../../config';
import { calculateHiddenInvoice } from '../hiddenInvoice';

describe('calculateHiddenInvoice (Sahne 1)', () => {
  it('tek kazı için görünmeyen fatura satırlarını formüle göre doğru hesaplar', () => {
    const result = calculateHiddenInvoice({
      streetName: 'Test Caddesi',
      institutionName: 'Su idaresi',
      days: 10,
      visibleCostTL: 400000,
      dailyVehicles: 12000,
      extraDelayMinutes: 6,
      valueOfHourTL: 200,
      extraFuelPerVehicleL: 0.25,
      fuelPricePerL_TL: 40,
      co2KgPerL: 2.3,
    });

    // 12000 * (6/60) * 10 = 12000 araç-saat
    expect(result.lostVehicleHours).toBeCloseTo(12000, 5);
    // 12000 * 200 = 2.400.000 TL
    expect(result.lostTimeValueTL).toBeCloseTo(2400000, 5);
    // 12000 * 0.25 * 10 = 30.000 litre
    expect(result.extraFuelLiters).toBeCloseTo(30000, 5);
    // 30000 * 40 = 1.200.000 TL
    expect(result.extraFuelCostTL).toBeCloseTo(1200000, 5);
    // 30000 * 2.3 = 69.000 kg CO2
    expect(result.extraCo2Kg).toBeCloseTo(69000, 5);
    expect(result.hiddenTotalTL).toBeCloseTo(3600000, 5);
    expect(result.grandTotalTL).toBeCloseTo(4000000, 5);
  });

  it('4 kurum ayrı ayrı kazarsa tüm kalemleri 4 katına çıkarır', () => {
    const single = calculateHiddenInvoice(DEFAULT_HIDDEN_INVOICE_INPUTS, 1);
    const four = calculateHiddenInvoice(DEFAULT_HIDDEN_INVOICE_INPUTS, 4);

    expect(four.excavationCount).toBe(4);
    expect(four.totalDays).toBe(single.totalDays * 4);
    expect(four.visibleCostTL).toBeCloseTo(single.visibleCostTL * 4, 5);
    expect(four.lostVehicleHours).toBeCloseTo(single.lostVehicleHours * 4, 5);
    expect(four.extraFuelLiters).toBeCloseTo(single.extraFuelLiters * 4, 5);
    expect(four.extraCo2Kg).toBeCloseTo(single.extraCo2Kg * 4, 5);
    expect(four.grandTotalTL).toBeCloseTo(single.grandTotalTL * 4, 5);
  });
});
