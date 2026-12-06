// This is the entry point of the backend. It starts Express,
// connects to MongoDB, and wires up all the route files.
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const transactionRoutes = require("./routes/transactionRoutes");
const budgetRoutes = require("./routes/budgetRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const aiRoutes = require("./routes/aiRoutes");

const app = express();

// Connect to MongoDB before anything else
connectDB();

// Middleware: lets the React app (on a different port) talk to this server,
// and lets Express read JSON from the request body (req.body)
app.use(cors());
app.use(express.json());

// Every route group is "mounted" under a base path, e.g.
// POST /api/auth/login, GET /api/transactions, GET /api/analytics/summary ...
app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/budgets", budgetRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/ai", aiRoutes);

// Simple health check route to confirm the server is alive
app.get("/", (req, res) => {
  res.send("SmartSpend AI backend is running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
