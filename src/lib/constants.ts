
export const CLAIM_INTERVAL_MS = 4 * 60 * 60 * 1000; // 4 hours
export const INITIAL_POWER = 100;

// Conversion: 1,000,000 FGC = 1 TON
// 10,000 FGC = 0.01 TON
// 100,000 FGC = 0.1 TON
export const FGC_TO_TON_RATE = 0.000001; 
export const MIN_WITHDRAWAL_FGC = 10000;
export const DAILY_WITHDRAWAL_LIMIT_TON = 5;

export const SHOP_ITEMS = [
  { 
    id: 'cool_v1', 
    name: 'Cooling Unit V1', 
    description: 'Advanced heat control system that maintains optimal temperature for stable performance.', 
    cost: 100000, 
    boost: 25, 
    image: '/images/cooling-unit.png' 
  },
  { 
    id: 'engine_pro', 
    name: 'Hash Engine PRO', 
    description: 'A professional grade mining engine designed for high-yield hash generation.', 
    cost: 500000, 
    boost: 150, 
    image: '/images/hash-engine-pro.png' 
  },
  { 
    id: 'quantum_x', 
    name: 'Quantum Miner X', 
    description: 'Ultimate quantum-powered hardware stack for the most elite mining forges.', 
    cost: 2500000, 
    boost: 1000, 
    image: '/images/quantum-miner-x.png' 
  },
];
