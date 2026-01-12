import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Inventory.css";
import logo from "../assets/logo2.png";

function Inventory() {
  const [inventory, setInventory] = useState([]);
  const [selectedPart, setSelectedPart] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  // Fetch inventory (read-only for mechanic)
  const fetchInventory = async () => {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_API_URL}/api/inventory`,
        { headers: { Authorization: token } }
      );
      setInventory(res.data);
    } catch (error) {
      setMessage("Failed to load inventory");
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  // Request spare part
  const handleRequest = async () => {
    if (!selectedPart || !quantity) {
      setMessage("Please select part and quantity");
      return;
    }

    try {
      await axios.post(
        `${process.env.REACT_APP_API_URL}/api/inventory-request/request`,
        {
          partId: selectedPart,
          quantity,
        },
        {
          headers: { Authorization: token },
        }
      );

      setMessage("Spare part request sent to admin");
      setSelectedPart("");
      setQuantity("");
    } catch (error) {
      setMessage("Failed to send spare part request");
    }
  };

  // Stock status helper
  const getStockStatus = (qty) => {
    if (qty === 0) return "out-stock";
    if (qty <= 5) return "low-stock";
    return "in-stock";
  };

  const getStockText = (qty) => {
    if (qty === 0) return "Out of Stock";
    if (qty <= 5) return "Low Stock";
    return "In Stock";
  };

  return (
    <div className="inventory-page">
      <div className="inventory-card">

        {/* LOGO */}
        <div className="inventory-logo">
          <img src={logo} alt="SVMMS Logo" />
          <h3>SVMMS</h3>
        </div>

        <h2>Spare Parts Inventory</h2>
        <p>View available spare parts and request required items</p>

        {/* REQUEST FORM */}
        <div style={{ marginBottom: "20px" }}>
          <select
            value={selectedPart}
            onChange={(e) => setSelectedPart(e.target.value)}
            style={{ marginRight: "10px", padding: "8px" }}
          >
            <option value="">Select Spare Part</option>
            {inventory.map((item) => (
              <option key={item._id} value={item._id}>
                {item.partName}
              </option>
            ))}
          </select>

          <input
            type="number"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            style={{ marginRight: "10px", padding: "8px", width: "100px" }}
          />

          <button className="request-btn" onClick={handleRequest}>
            Request Spare Part
          </button>
        </div>

        {message && (
          <p style={{ marginBottom: "15px", color: "#2563EB" }}>
            {message}
          </p>
        )}

        {/* INVENTORY TABLE */}
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Part ID</th>
              <th>Part Name</th>
              <th>Available Qty</th>
              <th>Unit Cost (₹)</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {inventory.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  No inventory available
                </td>
              </tr>
            ) : (
              inventory.map((item, index) => (
                <tr key={item._id}>
                  <td>P-{index + 101}</td>
                  <td>{item.partName}</td>
                  <td>{item.quantity}</td>
                  <td>{item.price}</td>
                  <td>
                    <span
                      className={`stock ${getStockStatus(item.quantity)}`}
                    >
                      {getStockText(item.quantity)}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default Inventory;
