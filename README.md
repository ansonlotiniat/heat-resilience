# Heat Resilience

Heat Resilience scores neighborhood heat risk and selects cooling interventions under a fixed budget.

## Why It Matters

Heat waves are increasingly dangerous, and the risk is unevenly distributed. Cities need transparent tools for prioritizing cooling centers, trees, hydration stations, and reflective roofs.

## Technical Highlights

- Heat-risk score combining exposure, elderly share, income, AC access, and tree canopy.
- Benefit model based on people reached and temperature reduction.
- Budget-constrained greedy selection for high-impact interventions.
- Interpretable output for public planning meetings.

## Run

```bash
npm test -- projects/heat-resilience
```

## Next Steps

- Add geospatial raster heat maps.
- Include hospitalizations and emergency-call data.
- Compare greedy selection with integer programming.

## Install

```bash
npm install
npm test
npm run typecheck
```

## Repository Notes

This repository is intentionally standalone. The small `src/core` folder contains shared math, graph, geo, and optimization helpers needed by this project so it can be cloned and reviewed independently.
