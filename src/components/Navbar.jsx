import React from "react";
import { Link, useLocation } from "react-router-dom";
import codearena from "../assets/images/codearena.png";
import "../stylings/Navbar.css";

export default function Navbar() {
  const location = useLocation();

  const publicRoutes = ["/", "/login", "/signup"];
  const showAuthButtons = publicRoutes.includes(location.pathname);

  return (
    <nav className="navbar navbar-expand-lg bg-white py-3">
      <div className="container align-items-center d-flex">
        {/* Logo */}
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img src={codearena} alt="CodeArena" height="60" />
        </Link>

        {/* Center Links */}
        <ul className="navbar-nav mx-auto align-items-center">
          <li className="nav-item">
            <Link className="nav-link" to="/">
              Home
            </Link>
          </li>

          <li className="nav-item">
            <span className="nav-link disabled">About Us</span>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/coding">
              Coding
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/mcq">
              MCQs
            </Link>
          </li>
        </ul>

        {/* RIGHT SIDE (FIXED WIDTH) */}
        <div className="nav-auth-wrapper">
          {showAuthButtons ? (
            <div className="d-flex gap-3">
              <Link to="/signup" className="btn nav-btn-outline">
                Sign Up
              </Link>
              <Link to="/login" className="btn nav-btn">
                Login
              </Link>
            </div>
          ) : (
            <div className="nav-auth-placeholder"></div>
          )}
        </div>
      </div>
    </nav>
  );
}
