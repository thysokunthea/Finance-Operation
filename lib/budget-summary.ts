import { usdValue } from './dashboard-currency';
export type BudgetSummaryMode = 'TOTAL_USD' | 'USD' | 'KHR';
export function budgetSummary(
  lines: Array<{ currency: string; monthlyLimit: number; actual: number }>,
  mode: BudgetSummaryMode,
  khrPerUsd: number,
) {
  const currency = mode === 'TOTAL_USD' ? 'USD' : mode;
  const selected =
    mode === 'TOTAL_USD'
      ? lines
      : lines.filter((line) => line.currency === mode);
  let budget = 0,
    actual = 0,
    missingRate = false;
  for (const line of selected) {
    const limit =
      mode === 'TOTAL_USD'
        ? usdValue(line.monthlyLimit, line.currency, khrPerUsd)
        : line.monthlyLimit;
    const spent =
      mode === 'TOTAL_USD'
        ? usdValue(line.actual, line.currency, khrPerUsd)
        : line.actual;
    if (limit === null || spent === null) missingRate = true;
    else {
      budget += limit;
      actual += spent;
    }
  }
  return {
    currency,
    missingRate,
    budget: missingRate ? null : budget,
    actual: missingRate ? null : actual,
    remaining: missingRate ? null : Math.max(0, budget - actual),
  };
}
