import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/AdminInventory.css";

function AdminInventory() {
  const token = localStorage.getItem("token");

  // INVENTORY STATE
  const [inventory, setInventory] = useState([]);

  // REQUEST STATE
  const [requests, setRequests] = useState([]);

  // ADD PART STATE
  const [showForm, setShowForm] = useState(false);
  const [partName, setPartName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  const [message, setMessage] = useState("");

  /* ---------------- FETCH INVENTORY ---------------- */
  const fetchInventory = async () => {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_API_URL}/api/inventory`,
        { headers: { Authorization: token } }
      );
      setInventory(res.data);
    } catch {
      setMessage("Failed to load inventory");
    }
  };

  /* ---------------- FETCH REQUESTS ---------------- */
  const fetchRequests = async () => {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_API_URL}/api/inventory-request/all`,
        { headers: { Authorization: token } }
      );
      setRequests(res.data);
    } catch {
      setMessage("Failed to load inventory requests");
    }
  };

  useEffect(() => {
    fetchInventory();
    fetchRequests();
  }, []);

  /* ---------------- ADD PART ---------------- */
  const handleAddPart = async () => {
    if (!partName || !quantity || !price) {
      setMessage("All fields are required");
      return;
    }

    try {
      await axios.post(
        `${process.env.REACT_APP_API_URL}/api/inventory/add`,
        { partName, quantity, price },
        { headers: { Authorization: token } }
      );

      setPartName("");
      setQuantity("");
      setPrice("");
      setShowForm(false);
      setMessage("Spare part added successfully");

      fetchInventory();
    } catch {
      setMessage("Failed to add spare part");
    }
  };

  /* ---------------- APPROVE / REJECT REQUEST ---------------- */
  const handleRequestUpdate = async (id, status) => {
    try {
      await axios.put(
        `${process.env.REACT_APP_API_URL}/api/inventory-request/${id}`,
        { status },
        { headers: { Authorization: token } }
      );

      fetchRequests();
      fetchInventory();
    } catch {
      setMessage("Failed to update request");
    }
  };

  return (
    <div className="admin-inventory-page">
      <div className="admin-inventory-card">

        {/* HEADER */}
        <div className="admin-inventory-header">
          <h2>Inventory Management</h2>
          <button
            className="add-part-btn"
            onClick={() => setShowForm(!showForm)}
          >
            + Add Spare Part
          </button>
        </div>

        {/* ADD PART FORM */}
        {showForm && (
          <div className="inventory-form">
            <h3>Add Spare Part</h3>

            <div className="form-group">
              <label>Part Name</label>
              <input
                type="text"
                placeholder="Enter part name"
                value={partName}
                onChange={(e) => setPartName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Stock Quantity</label>
              <input
                type="number"
                placeholder="Enter quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Cost (₹)</label>
              <input
                type="number"
                placeholder="Enter cost"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>

            <button className="save-btn" onClick={handleAddPart}>
              Save Spare Part
            </button>
          </div>
        )}


        {message && <p style={{ marginTop: "10px" }}>{message}</p>}

        {/* INVENTORY TABLE */}
        <table className="admin-inventory-table">
          <thead>
            <tr>
              <th>Part ID</th>
              <th>Part Name</th>
              <th>Stock</th>
              <th>Cost (₹)</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {inventory.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  No inventory found
                </td>
              </tr>
            ) : (
              inventory.map((item, index) => (
                <tr key={item._id}>
                  <td>P-{index + 101}</td>
                  <td>{item.partName}</td>
                  <td>{item.quantity}</td>
                  <td>{item.price}</td>
                  <td>Edit</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* REQUEST APPROVAL SECTION */}
        <h3 style={{ marginTop: "40px" }}>Inventory Requests</h3>

        <table className="admin-inventory-table">
          <thead>
            <tr>
              <th>Mechanic</th>
              <th>Part</th>
              <th>Quantity</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {requests.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  No requests available
                </td>
              </tr>
            ) : (
              requests.map((req) => (
                <tr key={req._id}>
                  <td>{req.mechanic.name}</td>
                  <td>{req.part.partName}</td>
                  <td>{req.quantity}</td>
                  <td>{req.status}</td>
                  <td>
                    {req.status === "Pending" ? (
                      <div className="request-action-buttons">
                        <button
                          className="approve-btn"
                          onClick={() => handleRequestUpdate(req._id, "Approved")}
                        >
                          Approve
                        </button>

                        <button
                          className="reject-btn"
                          onClick={() => handleRequestUpdate(req._id, "Rejected")}
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      "—"
                    )}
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

export default AdminInventory;
