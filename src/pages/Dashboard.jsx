import { useEffect, useState } from "react";
import API from "../api/axios";

function Dashboard() {
  const [complaints, setComplaints] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });

  const fetchComplaints = async () => {
    const res = await API.get("/complaints/my");
    setComplaints(res.data);
  };

  const submitComplaint = async () => {
    await API.post("/complaints", form);
    fetchComplaints();
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  return (
    <div className="dashboard">
    <h2>User Dashboard</h2>

      <input placeholder="Title" onChange={(e) => setForm({ ...form, title: e.target.value })} />
      <input placeholder="Description" onChange={(e) => setForm({ ...form, description: e.target.value })} />
      <button onClick={submitComplaint}>Submit</button>

      <h3>My Complaints</h3>
      {complaints.map((c) => (
        <div className="card" key={c._id}>
          <p>{c.title} - {c.status}</p>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;