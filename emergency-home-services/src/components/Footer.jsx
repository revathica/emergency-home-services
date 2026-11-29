
import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="professional-footer">
      <div className="footer-container">

        {/* Company Information */}
        <div className="footer-section footer-about">
          <h2 className="footer-logo">
            🚨 Emergency <span>Home</span>
          </h2>
          <p>
            Your trusted partner for fast, reliable and professional
            home repair and maintenance services.
            We are committed to providing quality service whenever you need us.
          </p>
          <div className="footer-highlight">
            <span>⚡</span> Fast Response | Reliable Service
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Our Services</Link></li>
            <li><Link to="/emergency">Emergency Help</Link></li>
            <li><Link to="/book">Book a Service</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-section">
          <h3>Our Services</h3>
          <ul>
            <li><span>🔧</span> Plumbing</li>
            <li><span>⚡</span> Electrical</li>
            <li><span>❄️</span> AC Repair</li>
            <li><span>🛠️</span> Appliance Repair</li>
            <li><span>🪚</span> Carpentry</li>
            <li><span>🎨</span> Home Painting</li>
          </ul>
        </div>

        {/* Contact Information */}
        <div className="footer-section footer-contact">
          <h3>Contact Information</h3>
          <p>
            <span>📞</span>
            <a href="tel:+919876543210">+91 98765 43210</a>
          </p>
          <p>
            <span>✉️</span>
            <a href="mailto:support@emergencyhome.com">
              support@emergencyhome.com
            </a>
          </p>
          <p>
            <span>🕒</span> Available 24/7 for emergencies
          </p>
          <Link to="/contact" className="footer-contact-btn">
            Get in Touch →
          </Link>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Emergency Home Services.
          All Rights Reserved.
        </p>
        <p>Designed for Fast & Reliable Home Services ❤️</p>
      </div>
    </footer>
  );
}
