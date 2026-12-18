import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import StatusBadge from "../../components/StatusBadge";
import api from "../../api/axios";

const Complaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [filter, setFilter] = useState("");

  const load = () => api.get("/admin/complaints", { params: filter ? { status: filter } : {} }).then((res) => setComplaints(res.data.complaints));
  useEffect(() => { load(); }, [filter]);

  const updateStatus = async (id, status) => {
    await api.put(`/admin/complaints/${id}`, { status });
    load();
  };

  return (
    <Layout>
      <div className="page-header">
        <div>
          <span className="eyebrow">Warden Console</span>
          <h1>Complaint Management</h1>
        </div>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{ padding: "8px 12px", borderRadius: 7, border: "1px solid var(--line)" }}>
          <option value="">All statuses</option>
          <option value="open">Open</option>
          <option value="in_progress">In progress</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>

      <div className="panel">
        {complaints.length === 0 ? (
          <p className="muted">No complaints match this filter.</p>
        ) : (
          <table>
            <thead>
              <tr><th>Student</th><th>Title</th><th>Category</th><th>Priority</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {complaints.map((c) => (
                <tr key={c._id}>
                  <td>{c.studentId?.fullName}</td>
                  <td>{c.title}</td>
                  <td>{c.category}{c.aiCategorized && <span className="muted" style={{ fontSize: "0.7rem" }}> (AI)</span>}</td>
                  <td>{c.priority}</td>
                  <td><StatusBadge status={c.status} /></td>
                  <td>
                    <select
                      value={c.status}
                      onChange={(e) => updateStatus(c._id, e.target.value)}
                      style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid var(--line)" }}
                    >
                      <option value="open">Open</option>
                      <option value="in_progress">In progress</option>
                      <option value="resolved">Resolved</option>
                      <option value="closed">Closed</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  );
};

export default Complaints;
