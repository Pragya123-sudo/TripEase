import React from "react";
import { Link } from "react-router-dom";
import "../../css/footer.css";

function Footer() {
  return (
    <>
      <footer className="tripease-footer">
        <div className="footer-container">

          {/* Column 1 - Brand */}
          <div className="footer-col">
            <h3 className="footer-logo">✈ TripEase</h3>
            <p>
              Explore the world with comfort and confidence.
              Your journey begins here.
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="footer-col">
            <h5>Quick Links</h5>
            <ul className="quick-links">
  <li>
    <Link to="/">
      <i className="fas fa-home"></i> Home
    </Link>
  </li>
  <li>
    <Link to="/about">
      <i className="fas fa-info-circle"></i> About Us
    </Link>
  </li>
  <li>
    <Link to="/fetchFeedback">
      <i className="fas fa-star"></i> Experiences
    </Link>
  </li>
  <li>
    <Link to="/contact">
      <i className="fas fa-envelope"></i> Contact
    </Link>
  </li>
  <li>
    <Link to="/help">
      <i className="fas fa-question-circle"></i> Help
    </Link>
  </li>
</ul>
          </div>

          {/* Column 3 - Popular Cities */}
          <div className="footer-col">
            <h5>Popular Destinations</h5>
            <ul>
              <li>Delhi</li>
              <li>Mumbai</li>
              <li>Bangalore</li>
              <li>Shimla</li>
              <li>Prayagraj</li>
              <li>Udaipur</li>
            </ul>
          </div>

          {/* Column 4 - Contact */}
          <div className="footer-col">
            <h5>Contact Us</h5>
            <p>Email: support@tripease.com</p>
            <p>Phone: +91 79054 50865</p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          © {new Date().getFullYear()} TripEase. All Rights Reserved.
        </div>
      </footer>
    </>
  );
}

export default Footer;