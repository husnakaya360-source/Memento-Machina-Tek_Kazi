import type { ComparisonInputs, ComparisonResult } from '../types';

/**
 * Sahne 2 sonu ve Kapanış ekranı için 5 yıllık örnek senaryoda
 * "Bugünkü yöntem" ile "Bizim model" karşılaştırmasını hesaplar.
 */
export function calculateComparison(
  inputs: ComparisonInputs,
): ComparisonResult {
  const safeBuildings = Math.max(0, Math.floor(inputs.buildingCount));
  const mainLines = Math.max(0, Math.floor(inputs.mainLineUtilitiesCount));
  const buildingConnections =
    safeBuildings * Math.max(0, Math.floor(inputs.connectionUtilitiesCount));
  const capacityUpgrade = Math.max(
    0,
    Math.floor(inputs.capacityUpgradeExcavations),
  );

  // Bugünkü yöntem: 4 ana hat + (bina sayısı × kurum başı bağlantı) + 1 kapasite artırımı
  const todayExcavations = mainLines + buildingConnections + capacityUpgrade;

  const todayLaneDays =
    mainLines * inputs.laneDaysPerMainExcavation +
    buildingConnections * inputs.laneDaysPerConnectionExcavation +
    capacityUpgrade * inputs.laneDaysPerCapacityExcavation;

  const todayCostTL =
    mainLines * inputs.costPerMainExcavationTL +
    buildingConnections * inputs.costPerConnectionExcavationTL +
    capacityUpgrade * inputs.costPerCapacityExcavationTL;

  // Bizim model: tek seferlik ortak kazı (parsel uçları önceden bırakılır)
  const modelExcavations = 1;
  const modelLaneDays = Math.max(0, inputs.modelLaneDays);
  const modelCostTL = Math.max(0, inputs.modelTotalCostTL);

  return {
    today: {
      excavations: todayExcavations,
      laneDays: todayLaneDays,
      estimatedCostTL: todayCostTL,
      breakdown: {
        mainLines,
        buildingConnections,
        capacityUpgrade,
      },
    },
    model: {
      excavations: modelExcavations,
      laneDays: modelLaneDays,
      estimatedCostTL: modelCostTL,
    },
    savings: {
      excavationsSaved: Math.max(0, todayExcavations - modelExcavations),
      laneDaysSaved: Math.max(0, todayLaneDays - modelLaneDays),
      costSavedTL: Math.max(0, todayCostTL - modelCostTL),
    },
  };
}
