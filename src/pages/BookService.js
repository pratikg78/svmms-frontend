import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/BookService.css";
import logo from "../assets/logo2.png";

function BookService() {
  const [vehicles, setVehicles] = useState([]);
  const [formData, setFormData] = useState({
    vehicleId: "",
    serviceType: "",
    preferredDate: "",
    preferredTime: "",
    serviceCenter: "",
    notes: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // 🔹 Fetch customer's vehicles
  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/vehicles/my`,
          {
            headers: {
              Authorization: token,
            },
          }
        );

        setVehicles(res.data);
      } catch (err) {
        setError("Failed to load vehicles");
      }
    };

    fetchVehicles();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    setError("");
    setSuccess("");

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        `${process.env.REACT_APP_API_URL}/api/services/book`,
        {
          vehicleId: formData.vehicleId,
          serviceType: formData.serviceType,
          preferredDate: formData.preferredDate,
          notes: formData.notes,
        },
        {
          headers: {
            Authorization: token,
          },
        }
      );

      setSuccess("Service request submitted successfully");

      setFormData({
        vehicleId: "",
        serviceType: "",
        preferredDate: "",
        preferredTime: "",
        serviceCenter: "",
        notes: "",
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to submit service request"
      );
    }
  };

  return (
    <div className="book-service-page">
      <div className="book-service-card">

        {/* LOGO */}
        <div className="book-service-logo">
          <img src={logo} alt="SVMMS Logo" />
          <h3>SVMMS</h3>
        </div>

        <h2>Book Vehicle Service</h2>
        <p>Schedule a service appointment for your vehicle</p>

        {error && <p className="error-text">{error}</p>}
        {success && <p className="success-text">{success}</p>}

        {/* FORM */}
        <div className="service-form">

          {/* LEFT COLUMN */}
          <div className="form-column">
            <div className="form-group">
              <label>Select Vehicle</label>
              <select
                name="vehicleId"
                value={formData.vehicleId}
                onChange={handleChange}
              >
                <option value="">Select your vehicle</option>
                {vehicles.map((v) => (
                  <option key={v._id} value={v._id}>
                    {v.vehicleName} ({v.vehicleNumber})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Service Type</label>
              <select
                name="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
              >
                <option value="">Select service type</option>
                <option value="General Service">General Service</option>
                <option value="Oil Change">Oil Change</option>
                <option value="Brake Check">Brake Check</option>
                <option value="Engine Diagnostics">
                  Engine Diagnostics
                </option>
              </select>
            </div>

            <div className="form-group">
              <label>Preferred Date</label>
              <input
                type="date"
                name="preferredDate"
                value={formData.preferredDate}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="form-column">
            <div className="form-group">
              <label>Preferred Time</label>
              <input
                type="time"
                name="preferredTime"
                value={formData.preferredTime}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Service Center</label>
              <select
                name="serviceCenter"
                value={formData.serviceCenter}
                onChange={handleChange}
              >
                <option value="">Select service center</option>
                <option value="Pune">SVMMS Auto Care – Pune</option>
                <option value="Mumbai">SVMMS Auto Care – Mumbai</option>
              </select>
            </div>

            <div className="form-group">
              <label>Additional Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Describe any specific issue or request"
              />
            </div>
          </div>

        </div>

        {/* ACTIONS */}
        <div className="form-actions">
          <button className="submit-btn" onClick={handleSubmit}>
            Submit Service Request
          </button>

          <button
            className="cancel-btn"
            onClick={() => window.history.back()}
          >
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
}

export default BookService;
