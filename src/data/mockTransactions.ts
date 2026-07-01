import type { Transaction } from "../types/transaction";
import { calculateTransaction } from "../utils/currency";

const seed = [
  { currencyName: "Доллар США", buyRate: 47.85, sellRate: 48.3, amount: 1200 },
  { currencyName: "Евро", buyRate: 51.2, sellRate: 50.95, amount: 850 },
  { currencyName: "Британский фунт", buyRate: 60.4, sellRate: 61.1, amount: 640 },
  { currencyName: "Японская иена", buyRate: 0.31, sellRate: 0.34, amount: 180000 },
];

export const mockTransactions: Transaction[] = seed.map((item, index) => ({
  id: `mock-${index + 1}`,
  createdAt: new Date(Date.now() - (index + 1) * 86400000).toISOString(),
  ...calculateTransaction(item),
}));
