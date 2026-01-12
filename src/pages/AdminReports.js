import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/AdminReports.css";

function AdminReports() {
  const [reports, setReports] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/admin/reports`,
          {
            headers: { Authorization: token },
          }
        );

        setReports(res.data);
      } catch (err) {
        setError("Failed to load reports");
      }
    };

    fetchReports();
  }, []);

  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!reports) return null;

  return (
    <div className="admin-reports-page">
      <div className="admin-reports-card">

        <h2>Reports & Analytics</h2>
        <p>System performance and service insights</p>

        {/* KPI CARDS */}
        <div className="report-stats">
          <div className="report-card">
            <h4>Total Services</h4>
            <span>{reports.totalServices}</span>
          </div>

          <div className="report-card">
            <h4>Monthly Revenue (₹)</h4>
            <span>{reports.monthlyRevenue}</span>
          </div>

          <div className="report-card">
            <h4>Completed Services</h4>
            <span>{reports.completedServices}</span>
          </div>

          <div className="report-card">
            <h4>Pending Services</h4>
            <span>{reports.pendingServices}</span>
          </div>
        </div>

        {/* SERVICE INSIGHTS */}
        <div className="report-section">
          <h3>Service Insights</h3>
          <ul className="report-list">
            <li>Most Requested Service: {reports.mostRequestedService}</li>
            <li>Peak Service Day: {reports.peakDay}</li>
            <li>Average Service Duration: {reports.avgDuration} hours</li>
          </ul>
        </div>

        {/* VEHICLE INSIGHTS */}
        <div className="report-section">
          <h3>Vehicle Insights</h3>
          <ul className="report-list">
            <li>Most Serviced Vehicle: {reports.topVehicle}</li>
            <li>Top Vehicle Brand: {reports.topBrand}</li>
          </ul>
        </div>

        {/* MECHANIC PERFORMANCE */}
        <div className="report-section">
          <h3>Mechanic Performance</h3>
          <ul className="report-list">
            <li>Top Performing Mechanic: {reports.topMechanic}</li>
            <li>Average Jobs per Mechanic: {reports.avgJobsPerMechanic}/month</li>
          </ul>
        </div>

      </div>
    </div>
  );
}

export default AdminReports;
