import React, { useState } from "react";
import "./Login.css";

function Login({ onLogin, currentUser }) {
  const [role, setRole] = useState(currentUser.role || "patient");
  const [name, setName] = useState(currentUser.name || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!role) return;
    onLogin(role, name || role.toUpperCase());
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Sign in</h1>
        <p className="muted">Access the Online Medical System</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <label className="field">
            <span>Name</span>
            <input
              type="text"
              placeholder="Your name (optional)"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label className="field">
            <span>Role</span>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="admin">Admin</option>
              <option value="doctor">Doctor</option>
              <option value="patient">Patient</option>
              <option value="pharmacist">Pharmacist</option>
            </select>
          </label>

          <button type="submit" className="btn-primary full">
            Continue as {role.toUpperCase()}
          </button>
        </form>

        <div className="login-footer muted">
          Demo login — no password required. Choose a role to proceed.
        </div>
      </div>
    </div>
  );
}

export default Login;
