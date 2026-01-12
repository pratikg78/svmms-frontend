import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/InvoiceList.css";
import logo from "../assets/logo2.png";

function InvoiceList() {
  const [invoices, setInvoices] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
         `${process.env.REACT_APP_API_URL}/api/customer/invoice`,
          {
            headers: { Authorization: token },
          }
        );

        setInvoices(res.data);
      } catch (error) {
        alert("Failed to load invoices");
      }
    };

    fetchInvoices();
  }, []);

  return (
    <div className="invoice-list-page">
      <div className="invoice-list-card">

        {/* LOGO */}
        <div className="invoice-list-logo">
          <img src={logo} alt="SVMMS Logo" />
          <h3>SVMMS</h3>
        </div>

        <h2>Invoices</h2>
        <p>View all your service invoices and payment status</p>

        <table className="invoice-table">
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Vehicle</th>
              <th>Service</th>
              <th>Date</th>
              <th>Amount (₹)</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {invoices.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: "center" }}>
                  No invoices available
                </td>
              </tr>
            ) : (
              invoices.map((inv) => (
                <tr key={inv._id}>
                  <td>INV-{inv._id.slice(-6)}</td>
                  <td>{inv.vehicle?.vehicleName}</td>
                  <td>{inv.serviceType}</td>
                  <td>
                    {new Date(inv.updatedAt).toLocaleDateString()}
                  </td>
                  <td>{inv.totalAmount}</td>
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
                  <td>
                    <button
                      className="view-btn"
                      onClick={() =>
                        navigate(`/customer/invoice/${inv._id}`)
                      }
                    >
                      View
                    </button>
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

export default InvoiceList;
