import { useState } from "react";
import "./Auth.css";

function Signup({ onSignup, onBack, onLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Please complete all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const existingUser = JSON.parse(
      localStorage.getItem("resumefoundry_user") || "null"
    );

    if (
      existingUser &&
      existingUser.email.toLowerCase() === email.trim().toLowerCase()
    ) {
      setError("An account with this email already exists.");
      return;
    }

    const newUser = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "resumefoundry_user",
      JSON.stringify(newUser)
    );

    localStorage.setItem("resumefoundry_logged_in", "true");

    onSignup(newUser);
  };

  return (
    <div className="auth-page">
      <div className="auth-background-orb auth-orb-one"></div>
      <div className="auth-background-orb auth-orb-two"></div>

      <button className="auth-back-button" onClick={onBack}>
        ← Back to ResumeFoundry
      </button>

      <div className="auth-layout signup-layout">
        <div className="auth-brand-panel">
          <div className="auth-brand">
            Resume<span>Foundry</span>
          </div>

          <p className="auth-eyebrow">BUILD YOUR CAREER SPACE</p>

          <h1>
            Start with
            <br />
            <span>your story.</span>
          </h1>

          <p className="auth-brand-description">
            Your resume should grow with you. Create an account and keep all
            your professional documents in one place.
          </p>

          <div className="auth-stat-grid">
            <div>
              <strong>05</strong>
              <span>Templates</span>
            </div>

            <div>
              <strong>01</strong>
              <span>Workspace</span>
            </div>

            <div>
              <strong>∞</strong>
              <span>Your career</span>
            </div>
          </div>
        </div>

        <div className="auth-card">
          <div className="auth-card-header">
            <p>CREATE YOUR SPACE</p>
            <h2>Sign up.</h2>
            <span>
              Build your first professional resume in minutes.
            </span>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-field">
              <label htmlFor="signup-name">Full name</label>

              <input
                id="signup-name"
                type="text"
                placeholder="Your full name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="signup-email">Email address</label>

              <input
                id="signup-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="signup-password">Password</label>

              <div className="password-wrapper">
                <input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="signup-confirm">Confirm password</label>

              <input
                id="signup-confirm"
                type="password"
                placeholder="Repeat your password"
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(event.target.value)
                }
                autoComplete="new-password"
              />
            </div>

            {error && <div className="auth-error">{error}</div>}

            <button type="submit" className="auth-submit">
              Create account
              <span>→</span>
            </button>
          </form>

          <div className="auth-divider">
            <span>OR</span>
          </div>

          <p className="auth-switch">
            Already have an account?
            <button type="button" onClick={onLogin}>
              Sign in
            </button>
          </p>

          <p className="auth-demo-note">
            By creating an account, you'll be able to manage your ResumeFoundry
            workspace.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;