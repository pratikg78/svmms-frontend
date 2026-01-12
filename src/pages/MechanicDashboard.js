import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { logout } from "../utils/logout";
import "../styles/MechanicDashboard.css";
import logo from "../assets/logo.png";

function MechanicDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    pending: 0,
    inProgress: 0,
    completed: 0,
  });

  const [recentServices, setRecentServices] = useState([]);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
         `${process.env.REACT_APP_API_URL}/api/mechanic/dashboard`,
          { headers: { Authorization: token } }
        );

        setStats({
          pending: res.data.pending,
          inProgress: res.data.inProgress,
          completed: res.data.completed,
        });

        setRecentServices(res.data.recentServices);
      } catch (error) {
        console.error("Failed to load mechanic dashboard");
      }
    };

    fetchDashboard();
  }, []);

  return (
    <div className="mechanic-dashboard">

      {/* SIDEBAR */}
      <div className="mechanic-sidebar">
        <div className="mechanic-logo">
          <img src={logo} alt="SVMMS Logo" />
          <h3>SVMMS</h3>
        </div>

        <ul>
          <li>Service Centre Dashboard</li>
          <li onClick={() => window.location.href = "/mechanic/assigned-jobs"}>
            Assigned Jobs
          </li>
          {/* <li onClick={() => window.location.href = "/mechanic/job-card"}>
            Job Cards
          </li> */}
          <li onClick={() => window.location.href = "/mechanic/inventory"}>
            Inventory
          </li>
          <li onClick={() => window.location.href = "/mechanic/invoices"}>
            Invoices
          </li>
          <li onClick={() => window.location.href = "/mechanic/profile"}>
            Profile
          </li>
          <li className="sidebar-item" onClick={() => logout(navigate)}>
            Logout
          </li>
        </ul>
      </div>

      {/* CONTENT */}
      <div className="mechanic-content">
        <div className="mechanic-header">
          <h1>Welcome, Mechanic</h1>
          <p>Manage service requests and job cards</p>
        </div>

        {/* STATS */}
        <div className="mechanic-stats">
          <div className="mechanic-stat-card">
            <h3>Pending Requests</h3>
            <p>{stats.pending}</p>
          </div>

          <div className="mechanic-stat-card">
            <h3>In Progress</h3>
            <p>{stats.inProgress}</p>
          </div>

          <div className="mechanic-stat-card">
            <h3>Completed</h3>
            <p>{stats.completed}</p>
          </div>
        </div>

        {/* TABLE */}
        <div className="mechanic-table-card">
          <h3>Recent Service Requests</h3>

          <table className="mechanic-table">
            <thead>
              <tr>
                <th>Service ID</th>
                <th>Customer</th>
                <th>Vehicle</th>
                <th>Service</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentServices.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center" }}>
                    No assigned services
                  </td>
                </tr>
              ) : (
                recentServices.map((service) => (
                  <tr key={service._id}>
                    <td>SV-{service._id.slice(-4)}</td>
                    <td>{service.customer?.name}</td>
                    <td>{service.vehicle?.vehicleName}</td>
                    <td>{service.serviceType}</td>
                    <td>
                      <span
                        className={`status ${service.status
                          .replace(" ", "")
                          .toLowerCase()}`}
                      >
                        {service.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default MechanicDashboard;
