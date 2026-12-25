import { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import { analyticsService } from "../services/api";

export default function Analytics() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    analyticsService.getDashboard()
      .then((response) => setData(response.data))
      .catch(() => setError("Analytics data is not available yet."));
  }, []);

  const ageData = data?.ageGroups || [];
  const cityData = data?.cityDistribution || [];
  const issueData = data?.healthIssues || [];

  return (
    <section className="dashboard-page">
      <span className="section-eyebrow">HOSPITAL REPORTS</span>
      <h1>Visitor Analytics</h1>
      <p className="page-description">
        Aggregated visitor statistics for hospital planning and operations.
      </p>

      {error && <div className="form-error">{error}</div>}

      <div className="analytics-grid">
        <div className="dashboard-card">
          <h2>Visitor Age Groups</h2>
          <div className="chart-area">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ageData}>
                <XAxis dataKey="group" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#087e83" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="dashboard-card">
          <h2>Visitor City Distribution</h2>
          <div className="chart-area">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={cityData}
                  dataKey="count"
                  nameKey="city"
                  outerRadius={90}
                  label
                >
                  {cityData.map((item, index) => (
                    <Cell key={index} fill={["#087e83", "#d5a65f", "#5f82ad", "#80b7a2"][index % 4]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <h2>Visit Reason Categories</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Category</th><th>Visitor count</th></tr></thead>
            <tbody>
              {issueData.map((item) => (
                <tr key={item.category}>
                  <td>{item.category}</td>
                  <td>{item.count}</td>
                </tr>
              ))}
              {!issueData.length && (
                <tr><td colSpan="2">No aggregated data available.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="privacy-note">
        Reports should contain aggregated information, not identifiable patient medical records.
      </p>
    </section>
  );
}