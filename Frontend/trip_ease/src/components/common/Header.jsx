import React from "react";
import { Link } from "react-router-dom";
import "../../css/header.css";

function Header() {
  return (
    <nav className="navbar navbar-expand-lg luxury-navbar sticky-top">
      <div className="container-fluid px-5">

        <Link className="navbar-brand luxury-logo" to="/">
          <i className="fa-solid fa-plane-departure me-2"></i>
          TRIPEASE
        </Link>

        <button
          className="navbar-toggler custom-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav align-items-center">

            <li className="nav-item">
              <Link className="nav-link luxury-link" to="/">
                <i className="fa-solid fa-house me-2"></i>
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link luxury-link" to="/about">
                <i className="fa-solid fa-circle-info me-2"></i>
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link luxury-link" to="/contact">
                <i className="fa-solid fa-envelope me-2"></i>
                Contact
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link luxury-link" to="/fetchFeedback">
                <i className="fa-solid fa-comment me-2"></i>
                Experiences
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link luxury-link" to="/cityPlaces">
                <i className="fa-solid fa-compass me-2"></i>
                Discover
              </Link>
            </li>

            {/* Registration Dropdown */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle luxury-link"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
              >
                <i className="fa-solid fa-user-plus me-2"></i>
                Registration
              </a>

              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item" to="/userReg">
                    <i className="fa-solid fa-user me-2"></i>
                    User
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/companyReg">
                    <i className="fa-solid fa-building me-2"></i>
                    Company
                  </Link>
                </li>
              </ul>
            </li>

            {/* SignIn Dropdown */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle luxury-link"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
              >
                <i className="fa-solid fa-right-to-bracket me-2"></i>
                SignIn
              </a>

              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item" to="/userLogin">
                    <i className="fa-solid fa-user-check me-2"></i>
                    User
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/companyLogin">
                    <i className="fa-solid fa-briefcase me-2"></i>
                    Company
                  </Link>
                </li>
              </ul>
            </li>

            <li className="nav-item ms-4">
  <Link className="nav-link luxury-link luxury-btn" to="/routePlanner">
    <i className="fa-solid fa-robot me-2"></i>
    RouteBot
  </Link>
</li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;