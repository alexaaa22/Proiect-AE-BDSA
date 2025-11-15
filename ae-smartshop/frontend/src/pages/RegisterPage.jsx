import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await api.post("/auth/register", { username, email, password });
      setMsg("Cont creat cu succes. Te poți autentifica.");
      setTimeout(() => navigate("/login"), 1000);
    } catch (err) {
      setMsg(err.response?.data?.message || "Eroare la înregistrare.");
    }
  };

  return (
    <div className="page-wrapper">
      <div className="auth-wrapper">
        <div className="auth-card">
          <h2 className="auth-title">Creează-ți cont în parfumerie</h2>
          <p className="auth-subtitle">
            Înregistrează-te pentru a salva parfumul tău preferat în coș.
          </p>

          {msg && (
            <div
              className={
                "badge-msg " +
                (msg.toLowerCase().includes("succes") ? "badge-success" : "badge-error")
              }
            >
              {msg}
            </div>
          )}

          <div className="auth-field">
            <label>Nume utilizator</label>
            <input
              type="text"
              placeholder="ex: gabriela_aura"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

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
              placeholder="Alege o parolă sigură"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="auth-actions">
            <button type="button" className="btn-auth-primary" onClick={handleRegister}>
              Creează cont
            </button>
          </div>

          <div className="auth-footer">
            Ai deja un cont? <Link to="/login">Mergi la login</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
