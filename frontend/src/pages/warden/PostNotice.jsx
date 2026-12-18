import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import api from "../../api/axios";

const PostNotice = () => {
  const [hostels, setHostels] = useState([]);
  const [form, setForm] = useState({ hostelId: "", title: "", content: "", category: "general" });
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
    try {
      await api.post("/admin/notices", form);
      setMessage("Notice posted and broadcast to students.");
      setForm((f) => ({ ...f, title: "", content: "" }));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="page-header">
        <div>
          <span className="eyebrow">Warden Console</span>
          <h1>Post a Notice</h1>
        </div>
      </div>

      <div className="panel" style={{ maxWidth: 480 }}>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Hostel</label>
            <select value={form.hostelId} onChange={(e) => setForm({ ...form, hostelId: e.target.value })}>
              {hostels.map((h) => <option key={h._id} value={h._id}>{h.name}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Category</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              <option value="general">General</option>
              <option value="maintenance">Maintenance</option>
              <option value="event">Event</option>
              <option value="urgent">Urgent</option>
              <option value="fee">Fee</option>
            </select>
          </div>
          <div className="field">
            <label>Title</label>
            <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <div className="field">
            <label>Content</label>
            <textarea rows={4} required value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
          </div>
          {message && <p style={{ color: "var(--success)", fontSize: "0.85rem" }}>{message}</p>}
          <button className="btn btn-primary" disabled={submitting}>
            {submitting ? "Posting..." : "Post Notice"}
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default PostNotice;
