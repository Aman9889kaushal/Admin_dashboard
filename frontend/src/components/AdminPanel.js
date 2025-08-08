import React, { useState } from "react";
import { fetchProtected } from "../utils/api";

export default function AdminPanel({ token }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const res = await fetchProtected("/data/admin", token);
      setData(res.data);
    } catch (err) {
      setData({ error: err?.response?.data?.message || "Error fetching admin data" });
    } finally {
      setLoading(false);
    }
  };

  const loadMe = async () => {
    setLoading(true);
    try {
      const res = await fetchProtected("/data/me", token);
      setData(res.data);
    } catch (err) {
      setData({ error: "Error fetching /me" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Admin Panel</h2>
      <p>Admin: you can manage users, billing, system settings.</p>

      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button onClick={loadAdminData} disabled={loading}>Load Admin Data</button>
        <button onClick={loadMe} disabled={loading}>Who am I?</button>
      </div>

      <pre style={{ background: "#f9f9f9", padding: 12 }}>{loading ? "Loading..." : JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
