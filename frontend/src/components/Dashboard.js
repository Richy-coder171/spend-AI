
import React, { useEffect, useState } from "react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const Dashboard = () => {
  const { user } = useAuth();
  const now = new Date();
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0, balance: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await api.get("/analytics/summary", {
          params: { month: now.getMonth() + 1, year: now.getFullYear() },
        });
        setSummary(res.data);
      } catch (err) {
        console.error("Failed to load summary", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();

  }, []);

  return (
    <div className="page">
      <h1>Hello, {user?.name?.split(" ")[0] || "there"}</h1>
      <p className="page-subtitle">
        Here is your summary for {monthNames[now.getMonth()]} {now.getFullYear()}.
      </p>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="summary-grid">
          <div className="summary-card income">
            <span className="summary-label">Total Income</span>
            <span className="summary-value">₹{summary.totalIncome.toLocaleString()}</span>
          </div>
          <div className="summary-card expense">
            <span className="summary-label">Total Expenses</span>
            <span className="summary-value">₹{summary.totalExpense.toLocaleString()}</span>
          </div>
          <div className={`summary-card balance ${summary.balance < 0 ? "negative" : ""}`}>
            <span className="summary-label">Remaining Balance</span>
            <span className="summary-value">₹{summary.balance.toLocaleString()}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
