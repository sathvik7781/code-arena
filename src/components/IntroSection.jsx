import React from "react";
import introsection from "../assets/images/introsection.png";
import "../stylings/IntroSection.css";
import { useNavigate } from "react-router-dom";
export default function IntroSection() {
  const navigate = useNavigate();
  return (
    <section className="intro-section">
      <div className="container">
        <div className="row align-items-center">
          {/* Left Content */}
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h1 className="intro-title">
              <span className="highlight-red">Where</span> Skills <br />
              are Sharpened <span className="highlight-red">
                and
              </span> <br /> Code Comes to Life
            </h1>

            <p className="intro-description">
              Unlock your coding potential through interactive challenges,
              real-time feedback, and a supportive community.
            </p>

            <button
              className="btn intro-btn"
              onClick={() => {
                navigate("/signup");
              }}
            >
              <span>Get Started</span>
            </button>
          </div>

          {/* Right Image */}
          <div className="col-lg-6 text-center">
            <img
              src={introsection}
              alt="Intro"
              className="img-fluid intro-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
