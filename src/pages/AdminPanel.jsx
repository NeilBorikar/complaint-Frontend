import { useEffect, useState } from "react";
import API from "../api/axios";

function AdminPanel() {
  const [complaints, setComplaints] = useState([]);

  const fetchAll = async () => {
    const res = await API.get("/complaints");
    setComplaints(res.data);
  };

  const updateStatus = async (id, status) => {
    await API.put(`/complaints/${id}`, { status });
    fetchAll();
  };

  useEffect(() => {
    fetchAll();
  }, []);

  return (
    <div>
      <h2>Admin Panel</h2>

      {complaints.map((c) => (
        <div key={c._id}>
          <p>{c.title} - {c.status}</p>

          <button onClick={() => updateStatus(c._id, "In Progress")}>
            In Progress
          </button>

          <button onClick={() => updateStatus(c._id, "Resolved")}>
            Resolve
          </button>
        </div>
      ))}
    </div>
  );
}

export default AdminPanel;