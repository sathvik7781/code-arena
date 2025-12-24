import React from "react";
import "../stylings/BuiltFor.css";
import { useNavigate } from "react-router-dom";
export default function BuiltFor() {
  const navigate = useNavigate();
  return (
    <div className="builtfor-section container">
      {/* Title */}
      <p className="builtfor-title">
        <span className="highlight-red">Built for </span>
        <span className="highlight-blue">Every one</span>
      </p>

      <div className="row g-4">
        {/* Professionals */}
        <div className="col-md-6">
          <div className="built-card professional-card">
            <div className="card-content">
              <p className="card-title">FOR PROFESSIONALS</p>
              <button
                className="started-btn"
                onClick={() => {
                  navigate("/signup");
                }}
              >
                Get Started
              </button>
            </div>
          </div>
        </div>

        {/* Students */}
        <div className="col-md-6">
          <div className="built-card student-card">
            <div className="card-content">
              <p className="card-title">FOR STUDENTS</p>
              <button
                className="started-btn"
                onClick={() => {
                  navigate("/signup");
                }}
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
