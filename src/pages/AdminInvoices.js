import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/AdminInvoices.css";

function AdminInvoices() {
  const [invoices, setInvoices] = useState([]);
  const [error, setError] = useState("");

  // 🔹 Fetch all invoices (Admin)
  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/admin/invoices`,
          {
            headers: { Authorization: token },
          }
        );

        setInvoices(res.data);
      } catch (err) {
        setError("Failed to load invoices");
      }
    };

    fetchInvoices();
  }, []);

  return (
    <div className="admin-invoice-page">
      <div className="admin-invoice-card">

        <h2>Invoices</h2>
        <p>System-wide invoice tracking</p>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <table className="admin-invoice-table">
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Customer</th>
              <th>Amount (₹)</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.invoiceId}>
                <td>{inv.invoiceId}</td>
                <td>{inv.customerName}</td>
                <td>{inv.totalAmount}</td>
                <td
                  className={
                    inv.paymentStatus === "Paid" ? "paid" : "unpaid"
                  }
                >
                  {inv.paymentStatus}
                </td>
              </tr>
            ))}

            {invoices.length === 0 && (
              <tr>
                <td colSpan="4" style={{ textAlign: "center" }}>
                  No invoices found
                </td>
              </tr>
            )}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default AdminInvoices;
