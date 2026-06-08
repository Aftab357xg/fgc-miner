
export const CLAIM_INTERVAL_MS = 4 * 60 * 60 * 1000; // 4 hours
export const INITIAL_POWER = 100;

export const SHOP_ITEMS = [
  { 
    id: 'cool_v1', 
    name: 'Cooling Unit V1', 
    description: 'Stabilize your hardware to prevent thermal throttling.', 
    cost: 0.1, 
    boost: 25, 
    image: 'https://picsum.photos/seed/shop1/400/300' 
  },
  { 
    id: 'engine_pro', 
    name: 'Hash Engine PRO', 
    description: 'A professional grade mining engine for high yield.', 
    cost: 0.5, 
    boost: 150, 
    image: 'https://picsum.photos/seed/shop2/400/300' 
  },
  { 
    id: 'server_rack', 
    name: 'Forge Server Rack', 
    description: 'The ultimate mining hardware stack for the forge.', 
    cost: 2.5, 
    boost: 1000, 
    image: 'https://picsum.photos/seed/shop3/400/300' 
  },
];
