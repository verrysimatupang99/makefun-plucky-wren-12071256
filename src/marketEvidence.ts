export const marketEvidence = {
  spot: {
    priceText: '$47.7k',
    asOf: '7 Dec',
    weekendLowText: '$40.8k',
  },
  realizedPrice: {
    valueText: '$51.75k',
    discountText: '8%',
  },
  etfFlows: {
    source: 'Farside',
    weeklyOutflowText: '$1.799B',
    weekEnding: '4 Dec',
    bitcoinText: '~32k BTC',
    issuanceMultipleText: '10x',
  },
  exchangeReserves: {
    source: 'CoinGlass',
    levelText: '3.462M',
    sevenDayChangeText: '+0.54%/7d',
  },
  derivatives: {
    fundingText: '-0.0067%/8h',
    expiry: '25 Dec',
    forwardText: '$48.1k',
    impliedVolatilityText: '79%',
    sigmaBandText: '$40k-$56k',
  },
  liquidity: {
    source: 'CryptoQuant',
    exchangeStablecoinsBeforeText: '$60B',
    exchangeStablecoinsNowText: '$41B',
    since: 'late Sep',
    fedDate: '9 Dec',
    hikeOddsText: '95%',
  },
} as const;
