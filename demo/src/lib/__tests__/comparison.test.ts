import { describe, expect, it } from 'vitest';
import { DEFAULT_COMPARISON_CONFIG } from '../../config';
import { calculateComparison } from '../comparison';

describe('calculateComparison (5 yıllık karşılaştırma)', () => {
  it('12 bina ve 4 kurum için kazı sayısını 53 -> 1 olarak hesaplar', () => {
    const result = calculateComparison({
      ...DEFAULT_COMPARISON_CONFIG,
      buildingCount: 12,
    });

    // 4 ana hat + (12 * 4) bina bağlantısı + 1 kapasite artırım = 53
    expect(result.today.excavations).toBe(53);
    expect(result.today.breakdown).toEqual({
      mainLines: 4,
      buildingConnections: 48,
      capacityUpgrade: 1,
    });
    expect(result.model.excavations).toBe(1);
    expect(result.savings.excavationsSaved).toBe(52);
    expect(result.savings.laneDaysSaved).toBeGreaterThan(0);
    expect(result.savings.costSavedTL).toBeGreaterThan(0);
  });

  it('bağlantı kazısı gerektiren kurum sayısı değişince sonucu günceller', () => {
    const result = calculateComparison({
      ...DEFAULT_COMPARISON_CONFIG,
      buildingCount: 10,
      connectionUtilitiesCount: 3,
    });

    // 4 + (10 * 3) + 1 = 35
    expect(result.today.excavations).toBe(35);
    expect(result.model.excavations).toBe(1);
  });
});
