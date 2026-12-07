import { marketEvidence as evidence } from './marketEvidence.ts';
import {
  formatCompactUsd,
  scenarios,
  totalProbability,
  weightedMeanUsd,
} from './scenarios.ts';

if (Math.abs(totalProbability() - 1) > 1e-9) {
  throw new Error('forecast scenario probabilities must sum to 1');
}

const weightedMeanText = formatCompactUsd(weightedMeanUsd());
const pointCallUsd = Math.round(weightedMeanUsd() / 100) * 100;
const pointCallText = `$${pointCallUsd.toLocaleString('en-US')}`;
const scenarioText = scenarios
  .map(
    (scenario) =>
      `${Math.round(scenario.probability * 100)}% ${scenario.trigger}, ${formatCompactUsd(scenario.targetUsd)}`,
  )
  .join('; ');

export const FORECAST_TEXT = `BTC is ${evidence.spot.priceText} on ${evidence.spot.asOf} after a ${evidence.spot.weekendLowText} weekend low, ${evidence.realizedPrice.discountText} below the ${evidence.realizedPrice.valueText} realized price. US spot ETFs lost ${evidence.etfFlows.weeklyOutflowText} in the week to ${evidence.etfFlows.weekEnding} (${evidence.etfFlows.source}), ${evidence.etfFlows.bitcoinText}, ${evidence.etfFlows.issuanceMultipleText} weekly issuance; ${evidence.exchangeReserves.source} reserves: ${evidence.exchangeReserves.levelText}, ${evidence.exchangeReserves.sevenDayChangeText}.

Capitulation is advanced: funding is ${evidence.derivatives.fundingText}; Deribit's ${evidence.derivatives.expiry} forward is ${evidence.derivatives.forwardText}, and ${evidence.derivatives.impliedVolatilityText} implied volatility makes ${evidence.derivatives.sigmaBandText} a one-sigma band. The constraint is cash: ERC-20 stablecoins on exchanges fell from ${evidence.liquidity.exchangeStablecoinsBeforeText} to ${evidence.liquidity.exchangeStablecoinsNowText} since ${evidence.liquidity.since} (${evidence.liquidity.source}), and a 25bp Fed hike on ${evidence.liquidity.fedDate} is ${evidence.liquidity.hikeOddsText} priced.

Paths: ${scenarioText}. Weighted mean ${weightedMeanText}. 65% confidence in a $40k-$56.5k range. Christmas Day 2026 BTC: ${pointCallText}.`;
