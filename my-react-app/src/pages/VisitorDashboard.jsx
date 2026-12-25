import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Clock, ClipboardList } from "lucide-react";
import { appointmentService, tokenService } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function VisitorDashboard() {
  const { user } = useAuth();
  const [token, setToken] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      tokenService.getMine(),
      appointmentService.getMine(),
    ])
      .then(([tokenResponse, appointmentResponse]) => {
        setToken(tokenResponse.data);
        setAppointments(appointmentResponse.data);
      })
      .catch(() => setError("Visitor information is currently unavailable."));
  }, []);

  return (
    <section className="dashboard-page">
      <div className="dashboard-heading">
        <div>
          <span className="section-eyebrow">VISITOR PORTAL</span>
          <h1>Welcome, {user?.name || "Visitor"}</h1>
          <p>Manage your appointments and follow your hospital visit.</p>
        </div>
        <Link to="/appointment" className="primary-button">
          Book Appointment
        </Link>
      </div>

      {error && <div className="form-error">{error}</div>}

      <div className="stats-grid">
        <article className="stat-card">
          <CalendarDays />
          <span>Appointments</span>
          <strong>{appointments.length}</strong>
        </article>

        <article className="stat-card">
          <ClipboardList />
          <span>Current Token</span>
          <strong>{token?.tokenNumber || "—"}</strong>
        </article>

        <article className="stat-card">
          <Clock />
          <span>Queue Position</span>
          <strong>{token?.position ?? "—"}</strong>
        </article>
      </div>

      <div className="dashboard-card">
        <h2>Current Token Status</h2>
        {token ? (
          <>
            <h3>Token: {token.tokenNumber}</h3>
            <p>Status: {token.status}</p>
            <p>Queue position: {token.position ?? "Not available"}</p>
            <Link to="/token" className="text-link">View token details</Link>
          </>
        ) : (
          <p>No active token information is available.</p>
        )}
      </div>

      <div className="dashboard-card">
        <h2>My Appointments</h2>
        {appointments.length ? (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Department</th>
                  <th>Doctor</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((item) => (
                  <tr key={item._id}>
                    <td>{item.department}</td>
                    <td>{item.doctorName}</td>
                    <td>{item.date?.slice(0, 10)}</td>
                    <td>{item.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>No appointment records are available.</p>
        )}
      </div>
    </section>
  );
}