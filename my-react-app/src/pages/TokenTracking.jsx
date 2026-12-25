import { useEffect, useState } from "react";
import { tokenService } from "../services/api";
import { connectSocket, disconnectSocket } from "../services/socket";

const statuses = [
  "Registered",
  "Waiting",
  "Called",
  "In Consultation",
  "Completed",
];

export default function TokenTracking() {
  const [token, setToken] = useState(null);
  const [error, setError] = useState("");

  const loadToken = () => {
    tokenService.getMine()
      .then((response) => setToken(response.data))
      .catch(() => setError("Token information is unavailable."));
  };

  useEffect(() => {
    loadToken();

    const socket = connectSocket();
    socket.on("token:updated", loadToken);

    return () => {
      socket.off("token:updated", loadToken);
      disconnectSocket();
    };
  }, []);

  const currentStatus = statuses.indexOf(token?.status);

  return (
    <section className="dashboard-page">
      <div className="dashboard-heading">
        <div>
          <span className="section-eyebrow">LIVE TOKEN TRACKING</span>
          <h1>My Token</h1>
          <p>Follow the progress of your hospital visit.</p>
        </div>
      </div>

      {error && <div className="form-error">{error}</div>}

      {token ? (
        <div className="dashboard-card token-detail-card">
          <span className="section-eyebrow">YOUR TOKEN NUMBER</span>
          <h2>{token.tokenNumber}</h2>
          <p>Current status: <strong>{token.status}</strong></p>
          <p>Queue position: {token.position ?? "Not available"}</p>

          <div className="token-timeline">
            {statuses.map((status, index) => (
              <div
                key={status}
                className={`journey-step ${
                  currentStatus >= index ? "completed" : ""
                }`}
              >
                <span>{index + 1}</span>
                <strong>{status}</strong>
              </div>
            ))}
          </div>
        </div>
      ) : (
        !error && <div className="dashboard-card">No active token found.</div>
      )}
    </section>
  );
}