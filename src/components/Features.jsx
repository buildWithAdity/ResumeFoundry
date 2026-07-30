function Features() {
  const features = [
    {
      number: "01",
      title: "Beautiful Templates",
      description:
        "Choose professionally designed layouts for students, modern professionals, creatives, and executives.",
    },
    {
      number: "02",
      title: "Live Resume Editor",
      description:
        "Edit your information while seeing your resume update instantly.",
    },
    {
      number: "03",
      title: "Export Anywhere",
      description:
        "Prepare your finished resume for professional file formats and sharing.",
    },
    {
      number: "04",
      title: "Resume Strength",
      description:
        "Improve your resume content, structure, completeness, and presentation.",
    },
    {
      number: "05",
      title: "Premium Collection",
      description:
        "Unlock exclusive executive and creative templates when you're ready to upgrade.",
    },
    {
      number: "06",
      title: "Built for Your Career",
      description:
        "Create documents that can grow with your career journey.",
    },
  ];

  return (
    <section
      id="features"
      className="features-section"
    >
      <div className="features-heading">

        <span className="eyebrow">
          THE FOUNDRY
        </span>

        <h2>
          Everything your
          <br />
          resume needs.
        </h2>

        <p>
          From first draft to final application,
          ResumeFoundry brings your entire resume
          workflow into one elegant workspace.
        </p>

      </div>

      <div className="features-grid">

        {features.map((feature) => (
          <article
            className="feature-card"
            key={feature.number}
          >

            <span className="feature-number">
              {feature.number}
            </span>

            <div className="feature-icon">
              +
            </div>

            <h3>
              {feature.title}
            </h3>

            <p>
              {feature.description}
            </p>

            <span className="feature-arrow">
              ↗
            </span>

          </article>
        ))}

      </div>

    </section>
  );
}

export default Features;