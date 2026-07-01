export type TransactionStatus = "profit" | "loss" | "even";

export interface Transaction {
  id: string;
  currencyName: string;
  buyRate: number;
  sellRate: number;
  amount: number;
  buyTotal: number;
  sellTotal: number;
  profit: number;
  profitPercentage: number;
  createdAt: string;
}

export interface TransactionFormValues {
  currencyName: string;
  buyRate: string;
  sellRate: string;
  amount: string;
}

export interface SummaryStats {
  totalTransactions: number;
  totalProfit: number;
  totalBuyAmount: number;
  totalSellAmount: number;
}
