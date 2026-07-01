import { useEffect, type ReactNode } from "react";
import { mockTransactions } from "../data/mockTransactions";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { Transaction } from "../types/transaction";
import { calculateTransaction } from "../utils/currency";
import { TransactionContext, type NewTransactionInput } from "./transactionContextValue";

const currencyNameMigration: Record<string, string> = {
  "US Dollar": "Доллар США",
  Euro: "Евро",
  "British Pound": "Британский фунт",
  "Japanese Yen": "Японская иена",
};

export function TransactionProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>(
    "ce-transactions",
    mockTransactions,
  );

  useEffect(() => {
    setTransactions((current) => {
      let hasChanges = false;
      const migrated = current.map((transaction) => {
        const translatedName = currencyNameMigration[transaction.currencyName];
        if (!translatedName) return transaction;
        hasChanges = true;
        return { ...transaction, currencyName: translatedName };
      });

      return hasChanges ? migrated : current;
    });
  }, [setTransactions]);

  function addTransaction(input: NewTransactionInput) {
    const transaction: Transaction = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      ...calculateTransaction(input),
    };

    setTransactions((current) => [transaction, ...current]);
  }

  function deleteTransaction(id: string) {
    setTransactions((current) => current.filter((transaction) => transaction.id !== id));
  }

  function clearTransactions() {
    setTransactions([]);
  }

  return (
    <TransactionContext.Provider
      value={{ transactions, addTransaction, deleteTransaction, clearTransactions }}
    >
      {children}
    </TransactionContext.Provider>
  );
}
