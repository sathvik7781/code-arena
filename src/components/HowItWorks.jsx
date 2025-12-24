import React from "react";
import howitworks from "../assets/images/howitworks.png";
import "../stylings/HowItWorks.css";

export default function HowItWorks() {
  return (
    <div className="howitworks-section container-fluid">
      <div className="row align-items-stretch">
        {/* Left Image */}
        <div className="col-md-6 p-0">
          <img src={howitworks} alt="How it works" className="how-img" />
        </div>

        {/* Right Content */}
        <div className="col-md-6 how-content">
          <h2 className="how-title">How It Works</h2>
          <p className="how-subtitle">
            Simplify the onboarding process by showing how easy it is to start
            using CodeArena.
          </p>

          <div className="steps">
            <div className="step-box">
              <span className="step-number fw-bold">01</span>
              <span className="step-text fw-bold">Sign Up</span>
            </div>

            <div className="step-box">
              <span className="step-number fw-bold">02</span>
              <span className="step-text fw-bold">Code and Learn</span>
            </div>

            <div className="step-box">
              <span className="step-number fw-bold">03</span>
              <span className="step-text fw-bold">Understand</span>
            </div>

            <div className="step-box">
              <span className="step-number fw-bold">04</span>
              <span className="step-text fw-bold">Practice</span>
            </div>

            <div className="step-box">
              <span className="step-number fw-bold">05</span>
              <span className="step-text fw-bold">Achieve</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
