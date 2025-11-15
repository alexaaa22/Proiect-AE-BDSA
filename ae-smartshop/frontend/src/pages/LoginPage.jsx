import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      setMsg("Autentificare reușită.");
      setTimeout(() => navigate("/products"), 600);
    } catch (err) {
      setMsg(err.response?.data?.message || "Eroare la autentificare.");
    }
  };

  return (
    <div className="page-wrapper">
      <div className="auth-wrapper">
        <div className="auth-card">
          <h2 className="auth-title">Bun venit în parfumerie</h2>
          <p className="auth-subtitle">
            Autentifică-te pentru a explora catalogul de parfumuri.
          </p>

          {msg && (
            <div
              className={
                "badge-msg " +
                (msg.toLowerCase().includes("reușită") ? "badge-success" : "badge-error")
              }
            >
              {msg}
            </div>
          )}

          <div className="auth-field">
            <label>Email</label>
            <input
              type="email"
              placeholder="ex: gabriela@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="auth-field">
            <label>Parolă</label>
            <input
              type="password"
              placeholder="Parola ta"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="auth-actions">
            <button type="button" className="btn-auth-primary" onClick={handleLogin}>
              Login
            </button>
          </div>

          <div className="auth-footer">
            Nu ai încă un cont?{" "}
            <Link to="/register">Creează un cont nou</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
