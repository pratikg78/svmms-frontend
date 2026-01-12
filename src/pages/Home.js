import { useNavigate } from "react-router-dom";
import "../styles/Home.css";
import logo from "../assets/logo.png";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">

      {/* NAVBAR */}
      <div className="navbar">
        <div className="logo">
          <img src={logo} alt="SVMMS Logo" />
          <h2>SVMMS</h2>
        </div>

        <div>
          <button className="nav-btn" onClick={() => navigate("/select-role")}>
            Login
          </button>
          <button className="nav-btn" onClick={() => navigate("/select-role")}>
            Register
          </button>
        </div>
      </div>

      {/* HERO */}
      <div className="hero">
        <h1>Smart Vehicle Maintenance & Service Management System</h1>
        <p>
          A centralized digital platform to manage vehicle servicing, service
          bookings, spare parts inventory, and digital billing with complete
          transparency.
        </p>

        <div style={{ marginTop: "30px" }}>
          <button
            className="hero-btn-primary"
            onClick={() => navigate("/select-role")}
          >
            Get Started
          </button>
          <button className="hero-btn-secondary">Learn More</button>
        </div>
      </div>

      {/* SERVICES */}
      <div className="section light">
        <h2>Our Services</h2>
        <p>
          We provide end-to-end digital solutions to simplify vehicle servicing
          and service center operations.
        </p>

        <div className="card-container">
          <div className="card">
            <h3>🛠 Vehicle Servicing</h3>
            <p>Track maintenance activities and service records.</p>
          </div>
          <div className="card">
            <h3>📅 Online Booking</h3>
            <p>Schedule service appointments easily.</p>
          </div>
          <div className="card">
            <h3>📦 Spare Parts</h3>
            <p>Manage inventory with real-time updates.</p>
          </div>
         
        </div>
      </div>

      {/* USER ROLES */}
      <div className="section gray">
        <h2>Who Can Use This System?</h2>
        <p>
          The platform is designed for multiple users with role-based access.
        </p>

        <div className="card-container">
          <div className="card">
            <h3>👤 Customer</h3>
            <p>Book services and track service history.</p>
          </div>
          <div className="card">
            <h3>🔧 Mechanic</h3>
            <p>Manage job cards and service progress.</p>
          </div>
          <div className="card">
            <h3>🛡 Admin</h3>
            <p>Monitor users, analytics, and operations.</p>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="footer">
        © Pratik-Gunjalkar SVMMS | Smart Vehicle Maintenance System
      </div>
    </div>
  );
}

export default Home;
