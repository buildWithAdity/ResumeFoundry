function ResumeForm({
  resume,

  updatePersonal,
  updateSummary,

  updateExperience,
  addExperience,
  removeExperience,

  updateEducation,
  addEducation,
  removeEducation,

  updateProject,
  addProject,
  removeProject,

  updateSkills,

  updateCertification,
  addCertification,
  removeCertification,

  updateAchievement,
  addAchievement,
  removeAchievement,

  updateLanguage,
  addLanguage,
  removeLanguage,

  updateCustomSection,
  addCustomSection,
  removeCustomSection,

  updatePhoto,
}) {
  /*
   * -------------------------------------------------------
   * PHOTO UPLOAD
   * -------------------------------------------------------
   */

  const handlePhotoUpload = (event) => {
    const file = event.target.files?.[0]

    if (!file) {
      return
    }

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file.')
      return
    }

    /*
     * Keep the image reasonably small because the current
     * frontend saves the resume inside localStorage.
     */

    if (file.size > 2 * 1024 * 1024) {
      alert('Please choose an image smaller than 2MB.')
      return
    }

    const reader = new FileReader()

    reader.onload = () => {
      updatePhoto(reader.result)
    }

    reader.readAsDataURL(file)
  }

  /*
   * -------------------------------------------------------
   * RENDER
   * -------------------------------------------------------
   */

  return (
    <div className="resume-form">

      {/* =================================================
          01 PERSONAL INFORMATION
      ================================================= */}

      <section className="form-section">

        <div className="form-section-heading">

          <span>01</span>

          <div>
            <h2>Personal information</h2>

            <p>
              Introduce yourself to the recruiter.
            </p>
          </div>

        </div>

        {/* PHOTO */}

        <div className="photo-upload-area">

          <div className="photo-preview">

            {resume.personal.photo ? (
              <img
                src={resume.personal.photo}
                alt="Resume profile"
              />
            ) : (
              <span>
                NO PHOTO
              </span>
            )}

          </div>

          <div>

            <label
              htmlFor="resume-photo"
              className="upload-button"
            >
              {resume.personal.photo
                ? 'Change photo'
                : 'Add photo'}
            </label>

            <input
              id="resume-photo"
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              hidden
            />

            <p>
              JPG or PNG · Maximum 2MB
            </p>

            {resume.personal.photo && (
              <button
                type="button"
                className="remove-photo"
                onClick={() => updatePhoto('')}
              >
                Remove photo
              </button>
            )}

          </div>

        </div>

        <div className="form-grid">

          <div className="form-field">

            <label htmlFor="full-name">
              Full name
            </label>

            <input
              id="full-name"
              type="text"
              placeholder="Jane Doe"
              value={resume.personal.name}
              onChange={(event) =>
                updatePersonal(
                  'name',
                  event.target.value,
                )
              }
            />

          </div>

          <div className="form-field">

            <label htmlFor="professional-title">
              Professional title
            </label>

            <input
              id="professional-title"
              type="text"
              placeholder="Software Engineer"
              value={resume.personal.title}
              onChange={(event) =>
                updatePersonal(
                  'title',
                  event.target.value,
                )
              }
            />

          </div>

          <div className="form-field">

            <label htmlFor="email">
              Email
            </label>

            <input
              id="email"
              type="email"
              placeholder="jane@example.com"
              value={resume.personal.email}
              onChange={(event) =>
                updatePersonal(
                  'email',
                  event.target.value,
                )
              }
            />

          </div>

          <div className="form-field">

            <label htmlFor="phone">
              Phone
            </label>

            <input
              id="phone"
              type="tel"
              placeholder="+91 98765 43210"
              value={resume.personal.phone}
              onChange={(event) =>
                updatePersonal(
                  'phone',
                  event.target.value,
                )
              }
            />

          </div>

          <div className="form-field">

            <label htmlFor="location">
              Location
            </label>

            <input
              id="location"
              type="text"
              placeholder="Gangtok, Sikkim"
              value={resume.personal.location}
              onChange={(event) =>
                updatePersonal(
                  'location',
                  event.target.value,
                )
              }
            />

          </div>

          <div className="form-field">

            <label htmlFor="website">
              Portfolio / Website
            </label>

            <input
              id="website"
              type="text"
              placeholder="yourportfolio.com"
              value={resume.personal.website}
              onChange={(event) =>
                updatePersonal(
                  'website',
                  event.target.value,
                )
              }
            />

          </div>

        </div>

      </section>


      {/* =================================================
          02 PROFESSIONAL SUMMARY
      ================================================= */}

      <section className="form-section">

        <div className="form-section-heading">

          <span>02</span>

          <div>
            <h2>Professional summary</h2>

            <p>
              Give recruiters a quick introduction.
            </p>
          </div>

        </div>

        <div className="form-field full">

          <label htmlFor="summary">
            Summary
          </label>

          <textarea
            id="summary"
            rows="6"
            placeholder="Write a concise professional summary..."
            value={resume.summary}
            onChange={(event) =>
              updateSummary(event.target.value)
            }
          />

        </div>

      </section>


      {/* =================================================
          03 EXPERIENCE
      ================================================= */}

      <section className="form-section">

        <div className="form-section-heading">

          <span>03</span>

          <div>
            <h2>Experience</h2>

            <p>
              Showcase your professional experience.
            </p>
          </div>

        </div>

        {resume.experience.map(
          (experience, index) => (
            <div
              className="repeatable-card"
              key={index}
            >

              <div className="repeatable-card-header">

                <strong>
                  Experience {index + 1}
                </strong>

                {resume.experience.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      removeExperience(index)
                    }
                  >
                    Remove
                  </button>
                )}

              </div>

              <div className="form-grid">

                <div className="form-field">

                  <label>
                    Company
                  </label>

                  <input
                    type="text"
                    placeholder="Company name"
                    value={experience.company}
                    onChange={(event) =>
                      updateExperience(
                        index,
                        'company',
                        event.target.value,
                      )
                    }
                  />

                </div>

                <div className="form-field">

                  <label>
                    Position
                  </label>

                  <input
                    type="text"
                    placeholder="Software Engineer"
                    value={experience.position}
                    onChange={(event) =>
                      updateExperience(
                        index,
                        'position',
                        event.target.value,
                      )
                    }
                  />

                </div>

                <div className="form-field">

                  <label>
                    Start date
                  </label>

                  <input
                    type="text"
                    placeholder="Jan 2025"
                    value={experience.startDate}
                    onChange={(event) =>
                      updateExperience(
                        index,
                        'startDate',
                        event.target.value,
                      )
                    }
                  />

                </div>

                <div className="form-field">

                  <label>
                    End date
                  </label>

                  <input
                    type="text"
                    placeholder="Present"
                    value={experience.endDate}
                    onChange={(event) =>
                      updateExperience(
                        index,
                        'endDate',
                        event.target.value,
                      )
                    }
                  />

                </div>

              </div>

              <div className="form-field full">

                <label>
                  Description
                </label>

                <textarea
                  rows="5"
                  placeholder="Describe your responsibilities and achievements..."
                  value={experience.description}
                  onChange={(event) =>
                    updateExperience(
                      index,
                      'description',
                      event.target.value,
                    )
                  }
                />

              </div>

            </div>
          ),
        )}

        <button
          type="button"
          className="add-section-button"
          onClick={addExperience}
        >
          + Add experience
        </button>

      </section>


      {/* =================================================
          04 EDUCATION
      ================================================= */}

      <section className="form-section">

        <div className="form-section-heading">

          <span>04</span>

          <div>
            <h2>Education</h2>

            <p>
              Add your academic background.
            </p>
          </div>

        </div>

        {resume.education.map(
          (education, index) => (
            <div
              className="repeatable-card"
              key={index}
            >

              <div className="repeatable-card-header">

                <strong>
                  Education {index + 1}
                </strong>

                {resume.education.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      removeEducation(index)
                    }
                  >
                    Remove
                  </button>
                )}

              </div>

              <div className="form-grid">

                <div className="form-field">

                  <label>
                    Institution
                  </label>

                  <input
                    type="text"
                    placeholder="University name"
                    value={education.institution}
                    onChange={(event) =>
                      updateEducation(
                        index,
                        'institution',
                        event.target.value,
                      )
                    }
                  />

                </div>

                <div className="form-field">

                  <label>
                    Degree
                  </label>

                  <input
                    type="text"
                    placeholder="BCA"
                    value={education.degree}
                    onChange={(event) =>
                      updateEducation(
                        index,
                        'degree',
                        event.target.value,
                      )
                    }
                  />

                </div>

                <div className="form-field">

                  <label>
                    Start date
                  </label>

                  <input
                    type="text"
                    placeholder="2024"
                    value={education.startDate}
                    onChange={(event) =>
                      updateEducation(
                        index,
                        'startDate',
                        event.target.value,
                      )
                    }
                  />

                </div>

                <div className="form-field">

                  <label>
                    End date
                  </label>

                  <input
                    type="text"
                    placeholder="2027"
                    value={education.endDate}
                    onChange={(event) =>
                      updateEducation(
                        index,
                        'endDate',
                        event.target.value,
                      )
                    }
                  />

                </div>

              </div>

            </div>
          ),
        )}

        <button
          type="button"
          className="add-section-button"
          onClick={addEducation}
        >
          + Add education
        </button>

      </section>


      {/* =================================================
          05 SKILLS
      ================================================= */}

      <section className="form-section">

        <div className="form-section-heading">

          <span>05</span>

          <div>
            <h2>Skills</h2>

            <p>
              Separate your skills with commas.
            </p>
          </div>

        </div>

        <div className="form-field full">

          <label htmlFor="skills">
            Skills
          </label>

          <input
            id="skills"
            type="text"
            placeholder="React, JavaScript, Node.js, MongoDB"
            value={resume.skills.join(', ')}
            onChange={(event) =>
              updateSkills(event.target.value)
            }
          />

        </div>

      </section>


      {/* =================================================
          06 PROJECTS
      ================================================= */}

      <section className="form-section">

        <div className="form-section-heading">

          <span>06</span>

          <div>
            <h2>Projects</h2>

            <p>
              Show recruiters what you can build.
            </p>
          </div>

        </div>

        {resume.projects.map(
          (project, index) => (
            <div
              className="repeatable-card"
              key={index}
            >

              <div className="repeatable-card-header">

                <strong>
                  Project {index + 1}
                </strong>

                {resume.projects.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      removeProject(index)
                    }
                  >
                    Remove
                  </button>
                )}

              </div>

              <div className="form-field full">

                <label>
                  Project name
                </label>

                <input
                  type="text"
                  placeholder="StudyFlow AI"
                  value={project.name}
                  onChange={(event) =>
                    updateProject(
                      index,
                      'name',
                      event.target.value,
                    )
                  }
                />

              </div>

              <div className="form-field full">

                <label>
                  Technologies
                </label>

                <input
                  type="text"
                  placeholder="React Native, Expo, Node.js"
                  value={project.technologies}
                  onChange={(event) =>
                    updateProject(
                      index,
                      'technologies',
                      event.target.value,
                    )
                  }
                />

              </div>

              <div className="form-field full">

                <label>
                  Description
                </label>

                <textarea
                  rows="4"
                  placeholder="Explain what you built and what problem it solves..."
                  value={project.description}
                  onChange={(event) =>
                    updateProject(
                      index,
                      'description',
                      event.target.value,
                    )
                  }
                />

              </div>

            </div>
          ),
        )}

        <button
          type="button"
          className="add-section-button"
          onClick={addProject}
        >
          + Add project
        </button>

      </section>


      {/* =================================================
          07 CERTIFICATIONS
      ================================================= */}

      <section className="form-section">

        <div className="form-section-heading">

          <span>07</span>

          <div>
            <h2>Certifications</h2>

            <p>
              Add certificates and professional credentials.
            </p>
          </div>

        </div>

        {resume.certifications.map(
          (certificate, index) => (
            <div
              className="repeatable-card"
              key={index}
            >

              <div className="repeatable-card-header">

                <strong>
                  Certification {index + 1}
                </strong>

                <button
                  type="button"
                  onClick={() =>
                    removeCertification(index)
                  }
                >
                  Remove
                </button>

              </div>

              <div className="form-grid">

                <div className="form-field">

                  <label>
                    Certificate name
                  </label>

                  <input
                    type="text"
                    placeholder="AWS Cloud Practitioner"
                    value={certificate.name}
                    onChange={(event) =>
                      updateCertification(
                        index,
                        'name',
                        event.target.value,
                      )
                    }
                  />

                </div>

                <div className="form-field">

                  <label>
                    Issuing organization
                  </label>

                  <input
                    type="text"
                    placeholder="Amazon Web Services"
                    value={certificate.issuer}
                    onChange={(event) =>
                      updateCertification(
                        index,
                        'issuer',
                        event.target.value,
                      )
                    }
                  />

                </div>

                <div className="form-field">

                  <label>
                    Date
                  </label>

                  <input
                    type="text"
                    placeholder="May 2026"
                    value={certificate.date}
                    onChange={(event) =>
                      updateCertification(
                        index,
                        'date',
                        event.target.value,
                      )
                    }
                  />

                </div>

                <div className="form-field">

                  <label>
                    Credential ID / URL
                  </label>

                  <input
                    type="text"
                    placeholder="Credential ID or verification link"
                    value={certificate.credential}
                    onChange={(event) =>
                      updateCertification(
                        index,
                        'credential',
                        event.target.value,
                      )
                    }
                  />

                </div>

              </div>

            </div>
          ),
        )}

        <button
          type="button"
          className="add-section-button"
          onClick={addCertification}
        >
          + Add certification
        </button>

      </section>


      {/* =================================================
          08 ACHIEVEMENTS
      ================================================= */}

      <section className="form-section">

        <div className="form-section-heading">

          <span>08</span>

          <div>
            <h2>Achievements</h2>

            <p>
              Highlight awards, competitions and milestones.
            </p>
          </div>

        </div>

        {resume.achievements.map(
          (achievement, index) => (
            <div
              className="repeatable-card"
              key={index}
            >

              <div className="repeatable-card-header">

                <strong>
                  Achievement {index + 1}
                </strong>

                <button
                  type="button"
                  onClick={() =>
                    removeAchievement(index)
                  }
                >
                  Remove
                </button>

              </div>

              <div className="form-field full">

                <label>
                  Achievement title
                </label>

                <input
                  type="text"
                  placeholder="Hackathon finalist"
                  value={achievement.title}
                  onChange={(event) =>
                    updateAchievement(
                      index,
                      'title',
                      event.target.value,
                    )
                  }
                />

              </div>

              <div className="form-field full">

                <label>
                  Description
                </label>

                <textarea
                  rows="3"
                  placeholder="Describe the achievement..."
                  value={achievement.description}
                  onChange={(event) =>
                    updateAchievement(
                      index,
                      'description',
                      event.target.value,
                    )
                  }
                />

              </div>

            </div>
          ),
        )}

        <button
          type="button"
          className="add-section-button"
          onClick={addAchievement}
        >
          + Add achievement
        </button>

      </section>


      {/* =================================================
          09 LANGUAGES
      ================================================= */}

      <section className="form-section">

        <div className="form-section-heading">

          <span>09</span>

          <div>
            <h2>Languages</h2>

            <p>
              Tell employers which languages you know.
            </p>
          </div>

        </div>

        {resume.languages.map(
          (language, index) => (
            <div
              className="repeatable-card"
              key={index}
            >

              <div className="repeatable-card-header">

                <strong>
                  Language {index + 1}
                </strong>

                <button
                  type="button"
                  onClick={() =>
                    removeLanguage(index)
                  }
                >
                  Remove
                </button>

              </div>

              <div className="form-grid">

                <div className="form-field">

                  <label>
                    Language
                  </label>

                  <input
                    type="text"
                    placeholder="English"
                    value={language.language}
                    onChange={(event) =>
                      updateLanguage(
                        index,
                        'language',
                        event.target.value,
                      )
                    }
                  />

                </div>

                <div className="form-field">

                  <label>
                    Proficiency
                  </label>

                  <select
                    value={language.level}
                    onChange={(event) =>
                      updateLanguage(
                        index,
                        'level',
                        event.target.value,
                      )
                    }
                  >

                    <option value="">
                      Select level
                    </option>

                    <option value="Native">
                      Native
                    </option>

                    <option value="Fluent">
                      Fluent
                    </option>

                    <option value="Professional">
                      Professional
                    </option>

                    <option value="Intermediate">
                      Intermediate
                    </option>

                    <option value="Basic">
                      Basic
                    </option>

                  </select>

                </div>

              </div>

            </div>
          ),
        )}

        <button
          type="button"
          className="add-section-button"
          onClick={addLanguage}
        >
          + Add language
        </button>

      </section>


      {/* =================================================
          10 CUSTOM SECTION
      ================================================= */}

      <section className="form-section">

        <div className="form-section-heading">

          <span>10</span>

          <div>
            <h2>Custom sections</h2>

            <p>
              Add anything that does not fit the standard sections.
            </p>
          </div>

        </div>

        {resume.customSections.map(
          (section, index) => (
            <div
              className="repeatable-card"
              key={index}
            >

              <div className="repeatable-card-header">

                <strong>
                  Custom section {index + 1}
                </strong>

                <button
                  type="button"
                  onClick={() =>
                    removeCustomSection(index)
                  }
                >
                  Remove
                </button>

              </div>

              <div className="form-field full">

                <label>
                  Section title
                </label>

                <input
                  type="text"
                  placeholder="Volunteer Experience"
                  value={section.title}
                  onChange={(event) =>
                    updateCustomSection(
                      index,
                      'title',
                      event.target.value,
                    )
                  }
                />

              </div>

              <div className="form-field full">

                <label>
                  Content
                </label>

                <textarea
                  rows="5"
                  placeholder="Write the content for this section..."
                  value={section.content}
                  onChange={(event) =>
                    updateCustomSection(
                      index,
                      'content',
                      event.target.value,
                    )
                  }
                />

              </div>

            </div>
          ),
        )}

        <button
          type="button"
          className="add-section-button"
          onClick={addCustomSection}
        >
          + Add custom section
        </button>

      </section>

    </div>
  )
}

export default ResumeForm