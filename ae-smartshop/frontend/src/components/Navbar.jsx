import { Link, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <header className="navbar">
      <div className="navbar-left">
        <div className="navbar-logo">P</div>
        <div className="navbar-title">
          <span className="navbar-brand">Parfumerie</span>
          <span className="navbar-subtitle">
            Alege-ți esența. Online boutique de parfumuri.
          </span>
        </div>
      </div>

      <div className="navbar-links">
        {token && (
          <>
            <Link
              to="/products"
              className={
                "nav-link" + (isActive("/products") ? " nav-link-primary" : "")
              }
            >
              Parfumuri
            </Link>
            <Link
              to="/cart"
              className={
                "nav-link" + (isActive("/cart") ? " nav-link-primary" : "")
              }
            >
              Coș
            </Link>
          </>
        )}
      </div>

      <div className="navbar-right">
        <span className="nav-tag">BDSA · Afaceri electronice</span>
        {token ? (
          <button className="btn-ghost" onClick={handleLogout}>
            <span>⏏</span>
            <span>Logout</span>
          </button>
        ) : (
          <>
            <Link to="/login" className="nav-link">
              Login
            </Link>
            <Link to="/register" className="nav-link nav-link-primary">
              Creează cont
            </Link>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;
