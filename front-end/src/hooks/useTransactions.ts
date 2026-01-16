import { useEffect, useState } from "react";

export interface Transaction {
  amount: number;
  description: string;
}

const API_URL = "http://localhost:3000/transactions";

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch transactions");
      }

      const data: Transaction[] = await response.json();

      setTransactions(data);
    } catch (error) {
      setError(error as Error);
    } finally {
      setIsLoading(false);
    }
  };

  const postTransaction = async (transaction: Transaction) => {
    try {
      setIsLoading(true);
      setError(null);

      if (!transaction.amount || !transaction.description) {
        throw new Error("Transaction amount and description are required");
      }

      const response = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify(transaction),
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to post transaction");
      }

      const allTransactions: Transaction[] = await response.json();

      setTransactions(allTransactions);
    } catch (error) {
      setError(error as Error);
    } finally {
      setIsLoading(false);
    }
  };

  return { transactions, isLoading, error, postTransaction };
};
