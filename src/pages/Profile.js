import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Profile.css";
import logo from "../assets/logo2.png";

function Profile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/customer/profile`,
          {
            headers: { Authorization: token },
          }
        );

        setProfile({
          name: res.data.name,
          email: res.data.email,
          phone: res.data.phone || "Not Provided",
          address: res.data.address || "Not Provided",
        });
      } catch (error) {
        setMessage("Failed to load profile");
      }
    };

    fetchProfile();
  }, []);

  const handlePasswordUpdate = async () => {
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
      `${process.env.REACT_APP_API_URL}/api/auth/change-password`,
      { newPassword },
      { headers: { Authorization: token } }
    );

    setMessage("Password updated successfully");
    setNewPassword("");
    setConfirmPassword("");
  } catch (error) {
    setMessage("Failed to update password");
  }
};


  return (
    <div className="profile-page">
      <div className="profile-card">

        {/* LOGO */}
        <div className="profile-logo">
          <img src={logo} alt="SVMMS Logo" />
          <h3>SVMMS</h3>
        </div>

        <h2>My Profile</h2>
        <p>Manage your personal information</p>

        <div className="profile-form">

          {/* ROW 1 */}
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

          {/* ROW 2 */}
          <div className="form-row">
            <div className="form-group">
              <label>Phone Number</label>
              <input type="text" value={profile.phone} disabled />
            </div>

            <div className="form-group">
              <label>Address</label>
              <input type="text" value={profile.address} disabled />
            </div>
          </div>

          {/* PASSWORD ROW */}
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
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>

          {message && (
            <p style={{ color: "#2563EB", marginTop: "10px" }}>
              {message}
            </p>
          )}

          {/* ACTIONS */}
          <div className="profile-actions">
            <button className="save-btn" onClick={handlePasswordUpdate}>
              Update Password
            </button>

            <button className="cancel-btn">Cancel</button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Profile;
