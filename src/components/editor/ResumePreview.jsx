function ResumePreview({ resume, selectedTemplate = "apex" }) {
  const {
    personal = {},
    summary = "",
    experience = [],
    education = [],
    skills = [],
    projects = [],
  } = resume

  const template = selectedTemplate || "apex"

  const renderContact = () => (
    <div className="resume-contact">
      {personal.email && <span>{personal.email}</span>}
      {personal.phone && <span>{personal.phone}</span>}
      {personal.location && <span>{personal.location}</span>}
      {personal.website && <span>{personal.website}</span>}
    </div>
  )

  const renderExperience = () => {
    const validExperience = experience.filter(
      (item) =>
        item.company ||
        item.position ||
        item.description
    )

    if (!validExperience.length) return null

    return (
      <section className="resume-document-section">
        <h2>Experience</h2>

        {validExperience.map((item, index) => (
          <div className="resume-entry" key={index}>
            <div className="resume-entry-heading">
              <div>
                <h3>
                  {item.position || "Position"}
                </h3>

                <p>
                  {item.company || "Company"}
                </p>
              </div>

              {(item.startDate || item.endDate) && (
                <span>
                  {item.startDate}

                  {item.startDate && item.endDate && (
                    " — "
                  )}

                  {item.endDate}
                </span>
              )}
            </div>

            {item.description && (
              <p className="resume-entry-description">
                {item.description}
              </p>
            )}
          </div>
        ))}
      </section>
    )
  }

  const renderEducation = () => {
    const validEducation = education.filter(
      (item) =>
        item.institution ||
        item.degree
    )

    if (!validEducation.length) return null

    return (
      <section className="resume-document-section">
        <h2>Education</h2>

        {validEducation.map((item, index) => (
          <div className="resume-entry" key={index}>
            <div className="resume-entry-heading">
              <div>
                <h3>
                  {item.degree || "Degree"}
                </h3>

                <p>
                  {item.institution || "Institution"}
                </p>
              </div>

              {(item.startDate || item.endDate) && (
                <span>
                  {item.startDate}

                  {item.startDate && item.endDate && (
                    " — "
                  )}

                  {item.endDate}
                </span>
              )}
            </div>
          </div>
        ))}
      </section>
    )
  }

  const renderSkills = () => {
    if (!skills.length) return null

    return (
      <section className="resume-document-section">
        <h2>Skills</h2>

        <div className="resume-skills">
          {skills.map((skill, index) => (
            <span key={index}>
              {skill}
            </span>
          ))}
        </div>
      </section>
    )
  }

  const renderProjects = () => {
    const validProjects = projects.filter(
      (project) =>
        project.name ||
        project.description
    )

    if (!validProjects.length) return null

    return (
      <section className="resume-document-section">
        <h2>Projects</h2>

        {validProjects.map((project, index) => (
          <div className="resume-entry" key={index}>
            <div className="resume-entry-heading">
              <div>
                <h3>
                  {project.name || "Project"}
                </h3>

                {project.technologies && (
                  <p>
                    {project.technologies}
                  </p>
                )}
              </div>
            </div>

            {project.description && (
              <p className="resume-entry-description">
                {project.description}
              </p>
            )}
          </div>
        ))}
      </section>
    )
  }

  const renderProfile = () => {
    if (!summary) return null

    return (
      <section className="resume-document-section">
        <h2>Profile</h2>
        <p>{summary}</p>
      </section>
    )
  }

  /* =====================================================
     APEX
  ===================================================== */

  if (template === "apex") {
    return (
      <article className="resume-document resume-template-apex">
        <header className="resume-document-header">
          <div>
            <h1>
              {personal.name || "Your Name"}
            </h1>

            <p className="resume-title">
              {personal.title || "Professional Title"}
            </p>
          </div>

          {renderContact()}
        </header>

        {renderProfile()}
        {renderExperience()}
        {renderProjects()}
        {renderEducation()}
        {renderSkills()}
      </article>
    )
  }

  /* =====================================================
     CLARITY
  ===================================================== */

  if (template === "clarity") {
    return (
      <article className="resume-document resume-template-clarity">

        <header className="clarity-header">
          <h1>
            {personal.name || "Your Name"}
          </h1>

          <p className="resume-title">
            {personal.title || "Professional Title"}
          </p>

          {renderContact()}
        </header>

        {renderProfile()}
        {renderExperience()}
        {renderEducation()}
        {renderSkills()}
        {renderProjects()}
      </article>
    )
  }

  /* =====================================================
     EXECUTIVE
  ===================================================== */

  if (template === "executive") {
    return (
      <article className="resume-document resume-template-executive">

        <header className="executive-header">
          <div>
            <p className="executive-label">
              PROFESSIONAL RESUME
            </p>

            <h1>
              {personal.name || "Your Name"}
            </h1>

            <p className="resume-title">
              {personal.title || "Professional Title"}
            </p>
          </div>

          {renderContact()}
        </header>

        {renderProfile()}
        {renderExperience()}
        {renderEducation()}
        {renderProjects()}
        {renderSkills()}
      </article>
    )
  }

  /* =====================================================
     MONARCH
  ===================================================== */

  if (template === "monarch") {
    return (
      <article className="resume-document resume-template-monarch">

        <header className="monarch-header">

          <div className="monarch-name-block">
            <p className="monarch-overline">
              CURRICULUM VITAE
            </p>

            <h1>
              {personal.name || "Your Name"}
            </h1>

            <p className="resume-title">
              {personal.title || "Professional Title"}
            </p>
          </div>

          {renderContact()}

        </header>

        <div className="monarch-divider" />

        {renderProfile()}
        {renderExperience()}
        {renderProjects()}
        {renderEducation()}
        {renderSkills()}
      </article>
    )
  }

  /* =====================================================
     PRESTIGE
  ===================================================== */

  if (template === "prestige") {
    return (
      <article className="resume-document resume-template-prestige">

        <header className="prestige-header">

          <p className="prestige-label">
            EXECUTIVE PROFILE
          </p>

          <h1>
            {personal.name || "Your Name"}
          </h1>

          <p className="resume-title">
            {personal.title || "Professional Title"}
          </p>

          {renderContact()}

        </header>

        {renderProfile()}
        {renderExperience()}
        {renderEducation()}
        {renderProjects()}
        {renderSkills()}
      </article>
    )
  }

  /* =====================================================
     FALLBACK
  ===================================================== */

  return (
    <article className="resume-document resume-template-apex">

      <header className="resume-document-header">
        <div>
          <h1>
            {personal.name || "Your Name"}
          </h1>

          <p className="resume-title">
            {personal.title || "Professional Title"}
          </p>
        </div>

        {renderContact()}
      </header>

      {renderProfile()}
      {renderExperience()}
      {renderEducation()}
      {renderSkills()}
      {renderProjects()}

    </article>
  )
}

export default ResumePreview