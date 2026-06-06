import { describe, expect, it } from "vitest";
import { planCoolingInvestments, scoreHeatRisk } from "../src/index";

describe("heat-resilience", () => {
  it("scores high-risk neighborhoods and chooses budget-feasible interventions", () => {
    const hot = {
      id: "block-a",
      lat: 34,
      lon: -118,
      population: 2000,
      elderlyShare: 0.32,
      treeCanopy: 0.05,
      surfaceTempC: 43,
      acAccess: 0.35,
      lowIncomeShare: 0.7
    };

    expect(scoreHeatRisk(hot)).toBeGreaterThan(0.7);
    const plan = planCoolingInvestments(
      [hot],
      [
        { id: "center", neighborhoodId: "block-a", type: "cooling-center", cost: 40000, tempReductionC: 2, peopleReached: 900 },
        { id: "roof", neighborhoodId: "block-a", type: "reflective-roofs", cost: 90000, tempReductionC: 4, peopleReached: 1500 }
      ],
      50000
    );
    expect(plan).toHaveLength(1);
    expect(plan[0]?.id).toBe("center");
  });
});
