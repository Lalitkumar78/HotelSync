import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    rollNumber: "",
    course: "",
    phone: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form);
      setSuccess(true);
      setTimeout(() => navigate("/login"), 1200);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="brand">HostelSync</div>
        <span className="brand-sub">Create your student account</span>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Full name</label>
            <input required value={form.fullName} onChange={update("fullName")} />
          </div>
          <div className="field">
            <label>Email</label>
            <input type="email" required value={form.email} onChange={update("email")} />
          </div>
          <div className="field">
            <label>Password</label>
            <input type="password" required minLength={6} value={form.password} onChange={update("password")} />
          </div>
          <div className="field">
            <label>Roll number</label>
            <input required value={form.rollNumber} onChange={update("rollNumber")} />
          </div>
          <div className="field">
            <label>Course</label>
            <input value={form.course} onChange={update("course")} />
          </div>
          <div className="field">
            <label>Phone</label>
            <input value={form.phone} onChange={update("phone")} />
          </div>

          {error && <p style={{ color: "var(--urgent)", fontSize: "0.85rem" }}>{error}</p>}
          {success && <p style={{ color: "var(--success)", fontSize: "0.85rem" }}>Registered! Redirecting to login...</p>}

          <button className="btn btn-primary" style={{ width: "100%" }} disabled={loading}>
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="muted mt-24" style={{ fontSize: "0.85rem", textAlign: "center" }}>
          Already have an account? <Link to="/login" style={{ color: "var(--gold)" }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
