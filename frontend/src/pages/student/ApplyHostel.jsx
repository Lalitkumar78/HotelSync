import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import api from "../../api/axios";

const ApplyHostel = () => {
  const [hostels, setHostels] = useState([]);
  const [form, setForm] = useState({ hostelId: "", academicYear: "2026-27", preferredRoomType: "double" });
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.get("/hostels").then((res) => {
      setHostels(res.data.hostels);
      if (res.data.hostels[0]) setForm((f) => ({ ...f, hostelId: res.data.hostels[0]._id }));
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");
    try {
      await api.post("/applications", form);
      setMessage("Application submitted successfully.");
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not submit application.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="page-header">
        <div>
          <span className="eyebrow">Hostel Application</span>
          <h1>Apply for a Room</h1>
        </div>
      </div>

      <div className="panel" style={{ maxWidth: 480 }}>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Hostel</label>
            <select
              value={form.hostelId}
              onChange={(e) => setForm({ ...form, hostelId: e.target.value })}
            >
              {hostels.map((h) => (
                <option key={h._id} value={h._id}>{h.name} ({h.type})</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Academic Year</label>
            <input
              value={form.academicYear}
              onChange={(e) => setForm({ ...form, academicYear: e.target.value })}
            />
          </div>
          <div className="field">
            <label>Preferred Room Type</label>
            <select
              value={form.preferredRoomType}
              onChange={(e) => setForm({ ...form, preferredRoomType: e.target.value })}
            >
              <option value="single">Single</option>
              <option value="double">Double</option>
              <option value="triple">Triple</option>
              <option value="dorm">Dorm</option>
            </select>
          </div>

          {message && <p style={{ fontSize: "0.85rem", color: "var(--navy)" }}>{message}</p>}

          <button className="btn btn-primary" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      </div>

      <p className="muted mt-24" style={{ maxWidth: 480, fontSize: "0.85rem" }}>
        Tip: set your roommate preferences (sleep schedule, study timing, cleanliness) on your
        profile so the AI matching engine can find you a compatible roommate once your
        application is approved.
      </p>
    </Layout>
  );
};

export default ApplyHostel;
