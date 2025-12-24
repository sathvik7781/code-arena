import React from "react";
import "../stylings/Subscribe.css";

export default function Subscribe() {
  return (
    <div className="subscribe-section">
      <div className="container">
        <div className="subscribe-card">
          <h2 className="subscribe-title">Subscribe for our tips</h2>

          <p className="subscribe-subtitle">
            Clearly communicate the benefits of subscribing, such as exclusive
            content.
          </p>

          <form className="subscribe-form">
            <input
              type="email"
              placeholder="Enter your email address"
              className="subscribe-input"
            />
            <button type="submit" className="subscribe-btn">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
