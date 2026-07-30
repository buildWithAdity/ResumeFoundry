import { useState } from "react";
import "./Auth.css";

function Login({ onLogin, onBack, onSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    const savedUser = JSON.parse(
      localStorage.getItem("resumefoundry_user") || "null"
    );

    if (!savedUser) {
      setError("No account found. Please create an account first.");
      return;
    }

    if (
      savedUser.email.toLowerCase() !== email.trim().toLowerCase() ||
      savedUser.password !== password
    ) {
      setError("Incorrect email or password.");
      return;
    }

    localStorage.setItem("resumefoundry_logged_in", "true");

    onLogin(savedUser);
  };

  return (
    <div className="auth-page">
      <div className="auth-background-orb auth-orb-one"></div>
      <div className="auth-background-orb auth-orb-two"></div>

      <button className="auth-back-button" onClick={onBack}>
        ← Back to ResumeFoundry
      </button>

      <div className="auth-layout">
        <div className="auth-brand-panel">
          <div className="auth-brand">
            Resume<span>Foundry</span>
          </div>

          <p className="auth-eyebrow">THE MODERN RESUME STUDIO</p>

          <h1>
            Your career.
            <br />
            <span>Your story.</span>
          </h1>

          <p className="auth-brand-description">
            Create polished resumes, keep your career documents organized,
            and present your experience with confidence.
          </p>

          <div className="auth-feature-list">
            <div>
              <span>01</span>
              <p>Build professional resumes</p>
            </div>

            <div>
              <span>02</span>
              <p>Save your career documents</p>
            </div>

            <div>
              <span>03</span>
              <p>Export and share anywhere</p>
            </div>
          </div>
        </div>

        <div className="auth-card">
          <div className="auth-card-header">
            <p>WELCOME BACK</p>
            <h2>Sign in.</h2>
            <span>
              Continue building the career you've been working toward.
            </span>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-field">
              <label htmlFor="login-email">Email address</label>

              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
              />
            </div>

            <div className="auth-field">
              <div className="auth-label-row">
                <label htmlFor="login-password">Password</label>
                <button
                  type="button"
                  className="forgot-button"
                  onClick={() =>
                    setError(
                      "Password recovery will be connected when we add the real authentication backend."
                    )
                  }
                >
                  Forgot?
                </button>
              </div>

              <div className="password-wrapper">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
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

            {error && <div className="auth-error">{error}</div>}

            <button type="submit" className="auth-submit">
              Sign in
              <span>→</span>
            </button>
          </form>

          <div className="auth-divider">
            <span>OR</span>
          </div>

          <p className="auth-switch">
            Don't have an account?
            <button type="button" onClick={onSignup}>
              Create one
            </button>
          </p>

          <p className="auth-demo-note">
            V1 authentication is stored locally. A secure backend will be
            connected in the next authentication milestone.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;