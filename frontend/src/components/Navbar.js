import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-brand">SmartSpend <span>AI</span></div>
      {user && (
        <nav className="navbar-links">
          <Link to="/">Dashboard</Link>
          <Link to="/transactions">Transactions</Link>
          <Link to="/budgets">Budgets</Link>
          <Link to="/analytics">Analytics</Link>
          <Link to="/insights">AI Insights</Link>
          <button onClick={handleLogout} className="link-button">Logout</button>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
