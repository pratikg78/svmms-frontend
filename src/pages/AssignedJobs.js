import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/AssignedJobs.css";
import logo from "../assets/logo2.png";

function AssignedJobs() {
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState("");

  // Fetch jobs assigned to logged-in mechanic
  useEffect(() => {
    const fetchAssignedJobs = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
         `${process.env.REACT_APP_API_URL}/api/mechanic/jobs`,
          {
            headers: { Authorization: token },
          }
        );

        setJobs(res.data);
      } catch (err) {
        setError("Failed to load assigned jobs");
      }
    };

    fetchAssignedJobs();
  }, []);

  return (
    <div className="assigned-jobs-page">
      <div className="assigned-jobs-card">

        {/* LOGO */}
        <div className="assigned-jobs-logo">
          <img src={logo} alt="SVMMS Logo" />
          <h3>SVMMS</h3>
        </div>

        <h2>Assigned Jobs</h2>
        <p>Jobs assigned to you by Admin</p>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <table className="assigned-jobs-table">
          <thead>
            <tr>
              <th>Job ID</th>
              <th>Customer</th>
              <th>Vehicle</th>
              <th>Service Type</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {jobs.length === 0 && (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>
                  No assigned jobs
                </td>
              </tr>
            )}

            {jobs.map((job) => (
              <tr key={job._id}>
                <td>JB-{job._id.slice(-3)}</td>
                <td>{job.customer?.name}</td>
                <td>{job.vehicle?.vehicleName}</td>
                <td>{job.serviceType}</td>
                <td>
                  <span
                    className={`job-status ${job.status
                      .replace(" ", "")
                      .toLowerCase()}`}
                  >
                    {job.status}
                  </span>
                </td>
                <td>
                  {job.status !== "Completed" ? (
                    <button
                      className="open-btn"
                      onClick={() =>
                        window.location.href = `/mechanic/job-card/${job._id}`
                      }
                    >
                      Open Job Card
                    </button>
                  ) : (
                    "—"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default AssignedJobs;
