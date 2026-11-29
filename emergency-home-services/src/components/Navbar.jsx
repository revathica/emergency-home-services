
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <NavLink to="/" onClick={closeMenu}>
          🚨 Emergency Home
        </NavLink>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="nav-links"
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <ul
        id="nav-links"
        className={`nav-links ${menuOpen ? 'show-menu' : ''}`}
      >
        <li><NavLink to="/" onClick={closeMenu}>Home</NavLink></li>
        <li><NavLink to="/services" onClick={closeMenu}>Services</NavLink></li>
        <li><NavLink to="/emergency" onClick={closeMenu}>Emergency Help</NavLink></li>
        <li><NavLink to="/book" onClick={closeMenu}>Book Service</NavLink></li>
        <li><NavLink to="/about" onClick={closeMenu}>About Us</NavLink></li>
        <li><NavLink to="/contact" onClick={closeMenu}>Contact</NavLink></li>
        <li><NavLink to="/login" onClick={closeMenu}>Login</NavLink></li>
      </ul>

      <a href="tel:+919876543210" className="nav-call-btn">
        📞 Call Now
      </a>
    </nav>
  );
}
