import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import StatusBadge from "../../components/StatusBadge";
import api from "../../api/axios";

const Applications = () => {
  const [applications, setApplications] = useState([]);

  const load = () => api.get("/admin/applications").then((res) => setApplications(res.data.applications));
  useEffect(() => { load(); }, []);

  const review = async (id, status) => {
    await api.put(`/admin/applications/${id}/approve`, { status });
    load();
  };

  return (
    <Layout>
      <div className="page-header">
        <div>
          <span className="eyebrow">Warden Console</span>
          <h1>Student Applications</h1>
        </div>
      </div>

      <div className="panel">
        {applications.length === 0 ? (
          <p className="muted">No applications submitted yet.</p>
        ) : (
          <table>
            <thead>
              <tr><th>Student</th><th>Hostel</th><th>Room Type</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app._id}>
                  <td>{app.studentId?.fullName}<br /><span className="muted" style={{ fontSize: "0.78rem" }}>{app.studentId?.rollNumber}</span></td>
                  <td>{app.hostelId?.name}</td>
                  <td>{app.preferredRoomType}</td>
                  <td><StatusBadge status={app.status} /></td>
                  <td>
                    {app.status === "submitted" || app.status === "under_review" ? (
                      <div className="flex">
                        <button className="btn btn-primary" style={{ padding: "6px 12px" }} onClick={() => review(app._id, "approved")}>Approve</button>
                        <button className="btn btn-danger" style={{ padding: "6px 12px" }} onClick={() => review(app._id, "rejected")}>Reject</button>
                      </div>
                    ) : (
                      <span className="muted" style={{ fontSize: "0.8rem" }}>Reviewed</span>
                    )}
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

export default Applications;
