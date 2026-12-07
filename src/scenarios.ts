export interface Scenario {
  probability: number;
  targetUsd: number;
  trigger: string;
}

export const scenarios: Scenario[] = [
  {
    probability: 0.25,
    targetUsd: 56_000,
    trigger: 'core CPI <=0.2% m/m on 10 Dec and fading redemptions',
  },
  {
    probability: 0.5,
    targetUsd: 52_000,
    trigger: 'priced-in hike and mean reversion',
  },
  {
    probability: 0.25,
    targetUsd: 41_000,
    trigger: 'hot CPI, 2027 median dot >=4.6%, or three $500M outflow days',
  },
];

export function totalProbability(): number {
  return scenarios.reduce((sum, scenario) => sum + scenario.probability, 0);
}

export function weightedMeanUsd(): number {
  return scenarios.reduce(
    (mean, scenario) => mean + scenario.probability * scenario.targetUsd,
    0,
  );
}

export function formatCompactUsd(valueUsd: number): string {
  const thousands = valueUsd / 1000;
  return `$${Number.isInteger(thousands) ? thousands.toFixed(0) : thousands.toFixed(1)}k`;
}
