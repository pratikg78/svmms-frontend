import { useState } from "react";
import axios from "axios";
import "../styles/AddVehicle.css";
import logo from "../assets/logo2.png";

function AddVehicle() {
  const [formData, setFormData] = useState({
    vehicleName: "",
    vehicleNumber: "",
    year: "",
    model: "",
    fuelType: "",
    engineType: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    setError("");
    setSuccess("");

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("You must be logged in to add a vehicle");
        return;
      }

      await axios.post(
        `${process.env.REACT_APP_API_URL}/api/vehicles/add`,
        {
          vehicleName: formData.vehicleName,
          vehicleNumber: formData.vehicleNumber,
          year: formData.year,
          model: formData.model,
          fuelType: formData.fuelType,
          engineType: formData.engineType,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuccess("Vehicle added successfully!!");

      // Reset form
      setFormData({
        vehicleName: "",
        vehicleNumber: "",
        year: "",
        model: "",
        fuelType: "",
        engineType: "",
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to add vehicle!!"
      );
    }
  };

  return (
    <div className="add-vehicle-page">
      <div className="add-vehicle-card">

        {/* LOGO */}
        <div className="add-vehicle-logo">
          <img src={logo} alt="SVMMS Logo" />
          <h3>SVMMS</h3>
        </div>

        <h2>Add New Vehicle</h2>
        <p>Register your vehicle to enable service booking and tracking</p>

        {error && <p className="error-text">{error}</p>}
        {success && <p className="success-text">{success}</p>}

        {/* TWO COLUMN FORM */}
        <div className="vehicle-form">

          {/* LEFT COLUMN */}
          <div className="form-column">
            <div className="form-group">
              <label>Vehicle Name</label>
              <input
                type="text"
                name="vehicleName"
                placeholder="e.g. Honda City"
                value={formData.vehicleName}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Vehicle Number</label>
              <input
                type="text"
                name="vehicleNumber"
                placeholder="e.g. MH12 AB 1234"
                value={formData.vehicleNumber}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Manufacturing Year</label>
              <input
                type="number"
                name="year"
                placeholder="e.g. 2021"
                value={formData.year}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="form-column">
            <div className="form-group">
              <label>Model</label>
              <input
                type="text"
                name="model"
                placeholder="e.g. ZX"
                value={formData.model}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Fuel Type</label>
              <select
                name="fuelType"
                value={formData.fuelType}
                onChange={handleChange}
              >
                <option value="">Select fuel type</option>
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="Electric">Electric</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>

            <div className="form-group">
              <label>Engine Type</label>
              <input
                type="text"
                name="engineType"
                placeholder="e.g. 1.5L Petrol"
                value={formData.engineType}
                onChange={handleChange}
              />
            </div>
          </div>

        </div>

        {/* ACTIONS */}
        <div className="form-actions">
          <button className="save-btn" onClick={handleSave}>
            Save Vehicle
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

export default AddVehicle;
