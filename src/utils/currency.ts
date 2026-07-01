import type { SummaryStats, Transaction, TransactionStatus } from "../types/transaction";
import type { LanguageCode } from "./translations";

interface CalculationInput {
  currencyName: string;
  buyRate: number;
  sellRate: number;
  amount: number;
}

export function calculateTransaction(input: CalculationInput) {
  const buyTotal = input.buyRate * input.amount;
  const sellTotal = input.sellRate * input.amount;
  const profit = sellTotal - buyTotal;
  const profitPercentage = buyTotal === 0 ? 0 : (profit / buyTotal) * 100;

  return {
    currencyName: input.currencyName.trim(),
    buyRate: input.buyRate,
    sellRate: input.sellRate,
    amount: input.amount,
    buyTotal,
    sellTotal,
    profit,
    profitPercentage,
  };
}

export function getSummaryStats(transactions: Transaction[]): SummaryStats {
  return transactions.reduce<SummaryStats>(
    (stats, transaction) => ({
      totalTransactions: stats.totalTransactions + 1,
      totalProfit: stats.totalProfit + transaction.profit,
      totalBuyAmount: stats.totalBuyAmount + transaction.buyTotal,
      totalSellAmount: stats.totalSellAmount + transaction.sellTotal,
    }),
    {
      totalTransactions: 0,
      totalProfit: 0,
      totalBuyAmount: 0,
      totalSellAmount: 0,
    },
  );
}

export function getTransactionStatus(profit: number): TransactionStatus {
  if (profit > 0) return "profit";
  if (profit < 0) return "loss";
  return "even";
}

function getLocale(language: LanguageCode = "ru") {
  return language === "ru" ? "ru-RU" : "en-US";
}

export function formatMoney(value: number, language: LanguageCode = "ru"): string {
  return new Intl.NumberFormat(getLocale(language), {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatNumber(value: number, language: LanguageCode = "ru"): string {
  return new Intl.NumberFormat(getLocale(language), {
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPercent(value: number): string {
  return `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`;
}
