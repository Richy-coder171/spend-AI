
import React, { useEffect, useState } from "react";
import api from "../api";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
} from "recharts";

const COLORS = ["#6B7F6E", "#A7B8A7", "#5C635C", "#C9BDAF", "#D9E1D9"];
const monthNames = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const Analytics = () => {
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();
  const [byCategory, setByCategory] = useState([]);
  const [trend, setTrend] = useState([]);

  useEffect(() => {
    const load = async () => {
      const [catRes, trendRes] = await Promise.all([
        api.get("/analytics/by-category", {
          params: { month, year },
        }),
        api.get("/analytics/monthly-trend", { params: { year } }),
      ]);
      setByCategory(catRes.data);
      setTrend(trendRes.data.map((m) => ({ ...m, name: monthNames[m.month - 1] })));
    };
    load();

  }, [month, year]);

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
              <CartesianGrid stroke="#e7ece5" strokeDasharray="3 5" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#77847c", fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#77847c", fontSize: 11 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 12, color: "#77847c" }} />
              <Bar dataKey="income" fill="#6B7F6E" name="Income" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expense" fill="#C9BDAF" name="Expense" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
