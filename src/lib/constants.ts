
export const CLAIM_INTERVAL_MS = 4 * 60 * 60 * 1000; // 4 hours
export const INITIAL_POWER = 12.5; // Starts at 300 FGC per day

// Conversion: 1,000,000 FGC = 1 TON
export const FGC_TO_TON_RATE = 0.000001; 
export const MIN_WITHDRAWAL_FGC = 10000;
export const DAILY_WITHDRAWAL_LIMIT_TON = 5;

export const SHOP_ITEMS = [
  { 
    id: 'cool_v1', 
    name: 'Cooling Unit V1', 
    description: 'Stabilize your hardware to prevent thermal throttling and keep your mining stable.', 
    cost: 100000, // 0.1 TON
    dailyReward: 1000, 
    image: '/images/cooling-unit.png',
    boost: 1000 / 24, // Internal boost calculation (hourly)
    features: [
      { title: 'Better Heat Control', desc: 'Maintains optimal temperature' },
      { title: 'Stable Performance', desc: 'Consistent power output' }
    ]
  },
  { 
    id: 'engine_pro', 
    name: 'Hash Engine PRO', 
    description: 'A professional grade mining engine for high yield and maximum performance.', 
    cost: 500000, // 0.5 TON
    dailyReward: 5000, 
    image: '/images/hash-engine-pro.png',
    boost: 5000 / 24,
    features: [
      { title: 'High Efficiency', desc: 'Optimized for maximum power efficiency.' },
      { title: 'Advanced Chips', desc: 'Latest generation ASIC technology.' },
      { title: 'Maximum Output', desc: 'Higher hash rate for better mining yield.' }
    ]
  },
  { 
    id: 'quantum_x', 
    name: 'Quantum Miner X', 
    description: 'Next generation mining technology for extreme performance and unmatched power.', 
    cost: 2000000, // 2.0 TON
    dailyReward: 20000, 
    image: '/images/quantum-miner-x.png',
    boost: 20000 / 24,
    features: [
      { title: 'Extreme Hash Power', desc: 'Unleash maximum hash rate with quantum-level efficiency.' },
      { title: 'Next Gen Technology', desc: 'Advanced architecture for the future of mining.' },
      { title: '24/7 Stable Mining', desc: 'Built for continuous operation with ultimate stability.' },
      { title: 'AI Optimized', desc: 'Smart performance tuning for higher mining yield.' }
    ]
  },
];
