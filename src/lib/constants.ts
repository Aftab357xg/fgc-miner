
export const CLAIM_INTERVAL_MS = 4 * 60 * 60 * 1000; // 4 hours
export const INITIAL_POWER = 100;

// Conversion: 1,000,000 FGC = 1 TON
// 10,000 FGC = 0.01 TON
export const FGC_TO_TON_RATE = 0.000001; 
export const MIN_WITHDRAWAL_FGC = 10000;
export const DAILY_WITHDRAWAL_LIMIT_TON = 5;

export const SHOP_ITEMS = [
  { 
    id: 'cool_v1', 
    name: 'Cooling Unit V1', 
    description: 'Stabilize your hardware to prevent thermal throttling.', 
    cost: 1000, 
    boost: 25, 
    image: 'https://picsum.photos/seed/shop1/400/300' 
  },
  { 
    id: 'engine_pro', 
    name: 'Hash Engine PRO', 
    description: 'A professional grade mining engine for high yield.', 
    cost: 5000, 
    boost: 150, 
    image: 'https://picsum.photos/seed/shop2/400/300' 
  },
  { 
    id: 'server_rack', 
    name: 'Forge Server Rack', 
    description: 'The ultimate mining hardware stack for the forge.', 
    cost: 25000, 
    boost: 1000, 
    image: 'https://picsum.photos/seed/shop3/400/300' 
  },
];
