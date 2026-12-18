import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", userType: "student" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(form.email, form.password, form.userType);
      navigate(user.role === "warden" || user.role === "admin" ? "/" : "/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="brand">HostelSync</div>
        <span className="brand-sub">Sign in to your room directory</span>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>I am a</label>
            <select
              value={form.userType}
              onChange={(e) => setForm({ ...form, userType: e.target.value })}
            >
              <option value="student">Student</option>
              <option value="warden">Warden / Admin</option>
            </select>
          </div>
          <div className="field">
            <label>Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div className="field">
            <label>Password</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>

          {error && <p style={{ color: "var(--urgent)", fontSize: "0.85rem" }}>{error}</p>}

          <button className="btn btn-primary" style={{ width: "100%" }} disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="muted mt-24" style={{ fontSize: "0.85rem", textAlign: "center" }}>
          New student? <Link to="/register" style={{ color: "var(--gold)" }}>Create an account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
