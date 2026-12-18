import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import StatusBadge from "../../components/StatusBadge";
import api from "../../api/axios";

const VisitorPass = () => {
  const [visitors, setVisitors] = useState([]);
  const [form, setForm] = useState({ visitorName: "", visitorPhone: "", relation: "", purpose: "", requestedEntryDate: "" });
  const [submitting, setSubmitting] = useState(false);

  const load = () => api.get("/visitors/me").then((res) => setVisitors(res.data.visitors));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/visitors/request", form);
      setForm({ visitorName: "", visitorPhone: "", relation: "", purpose: "", requestedEntryDate: "" });
      load();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="page-header">
        <div>
          <span className="eyebrow">Visitor Management</span>
          <h1>Request a Visitor Pass</h1>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="panel">
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label>Visitor Name</label>
              <input required value={form.visitorName} onChange={(e) => setForm({ ...form, visitorName: e.target.value })} />
            </div>
            <div className="field">
              <label>Phone</label>
              <input value={form.visitorPhone} onChange={(e) => setForm({ ...form, visitorPhone: e.target.value })} />
            </div>
            <div className="field">
              <label>Relation</label>
              <input value={form.relation} onChange={(e) => setForm({ ...form, relation: e.target.value })} />
            </div>
            <div className="field">
              <label>Purpose of Visit</label>
              <input value={form.purpose} onChange={(e) => setForm({ ...form, purpose: e.target.value })} />
            </div>
            <div className="field">
              <label>Entry Date</label>
              <input type="date" required value={form.requestedEntryDate} onChange={(e) => setForm({ ...form, requestedEntryDate: e.target.value })} />
            </div>
            <button className="btn btn-primary" disabled={submitting}>
              {submitting ? "Submitting..." : "Request Pass"}
            </button>
          </form>
        </div>

        <div className="panel">
          <h3 style={{ marginBottom: 16 }}>Your Visitor Requests</h3>
          {visitors.length === 0 ? (
            <p className="muted">No visitor requests yet.</p>
          ) : (
            visitors.map((v) => (
              <div key={v._id} style={{ marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid var(--line)" }}>
                <div className="flex-between">
                  <strong>{v.visitorName}</strong>
                  <StatusBadge status={v.status} />
                </div>
                <p className="muted" style={{ fontSize: "0.85rem", margin: "4px 0 0" }}>
                  {v.relation} · {new Date(v.requestedEntryDate).toLocaleDateString()}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
};

export default VisitorPass;
