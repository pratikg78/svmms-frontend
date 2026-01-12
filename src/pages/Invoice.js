import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "../styles/Invoice.css";
import logo from "../assets/logo2.png";

function Invoice() {
  const { serviceId } = useParams();
  const [invoice, setInvoice] = useState(null);
  const [error, setError] = useState("");
  const [loadingPay, setLoadingPay] = useState(false);

  // 🔹 Fetch invoice
  useEffect(() => {
    const fetchInvoice = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/customer/invoice/${serviceId}`,
          {
            headers: { Authorization: token },
          }
        );

        setInvoice(res.data);
      } catch {
        setError("Failed to load invoice");
      }
    };

    fetchInvoice();
  }, [serviceId]);

  // 🔹 Handle payment
  const handlePayment = async () => {
    try {
      setLoadingPay(true);
      const token = localStorage.getItem("token");

      await axios.put(
        `${process.env.REACT_APP_API_URL}/api/customer/invoice/${serviceId}/pay`,
        {},
        { headers: { Authorization: token } }
      );

      // update UI instantly
      setInvoice({ ...invoice, paymentStatus: "Paid" });
      alert("Payment Successful");
    } catch {
      alert("Payment failed");
    } finally {
      setLoadingPay(false);
    }
  };

  if (!invoice) return null;

  return (
    <div className="invoice-page">
      <div className="invoice-card">

        {/* LOGO */}
        <div className="invoice-logo">
          <img src={logo} alt="SVMMS Logo" />
          <h3>SVMMS</h3>
        </div>

        {/* HEADER */}
        <div className="invoice-header">
          <h2>Invoice</h2>
          <div className="invoice-meta">
            <p>
              <strong>Invoice ID:</strong> INV-{invoice.serviceId.slice(-4)}
            </p>
            <p>
              <strong>Date:</strong>{" "}
              {new Date(invoice.date).toLocaleDateString()}
            </p>
            <p>
              <strong>Status:</strong>{" "}
              <span
                style={{
                  color:
                    invoice.paymentStatus === "Paid" ? "green" : "orange",
                  fontWeight: "bold",
                }}
              >
                {invoice.paymentStatus || "Unpaid"}
              </span>
            </p>
          </div>
        </div>

        {/* INFO */}
        <div className="invoice-info">
          <div className="info-box">
            <h4>Customer Details</h4>
            <p>Name: {invoice.customer?.name}</p>
            <p>Email: {invoice.customer?.email}</p>
          </div>

          <div className="info-box">
            <h4>Vehicle Details</h4>
            <p>Vehicle: {invoice.vehicle?.vehicleName}</p>
            <p>Number: {invoice.vehicle?.vehicleNumber}</p>
          </div>
        </div>

        {/* TABLE */}
        <table className="invoice-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Type</th>
              <th>Cost (₹)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{invoice.serviceType}</td>
              <td>Labor</td>
              <td>{invoice.charges.labour}</td>
            </tr>

            {invoice.charges.parts > 0 && (
              <tr>
                <td>Spare Parts</td>
                <td>Parts</td>
                <td>{invoice.charges.parts}</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* TOTAL */}
        <div className="invoice-total">
          <h3>Total Amount: ₹{invoice.charges.total}</h3>
        </div>

        {/* PAYMENT */}
        {invoice.paymentStatus === "Paid" ? (
          <button className="invoice-btn paid-btn" disabled>
            Paid ✔
          </button>
        ) : (
          <button
            className="invoice-btn pay-btn"
            onClick={handlePayment}
            disabled={loadingPay}
          >
            {loadingPay ? "Processing..." : "Pay Now"}
          </button>
        )}

        {/* ACTIONS */}
        <div className="invoice-actions">
          <button className="invoice-btn print-btn" onClick={() => window.print()}>
            Print
          </button>

          <button
            className="invoice-btn download-btn"
            onClick={async () => {
              try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                  `${process.env.REACT_APP_API_URL}/api/customer/invoice/${serviceId}/pdf`,
                  {
                    headers: { Authorization: token },
                    responseType: "blob",
                  }
                );

                const blob = new Blob([response.data], {
                  type: "application/pdf",
                });

                const url = window.URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = `Invoice-${serviceId}.pdf`;
                link.click();
                window.URL.revokeObjectURL(url);
              } catch {
                alert("Failed to download invoice PDF");
              }
            }}
          >
            Download PDF
          </button>
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    </div>
  );
}

export default Invoice;
