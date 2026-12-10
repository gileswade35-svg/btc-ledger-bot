// BTC Ledger: keep most capital in BTC, rotate a small sleeve into ETH/SOL/RAY momentum.
export const targetWeights = { BTC: 0.7, ETH: 0.15, SOL: 0.1, RAY: 0.05 };
export function decide(_state: unknown) { return { weights: targetWeights, rebalance: true }; }
export default decide;
console.log(JSON.stringify(targetWeights));
