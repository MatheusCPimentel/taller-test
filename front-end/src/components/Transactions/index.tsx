import type { Transaction } from "../../hooks/useTransactions";
import "./styles.css";

interface TransactionsProps {
  transactions: Transaction[];
}

export const Transactions = ({ transactions }: TransactionsProps) => {
  return (
    <div className="transactions-container">
      {transactions.map((transaction) => (
        <div className="transaction-item" key={transaction.description}>
          <span className="transaction-amount">
            Transaction amount: ${transaction.amount.toFixed(2)}
          </span>

          <span className="transaction-description">
            Description: {transaction.description}
          </span>
        </div>
      ))}
    </div>
  );
};
