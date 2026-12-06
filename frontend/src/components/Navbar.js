import React from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user || ["/login", "/register"].includes(location.pathname)) {
    return (
      <header className="auth-brandbar">
        <Link to="/" className="brand-lockup">
          <span className="brand-mark" aria-hidden="true">S</span>
          <span>SmartSpend</span><span className="brand-ai">AI</span>
        </Link>
        <span className="brand-caption">Personal finance, in focus</span>
      </header>
    );
  }

  const links = [
    { to: "/", label: "Overview", mark: "⌂", end: true },
    { to: "/transactions", label: "Transactions", mark: "↗" },
    { to: "/budgets", label: "Budgets", mark: "◷" },
    { to: "/analytics", label: "Analytics", mark: "▥" },
    { to: "/insights", label: "Insights", mark: "✳" },
  ];

  return (
    <aside className="sidebar">
      <Link to="/" className="brand-lockup">
        <span className="brand-mark" aria-hidden="true">S</span>
        <span>SmartSpend</span><span className="brand-ai">AI</span>
      </Link>
      <div className="sidebar-caption">YOUR MONEY, CLEARER</div>
      <nav className="navbar-links" aria-label="Main navigation">
        {links.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
          >
            <span className="nav-mark" aria-hidden="true">{item.mark}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="profile-chip">
          <span className="profile-avatar" aria-hidden="true">
            {(user.name || "U").trim().charAt(0).toUpperCase()}
          </span>
          <span className="profile-copy">
            <strong>{user.name || "Your account"}</strong>
            <small>Personal account</small>
          </span>
        </div>
        <button onClick={handleLogout} className="logout-button">Sign out <span aria-hidden="true">↗</span></button>
      </div>
    </aside>
  );
};

export default Navbar;
