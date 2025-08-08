import React, { useState } from "react";
import axios from "axios";

export default function Login({ setRole, setToken }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", { username, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      setRole(res.data.role);
      setToken(res.data.token);
    } catch (err) {
      alert(err?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: "60px auto", padding: 20, border: "1px solid #eee", borderRadius: 8 }}>
      <h2>Login</h2>
      <div style={{ marginBottom: 8 }}>
        <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} style={{ width: "100%", padding: 8 }} />
      </div>
      <div style={{ marginBottom: 12 }}>
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} style={{ width: "100%", padding: 8 }} />
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={login} disabled={loading} style={{ padding: "8px 12px" }}>
          {loading ? "Logging in..." : "Login"}
        </button>
        <div style={{ marginLeft: "auto", color: "#666", fontSize: 13 }}>
          Try: <strong>admin/admin123</strong>, <strong>editor/editor123</strong>, <strong>viewer/viewer123</strong>
        </div>
      </div>
    </div>
  );
}
