
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const Dashboard = () => {
  const { user } = useAuth();
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();
  const firstName = user?.name?.split(" ")[0] || "there";
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0, balance: 0 });
  const [loading, setLoading] = useState(true);
  const spentPercent = summary.totalIncome > 0
    ? Math.min((summary.totalExpense / summary.totalIncome) * 100, 100)
    : 0;

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await api.get("/analytics/summary", {
          params: { month, year },
        });
        setSummary(res.data);
      } catch (err) {
        console.error("Failed to load summary", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();

  }, [month, year]);

  return (
    <div className="page">
      <header className="page-heading dashboard-heading">
        <div>
          <p className="eyebrow">Your money at a glance</p>
          <h1>Good to see you, <span>{firstName}.</span></h1>
          <p className="page-subtitle">A clear view of what came in and what went out.</p>
        </div>
        <div className="date-stamp">
          <span>THIS MONTH</span>
          <strong>{monthNames[now.getMonth()]} {now.getFullYear()}</strong>
        </div>
      </header>

      {loading ? (
        <div className="dashboard-skeleton" aria-label="Loading your monthly summary">
          <div /><div /><div />
        </div>
      ) : (
        <>
          <section className="balance-hero">
            <div className="balance-hero-content">
              <span className="hero-label">AVAILABLE BALANCE <span aria-hidden="true">↗</span></span>
              <strong className="hero-balance">₹{summary.balance.toLocaleString("en-IN")}</strong>
              <p>Income minus expenses for {monthNames[now.getMonth()]}.</p>
              <Link to="/transactions" className="hero-link">Review activity <span aria-hidden="true">→</span></Link>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />
              <div className="hero-visual-center">₹</div>
              <span className="hero-visual-note">IN <b>−</b> OUT</span>
            </div>
            <div className="hero-spending">
              <div className="hero-spending-heading">
                <span>Income used</span>
                <strong>{spentPercent.toFixed(0)}%</strong>
              </div>
              <div className="hero-spending-track">
                <span style={{ width: `${spentPercent}%` }} />
              </div>
              <small>₹{summary.totalExpense.toLocaleString("en-IN")} spent from ₹{summary.totalIncome.toLocaleString("en-IN")}</small>
            </div>
          </section>

          <section className="summary-grid" aria-label="Monthly totals">
            <article className="summary-card income">
              <span className="summary-icon" aria-hidden="true">↘</span>
              <span className="summary-label">Money in</span>
              <strong className="summary-value">₹{summary.totalIncome.toLocaleString("en-IN")}</strong>
              <span className="summary-footnote">Total income this month</span>
            </article>
            <article className="summary-card expense">
              <span className="summary-icon" aria-hidden="true">↗</span>
              <span className="summary-label">Money out</span>
              <strong className="summary-value">₹{summary.totalExpense.toLocaleString("en-IN")}</strong>
              <span className="summary-footnote">Total expenses this month</span>
            </article>
            <article className={`summary-card balance ${summary.balance < 0 ? "negative" : ""}`}>
              <span className="summary-icon" aria-hidden="true">＝</span>
              <span className="summary-label">Net cash flow</span>
              <strong className="summary-value">₹{summary.balance.toLocaleString("en-IN")}</strong>
              <span className="summary-footnote">Income after spending</span>
            </article>
          </section>

          <section className="dashboard-lower-grid">
            <article className="dashboard-panel quick-panel">
              <div className="panel-heading">
                <div><p className="eyebrow">Keep things current</p><h2>Make a move</h2></div>
                <span className="panel-index">01 / 03</span>
              </div>
              <Link to="/transactions" className="quick-action">
                <span className="quick-action-mark">＋</span>
                <span><strong>Add a transaction</strong><small>Log income or spending</small></span>
                <span className="quick-arrow">↗</span>
              </Link>
              <Link to="/budgets" className="quick-action">
                <span className="quick-action-mark muted-mark">◷</span>
                <span><strong>Set a monthly budget</strong><small>Give each category a limit</small></span>
                <span className="quick-arrow">↗</span>
              </Link>
              <Link to="/analytics" className="quick-action">
                <span className="quick-action-mark muted-mark">▥</span>
                <span><strong>Explore your patterns</strong><small>See where your money goes</small></span>
                <span className="quick-arrow">↗</span>
              </Link>
            </article>
            <aside className="dashboard-note">
              <span className="note-star" aria-hidden="true">✳</span>
              <p className="eyebrow">A small habit, a clearer picture</p>
              <h2>Every entry adds up.</h2>
              <p>Keep your transactions up to date to make your budgets and insights more useful.</p>
              <Link to="/insights">See your insights <span aria-hidden="true">→</span></Link>
              <div className="note-watermark" aria-hidden="true">S</div>
            </aside>
          </section>
        </>
      )}
    </div>
  );
};

export default Dashboard;
