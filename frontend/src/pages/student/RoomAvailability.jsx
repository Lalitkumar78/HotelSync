import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import StatusBadge from "../../components/StatusBadge";
import api from "../../api/axios";

const RoomAvailability = () => {
  const [hostels, setHostels] = useState([]);
  const [hostelId, setHostelId] = useState("");
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    api.get("/hostels").then((res) => {
      setHostels(res.data.hostels);
      if (res.data.hostels[0]) setHostelId(res.data.hostels[0]._id);
    });
  }, []);

  useEffect(() => {
    if (!hostelId) return;
    api.get(`/hostels/${hostelId}/rooms/available`).then((res) => setRooms(res.data.rooms));
  }, [hostelId]);

  return (
    <Layout>
      <div className="page-header">
        <div>
          <span className="eyebrow">Live Availability</span>
          <h1>Room Availability</h1>
        </div>
        <select value={hostelId} onChange={(e) => setHostelId(e.target.value)} style={{ padding: "8px 12px", borderRadius: 7, border: "1px solid var(--line)" }}>
          {hostels.map((h) => <option key={h._id} value={h._id}>{h.name}</option>)}
        </select>
      </div>

      <div className="panel">
        {rooms.length === 0 ? (
          <p className="muted">No available rooms right now for this hostel.</p>
        ) : (
          <table>
            <thead>
              <tr><th>Room No.</th><th>Block</th><th>Floor</th><th>Type</th><th>Capacity</th><th>Status</th></tr>
            </thead>
            <tbody>
              {rooms.map((r) => (
                <tr key={r._id}>
                  <td style={{ fontFamily: "var(--font-mono)" }}>{r.roomNumber}</td>
                  <td>{r.blockId?.blockName}</td>
                  <td>{r.floorNumber}</td>
                  <td>{r.roomType}</td>
                  <td>{r.currentOccupancy}/{r.capacity}</td>
                  <td><StatusBadge status={r.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  );
};

export default RoomAvailability;
