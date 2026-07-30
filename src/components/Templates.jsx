import { useState } from 'react'
import './Templates.css'

const templates = [
  {
    id: 'apex',
    name: 'Apex',
    category: 'MODERN',
    description:
      'A confident modern layout designed for software engineers, developers and ambitious professionals.',
    access: 'free',
    accent: 'dark',
  },
  {
    id: 'clarity',
    name: 'Clarity',
    category: 'ATS FRIENDLY',
    description:
      'Clean typography, strong hierarchy and distraction-free formatting built for professional applications.',
    access: 'free',
    accent: 'minimal',
  },
  {
    id: 'executive',
    name: 'Executive',
    category: 'CORPORATE',
    description:
      'A refined business resume designed for management, finance, consulting and corporate roles.',
    access: 'free',
    accent: 'gold',
  },
  {
    id: 'monarch',
    name: 'Monarch',
    category: 'PREMIUM EDITORIAL',
    description:
      'An elegant editorial resume with sophisticated typography and premium visual hierarchy.',
    access: 'premium',
    accent: 'editorial',
  },
  {
    id: 'prestige',
    name: 'Prestige',
    category: 'PREMIUM EXECUTIVE',
    description:
      'A luxurious executive layout created for senior professionals and high-impact careers.',
    access: 'premium',
    accent: 'prestige',
  },
]

function Templates() {
  const [selectedTemplate, setSelectedTemplate] = useState(null)

  const [resumeData, setResumeData] = useState({
    name: '',
    role: '',
    email: '',
    location: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target

    setResumeData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleUseTemplate = (template) => {
    if (template.access === 'premium') {
      alert(
        `${template.name} is a ResumeFoundry Pro template. Payment will be connected here later.`
      )
      return
    }

    setSelectedTemplate(template)
  }

  const closeEditor = () => {
    setSelectedTemplate(null)
  }

  return (
    <>
      <section className="templates-section" id="templates">
        <div className="templates-heading">
          <p className="section-eyebrow">THE FOUNDRY COLLECTION</p>

          <h2>
            Choose your
            <span> signature.</span>
          </h2>

          <p>
            Start with a professionally designed foundation. Customize your
            content and make the resume completely yours.
          </p>
        </div>

        <div className="template-shelf">
          {templates.map((template, index) => (
            <article
              className={`template-card template-${template.accent} ${
                template.access === 'premium' ? 'is-premium' : ''
              }`}
              key={template.id}
            >
              <div className="template-preview">
                <div className="template-number">
                  0{index + 1}
                </div>

                {template.access === 'premium' && (
                  <div className="premium-badge">
                    PRO
                  </div>
                )}

                <TemplatePreview
                  template={template.id}
                  data={resumeData}
                />

                {template.access === 'premium' && (
                  <div className="template-lock">
                    <div className="lock-icon">✦</div>
                    <strong>Premium Template</strong>
                    <span>Unlock with ResumeFoundry Pro</span>
                  </div>
                )}
              </div>

              <div className="template-info">
                <div>
                  <span className="template-category">
                    {template.category}
                  </span>

                  <h3>{template.name}</h3>

                  <p>{template.description}</p>
                </div>

                <button
                  className={
                    template.access === 'premium'
                      ? 'template-button premium-button'
                      : 'template-button'
                  }
                  onClick={() => handleUseTemplate(template)}
                >
                  {template.access === 'premium'
                    ? 'Unlock Template'
                    : 'Use Template'}

                  <span>
                    {template.access === 'premium' ? '✦' : '→'}
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selectedTemplate && (
        <div className="editor-overlay">
          <div className="editor-modal">
            <button
              className="editor-close"
              onClick={closeEditor}
              aria-label="Close editor"
            >
              ×
            </button>

            <div className="editor-header">
              <div>
                <p className="section-eyebrow">RESUMEFORGE</p>

                <h2>
                  Customize {selectedTemplate.name}
                </h2>

                <p>
                  Add your information and watch your resume update
                  instantly.
                </p>
              </div>
            </div>

            <div className="editor-layout">
              <div className="editor-form">
                <label>
                  Full Name
                  <input
                    type="text"
                    name="name"
                    value={resumeData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                  />
                </label>

                <label>
                  Professional Title
                  <input
                    type="text"
                    name="role"
                    value={resumeData.role}
                    onChange={handleChange}
                    placeholder="Software Developer"
                  />
                </label>

                <label>
                  Email
                  <input
                    type="email"
                    name="email"
                    value={resumeData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                  />
                </label>

                <label>
                  Location
                  <input
                    type="text"
                    name="location"
                    value={resumeData.location}
                    onChange={handleChange}
                    placeholder="Gangtok, India"
                  />
                </label>

                <button className="continue-button">
                  Continue Building
                  <span>→</span>
                </button>
              </div>

              <div className="editor-preview">
                <TemplatePreview
                  template={selectedTemplate.id}
                  data={resumeData}
                  large
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}


/* =====================================================
   TEMPLATE PREVIEW SYSTEM
   ===================================================== */

function TemplatePreview({ template, data, large = false }) {
  const displayName = data.name || 'YOUR NAME'
  const displayRole = data.role || 'Professional Title'
  const displayEmail = data.email || 'you@email.com'
  const displayLocation = data.location || 'Your Location'

  return (
    <div
      className={`resume-preview resume-preview-${template} ${
        large ? 'resume-preview-large' : ''
      }`}
    >
      {template === 'apex' && (
        <>
          <div className="apex-sidebar">
            <div className="apex-monogram">
              {displayName.charAt(0)}
            </div>

            <div className="apex-contact">
              <span>{displayEmail}</span>
              <span>{displayLocation}</span>
            </div>
          </div>

          <div className="apex-main">
            <h4>{displayName}</h4>
            <p className="resume-role">{displayRole}</p>

            <ResumeSection title="PROFILE" />
            <ResumeLines count={3} />

            <ResumeSection title="EXPERIENCE" />
            <ResumeLines count={4} />

            <ResumeSection title="PROJECTS" />
            <ResumeLines count={3} />

            <ResumeSection title="SKILLS" />

            <div className="resume-tags">
              <span>React</span>
              <span>JavaScript</span>
              <span>Node.js</span>
            </div>
          </div>
        </>
      )}

      {template === 'clarity' && (
        <div className="clarity-layout">
          <header>
            <h4>{displayName}</h4>
            <p>{displayRole}</p>

            <div className="clarity-contact">
              <span>{displayEmail}</span>
              <span>{displayLocation}</span>
            </div>
          </header>

          <ResumeSection title="SUMMARY" />
          <ResumeLines count={3} />

          <ResumeSection title="EXPERIENCE" />
          <ResumeLines count={5} />

          <ResumeSection title="EDUCATION" />
          <ResumeLines count={3} />

          <ResumeSection title="SKILLS" />
          <div className="clarity-skills">
            <span>JavaScript</span>
            <span>React</span>
            <span>Git</span>
            <span>SQL</span>
          </div>
        </div>
      )}

      {template === 'executive' && (
        <div className="executive-layout">
          <div className="executive-header">
            <div>
              <h4>{displayName}</h4>
              <p>{displayRole}</p>
            </div>

            <div className="executive-mark">
              RF
            </div>
          </div>

          <div className="executive-contact">
            {displayEmail} · {displayLocation}
          </div>

          <div className="executive-rule" />

          <ResumeSection title="EXECUTIVE PROFILE" />
          <ResumeLines count={3} />

          <ResumeSection title="CAREER EXPERIENCE" />
          <ResumeLines count={5} />

          <ResumeSection title="CORE COMPETENCIES" />

          <div className="executive-skills">
            <span>Leadership</span>
            <span>Strategy</span>
            <span>Technology</span>
          </div>
        </div>
      )}

      {template === 'monarch' && (
        <div className="monarch-layout">
          <div className="monarch-header">
            <span className="monarch-label">
              CURRICULUM VITAE
            </span>

            <h4>{displayName}</h4>

            <p>{displayRole}</p>
          </div>

          <div className="monarch-grid">
            <aside>
              <small>CONTACT</small>
              <span>{displayEmail}</span>
              <span>{displayLocation}</span>

              <small>EXPERTISE</small>
              <span>Strategy</span>
              <span>Development</span>
              <span>Leadership</span>
            </aside>

            <main>
              <ResumeSection title="ABOUT" />
              <ResumeLines count={3} />

              <ResumeSection title="SELECTED EXPERIENCE" />
              <ResumeLines count={6} />

              <ResumeSection title="EDUCATION" />
              <ResumeLines count={3} />
            </main>
          </div>
        </div>
      )}

      {template === 'prestige' && (
        <div className="prestige-layout">
          <div className="prestige-top">
            <span>RESUMEFONDRY</span>
            <span>01</span>
          </div>

          <div className="prestige-title">
            <h4>{displayName}</h4>
            <p>{displayRole}</p>
          </div>

          <div className="prestige-gold-line" />

          <div className="prestige-grid">
            <div>
              <ResumeSection title="PROFILE" />
              <ResumeLines count={4} />
            </div>

            <div>
              <ResumeSection title="EXPERIENCE" />
              <ResumeLines count={5} />
            </div>
          </div>

          <div className="prestige-footer">
            <span>{displayEmail}</span>
            <span>{displayLocation}</span>
          </div>
        </div>
      )}
    </div>
  )
}


/* =====================================================
   REUSABLE MINI COMPONENTS
   ===================================================== */

function ResumeSection({ title }) {
  return (
    <div className="resume-section-title">
      {title}
    </div>
  )
}

function ResumeLines({ count = 3 }) {
  return (
    <div className="resume-lines">
      {Array.from({ length: count }).map((_, index) => (
        <span
          key={index}
          className={
            index === count - 1
              ? 'resume-line short'
              : 'resume-line'
          }
        />
      ))}
    </div>
  )
}

export default Templates