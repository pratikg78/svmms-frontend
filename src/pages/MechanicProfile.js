import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/MechanicProfile.css";
import logo from "../assets/logo2.png";

function MechanicProfile() {
  const [profile, setProfile] = useState(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  // 🔹 Fetch mechanic profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/user/profile`,
          {
            headers: { Authorization: token },
          }
        );

        setProfile(res.data);
      } catch {
        setMessage("Failed to load profile");
      }
    };

    fetchProfile();
  }, []);

  // 🔹 Update password only
  const handleUpdatePassword = async () => {
    if (!newPassword || !confirmPassword) {
      setMessage("Please fill both password fields");
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `${process.env.REACT_APP_API_URL}/api/user/profile/password`,
        { newPassword },
        { headers: { Authorization: token } }
      );

      setMessage("Password updated successfully");
      setNewPassword("");
      setConfirmPassword("");
    } catch {
      setMessage("Failed to update password");
    }
  };

  if (!profile) return null;

  return (
    <div className="mechanic-profile-page">
      <div className="mechanic-profile-card">

        {/* LOGO */}
        <div className="mechanic-profile-logo">
          <img src={logo} alt="SVMMS Logo" />
          <h3>SVMMS</h3>
        </div>

        <h2>My Profile</h2>
        <p>View your details and change password</p>

        <div className="mechanic-profile-form">

          <div className="form-row">
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" value={profile.name} disabled />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input type="email" value={profile.email} disabled />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="text"
                value={profile.phone || "—"}
                disabled
              />
            </div>

            <div className="form-group">
              <label>Role</label>
              <input type="text" value={profile.role} disabled />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>New Password</label>
              <input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
              />
            </div>
          </div>

          <div className="profile-actions">
            <button className="save-btn" onClick={handleUpdatePassword}>
              Update Password
            </button>
          </div>

          {message && (
            <p style={{ marginTop: "10px", color: "#2563EB" }}>
              {message}
            </p>
          )}

        </div>
      </div>
    </div>
  );
}

export default MechanicProfile;
