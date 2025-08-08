import React, { useState, useEffect } from "react";
import Login from "./pages/Login";
import AdminPanel from "./components/AdminPanel";
import EditorPanel from "./components/EditorPanel";
import ViewerPanel from "./components/ViewerPanel";

function App() {
  const [role, setRole] = useState(localStorage.getItem("role") || null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  useEffect(() => {
    const onStorage = () => {
      setRole(localStorage.getItem("role"));
      setToken(localStorage.getItem("token"));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setToken(null);
    setRole(null);
  };

  if (!role) return <Login setRole={setRole} setToken={setToken} />;

  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ margin: 0 }}>RBAC Dashboard</h1>
          <div style={{ color: "#555" }}>Logged in as: <strong>{role}</strong></div>
        </div>
        <div>
          <button onClick={logout} style={{ padding: "8px 12px" }}>Logout</button>
        </div>
      </header>

      <main style={{ marginTop: 24 }}>
        {role === "admin" && <AdminPanel token={token} />}
        {role === "editor" && <EditorPanel token={token} />}
        {role === "viewer" && <ViewerPanel token={token} />}
      </main>
    </div>
  );
}

export default App;
