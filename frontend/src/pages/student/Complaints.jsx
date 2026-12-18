import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import StatusBadge from "../../components/StatusBadge";
import api from "../../api/axios";

const Complaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [submitting, setSubmitting] = useState(false);

  const loadComplaints = () => api.get("/complaints/me").then((res) => setComplaints(res.data.complaints));

  useEffect(() => { loadComplaints(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/complaints", form);
      setForm({ title: "", description: "" });
      loadComplaints();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="page-header">
        <div>
          <span className="eyebrow">Complaint Management</span>
          <h1>Raise & Track Complaints</h1>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="panel">
          <h3 style={{ marginBottom: 16 }}>New Complaint</h3>
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label>Title</label>
              <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="field">
              <label>Description</label>
              <textarea rows={4} required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <p className="muted" style={{ fontSize: "0.8rem" }}>
              Category and priority are auto-tagged by AI once submitted.
            </p>
            <button className="btn btn-primary" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Complaint"}
            </button>
          </form>
        </div>

        <div className="panel">
          <h3 style={{ marginBottom: 16 }}>Your Complaints</h3>
          {complaints.length === 0 ? (
            <p className="muted">No complaints raised yet.</p>
          ) : (
            complaints.map((c) => (
              <div key={c._id} style={{ marginBottom: 14, paddingBottom: 14, borderBottom: "1px solid var(--line)" }}>
                <div className="flex-between">
                  <strong>{c.title}</strong>
                  <StatusBadge status={c.status} />
                </div>
                <p className="muted" style={{ fontSize: "0.85rem", margin: "6px 0" }}>{c.description}</p>
                <div className="flex">
                  <span className="badge status-in_progress">{c.category}</span>
                  <span className="badge status-open">{c.priority} priority</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Complaints;
