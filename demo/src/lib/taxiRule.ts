import type {
  TaxiParticipant,
  TaxiParticipantResult,
  TaxiRuleResult,
  TaxiSegmentBreakdown,
  TrenchSegment,
} from '../types';

/**
 * Sahne 3: Taksi kuralı (sıralı ortak maliyet paylaşımı).
 * Her parçanın maliyeti, o parçayı kullanan kurumlar arasında eşit bölünür.
 * Kurumun toplam payı, kullandığı parçalardaki paylarının toplamıdır.
 */
export function calculateTaxiRule(
  segments: TrenchSegment[],
  participants: TaxiParticipant[],
): TaxiRuleResult {
  const maxSegmentIndex = Math.max(0, segments.length - 1);

  // Her segment için kullanan kurumları ve kişi başı payı hesapla
  const segmentBreakdowns: TaxiSegmentBreakdown[] = segments.map(
    (segment, index) => {
      const safeCost = Math.max(0, segment.costThousandTL);
      const users = participants.filter(
        (p) => Math.min(Math.max(0, p.endSegmentIndex), maxSegmentIndex) >= index,
      );
      const userCount = users.length;
      const sharePerUser = userCount > 0 ? safeCost / userCount : 0;

      return {
        segment: { ...segment, costThousandTL: safeCost },
        users,
        userCount,
        sharePerUser,
      };
    },
  );

  // Her kurum için tek başına maliyet, ortak kazı payı ve tasarrufu hesapla
  const participantResults: TaxiParticipantResult[] = participants.map(
    (participant) => {
      const clampedEnd = Math.min(
        Math.max(0, participant.endSegmentIndex),
        maxSegmentIndex,
      );

      let soloCost = 0;
      let sharedCost = 0;

      for (let i = 0; i <= clampedEnd && i < segmentBreakdowns.length; i += 1) {
        soloCost += segmentBreakdowns[i].segment.costThousandTL;
        sharedCost += segmentBreakdowns[i].sharePerUser;
      }

      const endMeters = segments[clampedEnd]?.endM ?? 0;

      return {
        participant: { ...participant, endSegmentIndex: clampedEnd },
        usedMetersLabel: `0–${endMeters} m`,
        soloCost,
        sharedCost,
        savings: soloCost - sharedCost,
      };
    },
  );

  const totalSoloCost = participantResults.reduce(
    (sum, item) => sum + item.soloCost,
    0,
  );
  const totalSharedCost = participantResults.reduce(
    (sum, item) => sum + item.sharedCost,
    0,
  );
  const activeTrenchCost = segmentBreakdowns.reduce(
    (sum, item) => sum + (item.userCount > 0 ? item.segment.costThousandTL : 0),
    0,
  );
  const totalTrenchCost = segmentBreakdowns.reduce(
    (sum, item) => sum + item.segment.costThousandTL,
    0,
  );
  const unusedSegmentCount = segmentBreakdowns.filter(
    (item) => item.userCount === 0,
  ).length;

  const totalSavings = totalSoloCost - totalSharedCost;
  const isBalanced = Math.abs(totalSharedCost - activeTrenchCost) < 1e-6;

  return {
    segmentBreakdowns,
    participantResults,
    totalSoloCost,
    totalSharedCost,
    activeTrenchCost,
    totalTrenchCost,
    totalSavings,
    isBalanced,
    unusedSegmentCount,
  };
}
