import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

interface Transaction {
  amount: number;
  description: string;
}

const transactions: Transaction[] = [];

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post('/transactions', (req: Request, res: Response) => {
  const { amount, description } = req.body;

  if (amount === 0 || description === '') {
    return res.status(400).json({ error: 'Amount and description are required' });
  }

  setTimeout(() => {
    transactions.push({ amount, description });
    res.json(transactions );
  }, 500);
});

app.get('/transactions', (req: Request, res: Response) => {
  setTimeout(() => {
    res.json(transactions);
  }, 500);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
