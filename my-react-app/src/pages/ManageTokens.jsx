import { useEffect, useState } from "react";
import { tokenService } from "../services/api";

const statuses = [
  "Waiting",
  "Called",
  "In Consultation",
  "Completed",
  "Skipped",
  "Cancelled",
  "On Hold",
];

export default function ManageTokens() {
  const [tokens, setTokens] = useState([]);
  const [error, setError] = useState("");

  const loadTokens = () => {
    tokenService.getAll()
      .then((response) => setTokens(response.data))
      .catch(() => setError("Unable to load token queue."));
  };

  useEffect(() => {
    loadTokens();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await tokenService.updateStatus(id, status);
      loadTokens();
    } catch {
      setError("Unable to update token status.");
    }
  };

  return (
    <section className="dashboard-page">
      <h1>Manage Token Queue</h1>
      <p className="page-description">
        Update visitor token statuses and manage the queue.
      </p>

      {error && <div className="form-error">{error}</div>}

      <div className="dashboard-card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Token</th>
                <th>Visitor</th>
                <th>Doctor / Department</th>
                <th>Position</th>
                <th>Status</th>
                <th>Update status</th>
              </tr>
            </thead>
            <tbody>
              {tokens.map((token) => (
                <tr key={token._id}>
                  <td>{token.tokenNumber}</td>
                  <td>{token.visitorName}</td>
                  <td>{token.department}</td>
                  <td>{token.position ?? "—"}</td>
                  <td>{token.status}</td>
                  <td>
                    <select
                      value={token.status}
                      onChange={(event) => updateStatus(token._id, event.target.value)}
                    >
                      {statuses.map((status) => (
                        <option key={status}>{status}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
              {!tokens.length && <tr><td colSpan="6">No tokens found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}