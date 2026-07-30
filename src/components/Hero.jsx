function Hero() {
  return (
    <section className="hero-section">

      <div className="hero-content">

        <p className="eyebrow">
          THE MODERN RESUME STUDIO
        </p>

        <h1>
          Your career deserves
          <span> a better first impression.</span>
        </h1>

        <p className="hero-description">
          Create elegant, professional resumes with beautifully
          crafted templates designed to make your experience stand out.
        </p>

        <div className="hero-actions">
          <button className="primary-button">
            Create My Resume
          </button>

          <button className="secondary-button">
            Explore Templates
          </button>
        </div>

        <div className="hero-note">
          No design experience required.
        </div>

      </div>


      <div className="hero-visual">

        <div className="floating-card">

          <div className="resume-paper">

            <div className="resume-top">
              <div>
                <h2>Adity Biswakarma</h2>
                <p>Software Developer</p>
              </div>

              <div className="resume-mark">
                RF
              </div>
            </div>

            <div className="paper-divider"></div>

            <div className="paper-section">
              <h4>PROFILE</h4>

              <div className="paper-line wide"></div>
              <div className="paper-line"></div>
              <div className="paper-line medium"></div>
            </div>

            <div className="paper-section">
              <h4>EXPERIENCE</h4>

              <div className="paper-line wide"></div>
              <div className="paper-line"></div>
              <div className="paper-line"></div>
            </div>

            <div className="paper-section">
              <h4>SKILLS</h4>

              <div className="paper-skills">
                <span>React</span>
                <span>JavaScript</span>
                <span>Python</span>
              </div>
            </div>

          </div>

        </div>

        <div className="gold-orb"></div>

      </div>

    </section>
  )
}

export default Hero