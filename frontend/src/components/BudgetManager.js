
import React, { useCallback, useEffect, useState } from "react";
import api from "../api";

const now = new Date();

const BudgetManager = () => {
  const [budgets, setBudgets] = useState([]);
  const [spentByCategory, setSpentByCategory] = useState({});
  const [category, setCategory] = useState("");
  const [limitAmount, setLimitAmount] = useState("");
  const [loading, setLoading] = useState(true);

  const month = now.getMonth() + 1;
  const year = now.getFullYear();

  const loadData = useCallback(async () => {
    setLoading(true);
    const [budgetRes, categoryRes] = await Promise.all([
      api.get("/budgets", { params: { month, year } }),
      api.get("/analytics/by-category", { params: { month, year } }),
    ]);

    setBudgets(budgetRes.data);

    const spendMap = {};
    categoryRes.data.forEach((row) => {
      spendMap[row.category] = row.amount;
    });
    setSpentByCategory(spendMap);
    setLoading(false);
  }, [month, year]);

  useEffect(() => {
    loadData();

  }, [loadData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/budgets", {
      category,
      limitAmount: Number(limitAmount),
      month,
      year,
    });
    setCategory("");
    setLimitAmount("");
    loadData();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this budget?")) return;
    await api.delete(`/budgets/${id}`);
    loadData();
  };

  return (
    <div className="page">
      <h1>Budgets</h1>
      <p className="page-subtitle">Set a spending limit per category for this month.</p>

      <form className="card form-card" onSubmit={handleSubmit}>
        <div className="form-row">
          <input
            placeholder="Category (e.g. Food)"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Monthly limit"
            value={limitAmount}
            onChange={(e) => setLimitAmount(e.target.value)}
            min="0"
            required
          />
          <button type="submit" className="primary-button">Save budget</button>
        </div>
      </form>

      <div className="card">
        <h2>This month's budgets</h2>
        {loading ? (
          <p>Loading...</p>
        ) : budgets.length === 0 ? (
          <p className="empty-state">No budgets set yet for this month.</p>
        ) : (
          budgets.map((b) => {
            const spent = spentByCategory[b.category] || 0;
            const percent = Math.min((spent / b.limitAmount) * 100, 100);
            const isOver = spent > b.limitAmount;
            return (
              <div key={b._id} className="budget-row">
                <div className="budget-row-top">
                  <span>{b.category}</span>
                  <span>
                    ₹{spent.toLocaleString()} / ₹{b.limitAmount.toLocaleString()}
                  </span>
                  <button className="link-button danger" onClick={() => handleDelete(b._id)}>Remove</button>
                </div>
                <div className="progress-track">
                  <div
                    className={`progress-fill ${isOver ? "over" : ""}`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default BudgetManager;
