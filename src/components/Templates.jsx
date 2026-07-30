import "./Templates.css";

const templates = [
  {
    id: "apex",
    number: "01",
    category: "MODERN",
    name: "Apex",
    description:
      "A confident modern layout designed for software engineers, developers and ambitious professionals.",
    premium: false,
    accent: "dark",
  },

  {
    id: "clarity",
    number: "02",
    category: "ATS FRIENDLY",
    name: "Clarity",
    description:
      "Clean typography, strong hierarchy and distraction-free formatting built for professional applications.",
    premium: false,
    accent: "minimal",
  },

  {
    id: "executive",
    number: "03",
    category: "CORPORATE",
    name: "Executive",
    description:
      "A refined business resume designed for management, finance, consulting and corporate roles.",
    premium: false,
    accent: "gold",
  },

  {
    id: "monarch",
    number: "04",
    category: "PREMIUM EDITORIAL",
    name: "Monarch",
    description:
      "An elegant editorial resume with sophisticated typography and premium visual hierarchy.",
    premium: true,
    accent: "editorial",
  },

  {
    id: "prestige",
    number: "05",
    category: "PREMIUM EXECUTIVE",
    name: "Prestige",
    description:
      "A luxurious executive layout created for senior professionals and high-impact careers.",
    premium: true,
    accent: "black",
  },
];

function Templates({ onUseTemplate }) {
  const handleTemplateClick = (template) => {
    if (template.premium) {
      alert(
        `${template.name} is part of ResumeFoundry Pro. Premium access will be connected later.`
      );

      return;
    }

    localStorage.setItem(
      "resumefoundry_selected_template",
      template.id
    );

    /*
      IMPORTANT:

      Do NOT dispatch authentication events here.

      The user should go directly into
      the resume editor.
    */

    if (onUseTemplate) {
      onUseTemplate(template.id);
    }
  };

  return (
    <section className="templates-section">

      {/* HEADER */}

      <div className="section-heading">

        <p className="templates-eyebrow">
          THE TEMPLATE FOUNDRY
        </p>

        <h2>
          Choose your
          <span> signature.</span>
        </h2>

        <p>
          Professionally designed resume systems built for
          different careers, industries and ambitions.
        </p>

      </div>

      {/* TEMPLATE GRID */}

      <div className="template-grid">

        {templates.map((template) => (
          <article
            className={`template-card template-${template.accent}`}
            key={template.id}
          >

            {/* PREVIEW */}

            <div className="template-preview">

              <span className="template-number">
                {template.number}
              </span>

              {template.premium && (
                <span className="premium-badge">
                  PRO
                </span>
              )}

              <div className="template-glow" />

              <div className="mini-resume">

                <div className="mini-top">

                  <div>
                    <div className="mini-name">
                      YOUR NAME
                    </div>

                    <div className="mini-role">
                      Professional Title
                    </div>
                  </div>

                  <div className="mini-symbol">
                    RF
                  </div>

                </div>

                <div className="mini-divider" />

                <div className="mini-section">
                  PROFILE
                </div>

                <div className="mini-line wide" />
                <div className="mini-line" />
                <div className="mini-line medium" />

                <div className="mini-section">
                  EXPERIENCE
                </div>

                <div className="mini-line wide" />
                <div className="mini-line wide" />
                <div className="mini-line medium" />

                <div className="mini-section">
                  EDUCATION
                </div>

                <div className="mini-line wide" />
                <div className="mini-line medium" />

                <div className="mini-section">
                  SKILLS
                </div>

                <div className="mini-skills">
                  <span>React</span>
                  <span>Design</span>
                  <span>Node</span>
                </div>

              </div>

            </div>

            {/* INFORMATION */}

            <div className="template-info">

              <div>

                <span className="template-category">
                  {template.category}
                </span>

                <h3>
                  {template.name}
                </h3>

                <p>
                  {template.description}
                </p>

              </div>

              {/* ACTION */}

              <button
                type="button"
                className={
                  template.premium
                    ? "template-action premium-action"
                    : "template-action"
                }
                onClick={() =>
                  handleTemplateClick(template)
                }
              >

                <span>
                  {template.premium
                    ? "Unlock Template"
                    : "Use Template"}
                </span>

                <span className="template-arrow">
                  {template.premium ? "✦" : "↗"}
                </span>

              </button>

            </div>

          </article>
        ))}

      </div>

      {/* FOOTER */}

      <div className="template-footer">

        <div className="template-footer-line" />

        <p>
          More templates are being forged.
        </p>

        <span>
          ResumeFoundry
        </span>

      </div>

    </section>
  );
}

export default Templates;