import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/MechanicInvoices.css";
import logo from "../assets/logo2.png";

function MechanicInvoices() {
  const [invoices, setInvoices] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/mechanic/invoices`,
          {
            headers: { Authorization: token },
          }
        );

        setInvoices(res.data);
      } catch {
        setError("Failed to load invoices");
      }
    };

    fetchInvoices();
  }, []);

  return (
    <div className="mechanic-invoice-page">
      <div className="mechanic-invoice-card">

        {/* LOGO */}
        <div className="mechanic-invoice-logo">
          <img src={logo} alt="SVMMS Logo" />
          <h3>SVMMS</h3>
        </div>

        <h2>My Invoices</h2>
        <p>Completed services handled by you</p>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <table className="mechanic-invoice-table">
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Vehicle</th>
              <th>Service</th>
              <th>Date</th>
              <th>Amount (₹)</th>
              <th>Payment Status</th>
            </tr>
          </thead>

          <tbody>
            {invoices.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>
                  No completed services yet
                </td>
              </tr>
            ) : (
              invoices.map((inv) => (
                <tr key={inv._id}>
                  <td>INV-{inv._id.slice(-4)}</td>
                  <td>{inv.vehicle?.vehicleName}</td>
                  <td>{inv.serviceType}</td>
                  <td>
                    {new Date(inv.updatedAt).toLocaleDateString()}
                  </td>
                  <td>₹{inv.laborCost || 0}</td>
                  <td>
                    <span
                      className={
                        inv.paymentStatus === "Paid"
                          ? "invoice-status paid"
                          : "invoice-status unpaid"
                      }
                    >
                      {inv.paymentStatus}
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

export default MechanicInvoices;
