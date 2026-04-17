import React, { useState } from "react";

function Login({ onLogin }) {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const users = JSON.parse(localStorage.getItem("users")) || [
    { name: "Admin", email: "admin@gmail.com", password: "1234" },
  ];

  const handleLogin = () => {
    const user = users.find(
      (entry) =>
        entry.email.toLowerCase() === email.trim().toLowerCase() &&
        entry.password === password
    );
    if (user) {
      setError("");
      onLogin(user.name);
    } else {
      setError("Invalid credentials.");
    }
  };

  const handleRegister = () => {
    if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError("Please fill all fields.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    const userExists = users.some(
      (entry) => entry.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (userExists) {
      setError("Email already registered.");
      return;
    }

    const updatedUsers = [
      ...users,
      { name: name.trim(), email: email.trim(), password },
    ];
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    setError("");
    setIsRegisterMode(false);
    setName("");
    setConfirmPassword("");
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-watermark">Welcome to Inventory Management</div>

      <div className="card p-4 shadow auth-card login-glass-card">
        <h3 className="mb-1 fw-bold">{isRegisterMode ? "Create Account" : "User Login"}</h3>
        <p className="text-muted mb-3 auth-subtitle">
          {isRegisterMode
            ? "Create your account to access inventory."
            : "Welcome back! Sign in to continue."}
        </p>

        {isRegisterMode && (
          <input
            className="form-control mb-2 auth-input"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}

        <input
          className="form-control mb-2 auth-input"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="form-control mb-2 auth-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {isRegisterMode && (
          <input
            className="form-control mb-2 auth-input"
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        )}
        {error && <p className="text-danger small">{error}</p>}

        <button
          className={`btn ${isRegisterMode ? "btn-success" : "btn-primary"} w-100 auth-btn`}
          onClick={isRegisterMode ? handleRegister : handleLogin}
        >
          {isRegisterMode ? "Create Account" : "Login"}
        </button>

        <button
          className="btn btn-link mt-2"
          onClick={() => {
            setIsRegisterMode((prev) => !prev);
            setError("");
          }}
        >
          {isRegisterMode ? "Already registered? Login" : "New here? Register"}
        </button>
      </div>
    </div>
  );
}

export default Login;