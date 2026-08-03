export interface Coin {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  total_volume: number;
  price_change_percentage_24h: number;
}

export interface CoinPrices {
  usd: number;
  eur: number;
  ils: number;
}

export interface CoinDetails {
  id: string;
  symbol: string;
  name: string;
  image: string;
  prices: CoinPrices;
  lastUpdated: number;
}

export interface CoinMarketData {
  name: string;
  current_price_usd: number;
  market_cap_usd: number;
  volume_24h_usd: number;
  price_change_percentage_30d_in_currency: number;
  price_change_percentage_60d_in_currency: number;
  price_change_percentage_200d_in_currency: number;
}

export interface AIRecommendation {
  recommendation: 'BUY' | 'SELL' | 'HOLD';
  reason: string;
}

export interface ChartDataPoint {
  time: string;
  prices: { [symbol: string]: number };
}
