import { Form } from "../Form";
import { Transactions } from "../Transactions";
import "./styles.css";
import { useTransactions } from "../../hooks/useTransactions";

export const App = () => {
  const { transactions, isLoading, error, postTransaction } = useTransactions();

  return (
    <div className="app-container">
      <Form postTransaction={postTransaction} />

      {isLoading && <div>Loading...</div>}
      {error && <div>Error: {error.message}</div>}

      {!isLoading && !error && <Transactions transactions={transactions} />}
    </div>
  );
};
