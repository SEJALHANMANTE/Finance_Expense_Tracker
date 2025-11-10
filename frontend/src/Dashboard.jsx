import { useState, useEffect } from "react";
import API from "./api";
import SmartAssistant from "./SmartAssistant";

export default function Dashboard() {
  const today = new Date().toISOString().split("T")[0];

  const [transactions, setTransactions] = useState([]);
  const [form, setForm] = useState({
    type: "expense",
    category: "",
    amount: "",
    note: "",
    date: today,
  });

  const [editItem, setEditItem] = useState(null); // stores item being edited
  const [editForm, setEditForm] = useState({}); // stores editable data

  // Fetch transactions
  const fetchData = async () => {
    try {
      const res = await API.get("/transactions");
      setTransactions(res.data);
    } catch (error) {
      console.error("Error fetching transactions:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Add transaction
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/transactions", form);
      setForm({
        type: "expense",
        category: "",
        amount: "",
        note: "",
        date: today,
      });
      fetchData();
    } catch (error) {
      alert("Failed to add transaction: " + (error.response?.data?.message || error.message));
    }
  };

  // Delete transaction
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this transaction?")) return;
    try {
      await API.delete(`/transactions/${id}`);
      fetchData();
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete transaction.");
    }
  };

  // Open edit modal
  const openEditModal = (item) => {
    setEditItem(item);
    setEditForm({ ...item });
  };

  // Save changes
  const handleEditSave = async () => {
    try {
      await API.put(`/transactions/${editItem._id}`, editForm);
      setEditItem(null);
      fetchData();
      alert(" Transaction updated successfully!");
    } catch (err) {
      console.error("Update failed:", err);
      alert(" Failed to update transaction.");
    }
  };

  return (
    <div className="container mt-4">
      {/* ===== Header Card ===== */}
      <div className="card p-4 shadow-sm border-0 rounded-4 bg-light">
        <h3 className="text-center mb-4 text-primary fw-bold">
          Personal Budget & Expense Tracker
        </h3>

        {/* ===== Smart Assistant ===== */}
        <SmartAssistant
          onSuggestion={async (data) => {
            try {
              await API.post("/transactions", data);
              fetchData();
              alert(" Transaction added automatically!");
            } catch (err) {
              console.error("Auto-add failed:", err);
              alert(" Could not add transaction automatically.");
            }
          }}
        />
        <small className="text-muted mb-3 ms-1"> Powered by OpenRouter AI</small>

        {/* ===== Add Transaction Form ===== */}
        <form onSubmit={handleSubmit} className="row g-2 align-items-center mt-2">
          <div className="col-md-2">
            <select
              className="form-select"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>

          <div className="col-md-2">
            <select
              className="form-select"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              required
            >
              <option value="">Select Category</option>
              <option value="Food"> Food</option>
              <option value="Transport"> Transport</option>
              <option value="Shopping"> Shopping</option>
              <option value="Entertainment"> Entertainment</option>
              <option value="Health"> Health</option>
              <option value="Bills"> Bills</option>
              <option value="Salary"> Salary</option>
              <option value="Others"> Others</option>
            </select>
          </div>

          <div className="col-md-2">
            <input
              className="form-control"
              type="number"
              placeholder="Amount"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              required
            />
          </div>

          <div className="col-md-2">
            <input
              type="date"
              className="form-control"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </div>

          <div className="col-md-2">
            <input
              className="form-control"
              placeholder="Note"
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
            />
          </div>

          <div className="col-md-2 d-grid">
            <button className="btn btn-primary rounded-pill" type="submit">
              Add
            </button>
          </div>
        </form>
      </div>

      {/* ===== Transaction Table ===== */}
      <div className="card mt-4 p-4 shadow-sm border-0 rounded-4">
        <h4 className="text-secondary mb-3">All Transactions</h4>
        {transactions.length === 0 ? (
          <p className="text-muted">No transactions added yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle text-center">
              <thead className="table-primary">
                <tr>
                  <th>Type</th>
                  <th>Category</th>
                  <th>Amount (₹)</th>
                  <th>Note</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t) => (
                  <tr key={t._id}>
                    <td>{t.type}</td>
                    <td>{t.category}</td>
                    <td>{t.amount}</td>
                    <td>{t.note}</td>
                    <td>{t.date ? new Date(t.date).toLocaleDateString() : "-"}</td>
                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => openEditModal(t)}
                      >
                         Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(t._id)}
                      >
                         Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ===== Edit Modal ===== */}
      {editItem && (
        <div
          className="modal fade show"
          style={{ display: "block", background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content p-3 rounded-4 shadow">
              <div className="modal-header">
                <h5 className="modal-title">Edit Transaction</h5>
                <button
                  className="btn-close"
                  onClick={() => setEditItem(null)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="mb-2">
                  <label className="form-label">Type</label>
                  <select
                    className="form-select"
                    value={editForm.type}
                    onChange={(e) => setEditForm({ ...editForm, type: e.target.value })}
                  >
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </div>

                <div className="mb-2">
                  <label className="form-label">Category</label>
                  <input
                    className="form-control"
                    value={editForm.category}
                    onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                  />
                </div>

                <div className="mb-2">
                  <label className="form-label">Amount</label>
                  <input
                    className="form-control"
                    type="number"
                    value={editForm.amount}
                    onChange={(e) => setEditForm({ ...editForm, amount: e.target.value })}
                  />
                </div>

                <div className="mb-2">
                  <label className="form-label">Note</label>
                  <input
                    className="form-control"
                    value={editForm.note}
                    onChange={(e) => setEditForm({ ...editForm, note: e.target.value })}
                  />
                </div>

                <div className="mb-2">
                  <label className="form-label">Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={editForm.date?.split("T")[0]}
                    onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setEditItem(null)}
                >
                  Cancel
                </button>
                <button className="btn btn-success" onClick={handleEditSave}>
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
