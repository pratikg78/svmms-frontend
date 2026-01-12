import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/AdminServiceRequests.css";
import logo from "../assets/logo2.png";

function AdminServiceRequests() {
  const [services, setServices] = useState([]);
  const [mechanics, setMechanics] = useState([]);
  const [selectedMechanic, setSelectedMechanic] = useState({});
  const [error, setError] = useState("");

  // 🔹 Fetch all service requests
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
         `${process.env.REACT_APP_API_URL}/api/admin/services`,
          {
            headers: { Authorization: token },
          }
        );

        setServices(res.data);
      } catch (err) {
        setError("Failed to load service requests");
      }
    };

    const fetchMechanics = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/admin/mechanics`,
          {
            headers: { Authorization: token },
          }
        );

        setMechanics(res.data);
      } catch (err) {
        setError("Failed to load mechanics");
      }
    };

    fetchServices();
    fetchMechanics();
  }, []);

  const handleSelect = (serviceId, mechanicId) => {
    setSelectedMechanic({
      ...selectedMechanic,
      [serviceId]: mechanicId,
    });
  };

  const handleAssign = async (serviceId) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `${process.env.REACT_APP_API_URL}/api/admin/services/assign/${serviceId}`,
        { mechanicId: selectedMechanic[serviceId] },
        {
          headers: { Authorization: token },
        }
      );

      // Refresh services after assignment
      const res = await axios.get(
       `${process.env.REACT_APP_API_URL}/api/admin/services`,
        {
          headers: { Authorization: token },
        }
      );

      setServices(res.data);
    } catch (err) {
      alert("Failed to assign mechanic");
    }
  };

  return (
    <div className="admin-requests-page">
      <div className="admin-requests-card">

        {/* LOGO */}
        <div className="admin-logo">
          <img src={logo} alt="SVMMS Logo" />
          <h3>SVMMS</h3>
        </div>

        <h2>Service Requests</h2>
        <p>Assign service requests to mechanics</p>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <table className="admin-requests-table">
          <thead>
            <tr>
              <th>Request ID</th>
              <th>Customer</th>
              <th>Vehicle</th>
              <th>Service Type</th>
              <th>Status</th>
              <th>Assign Mechanic</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {services.map((service) => (
              <tr key={service._id}>
                <td>SR-{service._id.slice(-3)}</td>
                <td>{service.customer?.name || "Customer"}</td>
                <td>{service.vehicle?.vehicleName}</td>
                <td>{service.serviceType}</td>
                <td>
                  <span className={`status ${service.status.toLowerCase()}`}>
                    {service.status}
                  </span>
                </td>
                <td>
                  {service.status === "Pending" ? (
                    <select
                      className="assign-select"
                      onChange={(e) =>
                        handleSelect(service._id, e.target.value)
                      }
                    >
                      <option>Select mechanic</option>
                      {mechanics.map((m) => (
                        <option key={m._id} value={m._id}>
                          {m.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <select className="assign-select" disabled>
                      <option>
                        {service.assignedMechanic?.name || "Assigned"}
                      </option>
                    </select>
                  )}
                </td>
                <td>
                  {service.status === "Pending" ? (
                    <button
                      className="assign-btn"
                      onClick={() => handleAssign(service._id)}
                    >
                      Assign
                    </button>
                  ) : (
                    "—"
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

export default AdminServiceRequests;
