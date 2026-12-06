import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await api.post("/auth/login", { email, password });
      login(res.data);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-layout">
      <section className="auth-story">
        <span className="auth-story-kicker">A calmer kind of money app</span>
        <h1>Make room for<br /><em>what matters.</em></h1>
        <p>Know what came in, where it went, and what you can do next.</p>
        <div className="auth-story-footer"><span>01</span> Your finances, in one clear place</div>
        <div className="auth-story-orbit" aria-hidden="true"><i /><i /><i /></div>
      </section>
      <div className="auth-page">
        <form className="auth-card" onSubmit={handleSubmit}>
          <div className="auth-card-heading">
            <span className="eyebrow">Welcome back</span>
            <h2>Sign in to your account</h2>
            <p className="auth-subtitle">Pick up where you left off.</p>
          </div>

          {error && <div className="form-error" role="alert">{error}</div>}

          <label htmlFor="login-email">Email address</label>
          <input id="login-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

          <label htmlFor="login-password">Password</label>
          <input id="login-password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />

          <button type="submit" className="primary-button">Sign in <span aria-hidden="true">→</span></button>

          <p className="auth-switch">New to spendwell? <Link to="/register">Create an account</Link></p>
        </form>
      </div>
    </div>
  );
};

export default Login;
