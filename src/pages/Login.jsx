import { useEffect, useState } from "react";
import "./Login.css";
import {
  initializeDemoUsers,
  loginUser,
} from "../utils/dutyStorage";

function Login() {
  const [error, setError] = useState("");

  useEffect(() => {
    initializeDemoUsers();
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.target);
    const email = formData.get("email");
    const password = formData.get("password");

    const result = loginUser(email, password);

    if (!result.success) {
      setError(result.message);
      return;
    }

    window.location.href = "/home";
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Welcome Back</h1>

        <p className="login-description">
          Log in to your Salmandyar account
        </p>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              required
            />
          </div>

          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="login-submit">
            Log In
          </button>
        </form>

        <p className="signup-text">
          Don't have an account? <a href="/signup">Sign Up</a>
        </p>

        <a href="/forgot-password" className="forgot-link">
          Forgot Password?
        </a>

        <p>
          <a href="/" className="back-link">
            Back to Home
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;