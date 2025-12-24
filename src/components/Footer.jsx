import React from "react";
import "../stylings/Footer.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import logo from "../assets/images/footerlogo.png";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* LEFT COLUMN (IMAGE / BRAND) */}
        <div className="footer-left">
          <img src={logo} alt="CodeArena" />
        </div>

        {/* RIGHT COLUMN (CONTENT) */}
        <div className="footer-right">
          {/* Top links + socials */}
          <div className="footer-top">
            <ul className="footer-nav">
              <li>Home</li>
              <li>About Us</li>
              <li>Prepare</li>
              <li>Dashboard</li>
            </ul>

            <div className="footer-social">
              <FaFacebookF />
              <FaTwitter />
              <FaInstagram />
              <FaYoutube />
            </div>
          </div>

          {/* White line */}
          <div className="footer-line"></div>

          {/* Bottom links */}
          <div className="footer-bottom">
            <div className="footer-policy">
              <span>Privacy Policy</span>
              <span>Terms of Use</span>
              <span>Legal</span>
            </div>

            <p className="footer-copy">
              © 2024 Codegnan Destination. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
