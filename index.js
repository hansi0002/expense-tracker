const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

// In-memory database
let expenses = [];
let idCounter = 1;

// Test route
app.get('/', (req, res) => {
  res.send('Expense Tracker API is running 🚀');
});

// POST /api/expenses → create new expense
app.post('/api/expenses', (req, res) => {
  console.log("Request body:", req.body); // debug
  const { amount, category, description } = req.body;

  if (!amount || !category) {
    return res.status(400).json({ error: 'Amount and category are required' });
  }

  const newExpense = {
    id: idCounter++,
    amount,
    category,
    description: description || '',
    date: new Date()
  };

  expenses.push(newExpense);
  res.status(201).json(newExpense);
});

// GET /api/expenses → get all expenses
app.get('/api/expenses', (req, res) => {
  res.json(expenses);
});

// PUT /api/expenses/:id → update an expense
app.put('/api/expenses/:id', (req, res) => {
  const { id } = req.params;
  const { amount, category, description } = req.body;

  const expense = expenses.find(exp => exp.id === parseInt(id));
  if (!expense) return res.status(404).json({ error: 'Expense not found' });

  if (amount) expense.amount = amount;
  if (category) expense.category = category;
  if (description) expense.description = description;

  res.json(expense);
});

// DELETE /api/expenses/:id → delete an expense
app.delete('/api/expenses/:id', (req, res) => {
  const { id } = req.params;
  const index = expenses.findIndex(exp => exp.id === parseInt(id));
  if (index === -1) return res.status(404).json({ error: 'Expense not found' });

  const deleted = expenses.splice(index, 1);
  res.json({ message: 'Expense deleted', deleted });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
