// src/pages/AdminLogin.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AdminLogin = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const ADMIN_PASSWORD = "123456"; // Hardcoded password

    setTimeout(() => {
      if (password === ADMIN_PASSWORD) {
        const adminUser = { role: "admin" };          // ✅ Create admin user object
        login(adminUser);                              // ✅ Store in context
        localStorage.setItem("user", JSON.stringify(adminUser)); // ✅ Persist in localStorage
        navigate("/admin/bookings");                   // ✅ Redirect to bookings
      } else {
        alert("Invalid password.");
      }
      setLoading(false);
    }, 500); // simulate loading
  };

  return (
    <div className="container d-flex align-items-center justify-content-center vh-100">
      <div className="card p-4 shadow-lg" style={{ maxWidth: "400px", width: "100%" }}>
        <h3 className="text-center mb-4">🔒 Admin Login</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Enter Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-danger w-100" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
