import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/JobCard.css";
import logo from "../assets/logo2.png";

function JobCard() {
  const { id } = useParams(); // serviceId
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [tasks, setTasks] = useState("");
  const [laborCost, setLaborCost] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // 🔹 Fetch job card
  useEffect(() => {
    const fetchJobCard = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
         `${process.env.REACT_APP_API_URL}/api/jobcard/${id}`,
          {
            headers: { Authorization: token },
          }
        );

        setJob(res.data);
        setTasks(res.data.tasksPerformed || "");
        setLaborCost(res.data.laborCost || "");
      } catch (err) {
        setError("Failed to load job card");
      }
    };

    fetchJobCard();
  }, [id]);

  // 🔹 Save job card (tasks + labor cost)
  const saveJobCard = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
       `${process.env.REACT_APP_API_URL}/api/jobcard/${id}`,
        {
          tasksPerformed: tasks,
          laborCost: Number(laborCost),
          status: job.status,
        },
        {
          headers: { Authorization: token },
        }
      );

      setSuccess("Job card saved successfully");
      setError("");
    } catch {
      setError("Failed to save job card");
    }
  };

  // 🔹 Mark job as completed
  const markCompleted = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
       `${process.env.REACT_APP_API_URL}/api/jobcard/${id}`,
        {
          tasksPerformed: tasks,
          laborCost: Number(laborCost),
          status: "Completed",
        },
        {
          headers: { Authorization: token },
        }
      );

      setSuccess("Job marked as completed");
      setJob({ ...job, status: "Completed" });
    } catch {
      setError("Failed to update job status");
    }
  };

  if (!job) return null;

  return (
    <div className="jobcard-page">
      <div className="jobcard-card">

        {/* LOGO */}
        <div className="jobcard-logo">
          <img src={logo} alt="SVMMS Logo" />
          <h3>SVMMS</h3>
        </div>

        <h2>Job Card</h2>
        <p>Service execution and task management</p>

        {error && <p className="error-text">{error}</p>}
        {success && <p className="success-text">{success}</p>}

        {/* CUSTOMER & VEHICLE */}
        <div className="grid">
          <div className="form-group">
            <label>Service ID</label>
            <input value={job.service?._id || ""} disabled />
          </div>

          <div className="form-group">
            <label>Assigned Mechanic</label>
            <input value={job.mechanic?.name || "Assigned by Admin"} disabled />
          </div>
        </div>

        {/* TASKS */}
        <div className="form-group">
          <label>Service Tasks Performed</label>
          <textarea
            placeholder="Enter service tasks performed"
            value={tasks}
            onChange={(e) => setTasks(e.target.value)}
          />
        </div>

        {/* LABOR COST */}
        <div className="form-group">
          <label>Labor Cost (₹)</label>
          <input
            type="number"
            placeholder="Enter labor cost"
            value={laborCost}
            onChange={(e) => setLaborCost(e.target.value)}
          />
        </div>

        {/* PARTS (DISPLAY ONLY – AS PER RULE) */}
        <h4 style={{ marginTop: "25px", marginBottom: "10px" }}>
          Spare Parts Used (Approved by Admin)
        </h4>

        <table className="job-table">
          <thead>
            <tr>
              <th>Part Name</th>
              <th>Quantity</th>
              <th>Cost (₹)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>—</td>
              <td>—</td>
              <td>—</td>
            </tr>
          </tbody>
        </table>

        {/* ACTIONS */}
        <div className="jobcard-actions">
          <button className="save-btn" onClick={saveJobCard}>
            Save Job Card
          </button>

          {job.status !== "Completed" && (
            <button className="complete-btn" onClick={markCompleted}>
              Mark as Completed
            </button>
          )}
        </div>

      </div>
    </div>
  );
}

export default JobCard;
