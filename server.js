const express = require('express'); // To import express the API builder
const cors = require('cors'); // Allows cross-origin requests to this API

const app = express(); // making app an instance of express
const PORT = process.env.PORT || 3000;

app.use(cors()); // middleware 1 for cross-origin requests
app.use(express.json()); // middleware 2 for parsing expenses as JSON

// A fake in-memeory database for storing a list of expenses
let expenses = [
  { id: 1, title: 'Groceries', amount: 15000, category: 'Food', date: '2026-12-20' },
  { id: 2, title: 'Bus Fare', amount: 2500, category: 'Transport', date: '2026-12-21' }
];
let nextId = 3;

// All routes for the expense API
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

// To get all the expenses
app.get('/api/expenses', (req, res) => {
  const { category } = req.query;
  const result = category
    ? expenses.filter((e) => e.category.toLowerCase() === category.toLowerCase())
    : expenses;
  const totalAmount = result.reduce((sum, e) => sum + e.amount, 0);
  res.status(200).json({ count: result.length, totalAmount, data: result });
});

// To get a single expense
app.get('/api/expenses/:id', (req, res) => {
  const expense = expenses.find((e) => e.id === Number(req.params.id));
  if (!expense) return res.status(404).json({ error: 'Expense not found' });
  res.status(200).json({ data: expense });
});

// To add a New expense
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

// To make changes to an entire expense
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

// To remove an expense
app.delete('/api/expenses/:id', (req, res) => {
  const index = expenses.findIndex((e) => e.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Expense not found' });
  const [deleted] = expenses.splice(index, 1);
  res.status(200).json({ message: 'Expense deleted successfully', data: deleted });
});

// To run the server for the Expense API
app.listen(PORT, () => console.log(`Expense Tracker API running on port ${PORT}`));
