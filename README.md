# Expense Tracker API

RESTful API built with **Node.js** and **Express.js** to add, list, filter, update, and delete expenses.

## Base URL
- Live (Railway): `https://expense-tracker-api-production-228d25fa.up.railway.app`
- Local: `http://localhost:3000`
- Postman Collection: `postman_collection.json`

## Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/expenses` | List all expenses (optional `?category=Food`) |
| `GET` | `/api/expenses/:id` | Get a single expense by ID |
| `POST` | `/api/expenses` | Add a new expense (`title`, `amount`, `category`, `date`) |
| `PUT` | `/api/expenses/:id` | Update an existing expense |
| `DELETE` | `/api/expenses/:id` | Delete an expense |

## Contributors
- Abraham Okiki (`Abraham-78`)
