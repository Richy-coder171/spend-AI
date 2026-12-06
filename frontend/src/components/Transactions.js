
import React, { useEffect, useState } from "react";
import api from "../api";

const emptyForm = { type: "expense", category: "", amount: "", note: "", date: "" };

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadTransactions = async () => {
    setLoading(true);
    const res = await api.get("/transactions");
    setTransactions(res.data);
    setLoading(false);
  };

  useEffect(() => {
    loadTransactions();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, amount: Number(form.amount) };

    if (editingId) {
      await api.put(`/transactions/${editingId}`, payload);
    } else {
      await api.post("/transactions", payload);
    }

    setForm(emptyForm);
    setEditingId(null);
    loadTransactions();
  };

  const handleEdit = (t) => {
    setEditingId(t._id);
    setForm({
      type: t.type,
      category: t.category,
      amount: t.amount,
      note: t.note || "",
      date: t.date ? t.date.slice(0, 10) : "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this transaction?")) return;
    await api.delete(`/transactions/${id}`);
    loadTransactions();
  };

  return (
    <div className="page">
      <h1>Transactions</h1>

      <form className="card form-card" onSubmit={handleSubmit}>
        <h2>{editingId ? "Edit transaction" : "Add a new transaction"}</h2>
        <div className="form-row">
          <select name="type" value={form.type} onChange={handleChange}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          <input
            name="category"
            placeholder="Category (e.g. Food, Rent, Salary)"
            value={form.category}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={form.amount}
            onChange={handleChange}
            min="0"
            required
          />
          <input type="date" name="date" value={form.date} onChange={handleChange} />
        </div>
        <input
          name="note"
          placeholder="Note (optional)"
          value={form.note}
          onChange={handleChange}
          className="full-width"
        />
        <div className="form-actions">
          <button type="submit" className="primary-button">
            {editingId ? "Save changes" : "Add transaction"}
          </button>
          {editingId && (
            <button
              type="button"
              className="secondary-button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="card">
        <h2>History</h2>
        {loading ? (
          <p>Loading...</p>
        ) : transactions.length === 0 ? (
          <p className="empty-state">No transactions yet. Add your first one above.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Category</th>
                <th>Note</th>
                <th>Amount</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t._id}>
                  <td>{new Date(t.date).toLocaleDateString()}</td>
                  <td className={t.type === "income" ? "text-income" : "text-expense"}>{t.type}</td>
                  <td>{t.category}</td>
                  <td>{t.note}</td>
                  <td>₹{t.amount.toLocaleString()}</td>
                  <td className="row-actions">
                    <button className="link-button" onClick={() => handleEdit(t)}>Edit</button>
                    <button className="link-button danger" onClick={() => handleDelete(t._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Transactions;
