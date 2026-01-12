import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/MyVehicles.css";

function MyVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("User not authenticated");
          return;
        }

        const res = await axios.get(
         `${process.env.REACT_APP_API_URL}/api/vehicles/my`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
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

  return (
    <div className="my-vehicles">
      
      {/* HEADER */}
      <div className="my-vehicles-header">
        <h2>My Vehicles</h2>
        <button
          className="add-vehicle-btn"
          onClick={() => window.location.href = "/customer/add-vehicle"}
        >
          + Add Vehicle
        </button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* VEHICLE LIST */}
      <div className="vehicle-grid">

        {vehicles.length === 0 && !error && (
          <p>No vehicles added yet.</p>
        )}

        {vehicles.map((vehicle) => (
          <div className="vehicle-card" key={vehicle._id}>
            <span className="status-badge status-active">Active</span>

            <div className="vehicle-title">
              🚗 {vehicle.vehicleName}
            </div>

            <div className="vehicle-info">
              <strong>Model:</strong> {vehicle.model}
            </div>

            <div className="vehicle-info">
              <strong>Year:</strong> {vehicle.year}
            </div>

            <div className="vehicle-info">
              <strong>Fuel:</strong> {vehicle.fuelType}
            </div>

            <div className="vehicle-actions">
              <button className="view-btn">View Details</button>
              <button className="edit-btn">Edit</button>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default MyVehicles;
