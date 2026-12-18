import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import api from "../../api/axios";

const VacancyDashboard = () => {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    api.get("/admin/vacancy-dashboard").then((res) => setStats(res.data.stats));
  }, []);

  return (
    <Layout>
      <div className="page-header">
        <div>
          <span className="eyebrow">Warden Console</span>
          <h1>Vacancy Dashboard</h1>
        </div>
      </div>

      {stats.length === 0 ? (
        <p className="muted">No room data yet. Add hostels, blocks and rooms to see occupancy.</p>
      ) : (
        <div className="grid grid-3">
          {stats.map((s, i) => {
            const pct = Math.round((s.totalOccupied / s.totalCapacity) * 100) || 0;
            return (
              <div className="panel" key={i}>
                <span className="eyebrow">{s._id.roomType}</span>
                <h2 style={{ fontSize: "1.6rem", marginTop: 6 }}>{s.totalOccupied}/{s.totalCapacity}</h2>
                <p className="muted" style={{ fontSize: "0.85rem" }}>{s.totalRooms} rooms · {pct}% occupied</p>
                <div style={{ height: 6, background: "var(--line)", borderRadius: 4, marginTop: 12, overflow: "hidden" }}>
                  <div style={{ width: `${pct}%`, height: "100%", background: "var(--gold)" }} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Layout>
  );
};

export default VacancyDashboard;
