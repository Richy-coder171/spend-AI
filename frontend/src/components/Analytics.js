
import React, { useEffect, useState } from "react";
import api from "../api";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
} from "recharts";

const COLORS = ["#2E7D6B", "#C9A227", "#4F6D7A", "#B2452A", "#6C5B7B", "#3D8361"];
const monthNames = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const Analytics = () => {
  const now = new Date();
  const [byCategory, setByCategory] = useState([]);
  const [trend, setTrend] = useState([]);

  useEffect(() => {
    const load = async () => {
      const [catRes, trendRes] = await Promise.all([
        api.get("/analytics/by-category", {
          params: { month: now.getMonth() + 1, year: now.getFullYear() },
        }),
        api.get("/analytics/monthly-trend", { params: { year: now.getFullYear() } }),
      ]);
      setByCategory(catRes.data);
      setTrend(trendRes.data.map((m) => ({ ...m, name: monthNames[m.month - 1] })));
    };
    load();

  }, []);

  return (
    <div className="page">
      <h1>Analytics</h1>
      <p className="page-subtitle">A visual look at where your money goes.</p>

      <div className="charts-grid">
        <div className="card">
          <h2>Spending by category (this month)</h2>
          {byCategory.length === 0 ? (
            <p className="empty-state">No expenses recorded this month yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={byCategory}
                  dataKey="amount"
                  nameKey="category"
                  outerRadius={100}
                  label={(entry) => entry.category}
                >
                  {byCategory.map((entry, index) => (
                    <Cell key={entry.category} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="card">
          <h2>Income vs expenses ({now.getFullYear()})</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={trend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="income" fill="#2E7D6B" name="Income" />
              <Bar dataKey="expense" fill="#B2452A" name="Expense" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
