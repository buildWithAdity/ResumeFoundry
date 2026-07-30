function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <p className="eyebrow">PROFESSIONAL RESUME BUILDER</p>

        <h2>
          Build a resume
          <span> that gets noticed.</span>
        </h2>

        <p className="hero-description">
          Create a professional, modern resume in minutes.
          Choose a template, add your information, and make
          your next career move with confidence.
        </p>

        <div className="hero-actions">
          <button className="primary-button">
            Create My Resume
          </button>

          <button className="secondary-button">
            Explore Templates
          </button>
        </div>
      </div>

      <div className="hero-preview">
        <div className="resume-paper">
          <div className="resume-header">
            <div>
              <h3>Adity Biswakarma</h3>
              <p>Software Developer</p>
            </div>
          </div>

          <div className="resume-line"></div>

          <div className="resume-section">
            <h4>PROFILE</h4>
            <div className="fake-line long"></div>
            <div className="fake-line"></div>
            <div className="fake-line medium"></div>
          </div>

          <div className="resume-section">
            <h4>SKILLS</h4>
            <div className="skill-row">
              <span>React</span>
              <span>JavaScript</span>
              <span>Python</span>
            </div>
          </div>

          <div className="resume-section">
            <h4>PROJECTS</h4>
            <div className="fake-line long"></div>
            <div className="fake-line"></div>
            <div className="fake-line medium"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero