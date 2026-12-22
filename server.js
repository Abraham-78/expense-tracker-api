const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let expenses = [
  { id: 1, title: 'Groceries', amount: 15000, category: 'Food', date: '2026-12-20' },
  { id: 2, title: 'Bus Fare', amount: 2500, category: 'Transport', date: '2026-12-21' }
];
let nextId = 3;

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the Expense Tracker API',
    endpoints: {
      listAll: 'GET /api/expenses',
      getOne: 'GET /api/expenses/:id',
      create: 'POST /api/expenses',
      update: 'PUT /api/expenses/:id',
      delete: 'DELETE /api/expenses/:id'
    }
  });
});

app.get('/api/expenses', (req, res) => {
  const { category } = req.query;
  const result = category
    ? expenses.filter((e) => e.category.toLowerCase() === category.toLowerCase())
    : expenses;
  const totalAmount = result.reduce((sum, e) => sum + e.amount, 0);
  res.status(200).json({ count: result.length, totalAmount, data: result });
});

app.get('/api/expenses/:id', (req, res) => {
  const expense = expenses.find((e) => e.id === Number(req.params.id));
  if (!expense) return res.status(404).json({ error: 'Expense not found' });
  res.status(200).json({ data: expense });
});

app.post('/api/expenses', (req, res) => {
  const { title, amount, category, date } = req.body;
  if (!title || amount === undefined || !category || !date) {
    return res.status(400).json({ error: 'Please provide title, amount, category, and date' });
  }
  const numericAmount = Number(amount);
  if (Number.isNaN(numericAmount) || numericAmount <= 0) {
    return res.status(400).json({ error: 'Amount must be a positive number' });
  }
  const newExpense = {
    id: nextId++,
    title: String(title).trim(),
    amount: numericAmount,
    category: String(category).trim(),
    date: String(date).trim()
  };
  expenses.push(newExpense);
  res.status(201).json({ message: 'Expense added successfully', data: newExpense });
});

app.put('/api/expenses/:id', (req, res) => {
  const expense = expenses.find((e) => e.id === Number(req.params.id));
  if (!expense) return res.status(404).json({ error: 'Expense not found' });

  const { title, amount, category, date } = req.body;
  if (amount !== undefined) {
    const numericAmount = Number(amount);
    if (Number.isNaN(numericAmount) || numericAmount <= 0) {
      return res.status(400).json({ error: 'Amount must be a positive number' });
    }
    expense.amount = numericAmount;
  }
  if (title !== undefined) expense.title = String(title).trim();
  if (category !== undefined) expense.category = String(category).trim();
  if (date !== undefined) expense.date = String(date).trim();

  res.status(200).json({ message: 'Expense updated successfully', data: expense });
});

app.delete('/api/expenses/:id', (req, res) => {
  const index = expenses.findIndex((e) => e.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Expense not found' });
  const [deleted] = expenses.splice(index, 1);
  res.status(200).json({ message: 'Expense deleted successfully', data: deleted });
});

app.listen(PORT, () => console.log(`Expense Tracker API running on port ${PORT}`));
