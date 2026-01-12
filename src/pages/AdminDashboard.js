import { useNavigate } from "react-router-dom";
import { logout } from "../utils/logout";
import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/AdminDashboard.css";
import logo from "../assets/logo.png";

function AdminDashboard() {

const navigate = useNavigate();
const [stats, setStats] = useState({
  totalCustomers: 0,
  totalMechanics: 0,
  activeServices: 0,
  totalRevenue: 0,
});
const [recentServices, setRecentServices] = useState([]);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/admin/dashboard`,
          {
            headers: { Authorization: token },
          }
        );

        setStats(res.data.stats);
        setRecentServices(res.data.recentServices);
      } catch (err) {
        console.error("Failed to load admin dashboard");
      }
    };

    fetchDashboard();
  }, []);


  return (
    <div className="admin-dashboard">

      {/* SIDEBAR */}
      <div className="admin-sidebar">
        <div className="admin-logo-special">
          <img src={logo} alt="SVMMS Logo" />
          <h3>SVMMS</h3>
        </div>

        <ul>
          <li>Dashboard</li>
          <li onClick={() => window.location.href = "/admin/service-requests"}>
            Service Requests
          </li>
          <li onClick={() => window.location.href="/admin/users"}>Manage Users</li>
          <li onClick={() => window.location.href="/admin/inventory"}>Inventory</li>
          <li onClick={() => window.location.href="/admin/invoices"}>Invoices</li>
          <li onClick={() => window.location.href="/admin/reports"}>Reports</li>
          <li className="sidebar-item" onClick={() => logout(navigate)}>Logout</li>
          
            
            
            
        </ul>
      </div>

      {/* CONTENT */}
      <div className="admin-content">

        <div className="admin-header">
          <h1>Admin Dashboard</h1>
          <p>System overview and analytics</p>
        </div>

        {/* STATS */}
        <div className="admin-stats">
          <div className="admin-stat-card">
            <h3>Total Customers</h3>
            <p>{stats.totalCustomers}</p>

          </div>

          <div className="admin-stat-card">
            <h3>Total Mechanics</h3>
            <p>{stats.totalMechanics}</p>

          </div>

          <div className="admin-stat-card">
            <h3>Active Services</h3>
            <p>{stats.activeServices}</p>
          </div>

          <div className="admin-stat-card">
            <h3>Total Revenue (₹)</h3>
            <p>{stats.totalRevenue}</p>

          </div>
        </div>

        {/* TABLE */}
        <div className="admin-table-card">
          <h3>Recent Service Requests</h3>

          <table className="admin-table">
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Customer</th>
                <th>Vehicle</th>
                <th>Service</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentServices.map((svc) => (
                <tr key={svc._id}>
                  <td>{svc._id.slice(-6)}</td>
                  <td>{svc.customer}</td>
                  <td>{svc.vehicle}</td>
                  <td>{svc.serviceType}</td>
                  <td>
                    <span className={`status ${svc.status.toLowerCase()}`}>
                      {svc.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
