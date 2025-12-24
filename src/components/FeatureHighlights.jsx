import React from "react";
import "../stylings/FeatureHighlights.css";

export default function FeatureHighlights() {
  return (
    <section className="feature-section py-5">
      <div className="container">
        {/* Title */}
        <p
          className="feature-title fw-bold text-center mb-5"
          style={{ fontSize: "3.8rem" }}
        >
          <span className="highlight-red">Feature</span>{" "}
          <span className="highlight-blue">Highlights</span>
        </p>

        {/* Cards */}
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="feature-card border-red">
              <div className="icon-box bg-red">
                <i className="fa-solid fa-lightbulb"></i>
              </div>
              <p className="fw-bold" style={{ fontSize: "2.2rem" }}>
                Solution <br />
                Walkthroughs
              </p>
              <p>
                See multiple approaches to each coding <br /> challenge.
              </p>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="feature-card border-red">
              <div className="icon-box bg-red">
                <i className="fa-regular fa-clock"></i>
              </div>
              <p className="fw-bold" style={{ fontSize: "2.2rem" }}>
                Real-Time <br />
                Feedback
              </p>
              <p>
                Get immediate feedback as you code,
                <br /> along with hints.
              </p>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="feature-card border-red">
              <div className="icon-box bg-red">
                <i className="fa-solid fa-book"></i>
              </div>
              <p className="fw-bold" style={{ fontSize: "2.2rem" }}>
                Adaptive <br />
                Learning Paths
              </p>
              <p>
                Follow personalized learning paths that
                <br /> adapt to your skill level and goals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
