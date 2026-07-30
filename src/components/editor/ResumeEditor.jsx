import { useEffect, useState } from 'react'
import ResumeForm from './ResumeForm'
import ResumePreview from './ResumePreview'
import './Editor.css'

const createEmptyExperience = () => ({
  company: '',
  position: '',
  startDate: '',
  endDate: '',
  description: '',
})

const createEmptyEducation = () => ({
  institution: '',
  degree: '',
  startDate: '',
  endDate: '',
})

const createEmptyProject = () => ({
  name: '',
  description: '',
  technologies: '',
})

const createEmptyCertification = () => ({
  name: '',
  issuer: '',
  date: '',
  credential: '',
})

const createEmptyAchievement = () => ({
  title: '',
  description: '',
})

const createEmptyLanguage = () => ({
  language: '',
  level: '',
})

const createEmptyCustomSection = () => ({
  title: '',
  content: '',
})

export const createInitialResume = (template = 'apex') => ({
  id: `resume-${Date.now()}`,
  title: 'Untitled Resume',

  template,

  personal: {
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    photo: '',
  },

  summary: '',

  experience: [createEmptyExperience()],

  education: [createEmptyEducation()],

  skills: [],

  projects: [createEmptyProject()],

  certifications: [createEmptyCertification()],

  achievements: [createEmptyAchievement()],

  languages: [createEmptyLanguage()],

  customSections: [],

  updatedAt: new Date().toISOString(),
})

function ResumeEditor({ selectedTemplate = 'apex' }) {
  const storageKey = 'resumefoundry-current-resume'

  const [resume, setResume] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey)

      if (saved) {
        const parsed = JSON.parse(saved)

        return {
          ...createInitialResume(selectedTemplate),
          ...parsed,
          template: parsed.template || selectedTemplate,
        }
      }
    } catch {
      console.log('Could not load current resume.')
    }

    return createInitialResume(selectedTemplate)
  })

  const [saveStatus, setSaveStatus] = useState('Saved')

  /*
   * -------------------------------------------------------
   * AUTO SAVE
   * -------------------------------------------------------
   */

  useEffect(() => {
    setSaveStatus('Saving...')

    const timer = setTimeout(() => {
      try {
        const updatedResume = {
          ...resume,
          updatedAt: new Date().toISOString(),
        }

        localStorage.setItem(
          storageKey,
          JSON.stringify(updatedResume),
        )

        setSaveStatus('Saved just now')
      } catch {
        setSaveStatus('Save failed')
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [resume])

  /*
   * -------------------------------------------------------
   * PERSONAL
   * -------------------------------------------------------
   */

  const updatePersonal = (field, value) => {
    setResume((previous) => ({
      ...previous,

      personal: {
        ...previous.personal,
        [field]: value,
      },
    }))
  }

  /*
   * -------------------------------------------------------
   * SUMMARY
   * -------------------------------------------------------
   */

  const updateSummary = (value) => {
    setResume((previous) => ({
      ...previous,
      summary: value,
    }))
  }

  /*
   * -------------------------------------------------------
   * EXPERIENCE
   * -------------------------------------------------------
   */

  const updateExperience = (index, field, value) => {
    setResume((previous) => {
      const experience = [...previous.experience]

      experience[index] = {
        ...experience[index],
        [field]: value,
      }

      return {
        ...previous,
        experience,
      }
    })
  }

  const addExperience = () => {
    setResume((previous) => ({
      ...previous,

      experience: [
        ...previous.experience,
        createEmptyExperience(),
      ],
    }))
  }

  const removeExperience = (index) => {
    setResume((previous) => ({
      ...previous,

      experience: previous.experience.filter(
        (_, itemIndex) => itemIndex !== index,
      ),
    }))
  }

  /*
   * -------------------------------------------------------
   * EDUCATION
   * -------------------------------------------------------
   */

  const updateEducation = (index, field, value) => {
    setResume((previous) => {
      const education = [...previous.education]

      education[index] = {
        ...education[index],
        [field]: value,
      }

      return {
        ...previous,
        education,
      }
    })
  }

  const addEducation = () => {
    setResume((previous) => ({
      ...previous,

      education: [
        ...previous.education,
        createEmptyEducation(),
      ],
    }))
  }

  const removeEducation = (index) => {
    setResume((previous) => ({
      ...previous,

      education: previous.education.filter(
        (_, itemIndex) => itemIndex !== index,
      ),
    }))
  }

  /*
   * -------------------------------------------------------
   * PROJECTS
   * -------------------------------------------------------
   */

  const updateProject = (index, field, value) => {
    setResume((previous) => {
      const projects = [...previous.projects]

      projects[index] = {
        ...projects[index],
        [field]: value,
      }

      return {
        ...previous,
        projects,
      }
    })
  }

  const addProject = () => {
    setResume((previous) => ({
      ...previous,

      projects: [
        ...previous.projects,
        createEmptyProject(),
      ],
    }))
  }

  const removeProject = (index) => {
    setResume((previous) => ({
      ...previous,

      projects: previous.projects.filter(
        (_, itemIndex) => itemIndex !== index,
      ),
    }))
  }

  /*
   * -------------------------------------------------------
   * SKILLS
   * -------------------------------------------------------
   */

  const updateSkills = (value) => {
    const skills = value
      .split(',')
      .map((skill) => skill.trim())
      .filter(Boolean)

    setResume((previous) => ({
      ...previous,
      skills,
    }))
  }

  /*
   * -------------------------------------------------------
   * CERTIFICATIONS
   * -------------------------------------------------------
   */

  const updateCertification = (index, field, value) => {
    setResume((previous) => {
      const certifications = [...previous.certifications]

      certifications[index] = {
        ...certifications[index],
        [field]: value,
      }

      return {
        ...previous,
        certifications,
      }
    })
  }

  const addCertification = () => {
    setResume((previous) => ({
      ...previous,

      certifications: [
        ...previous.certifications,
        createEmptyCertification(),
      ],
    }))
  }

  const removeCertification = (index) => {
    setResume((previous) => ({
      ...previous,

      certifications: previous.certifications.filter(
        (_, itemIndex) => itemIndex !== index,
      ),
    }))
  }

  /*
   * -------------------------------------------------------
   * ACHIEVEMENTS
   * -------------------------------------------------------
   */

  const updateAchievement = (index, field, value) => {
    setResume((previous) => {
      const achievements = [...previous.achievements]

      achievements[index] = {
        ...achievements[index],
        [field]: value,
      }

      return {
        ...previous,
        achievements,
      }
    })
  }

  const addAchievement = () => {
    setResume((previous) => ({
      ...previous,

      achievements: [
        ...previous.achievements,
        createEmptyAchievement(),
      ],
    }))
  }

  const removeAchievement = (index) => {
    setResume((previous) => ({
      ...previous,

      achievements: previous.achievements.filter(
        (_, itemIndex) => itemIndex !== index,
      ),
    }))
  }

  /*
   * -------------------------------------------------------
   * LANGUAGES
   * -------------------------------------------------------
   */

  const updateLanguage = (index, field, value) => {
    setResume((previous) => {
      const languages = [...previous.languages]

      languages[index] = {
        ...languages[index],
        [field]: value,
      }

      return {
        ...previous,
        languages,
      }
    })
  }

  const addLanguage = () => {
    setResume((previous) => ({
      ...previous,

      languages: [
        ...previous.languages,
        createEmptyLanguage(),
      ],
    }))
  }

  const removeLanguage = (index) => {
    setResume((previous) => ({
      ...previous,

      languages: previous.languages.filter(
        (_, itemIndex) => itemIndex !== index,
      ),
    }))
  }

  /*
   * -------------------------------------------------------
   * CUSTOM SECTIONS
   * -------------------------------------------------------
   */

  const updateCustomSection = (index, field, value) => {
    setResume((previous) => {
      const customSections = [...previous.customSections]

      customSections[index] = {
        ...customSections[index],
        [field]: value,
      }

      return {
        ...previous,
        customSections,
      }
    })
  }

  const addCustomSection = () => {
    setResume((previous) => ({
      ...previous,

      customSections: [
        ...previous.customSections,
        createEmptyCustomSection(),
      ],
    }))
  }

  const removeCustomSection = (index) => {
    setResume((previous) => ({
      ...previous,

      customSections: previous.customSections.filter(
        (_, itemIndex) => itemIndex !== index,
      ),
    }))
  }

  /*
   * -------------------------------------------------------
   * PHOTO
   * -------------------------------------------------------
   */

  const updatePhoto = (photo) => {
    setResume((previous) => ({
      ...previous,

      personal: {
        ...previous.personal,
        photo,
      },
    }))
  }

  /*
   * -------------------------------------------------------
   * RESUME TITLE
   * -------------------------------------------------------
   */

  const updateResumeTitle = (title) => {
    setResume((previous) => ({
      ...previous,
      title,
    }))
  }

  /*
   * -------------------------------------------------------
   * MANUAL SAVE
   * -------------------------------------------------------
   */

  const saveResume = () => {
    try {
      const savedResume = {
        ...resume,
        updatedAt: new Date().toISOString(),
      }

      localStorage.setItem(
        storageKey,
        JSON.stringify(savedResume),
      )

      setResume(savedResume)
      setSaveStatus('Saved just now')
    } catch {
      setSaveStatus('Save failed')
    }
  }

  /*
   * -------------------------------------------------------
   * NEW RESUME
   * -------------------------------------------------------
   */

  const createNewResume = () => {
    const confirmed = window.confirm(
      'Create a new resume? Your current resume will remain saved in this browser.',
    )

    if (!confirmed) {
      return
    }

    const newResume = createInitialResume(
      selectedTemplate,
    )

    localStorage.setItem(
      storageKey,
      JSON.stringify(newResume),
    )

    setResume(newResume)
    setSaveStatus('Saved just now')
  }

  /*
   * -------------------------------------------------------
   * RENDER
   * -------------------------------------------------------
   */

  return (
    <main className="editor-page">

      <header className="editor-header">

        <div>

          <p className="editor-eyebrow">
            RESUMEFONDRY WORKSPACE
          </p>

          <div className="editor-title-row">

            <div>
              <input
                className="resume-name-input"
                value={resume.title}
                onChange={(event) =>
                  updateResumeTitle(event.target.value)
                }
                aria-label="Resume title"
              />

              <h1>Build your resume.</h1>
            </div>

          </div>

          <p className="editor-subtitle">
            Build your resume on the left and watch the
            professional document update instantly on the
            right.
          </p>

        </div>

        <div className="editor-actions">

          <div className="autosave-status">
            <span className="autosave-dot"></span>
            {saveStatus}
          </div>

          <button
            type="button"
            className="editor-button secondary"
            onClick={createNewResume}
          >
            New
          </button>

          <button
            type="button"
            className="editor-button primary"
            onClick={saveResume}
          >
            Save Resume
          </button>

        </div>

      </header>

      <section className="editor-workspace">

        <div className="editor-panel">

          <ResumeForm
            resume={resume}

            updatePersonal={updatePersonal}
            updateSummary={updateSummary}

            updateExperience={updateExperience}
            addExperience={addExperience}
            removeExperience={removeExperience}

            updateEducation={updateEducation}
            addEducation={addEducation}
            removeEducation={removeEducation}

            updateProject={updateProject}
            addProject={addProject}
            removeProject={removeProject}

            updateSkills={updateSkills}

            updateCertification={updateCertification}
            addCertification={addCertification}
            removeCertification={removeCertification}

            updateAchievement={updateAchievement}
            addAchievement={addAchievement}
            removeAchievement={removeAchievement}

            updateLanguage={updateLanguage}
            addLanguage={addLanguage}
            removeLanguage={removeLanguage}

            updateCustomSection={updateCustomSection}
            addCustomSection={addCustomSection}
            removeCustomSection={removeCustomSection}

            updatePhoto={updatePhoto}
          />

        </div>

        <div className="preview-panel">

          <div className="preview-header">

            <div>
              <span>LIVE PREVIEW</span>

              <p>
                Your resume updates as you type.
              </p>
            </div>

            <span className="preview-template-name">
              {resume.template?.toUpperCase()}
            </span>

          </div>

          <div className="resume-preview-stage">

            <ResumePreview
              resume={resume}
            />

          </div>

        </div>

      </section>

    </main>
  )
}

export default ResumeEditor