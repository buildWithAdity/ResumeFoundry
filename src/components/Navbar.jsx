import "./Navbar.css";

function Navbar({
  onLogin,
  onSignup,
  onCreateResume,
}) {
  return (
    <header className="navbar">

      <div className="navbar-inner">

        <button
          className="brand"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
        >
          Resume<span>Foundry</span>
          <small>®</small>
        </button>

        <nav className="nav-links">

          <button
            onClick={() =>
              document
                .getElementById("templates")
                ?.scrollIntoView({
                  behavior: "smooth",
                })
            }
          >
            Templates
          </button>

          <button
            onClick={() =>
              document
                .getElementById("features")
                ?.scrollIntoView({
                  behavior: "smooth",
                })
            }
          >
            Features
          </button>

          <button
            onClick={() =>
              document
                .getElementById("feedback")
                ?.scrollIntoView({
                  behavior: "smooth",
                })
            }
          >
            Community
          </button>

        </nav>

        <div className="navbar-actions">

          <button
            className="login-button"
            onClick={onLogin}
          >
            Log in
          </button>

          <button
            className="signup-button"
            onClick={onSignup}
          >
            Sign up
          </button>

          <button
            className="nav-create-button"
            onClick={onCreateResume}
          >
            Create Resume
            <span>↗</span>
          </button>

        </div>

      </div>

    </header>
  );
}

export default Navbar;