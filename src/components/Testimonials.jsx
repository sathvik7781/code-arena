import React from "react";
import "../stylings/Testimonials.css";

export default function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="container">
        <h2 className="testimonials-title">What Our Students Say</h2>

        <div className="testimonials-diagonal">
          {/* Card 1 */}
          <div className="testimonial-card card-1">
            <div className="testimonial-header">
              <div className="user-icon">
                <i className="fa-solid fa-user"></i>
              </div>
              <div>
                <h5>Nutan Sai</h5>
                <p>Student</p>
              </div>
            </div>

            <div className="stars">★★★★★</div>

            <p className="testimonial-text">
              Thanks to CodeArena, I went from barely understanding loops to
              solving advanced algorithm challenges.
            </p>
          </div>

          {/* Card 2 */}
          <div className="testimonial-card card-2">
            <div className="testimonial-header">
              <div className="user-icon">
                <i className="fa-solid fa-user"></i>
              </div>
              <div>
                <h5>Nutan Sai</h5>
                <p>Student</p>
              </div>
            </div>

            <div className="stars">★★★★★</div>

            <p className="testimonial-text">
              CodeArena helped me build strong fundamentals and confidence in
              coding.
            </p>
          </div>

          {/* Card 3 */}
          <div className="testimonial-card card-3">
            <div className="testimonial-header">
              <div className="user-icon">
                <i className="fa-solid fa-user"></i>
              </div>
              <div>
                <h5>Nutan Sai</h5>
                <p>Student</p>
              </div>
            </div>

            <div className="stars">★★★★★</div>

            <p className="testimonial-text">
              From basics to advanced concepts, CodeArena made learning easy and
              structured.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
