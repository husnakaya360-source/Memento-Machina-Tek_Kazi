import { describe, expect, it } from 'vitest';
import { DEFAULT_HOUSING_CAP_INPUTS } from '../../config';
import { calculateHousingCap } from '../housingCap';

describe('calculateHousingCap (Sahne 2 — Adım 3)', () => {
  it('varsayılan değerlerle 5 kısıtı ve darboğazı doğru belirler', () => {
    const result = calculateHousingCap(DEFAULT_HOUSING_CAP_INPUTS);

    const byId = Object.fromEntries(
      result.constraints.map((c) => [c.id, c.maxUnits]),
    );

    expect(byId.zemin).toBe(144); // 12 * 4 * 3
    expect(byId.su).toBe(114); // floor(72000 / (180 * 3.5))
    expect(byId.atik_su).toBe(157); // floor(85000 / 540)
    expect(byId.elektrik).toBe(137); // floor(630 * 0.7 / 3.2)
    expect(byId.dogalgaz).toBe(150); // floor(360 / 2.4)

    expect(result.capUnits).toBe(114);
    expect(result.bottleneckIds).toEqual(['su']);
  });

  it('trafo gücü düşürülünce darboğaz elektrik kısıtına geçer', () => {
    const result = calculateHousingCap({
      ...DEFAULT_HOUSING_CAP_INPUTS,
      transformerPowerKva: 320,
    });

    // floor(320 * 0.7 / 3.2) = 70
    expect(result.capUnits).toBe(70);
    expect(result.bottleneckIds).toEqual(['elektrik']);
  });

  it('izin verilen kat sayısı azalınca darboğaz zemin kısıtı olur', () => {
    const result = calculateHousingCap({
      ...DEFAULT_HOUSING_CAP_INPUTS,
      allowedFloors: 2,
    });

    // 12 * 2 * 3 = 72
    expect(result.capUnits).toBe(72);
    expect(result.bottleneckIds).toEqual(['zemin']);
  });
});
