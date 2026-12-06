import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await api.post("/auth/register", { name, email, password });
      login(res.data);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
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
            <span className="eyebrow">Get started</span>
            <h2>Create your account</h2>
            <p className="auth-subtitle">A clearer picture starts here.</p>
          </div>

          {error && <div className="form-error" role="alert">{error}</div>}

          <label htmlFor="register-name">Full name</label>
          <input id="register-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required />

          <label htmlFor="register-email">Email address</label>
          <input id="register-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

          <label htmlFor="register-password">Password</label>
          <input id="register-password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />

          <button type="submit" className="primary-button">Create account <span aria-hidden="true">→</span></button>

          <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
        </form>
      </div>
    </div>
  );
};

export default Register;
