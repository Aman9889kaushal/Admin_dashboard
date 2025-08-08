import React, { useState } from "react";
import { fetchProtected } from "../utils/api";

export default function ViewerPanel({ token }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadViewer = async () => {
    setLoading(true);
    try {
      const res = await fetchProtected("/data/viewer", token);
      setData(res.data);
    } catch (err) {
      setData({ error: err?.response?.data?.message || "Error fetching viewer data" });
    } finally {
      setLoading(false);
    }
  };

  const loadMe = async () => {
    setLoading(true);
    try {
      const res = await fetchProtected("/data/me", token);
      setData(res.data);
    } catch {
      setData({ error: "Error fetching /me" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Viewer Panel</h2>
      <p>Viewer: read-only dashboard & reports.</p>

      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button onClick={loadViewer} disabled={loading}>Load Viewer Data</button>
        <button onClick={loadMe} disabled={loading}>Who am I?</button>
      </div>

      <pre style={{ background: "#f9f9f9", padding: 12 }}>{loading ? "Loading..." : JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
