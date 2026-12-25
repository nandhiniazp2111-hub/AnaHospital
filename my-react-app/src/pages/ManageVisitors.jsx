import { useEffect, useState } from "react";
import { visitorService } from "../services/api";

export default function ManageVisitors() {
  const [visitors, setVisitors] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const loadVisitors = () => {
    visitorService.getAll()
      .then((response) => setVisitors(response.data))
      .catch(() => setError("Unable to load visitor records."));
  };

  useEffect(() => {
    loadVisitors();
  }, []);

  const removeVisitor = async (id) => {
    if (!window.confirm("Are you sure you want to remove this visitor?")) return;

    try {
      await visitorService.remove(id);
      loadVisitors();
    } catch {
      setError("Visitor could not be removed.");
    }
  };

  const filtered = visitors.filter((visitor) =>
    `${visitor.name} ${visitor.email} ${visitor.city}`
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="dashboard-page">
      <div className="dashboard-heading">
        <div>
          <span className="section-eyebrow">ADMIN MANAGEMENT</span>
          <h1>Manage Visitors</h1>
          <p>View and manage visitor registration records.</p>
        </div>
      </div>

      <div className="dashboard-card">
        <input
          className="table-search"
          placeholder="Search by name, email or city"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        {error && <div className="form-error">{error}</div>}

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>City</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((visitor) => (
                <tr key={visitor._id}>
                  <td>{visitor.name}</td>
                  <td>{visitor.email}</td>
                  <td>{visitor.phone}</td>
                  <td>{visitor.city}</td>
                  <td>
                    <button
                      className="danger-button"
                      onClick={() => removeVisitor(visitor._id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
              {!filtered.length && (
                <tr><td colSpan="5">No visitor records found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}