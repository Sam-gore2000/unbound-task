import React from "react";
import "./Footer.css";
import logo from "../assets/images/logo.png"; // Replace with your actual logo

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container container">
        {/* Column 1: Logo + Socials */}
        <div className="footer-column">
          <img src={logo} alt="Logo" className="footer-logo" />
          <h4 className="footer-subtitle">Follow</h4>
          <div className="footer-socials">
            <i className="fab fa-facebook-f"></i>
            <i className="fab fa-twitter"></i>
            <i className="fab fa-linkedin-in"></i>
            <i className="fab fa-instagram"></i>
          </div>
        </div>

        {/* Column 2: Services */}
        <div className="footer-column">
          <h4 className="footer-title">Services</h4>
          <ul className="footer-links">
            <li>Product Design</li>
            <li>Business Consulting</li>
            <li>Customer Service</li>
            <li>Brand Identity</li>
            <li>SEO Optimization</li>
          </ul>
        </div>

        {/* Column 3: Contact */}
        <div className="footer-column">
          <h4 className="footer-title">Contact</h4>
          <p>785 Main Street, 2nd Block<br />melbourne, australia</p>
          <p>support@gmail.com</p>
          <p>+000 (123) 456 88</p>
        </div>

        {/* Column 4: Newsletter */}
        <div className="footer-column">
          <h4 className="footer-title">Newsletter</h4>
          <p className="footer-news-text">
            Get Every Single Update to <br /> Join Our Newsletter
          </p>

          <div className="footer-newsletter">
            <i className="far fa-envelope"></i>
            <input type="text" placeholder="Email Address" />
            <button>Sign Up »</button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>Copy@ 2023 Atsu. All Rights reserved</p>
        <div className="footer-bottom-links">
          <a href="#">Setting & Privacy</a>
          <a href="#">Faqs</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
