import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/RoleSelect.css";

function RoleSelect() {
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  return (
    <div className="role-page">
      <h1>Select Your Role</h1>
      <p>Choose how you want to access the system</p>

      <div className="role-container">
        <div
          className={`role-card ${role === "customer" ? "selected" : ""}`}
          onClick={() => setRole("customer")}
        >
          <div className="role-icon">👤</div>
          <h3>Customer</h3>
          <p>Book services, manage vehicles, and track service history.</p>
        </div>

        <div
          className={`role-card ${role === "mechanic" ? "selected" : ""}`}
          onClick={() => setRole("mechanic")}
        >
          <div className="role-icon">🔧</div>
          <h3>Mechanic</h3>
          <p>Create job cards and update service progress.</p>
        </div>

        <div
          className={`role-card ${role === "admin" ? "selected" : ""}`}
          onClick={() => setRole("admin")}
        >
          <div className="role-icon">🛡</div>
          <h3>Admin</h3>
          <p>Monitor users, analytics, and system operations.</p>
        </div>
      </div>

      <button
        className="continue-btn"
        disabled={!role}
        onClick={() => navigate(`/login/${role}`)}
      >
        Continue
      </button>
    </div>
  );
}

export default RoleSelect;
