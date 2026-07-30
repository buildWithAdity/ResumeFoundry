import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Templates from "./components/Templates";
import Feedback from "./components/Feedback";

import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";
import Dashboard from "./components/dashboard/Dashboard";

import ResumeEditor from "./components/editor/ResumeEditor";

import "./App.css";

function App() {
  /* =====================================================
     AUTHENTICATION
  ===================================================== */

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("resumefoundry_user") || "null"
      );
    } catch {
      return null;
    }
  });

  /* =====================================================
     PAGE / NAVIGATION
  ===================================================== */

  const [page, setPage] = useState(() => {
    const loggedIn =
      localStorage.getItem("resumefoundry_logged_in") === "true";

    return loggedIn ? "dashboard" : "home";
  });

  /* =====================================================
     SELECTED TEMPLATE
     
     IMPORTANT:
     These are the actual template IDs:
     
     apex
     clarity
     executive
     monarch
     prestige
  ===================================================== */

  const [selectedTemplate, setSelectedTemplate] = useState(() => {
    return (
      localStorage.getItem(
        "resumefoundry_selected_template"
      ) || "apex"
    );
  });

  /* =====================================================
     LOGIN
  ===================================================== */

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);

    localStorage.setItem(
      "resumefoundry_logged_in",
      "true"
    );

    localStorage.setItem(
      "resumefoundry_user",
      JSON.stringify(loggedInUser)
    );

    setPage("dashboard");
  };

  /* =====================================================
     SIGNUP
  ===================================================== */

  const handleSignup = (newUser) => {
    setUser(newUser);

    localStorage.setItem(
      "resumefoundry_logged_in",
      "true"
    );

    localStorage.setItem(
      "resumefoundry_user",
      JSON.stringify(newUser)
    );

    setPage("dashboard");
  };

  /* =====================================================
     LOGOUT
  ===================================================== */

  const handleLogout = () => {
    localStorage.removeItem(
      "resumefoundry_logged_in"
    );

    setUser(null);

    setPage("home");
  };

  /* =====================================================
     HOME
  ===================================================== */

  const goHome = () => {
    setPage("home");
  };

  /* =====================================================
     SELECT TEMPLATE
     
     User clicks:
     
     "Use Template"
     
     We save the template and immediately open
     the editor.
     
     No signup wall.
  ===================================================== */

  const handleUseTemplate = (templateId) => {
    const template = templateId || "apex";

    setSelectedTemplate(template);

    localStorage.setItem(
      "resumefoundry_selected_template",
      template
    );

    /*
      IMPORTANT

      We intentionally do NOT send the user
      to signup here.

      The user should be able to try the
      resume builder first.
    */

    setPage("editor");
  };

  /* =====================================================
     CREATE NEW RESUME
     
     "Create My Resume" starts with Apex.
  ===================================================== */

  const handleCreateResume = () => {
    const template = "apex";

    setSelectedTemplate(template);

    localStorage.setItem(
      "resumefoundry_selected_template",
      template
    );

    setPage("editor");
  };

  /* =====================================================
     OPEN EDITOR
  ===================================================== */

  const handleOpenEditor = () => {
    setPage("editor");
  };

  /* =====================================================
     CHANGE TEMPLATE FROM INSIDE APP
     
     Useful later for a template switcher.
  ===================================================== */

  const handleChangeTemplate = (templateId) => {
    const template = templateId || "apex";

    setSelectedTemplate(template);

    localStorage.setItem(
      "resumefoundry_selected_template",
      template
    );
  };

  /* =====================================================
     LOGIN PAGE
  ===================================================== */

  if (page === "login") {
    return (
      <Login
        onLogin={handleLogin}
        onBack={goHome}
        onSignup={() => setPage("signup")}
      />
    );
  }

  /* =====================================================
     SIGNUP PAGE
  ===================================================== */

  if (page === "signup") {
    return (
      <Signup
        onSignup={handleSignup}
        onBack={goHome}
        onLogin={() => setPage("login")}
      />
    );
  }

  /* =====================================================
     DASHBOARD
  ===================================================== */

  if (page === "dashboard") {
    return (
      <Dashboard
        user={user}
        onLogout={handleLogout}
        onCreateResume={handleCreateResume}
        onBackHome={goHome}
        onOpenEditor={handleOpenEditor}
      />
    );
  }

  /* =====================================================
     RESUME EDITOR
  ===================================================== */

  if (page === "editor") {
    return (
      <div className="editor-shell">

        {/* =============================================
            EDITOR TOP BAR
        ============================================= */}

        <div className="editor-topbar">

          <button
            type="button"
            className="editor-back-button"
            onClick={() => {
              if (user) {
                setPage("dashboard");
              } else {
                setPage("home");
              }
            }}
          >
            ← Back
          </button>

          {/* TEMPLATE INFORMATION */}

          <div className="editor-template-info">

            <span>
              EDITING TEMPLATE
            </span>

            <strong>
              {selectedTemplate.toUpperCase()}
            </strong>

          </div>

          {/* TEMPLATE SWITCHER */}

          <div className="editor-template-switcher">

            <button
              type="button"
              onClick={() =>
                handleChangeTemplate("apex")
              }
              className={
                selectedTemplate === "apex"
                  ? "active"
                  : ""
              }
            >
              Apex
            </button>

            <button
              type="button"
              onClick={() =>
                handleChangeTemplate("clarity")
              }
              className={
                selectedTemplate === "clarity"
                  ? "active"
                  : ""
              }
            >
              Clarity
            </button>

            <button
              type="button"
              onClick={() =>
                handleChangeTemplate("executive")
              }
              className={
                selectedTemplate === "executive"
                  ? "active"
                  : ""
              }
            >
              Executive
            </button>

            <button
              type="button"
              onClick={() =>
                handleChangeTemplate("monarch")
              }
              className={
                selectedTemplate === "monarch"
                  ? "active"
                  : ""
              }
            >
              Monarch
            </button>

            <button
              type="button"
              onClick={() =>
                handleChangeTemplate("prestige")
              }
              className={
                selectedTemplate === "prestige"
                  ? "active"
                  : ""
              }
            >
              Prestige
            </button>

          </div>

        </div>

        {/* =============================================
            RESUME EDITOR
        ============================================= */}

        <ResumeEditor
          selectedTemplate={selectedTemplate}
        />

      </div>
    );
  }

  /* =====================================================
     HOME PAGE
  ===================================================== */

  return (
    <>
      <Navbar
        onLogin={() => setPage("login")}
        onSignup={() => setPage("signup")}
      />

      <main>

        {/* =============================================
            HERO
        ============================================= */}

        <Hero
          onCreateResume={handleCreateResume}
          onExploreTemplates={() => {
            document
              .getElementById("templates")
              ?.scrollIntoView({
                behavior: "smooth",
              });
          }}
        />

        {/* =============================================
            TEMPLATES
        ============================================= */}

        <section id="templates">

          <Templates
            onUseTemplate={handleUseTemplate}
          />

        </section>

        {/* =============================================
            FEATURES
        ============================================= */}

        <Features />

        {/* =============================================
            FEEDBACK
        ============================================= */}

        <Feedback />

      </main>
    </>
  );
}

export default App;