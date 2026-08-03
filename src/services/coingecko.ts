import type { Coin, CoinDetails, CoinMarketData } from '../types';

// Large high-quality mock data set in case of CoinGecko Rate Limits (HTTP 429)
const MOCK_COINS: Coin[] = [
  { id: 'bitcoin', symbol: 'btc', name: 'Bitcoin', image: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png', current_price: 98450.00, market_cap: 1930450000000, total_volume: 38450000000, price_change_percentage_24h: 2.45 },
  { id: 'ethereum', symbol: 'eth', name: 'Ethereum', image: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png', current_price: 3420.50, market_cap: 412500000000, total_volume: 18200000000, price_change_percentage_24h: -1.20 },
  { id: 'tether', symbol: 'usdt', name: 'Tether', image: 'https://assets.coingecko.com/coins/images/325/large/Tether.png', current_price: 1.00, market_cap: 112000000000, total_volume: 52000000000, price_change_percentage_24h: 0.05 },
  { id: 'binancecoin', symbol: 'bnb', name: 'BNB', image: 'https://assets.coingecko.com/coins/images/825/large/bnb-icon2_2x.png', current_price: 585.30, market_cap: 86500000000, total_volume: 1450000000, price_change_percentage_24h: 3.12 },
  { id: 'solana', symbol: 'sol', name: 'Solana', image: 'https://assets.coingecko.com/coins/images/4128/large/solana.png', current_price: 168.40, market_cap: 78200000000, total_volume: 3200000000, price_change_percentage_24h: 8.76 },
  { id: 'ripple', symbol: 'xrp', name: 'XRP', image: 'https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png', current_price: 0.62, market_cap: 34500000000, total_volume: 980000000, price_change_percentage_24h: -0.45 },
  { id: 'dogecoin', symbol: 'doge', name: 'Dogecoin', image: 'https://assets.coingecko.com/coins/images/325/large/Tether.png', current_price: 0.142, market_cap: 20500000000, total_volume: 1100000000, price_change_percentage_24h: 12.30 },
  { id: 'cardano', symbol: 'ada', name: 'Cardano', image: 'https://assets.coingecko.com/coins/images/975/large/cardano.png', current_price: 0.48, market_cap: 17200000000, total_volume: 450000000, price_change_percentage_24h: 1.15 },
  { id: 'shiba-inu', symbol: 'shib', name: 'Shiba Inu', image: 'https://assets.coingecko.com/coins/images/11939/large/shiba.png', current_price: 0.000021, market_cap: 12500000000, total_volume: 680000000, price_change_percentage_24h: -2.10 },
  { id: 'avalanche-2', symbol: 'avax', name: 'Avalanche', image: 'https://assets.coingecko.com/coins/images/12559/large/Avalanche_Circle_RedCard.png', current_price: 36.80, market_cap: 14200000000, total_volume: 380000000, price_change_percentage_24h: -1.80 },
  { id: 'chainlink', symbol: 'link', name: 'Chainlink', image: 'https://assets.coingecko.com/coins/images/877/large/chainlink-link-logo.png', current_price: 15.40, market_cap: 9200000000, total_volume: 290000000, price_change_percentage_24h: 0.80 },
  { id: 'polkadot', symbol: 'dot', name: 'Polkadot', image: 'https://assets.coingecko.com/coins/images/12171/large/polkadot.png', current_price: 6.80, market_cap: 9600000000, total_volume: 180000000, price_change_percentage_24h: 1.50 },
  { id: 'tron', symbol: 'trx', name: 'TRON', image: 'https://assets.coingecko.com/coins/images/1094/large/tron.png', current_price: 0.125, market_cap: 11000000000, total_volume: 320000000, price_change_percentage_24h: 0.40 },
  { id: 'polygon', symbol: 'matic', name: 'Polygon', image: 'https://assets.coingecko.com/coins/images/4713/large/polygon.png', current_price: 0.68, market_cap: 6700000000, total_volume: 220000000, price_change_percentage_24h: -2.30 },
  { id: 'litecoin', symbol: 'ltc', name: 'Litecoin', image: 'https://assets.coingecko.com/coins/images/2/large/litecoin.png', current_price: 78.40, market_cap: 5800000000, total_volume: 340000000, price_change_percentage_24h: 1.10 }
];

// Generate extra mock coins up to 100 so search is fully representative
const generateMockCoinsList = (): Coin[] => {
  const list = [...MOCK_COINS];
  const coinNames = [
    'Uniswap', 'OKB', 'Stellar', 'Near', 'Kaspa', 'Pepe', 'Render', 'Optimism', 
    'Arbitrum', 'Aptos', 'Hedera', 'Fantom', 'Filecoin', 'Cosmos', 'Monero', 
    'Cronos', 'VeChain', 'Maker', 'Injective', 'Sui', 'Lido DAO', 'Graph', 
    'Theta', 'Bonk', 'Floki', 'Arweave', 'Jupiter', 'Aave', 'Thorchain',
    'Bittensor', 'Mantle', 'Synthetix', 'Chiliz', 'Gala', 'Starknet', 'Ethena'
  ];
  
  coinNames.forEach((name, i) => {
    const symbol = name.toLowerCase().substring(0, 3) + (i % 2 === 0 ? '' : 'x');
    const id = name.toLowerCase().replace(' ', '-');
    const price = Math.random() * 50 + 0.1;
    list.push({
      id,
      symbol,
      name,
      image: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png', // Fallback image
      current_price: parseFloat(price.toFixed(4)),
      market_cap: Math.round(Math.random() * 5000000000 + 500000000),
      total_volume: Math.round(Math.random() * 500000000 + 10000000),
      price_change_percentage_24h: parseFloat((Math.random() * 15 - 7.5).toFixed(2))
    });
  });
  return list;
};

const COMPLETE_MOCK_COINS = generateMockCoinsList();

export const fetchTopCoins = async (): Promise<Coin[]> => {
  try {
    const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false');
    if (!response.ok) {
      throw new Error(`HTTP Error ${response.status}`);
    }
    const data = await response.json();
    if (Array.isArray(data) && data.length > 0) {
      return data.map((coin: any) => ({
        id: coin.id,
        symbol: coin.symbol.toUpperCase(),
        name: coin.name,
        image: coin.image,
        current_price: coin.current_price,
        market_cap: coin.market_cap,
        total_volume: coin.total_volume,
        price_change_percentage_24h: coin.price_change_percentage_24h || 0,
      }));
    }
    throw new Error('Data format error');
  } catch (error) {
    console.warn('CoinGecko API error, falling back to mock offline data:', error);
    // Return complete mock list
    return COMPLETE_MOCK_COINS;
  }
};

export const fetchCoinDetails = async (coinId: string): Promise<CoinDetails> => {
  try {
    // To minimize API size and increase speed, fetch minimal coin data
    const response = await fetch(`https://api.coingecko.com/api/v3/coins/${coinId}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`);
    if (!response.ok) {
      throw new Error(`HTTP Error ${response.status}`);
    }
    const data = await response.json();
    
    // Convert USD to EUR and ILS using standard conversions if not directly in coingecko
    const usd = data.market_data.current_price.usd || 0;
    const eur = data.market_data.current_price.eur || (usd * 0.92);
    const ils = data.market_data.current_price.ils || (usd * 3.70);

    return {
      id: data.id,
      symbol: data.symbol.toUpperCase(),
      name: data.name,
      image: data.image.small,
      prices: { usd, eur, ils },
      lastUpdated: Date.now(),
    };
  } catch (error) {
    console.warn(`CoinGecko details error for ${coinId}, falling back to mock details:`, error);
    // Find base coin to mock prices
    const base = COMPLETE_MOCK_COINS.find(c => c.id === coinId) || COMPLETE_MOCK_COINS[0];
    const usd = base.current_price;
    return {
      id: coinId,
      symbol: base.symbol,
      name: base.name,
      image: base.image,
      prices: {
        usd,
        eur: parseFloat((usd * 0.92).toFixed(4)),
        ils: parseFloat((usd * 3.70).toFixed(4)),
      },
      lastUpdated: Date.now(),
    };
  }
};

export const fetchCoinMarketData = async (coinId: string): Promise<CoinMarketData> => {
  try {
    const response = await fetch(`https://api.coingecko.com/api/v3/coins/${coinId}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`);
    if (!response.ok) {
      throw new Error(`HTTP Error ${response.status}`);
    }
    const data = await response.json();
    const md = data.market_data;

    return {
      name: data.name,
      current_price_usd: md.current_price.usd || 0,
      market_cap_usd: md.market_cap.usd || 0,
      volume_24h_usd: md.total_volume.usd || 0,
      price_change_percentage_30d_in_currency: md.price_change_percentage_30d || 0,
      price_change_percentage_60d_in_currency: md.price_change_percentage_60d || 0,
      price_change_percentage_200d_in_currency: md.price_change_percentage_200d || 0,
    };
  } catch (error) {
    console.warn(`CoinGecko market details error for ${coinId}, falling back to mock data:`, error);
    const base = COMPLETE_MOCK_COINS.find(c => c.id === coinId) || COMPLETE_MOCK_COINS[0];
    return {
      name: base.name,
      current_price_usd: base.current_price,
      market_cap_usd: base.market_cap,
      volume_24h_usd: base.total_volume,
      price_change_percentage_30d_in_currency: parseFloat((Math.random() * 20 - 10).toFixed(2)),
      price_change_percentage_60d_in_currency: parseFloat((Math.random() * 40 - 20).toFixed(2)),
      price_change_percentage_200d_in_currency: parseFloat((Math.random() * 100 - 30).toFixed(2)),
    };
  }
};
