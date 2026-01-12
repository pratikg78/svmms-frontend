import { useState } from "react";
import axios from "axios";
import "../styles/Auth.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSendOTP = async () => {
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/api/auth/forgot-password`, {
        email,
      });

      setMessage("OTP sent to your email");
      setError("");
    } catch {
      setError("Failed to send OTP");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Forgot Password</h2>
        <p>Enter your registered email to receive OTP</p>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={handleSendOTP}>Send OTP</button>

        {message && (
          <>
            <p className="success-text">{message}</p>

            <button
              style={{ marginTop: "10px" }}
              onClick={() => window.location.href = "/reset-password"}
            >
              Reset Password
            </button>
          </>
        )}

        {error && <p className="error-text">{error}</p>}
      </div>
    </div>
  );
}

export default ForgotPassword;
