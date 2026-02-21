import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);

      // decode role (quick hack)
      const payload = JSON.parse(atob(res.data.token.split(".")[1]));

      if (payload.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      alert("Login failed");
    }
  };

 return (
  <div className="container">
    <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
      Login
    </h2>

    <input
      type="email"
      placeholder="Enter Email"
      value={form.email}
      onChange={(e) => setForm({ ...form, email: e.target.value })}
    />

    <input
      type="password"
      placeholder="Enter Password"
      value={form.password}
      onChange={(e) => setForm({ ...form, password: e.target.value })}
    />

    <button onClick={handleLogin}>
      Login
    </button>
  </div>
);
}

export default Login;