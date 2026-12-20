import { describe, expect, it } from 'vitest';
import {
  DEFAULT_TAXI_PARTICIPANTS,
  DEFAULT_TAXI_SEGMENTS,
} from '../../config';
import { calculateTaxiRule } from '../taxiRule';

describe('calculateTaxiRule (Sahne 3 — Taksi Kuralı)', () => {
  it('varsayılan örnekte Su 160, İnternet 240, Doğalgaz 100 ve toplam 500, tasarruf 720 verir', () => {
    const result = calculateTaxiRule(
      DEFAULT_TAXI_SEGMENTS,
      DEFAULT_TAXI_PARTICIPANTS,
    );

    const byId = Object.fromEntries(
      result.participantResults.map((r) => [r.participant.id, r]),
    );

    expect(byId.su.soloCost).toBe(420);
    expect(byId.su.sharedCost).toBe(160);
    expect(byId.su.savings).toBe(260);

    expect(byId.internet.soloCost).toBe(500);
    expect(byId.internet.sharedCost).toBe(240);
    expect(byId.internet.savings).toBe(260);

    expect(byId.dogalgaz.soloCost).toBe(300);
    expect(byId.dogalgaz.sharedCost).toBe(100);
    expect(byId.dogalgaz.savings).toBe(200);

    expect(result.totalSoloCost).toBe(1220);
    expect(result.totalSharedCost).toBe(500);
    expect(result.activeTrenchCost).toBe(500);
    expect(result.totalSavings).toBe(720);
    expect(result.isBalanced).toBe(true);
  });

  it('parça maliyetleri ve bitiş durakları değiştiğinde payların toplamı aktif hendek maliyetine eşit kalır', () => {
    const customSegments = [
      { id: 's1', label: '0–200 m', startM: 0, endM: 200, costThousandTL: 450 },
      { id: 's2', label: '200–300 m', startM: 200, endM: 300, costThousandTL: 210 },
      { id: 's3', label: '300–400 m', startM: 300, endM: 400, costThousandTL: 90 },
    ];
    const customParticipants = [
      { ...DEFAULT_TAXI_PARTICIPANTS[0], endSegmentIndex: 2 },
      { ...DEFAULT_TAXI_PARTICIPANTS[1], endSegmentIndex: 2 },
      { ...DEFAULT_TAXI_PARTICIPANTS[2], endSegmentIndex: 1 },
    ];

    const result = calculateTaxiRule(customSegments, customParticipants);

    expect(result.totalSharedCost).toBeCloseTo(750, 6);
    expect(result.activeTrenchCost).toBe(750);
    expect(result.isBalanced).toBe(true);
  });

  it('son segmenti hiçbir kurum kullanmazsa aktif hendek maliyetiyle denge korunur', () => {
    const shorterParticipants = DEFAULT_TAXI_PARTICIPANTS.map((p) => ({
      ...p,
      endSegmentIndex: Math.min(p.endSegmentIndex, 1),
    }));

    const result = calculateTaxiRule(DEFAULT_TAXI_SEGMENTS, shorterParticipants);

    expect(result.unusedSegmentCount).toBe(1);
    expect(result.activeTrenchCost).toBe(420);
    expect(result.totalSharedCost).toBeCloseTo(420, 6);
    expect(result.isBalanced).toBe(true);
  });
});
