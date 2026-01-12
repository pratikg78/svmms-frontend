import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import "../styles/Login.css";

function Login() {
  const { role } = useParams();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const roleTitle =
    role === "customer"
      ? "Customer Login"
      : role === "mechanic"
      ? "Mechanic Login"
      : "Admin Login";

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/auth/login`,
        {
          email,
          password,
        }
      );

      // Save token and user
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // Redirect based on role
      if (res.data.user.role === "customer") {
        navigate("/customer/dashboard");
      } else if (res.data.user.role === "mechanic") {
        navigate("/mechanic/dashboard");
      } else if (res.data.user.role === "admin") {
        navigate("/admin/dashboard");
      }
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>{roleTitle}</h2>
        <p>Please login to continue</p>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>

        <div className="extra-links">
          <p>
            Forgot Password?{" "}
            <span onClick={() => navigate("/forgot-password")}>
              Click here
            </span>
          </p>
          <p>
            New user?{" "}
            <span onClick={() => navigate(`/register/${role}`)}>
              Register here
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
