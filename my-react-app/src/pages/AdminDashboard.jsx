import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Users, Stethoscope, ClipboardList, ChartNoAxesCombined } from "lucide-react";
import { analyticsService } from "../services/api";

export default function AdminDashboard() {
  const [data, setData] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    analyticsService.getDashboard()
      .then((response) => setData(response.data))
      .catch(() => setError("Dashboard statistics are not available yet."));
  }, []);

  const cards = [
    { title: "Visitors", value: data.totalVisitors ?? "—", icon: Users, link: "/admin/visitors" },
    { title: "Doctors", value: data.totalDoctors ?? "—", icon: Stethoscope, link: "/admin/doctors" },
    { title: "Active Tokens", value: data.activeTokens ?? "—", icon: ClipboardList, link: "/admin/tokens" },
    { title: "Analytics", value: "View", icon: ChartNoAxesCombined, link: "/admin/analytics" },
  ];

  return (
    <section className="dashboard-page">
      <div className="dashboard-heading">
        <div>
          <span className="section-eyebrow">ADMINISTRATION</span>
          <h1>Admin Dashboard</h1>
          <p>Manage hospital visitors, doctors and token operations.</p>
        </div>
      </div>

      {error && <div className="form-error">{error}</div>}

      <div className="stats-grid">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link className="stat-card" to={card.link} key={card.title}>
              <Icon />
              <span>{card.title}</span>
              <strong>{card.value}</strong>
            </Link>
          );
        })}
      </div>

      <div className="dashboard-card">
        <h2>Administration</h2>
        <div className="admin-links">
          <Link to="/admin/visitors">Manage Visitors</Link>
          <Link to="/admin/doctors">Manage Doctors</Link>
          <Link to="/admin/tokens">Manage Token Queue</Link>
          <Link to="/admin/analytics">View Analytics</Link>
        </div>
      </div>
    </section>
  );
}