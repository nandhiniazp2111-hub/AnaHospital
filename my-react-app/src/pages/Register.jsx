import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { UserPlus } from "lucide-react";

export default function Register() {
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    age: "",
    city: "",
    preferredLanguage: "en",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    try {
      await register({
        ...form,
        age: Number(form.age),
      });

      setSuccess("Registration submitted successfully. Please login.");
      setTimeout(() => navigate("/login"), 1500);
    } catch {
      setError("Registration failed. Please check the details and backend connection.");
    }
  };

  return (
    <section className="auth-section">
      <form className="auth-card register-card" onSubmit={handleSubmit}>
        <div className="auth-icon"><UserPlus size={29} /></div>
        <h1>Visitor Registration</h1>
        <p>Create your ANA Hospital visitor account.</p>

        {error && <div className="form-error">{error}</div>}
        {success && <div className="form-success">{success}</div>}

        <label>Full name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter full name"
          required
        />

        <label>Email address</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter email"
          required
        />

        <label>Phone number</label>
        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Enter phone number"
          pattern="[0-9]{10}"
          title="Enter a 10-digit phone number"
          required
        />

        <div className="form-row">
          <div>
            <label>Age</label>
            <input
              type="number"
              name="age"
              value={form.age}
              onChange={handleChange}
              min="1"
              max="120"
              required
            />
          </div>
          <div>
            <label>City</label>
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="Your city"
              required
            />
          </div>
        </div>

        <label>Preferred language</label>
        <select
          name="preferredLanguage"
          value={form.preferredLanguage}
          onChange={handleChange}
        >
          <option value="en">English</option>
          <option value="ta">Tamil</option>
          <option value="hi">Hindi</option>
        </select>

        <label>Password</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          minLength="8"
          placeholder="Minimum 8 characters"
          required
        />

        <button className="primary-button auth-submit" disabled={loading}>
          {loading ? "Creating account..." : "Create Account"}
        </button>

        <p className="auth-note">
          Already registered? <Link to="/login">Login</Link>
        </p>
      </form>
    </section>
  );
}
