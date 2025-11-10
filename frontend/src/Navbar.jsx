import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <Link className="navbar-brand fw-bold" to="/">
        <span role="img" aria-label="wallet">💰</span> Budget Tracker
      </Link>
      <div className="ms-auto d-flex align-items-center">
        {user ? (
          <>
            <Link className="btn btn-outline-light me-2" to="/dashboard">
              Dashboard
            </Link>
            <Link className="btn btn-outline-light me-2" to="/reports">
              Reports
            </Link>
            <span className="text-white me-3">{user.name}</span>
            <button className="btn btn-outline-light" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="btn btn-outline-light me-2" to="/login">
              Login
            </Link>
            <Link className="btn btn-outline-light" to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
