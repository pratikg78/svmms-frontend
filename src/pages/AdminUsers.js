import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/AdminUsers.css";

function AdminUsers() {
  const [activeTab, setActiveTab] = useState("customers");
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  // 🔹 Fetch all users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/admin/users`,
          {
            headers: { Authorization: token },
          }
        );

        setUsers(res.data);
      } catch (err) {
        setError("Failed to load users");
      }
    };

    fetchUsers();
  }, []);

  // 🔹 Enable / Disable user
  const toggleUserStatus = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `${process.env.REACT_APP_API_URL}/api/admin/users/${id}/toggle`,
        {},
        { headers: { Authorization: token } }
      );

      setUsers(
        users.map((u) =>
          u._id === id ? { ...u, isActive: !u.isActive } : u
        )
      );
    } catch {
      alert("Failed to update user status");
    }
  };

  // 🔹 Filter users by role
  const filteredUsers = users.filter(
    (u) => u.role === (activeTab === "customers" ? "customer" : "mechanic")
  );

  return (
    <div className="admin-users-page">
      <div className="admin-users-card">

        <h2>Manage Users</h2>
        <p>View and control system users</p>

        {/* TABS */}
        <div className="user-tabs">
          <div
            className={`user-tab ${activeTab === "customers" ? "active" : ""}`}
            onClick={() => setActiveTab("customers")}
          >
            Customers
          </div>

          <div
            className={`user-tab ${activeTab === "mechanics" ? "active" : ""}`}
            onClick={() => setActiveTab("mechanics")}
          >
            Mechanics
          </div>
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {/* TABLE */}
        <table className="users-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  <span
                    className={`user-status ${
                      user.isActive ? "active-status" : "blocked-status"
                    }`}
                  >
                    {user.isActive ? "Active" : "Blocked"}
                  </span>
                </td>
                <td>
                  <button
                    className={`action-btn ${
                      user.isActive ? "disable-btn" : "enable-btn"
                    }`}
                    onClick={() => toggleUserStatus(user._id)}
                  >
                    {user.isActive ? "Disable" : "Enable"}
                  </button>
                </td>
              </tr>
            ))}

            {filteredUsers.length === 0 && (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default AdminUsers;
