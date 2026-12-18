import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import StatusBadge from "../../components/StatusBadge";
import api from "../../api/axios";

const LeaveApplication = () => {
  const [leaves, setLeaves] = useState([]);
  const [form, setForm] = useState({ fromDate: "", toDate: "", reason: "", destination: "" });
  const [submitting, setSubmitting] = useState(false);

  const load = () => api.get("/leave/me").then((res) => setLeaves(res.data.leaves));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/leave", form);
      setForm({ fromDate: "", toDate: "", reason: "", destination: "" });
      load();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="page-header">
        <div>
          <span className="eyebrow">Leave Application</span>
          <h1>Request Leave</h1>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="panel">
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label>From</label>
              <input type="date" required value={form.fromDate} onChange={(e) => setForm({ ...form, fromDate: e.target.value })} />
            </div>
            <div className="field">
              <label>To</label>
              <input type="date" required value={form.toDate} onChange={(e) => setForm({ ...form, toDate: e.target.value })} />
            </div>
            <div className="field">
              <label>Destination</label>
              <input value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })} />
            </div>
            <div className="field">
              <label>Reason</label>
              <textarea rows={3} value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />
            </div>
            <button className="btn btn-primary" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Leave Request"}
            </button>
          </form>
        </div>

        <div className="panel">
          <h3 style={{ marginBottom: 16 }}>Leave History</h3>
          {leaves.length === 0 ? (
            <p className="muted">No leave requests yet.</p>
          ) : (
            leaves.map((l) => (
              <div key={l._id} style={{ marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid var(--line)" }}>
                <div className="flex-between">
                  <span>{new Date(l.fromDate).toLocaleDateString()} – {new Date(l.toDate).toLocaleDateString()}</span>
                  <StatusBadge status={l.status} />
                </div>
                <p className="muted" style={{ fontSize: "0.85rem", margin: "4px 0 0" }}>{l.destination}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
};

export default LeaveApplication;
