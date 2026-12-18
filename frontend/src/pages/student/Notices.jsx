import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import api from "../../api/axios";

const Notices = () => {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    api.get("/notices").then((res) => setNotices(res.data.notices));
  }, []);

  return (
    <Layout>
      <div className="page-header">
        <div>
          <span className="eyebrow">Announcements</span>
          <h1>Hostel Notices</h1>
        </div>
      </div>

      <div className="panel">
        {notices.length === 0 ? (
          <p className="muted">No notices posted yet.</p>
        ) : (
          notices.map((n) => (
            <div key={n._id} style={{ marginBottom: 16, paddingBottom: 16, borderBottom: "1px solid var(--line)" }}>
              <div className="flex-between">
                <strong style={{ fontFamily: "var(--font-display)", fontSize: "1.05rem" }}>{n.title}</strong>
                <span className="badge status-in_progress">{n.category}</span>
              </div>
              <p style={{ margin: "8px 0 4px" }}>{n.content}</p>
              <span className="muted" style={{ fontSize: "0.78rem" }}>
                {new Date(n.createdAt).toLocaleString()}
              </span>
            </div>
          ))
        )}
      </div>
    </Layout>
  );
};

export default Notices;
