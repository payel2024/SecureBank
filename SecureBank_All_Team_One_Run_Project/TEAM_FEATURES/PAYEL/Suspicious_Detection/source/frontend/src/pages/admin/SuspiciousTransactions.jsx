import { useCallback, useEffect, useState } from "react";

const API = "http://localhost:5000/api";

export default function SuspiciousTransactions() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [notice, setNotice] = useState("");

  const loadAlerts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("adminToken");
      const response = await fetch(`${API}/admin/security/suspicious-transactions`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || "Could not load suspicious alerts.");
      setAlerts(result.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadAlerts(); }, [loadAlerts]);

  async function blockCustomer(alert) {
    const customerName = alert.metadata?.customerName || `Customer #${alert.customerId}`;
    if (!window.confirm(`Are you sure you want to block ${customerName}?`)) return;
    setBusyId(alert.id);
    setNotice("");
    try {
      const token = localStorage.getItem("adminToken");
      const response = await fetch(`${API}/admin/security/suspicious-transactions/${alert.id}/block`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || "Could not block customer.");
      setNotice(`${customerName} has been blocked successfully.`);
      await loadAlerts();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="admin-page">
      <div className="page-heading">
        <div>
          <h2>Suspicious Transaction Detection</h2>
          <p>Review accounts that crossed the SecureBank suspicious-transaction rule.</p>
        </div>
        <button className="green-button" onClick={loadAlerts}>Refresh</button>
      </div>

      <div className="admin-card" style={{ marginBottom: 18 }}>
        <h3>Detection Rule</h3>
        <p>Alert is generated only when BOTH conditions are met:</p>
        <ul>
          <li>More than <strong>5 successful transactions</strong> from the same account within the last 24 hours.</li>
          <li>The current transaction amount is <strong>above BDT 50,000</strong>.</li>
        </ul>
        <small>Detection creates an alert; it does not automatically block the customer. Admin decides whether to block.</small>
      </div>

      {error && <div className="form-error">{error}</div>}
      {notice && <div className="form-success" style={{ marginBottom: 14 }}>{notice}</div>}

      {loading ? <div className="admin-card">Loading suspicious transaction alerts...</div> :
        alerts.length === 0 ? <div className="admin-card">No suspicious transaction alerts found.</div> :
        <div className="admin-card" style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 760 }}>
            <thead>
              <tr>
                {["Customer", "Mobile", "Account", "Amount", "24h Transactions", "Detected At", "Action"].map((h) =>
                  <th key={h} style={{ textAlign: "left", padding: 12, borderBottom: "1px solid #ddd" }}>{h}</th>
                )}
              </tr>
            </thead>
            <tbody>
              {alerts.map((alert) => {
                const meta = alert.metadata || {};
                return (
                  <tr key={alert.id}>
                    <td style={{ padding: 12, borderBottom: "1px solid #eee" }}>
                      <strong>{meta.customerName || `Customer #${alert.customerId}`}</strong>
                      <div><small>{alert.title}</small></div>
                    </td>
                    <td style={{ padding: 12, borderBottom: "1px solid #eee" }}>{meta.mobileNumber || "—"}</td>
                    <td style={{ padding: 12, borderBottom: "1px solid #eee" }}>{meta.accountNumber || "—"}</td>
                    <td style={{ padding: 12, borderBottom: "1px solid #eee" }}>৳{Number(meta.transactionAmount || 0).toLocaleString("en-BD")}</td>
                    <td style={{ padding: 12, borderBottom: "1px solid #eee" }}>{meta.transactionCount24h ?? "—"}</td>
                    <td style={{ padding: 12, borderBottom: "1px solid #eee" }}>{new Date(alert.createdAt).toLocaleString()}</td>
                    <td style={{ padding: 12, borderBottom: "1px solid #eee" }}>
                      <button className="green-button" disabled={busyId === alert.id} onClick={() => blockCustomer(alert)}>
                        {busyId === alert.id ? "Blocking..." : "Block Account"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      }
    </div>
  );
}
