import { greedySelect, normalize, type GeoPoint } from "./core/index";

export interface Neighborhood extends GeoPoint {
  id: string;
  population: number;
  elderlyShare: number;
  treeCanopy: number;
  surfaceTempC: number;
  acAccess: number;
  lowIncomeShare: number;
}

export interface CoolingIntervention {
  id: string;
  neighborhoodId: string;
  type: "cooling-center" | "tree-canopy" | "hydration-station" | "reflective-roofs";
  cost: number;
  tempReductionC: number;
  peopleReached: number;
}

export interface HeatPlanItem extends CoolingIntervention {
  heatRisk: number;
  expectedBenefit: number;
}

export function scoreHeatRisk(neighborhood: Neighborhood): number {
  const exposure = normalize(neighborhood.surfaceTempC, 31, 45);
  const sensitivity = neighborhood.elderlyShare * 0.35 + neighborhood.lowIncomeShare * 0.3 + (1 - neighborhood.acAccess) * 0.25;
  const adaptiveCapacity = neighborhood.treeCanopy * 0.2;
  return round(Math.min(1, exposure * 0.5 + sensitivity - adaptiveCapacity));
}

export function planCoolingInvestments(
  neighborhoods: readonly Neighborhood[],
  interventions: readonly CoolingIntervention[],
  budget: number
): HeatPlanItem[] {
  const riskById = new Map(neighborhoods.map((neighborhood) => [neighborhood.id, scoreHeatRisk(neighborhood)]));
  const enriched = interventions.map((intervention) => {
    const risk = riskById.get(intervention.neighborhoodId) ?? 0;
    const expectedBenefit = risk * intervention.peopleReached * (1 + intervention.tempReductionC / 4);
    return {
      ...intervention,
      heatRisk: risk,
      expectedBenefit: round(expectedBenefit)
    };
  });
  return greedySelect(
    enriched,
    budget,
    (item) => item.cost,
    (item) => item.expectedBenefit
  ).sort((a, b) => b.expectedBenefit - a.expectedBenefit);
}

function round(value: number): number {
  return Math.round(value * 1000) / 1000;
}
