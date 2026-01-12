import { useEffect, useState } from "react";
import axios from "axios";
import { logout } from "../utils/logout";
import { useNavigate } from "react-router-dom";

import "../styles/CustomerDashboard.css";
import logo from "../assets/logo.png";

function CustomerDashboard() {
  const navigate = useNavigate();

  // DASHBOARD STATS
  const [stats, setStats] = useState({
    totalVehicles: 0,
    totalServices: 0,
    pendingServices: 0,
    completedServices: 0,
  });

  // RECENT SERVICES
  const [recentServices, setRecentServices] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem("token");

        // Dashboard stats
        const statsRes = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/customer/dashboard`,
          { headers: { Authorization: token } }
        );
        setStats(statsRes.data);

        // Recent services
        const servicesRes = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/customer/services`,
          { headers: { Authorization: token } }
        );

        // latest 5 services
        setRecentServices(servicesRes.data.slice(0, 5));
      } catch (error) {
        console.error("Failed to load dashboard data");
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="customer-dashboard">
      
      {/* SIDEBAR */}
      <div className="sidebar">
        <div className="sidebar-logo">
          <img src={logo} alt="SVMMS Logo" />
          <h3>SVMMS</h3>
        </div>

        <ul>
          <li>Dashboard</li>
          <li onClick={() => window.location.href = "/customer/vehicles"}>
            My Vehicles
          </li>
          <li onClick={() => window.location.href = "/customer/book-service"}>
            Book Service
          </li>
          <li onClick={() => window.location.href = "/customer/service-history"}>
            Service History
          </li>
          <li onClick={() => window.location.href = "/customer/invoices"}>
            Invoices List
          </li>
          <li onClick={() => window.location.href = "/customer/profile"}>
            Profile
          </li>
          <li className="sidebar-item" onClick={() => logout(navigate)}>
            Logout
          </li>
        </ul>
      </div>

      {/* MAIN CONTENT */}
      <div className="dashboard-content">
        
        {/* HEADER */}
        <div className="dashboard-header">
          <h1>Welcome, Customer</h1>
          <p>Here is an overview of your vehicle services</p>
        </div>

        {/* STATS */}
        <div className="stats-container">
          <div className="stat-card">
            <h3>Total Vehicles</h3>
            <p>{stats.totalVehicles}</p>
          </div>

          <div className="stat-card">
            <h3>Total Services</h3>
            <p>{stats.totalServices}</p>
          </div>

          <div className="stat-card">
            <h3>Pending Services</h3>
            <p>{stats.pendingServices}</p>
          </div>

          <div className="stat-card">
            <h3>Completed Services</h3>
            <p>{stats.completedServices}</p>
          </div>
        </div>

        {/* RECENT SERVICE REQUESTS */}
        <div className="table-container">
          <h3>Recent Service Requests</h3>
          <table>
            <thead>
              <tr>
                <th>Service ID</th>
                <th>Vehicle</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentServices.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ textAlign: "center" }}>
                    No service requests found
                  </td>
                </tr>
              ) : (
                recentServices.map((service) => (
                  <tr key={service._id}>
                    <td>#SV{service._id.slice(-4)}</td>
                    <td>{service.vehicle?.vehicleName}</td>
                    <td>
                      {new Date(service.createdAt).toLocaleDateString()}
                    </td>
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

export default CustomerDashboard;
