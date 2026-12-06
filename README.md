# SmartSpend AI — Personal Expense & Budget Tracker (MERN)

A simple MERN-stack app: MongoDB + Express + React + Node.js.

## Folder structure

```
SmartSpend-AI/
  backend/     -> Express API + MongoDB (Mongoose)
  frontend/    -> React app (what the user sees in the browser)
```

## How to run it

1. Install MongoDB locally (or use a free MongoDB Atlas cloud cluster) and
   have it running on the default port, OR get a connection string from Atlas.

2. Backend:
   ```
   cd backend
   npm install
   copy .env.example to .env and fill MONGO_URI and JWT_SECRET
   npm start
   ```
   This starts the API on http://localhost:5000

3. Frontend (in a second terminal):
   ```
   cd frontend
   npm install
   npm start
   ```
   This opens the app in the browser at http://localhost:3000

## How the project is organized (for explaining to your teacher)

**Backend follows the standard MVC-style split:**

- `models/` — Mongoose **schemas**: the shape of data stored in MongoDB.
  - `User.js` — name, email, hashed password
  - `Transaction.js` — one income or expense entry (linked to a user)
  - `Budget.js` — a monthly limit per category (linked to a user)

- `controllers/` — the actual **logic** for each feature (what happens when
  a request comes in). Each function matches one task from the project brief:
  - `authController.js` → Register / Login (feature 1)
  - `transactionController.js` → Add / edit / delete transactions (feature 3)
  - `budgetController.js` → Set monthly/category budgets (feature 4)
  - `analyticsController.js` → Numbers for charts and the dashboard (features 2 & 5)
  - `aiController.js` → "AI Insights" (feature 6) — see note below

- `routes/` — maps a URL + HTTP method to a controller function.
  Example: `GET /api/transactions` → `getTransactions` in transactionController.

- `middleware/auth.js` — checks the login token (JWT) on protected routes.
  This is what makes sure User A can never see User B's transactions.

- `server.js` — the file that starts everything: connects to MongoDB,
  turns on the middleware, and plugs in all the route files.

**Frontend is plain React (no extra state-management library):**

- `context/AuthContext.js` — keeps track of "who is logged in" everywhere.
- `components/` — one file per screen (Login, Register, Dashboard,
  Transactions, BudgetManager, Analytics, AIInsights) plus a `Navbar`
  and `PrivateRoute` (blocks a page if nobody is logged in).
- `api.js` — a single place that knows the backend's address and
  automatically attaches the login token to every request.
- Charts on the Analytics page are drawn with the `recharts` library
  (a pie chart for spending by category, a bar chart for income vs
  expense by month) — the data for them is calculated in
  `analyticsController.js`, the chart just displays it.

## About the "AI" in AI Insights

This project uses a **rule-based engine**, not an external AI API
(no API key needed, and it's easier to explain line-by-line):
`aiController.js` looks at this month's spending and budgets and
applies simple `if / else` rules, for example:
- if spending in a category has passed its budget → warning
- if spending is close to (80%+) the budget → caution
- if savings rate (income − expenses, as % of income) is low → caution
- always shows the single biggest spending category

Every message has a clear, traceable reason, which is useful when a
teacher asks "how does the AI decide this?".

## Example flow to demo

1. Register a new account.
2. Add a couple of "income" transactions (e.g. Salary) and a few
   "expense" transactions (Food, Rent, Travel).
3. Set a budget for one of those categories on the Budgets page.
4. Check the Dashboard (totals), Analytics (charts), and AI Insights
   (messages react to what you just entered).

# spend-AI
mack a change here 