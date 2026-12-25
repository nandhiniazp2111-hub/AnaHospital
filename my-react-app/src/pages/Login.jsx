import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { HeartPulse, LockKeyhole } from "lucide-react";

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "visitor",
  });

  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const user = await login(form);
      navigate(user.role === "admin" ? "/admin" : "/visitor");
    } catch {
      setError("Unable to login. Please check your details or backend connection.");
    }
  };

  return (
    <section className="auth-section">
      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="auth-icon"><HeartPulse size={30} /></div>
        <h1>Welcome Back</h1>
        <p>Login to your ANA Hospital account.</p>

        {error && <div className="form-error">{error}</div>}

        <label>Login as</label>
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="visitor">Visitor</option>
          <option value="admin">Admin</option>
        </select>

        <label>Email address</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter your email"
          required
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Enter your password"
          minLength="8"
          required
        />

        <button className="primary-button auth-submit" disabled={loading}>
          <LockKeyhole size={17} />
          {loading ? "Signing in..." : "Login"}
        </button>

        <p className="auth-note">
          New visitor? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </section>
  );
}