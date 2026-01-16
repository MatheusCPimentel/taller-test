import { useCallback, useEffect, useRef, useState } from "react";
import "./styles.css";
import type { Transaction } from "../../hooks/useTransactions";

interface FormProps {
  postTransaction: (transaction: Transaction) => void;
}

export const Form = ({ postTransaction }: FormProps) => {
  const [transactionAmount, setTransactionAmount] = useState(0);
  const [transactionDescription, setTransactionDescription] = useState("");

  const transactionAmountRef = useRef<HTMLInputElement>(null);

  const handleSubmit = useCallback(() => {
    postTransaction({
      amount: transactionAmount,
      description: transactionDescription,
    });

    setTransactionAmount(0);
    setTransactionDescription("");
  }, [transactionAmount, transactionDescription, postTransaction]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Enter") {
        const active = document.activeElement;

        if (
          active &&
          active instanceof HTMLInputElement &&
          (active.type === "number" || active.type === "text")
        ) {
          event.preventDefault();

          if (transactionAmount && transactionDescription) {
            handleSubmit();
            transactionAmountRef.current?.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleSubmit, transactionAmount, transactionDescription]);

  return (
    <div className="form-container">
      <div className="form-row">
        <div className="form-field">
          <span>Transaction Amount:</span>

          <input
            ref={transactionAmountRef}
            type="number"
            className="form-input"
            value={transactionAmount}
            onChange={(e) => setTransactionAmount(Number(e.target.value))}
          />
        </div>

        <div className="form-field">
          <span>Transaction Description:</span>

          <input
            type="text"
            className="form-input"
            value={transactionDescription}
            onChange={(e) => setTransactionDescription(e.target.value)}
          />
        </div>
      </div>

      <button className="form-button" onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
};
