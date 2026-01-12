import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/ServiceHistory.css";
import logo from "../assets/logo2.png";
import { useNavigate } from "react-router-dom";

function ServiceHistory() {
  const navigate = useNavigate();

  const [services, setServices] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/customer/services`,
          {
            headers: { Authorization: token },
          }
        );

        setServices(res.data);
      } catch (err) {
        setError("Failed to load service history");
      }
    };

    fetchServices();
  }, []);

  return (
    <div className="service-history-page">
      <div className="service-history-card">

        {/* LOGO */}
        <div className="service-history-logo">
          <img src={logo} alt="SVMMS Logo" />
          <h3>SVMMS</h3>
        </div>

        <h2>Service History</h2>
        <p>View details of your past and ongoing vehicle services</p>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <table className="history-table">
          <thead>
            <tr>
              <th>Service ID</th>
              <th>Vehicle</th>
              <th>Service Type</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {services.length === 0 && (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>
                  No service records found
                </td>
              </tr>
            )}

            {services.map((service) => (
              <tr key={service._id}>
                <td>SV-{service._id.slice(-3)}</td>
                <td>{service.vehicle?.vehicleName}</td>
                <td>{service.serviceType}</td>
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
                <td>
                  <button className="action-btn view-btn">
                    View
                  </button>

                  {service.status === "Completed" && service.invoiceStatus !== "Paid" && (
                    <button
                      className="action-btn invoice-btn"
                      onClick={() =>
                        navigate(`/customer/invoice/${service._id}`)
                      }
                    >
                      Pay Now
                    </button>
                  )}

                  {service.status === "Completed" && service.invoiceStatus === "Paid" && (
                    <span className="paid-label">Paid</span>
                  )}
                </td>


              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default ServiceHistory;
