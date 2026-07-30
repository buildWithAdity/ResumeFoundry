import "./Dashboard.css";

function Dashboard({ user, onLogout, onCreateResume, onBackHome }) {
  return (
    <div className="dashboard-page">
      <header className="dashboard-navbar">
        <button className="dashboard-brand" onClick={onBackHome}>
          Resume<span>Foundry</span>
        </button>

        <div className="dashboard-user">
          <div className="dashboard-avatar">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <div className="dashboard-user-info">
            <strong>{user?.name || "User"}</strong>
            <span>{user?.email}</span>
          </div>

          <button className="dashboard-logout" onClick={onLogout}>
            Log out
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-heading">
          <div>
            <p>YOUR WORKSPACE</p>

            <h1>
              Welcome back,{" "}
              <span>{user?.name?.split(" ")[0] || "there"}.</span>
            </h1>

            <p className="dashboard-description">
              Create, edit, and manage your professional resumes from one
              beautiful workspace.
            </p>
          </div>

          <button
            className="dashboard-create-button"
            onClick={onCreateResume}
          >
            <span>+</span>
            Create Resume
          </button>
        </div>

        <section className="dashboard-stats">
          <div>
            <span>RESUMES</span>
            <strong>0</strong>
          </div>

          <div>
            <span>TEMPLATES</span>
            <strong>05</strong>
          </div>

          <div>
            <span>PLAN</span>
            <strong>FREE</strong>
          </div>
        </section>

        <section className="resume-empty-state">
          <div className="empty-paper">
            <div className="empty-paper-top">
              <div></div>
              <span>RF</span>
            </div>

            <div className="empty-paper-line wide"></div>
            <div className="empty-paper-line"></div>
            <div className="empty-paper-line short"></div>

            <div className="empty-paper-section"></div>

            <div className="empty-paper-line wide"></div>
            <div className="empty-paper-line"></div>
            <div className="empty-paper-line medium"></div>
          </div>

          <div className="empty-content">
            <p>YOUR FIRST RESUME</p>

            <h2>Your career starts here.</h2>

            <p>
              Choose a template, enter your information, and watch your resume
              come together in real time.
            </p>

            <button
              className="empty-create-button"
              onClick={onCreateResume}
            >
              Create my first resume →
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;