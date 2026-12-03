
import React, { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [role, setRole] = useState(
    localStorage.getItem('userRole')
  );

  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const updateAuth = () => {
      setRole(localStorage.getItem('userRole'));
    };

    window.addEventListener('authChange', updateAuth);
    window.addEventListener('storage', updateAuth);

    return () => {
      window.removeEventListener('authChange', updateAuth);
      window.removeEventListener('storage', updateAuth);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('workerId');
    localStorage.removeItem('workerName');
    localStorage.removeItem('adminName');

    window.dispatchEvent(new Event('authChange'));

    closeMenu();
    navigate('/');
  };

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
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
        aria-controls="nav-links"
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      
<ul
  id="nav-links"
  className={`nav-links ${menuOpen ? 'show-menu' : ''}`}
>
  {!role ? (
    <>
      <li><NavLink to="/" onClick={closeMenu}>Home</NavLink></li>
      <li><NavLink to="/services" onClick={closeMenu}>Services</NavLink></li>
      <li><NavLink to="/emergency" onClick={closeMenu}>Emergency Help</NavLink></li>
      <li><NavLink to="/book" onClick={closeMenu}>Book Service</NavLink></li>
      <li><NavLink to="/about" onClick={closeMenu}>About Us</NavLink></li>
      <li><NavLink to="/contact" onClick={closeMenu}>Contact</NavLink></li>
      <li><NavLink to="/login" onClick={closeMenu}>Login</NavLink></li>
    </>
  ) : role === 'admin' ? (
    <>
      <li><NavLink to="/admin" onClick={closeMenu}>Admin Dashboard</NavLink></li>
      <li>
        <button className="nav-logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </li>
    </>
  ) : role === 'worker' ? (
    <>
      <li><NavLink to="/worker" onClick={closeMenu}>Worker Dashboard</NavLink></li>
      <li>
        <button className="nav-logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </li>
    </>
  ) : null}
</ul>


      {!role && (
  <a href="tel:+919876543210" className="nav-call-btn">
    📞 Call Now
  </a>
)}
    </nav>
  );
}
