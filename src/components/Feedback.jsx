import { useEffect, useState } from "react";
import "./Feedback.css";

function Feedback() {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");

  const [feedback, setFeedback] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("resumefoundry_feedback") || "[]"
      );
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "resumefoundry_feedback",
      JSON.stringify(feedback)
    );
  }, [feedback]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name.trim() || !message.trim()) {
      return;
    }

    const newFeedback = {
      id: Date.now(),
      name: name.trim(),
      rating,
      message: message.trim(),
      createdAt: new Date().toLocaleDateString(),
    };

    setFeedback((current) => [
      newFeedback,
      ...current,
    ]);

    setName("");
    setRating(5);
    setMessage("");
  };

  return (
    <section
      id="feedback"
      className="feedback-section"
    >

      <div className="feedback-heading">

        <span className="eyebrow">
          THE FOUNDRY COMMUNITY
        </span>

        <h2>
          Built with ambition.
          <br />
          Improved by you.
        </h2>

        <p>
          Tell us what you think about ResumeFoundry.
          Your feedback helps us build a better
          career-document experience.
        </p>

      </div>

      <div className="feedback-layout">

        <form
          className="feedback-card"
          onSubmit={handleSubmit}
        >

          <span className="feedback-label">
            SHARE YOUR EXPERIENCE
          </span>

          <h3>
            Leave a comment
          </h3>

          <label>
            Your name

            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />
          </label>

          <label>
            Your rating

            <div className="rating-selector">

              {[1, 2, 3, 4, 5].map((number) => (
                <button
                  type="button"
                  key={number}
                  className={
                    number <= rating
                      ? "rating-star active"
                      : "rating-star"
                  }
                  onClick={() =>
                    setRating(number)
                  }
                >
                  ★
                </button>
              ))}

            </div>
          </label>

          <label>
            Your feedback

            <textarea
              placeholder="What do you think about ResumeFoundry?"
              value={message}
              onChange={(e) =>
                setMessage(e.target.value)
              }
            />
          </label>

          <button
            type="submit"
            className="feedback-submit"
          >
            Publish Feedback
            <span>↗</span>
          </button>

        </form>

        <div className="feedback-results">

          <span className="feedback-label">
            COMMUNITY FEEDBACK
          </span>

          <h3>
            From the community
          </h3>

          {feedback.length === 0 ? (

            <div className="empty-feedback">

              <div className="empty-feedback-icon">
                +
              </div>

              <h4>
                Be the first to share your experience.
              </h4>

              <p>
                Real feedback will appear here after
                someone submits it.
              </p>

            </div>

          ) : (

            <div className="feedback-list">

              {feedback.map((item) => (
                <article
                  className="feedback-item"
                  key={item.id}
                >

                  <div className="feedback-user">

                    <div className="feedback-avatar">
                      {item.name
                        .charAt(0)
                        .toUpperCase()}
                    </div>

                    <div>
                      <strong>
                        {item.name}
                      </strong>

                      <small>
                        {item.createdAt}
                      </small>
                    </div>

                  </div>

                  <div className="feedback-stars">
                    {"★".repeat(item.rating)}
                    {"☆".repeat(5 - item.rating)}
                  </div>

                  <p>
                    “{item.message}”
                  </p>

                </article>
              ))}

            </div>

          )}

        </div>

      </div>

    </section>
  );
}

export default Feedback;