import { createContext } from "react";
import type { Transaction } from "../types/transaction";

export interface NewTransactionInput {
  currencyName: string;
  buyRate: number;
  sellRate: number;
  amount: number;
}

export interface TransactionContextValue {
  transactions: Transaction[];
  addTransaction: (input: NewTransactionInput) => void;
  deleteTransaction: (id: string) => void;
  clearTransactions: () => void;
}

export const TransactionContext = createContext<TransactionContextValue | null>(null);
