import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import KeyTag from "../../components/KeyTag";
import StatusBadge from "../../components/StatusBadge";
import api from "../../api/axios";

const Dashboard = () => {
  const [allocation, setAllocation] = useState(null);
  const [applications, setApplications] = useState([]);
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const [allocRes, appRes, noticeRes] = await Promise.allSettled([
        api.get("/allocations/me"),
        api.get("/applications/me"),
        api.get("/notices"),
      ]);
      if (allocRes.status === "fulfilled") setAllocation(allocRes.value.data.allocation);
      if (appRes.status === "fulfilled") setApplications(appRes.value.data.applications);
      if (noticeRes.status === "fulfilled") setNotices(noticeRes.value.data.notices.slice(0, 5));
      setLoading(false);
    };
    load();
  }, []);

  return (
    <Layout>
      <div className="page-header">
        <div>
          <span className="eyebrow">Room Directory</span>
          <h1>Welcome back</h1>
        </div>
      </div>

      {loading ? (
        <p className="muted">Loading your dashboard...</p>
      ) : (
        <div className="grid grid-2">
          <div className="panel">
            <h3 style={{ marginBottom: 16 }}>Your Allocation</h3>
            {allocation ? (
              <KeyTag
                hostelName={allocation.roomId?.hostelId?.name}
                roomNumber={allocation.roomId?.roomNumber}
                roommates={allocation.roommates}
                matchScore={allocation.aiMatchScore}
              />
            ) : (
              <div className="empty-state">
                <div className="empty-icon">🔑</div>
                <p>No room allocated yet. Apply for a hostel to get started.</p>
              </div>
            )}
          </div>

          <div className="panel">
            <h3 style={{ marginBottom: 16 }}>Application Status</h3>
            {applications.length === 0 ? (
              <p className="muted">No applications submitted yet.</p>
            ) : (
              <table>
                <thead>
                  <tr><th>Hostel</th><th>Room Type</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {applications.map((app) => (
                    <tr key={app._id}>
                      <td>{app.hostelId?.name}</td>
                      <td>{app.preferredRoomType}</td>
                      <td><StatusBadge status={app.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            <h3 style={{ margin: "24px 0 12px" }}>Recent Notices</h3>
            {notices.length === 0 ? (
              <p className="muted">No notices yet.</p>
            ) : (
              notices.map((n) => (
                <div key={n._id} style={{ marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid var(--line)" }}>
                  <div className="flex-between">
                    <strong>{n.title}</strong>
                    <span className="badge status-in_progress">{n.category}</span>
                  </div>
                  <p className="muted" style={{ fontSize: "0.85rem", margin: "4px 0 0" }}>{n.content}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Dashboard;
