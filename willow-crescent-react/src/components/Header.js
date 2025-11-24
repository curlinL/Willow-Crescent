import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Header() {
  const [isNavCollapsed, setIsNavCollapsed] = useState(true);
  const location = useLocation();

  const handleNavCollapse = () => setIsNavCollapsed(!isNavCollapsed);
  const closeNav = () => setIsNavCollapsed(true);

  const isActive = (path) => location.pathname === path;

  return (
    <header className="header_section">
      <div className="container">
        <nav className="navbar navbar-expand-lg custom_nav-container">
          <Link className="navbar-brand" to="/" onClick={closeNav}>
            <span>Willow Crescent</span>
          </Link>
          <button 
            className="navbar-toggler" 
            type="button" 
            onClick={handleNavCollapse}
            aria-controls="navbarSupportedContent" 
            aria-expanded={!isNavCollapsed} 
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={`${isNavCollapsed ? 'collapse' : ''} navbar-collapse`} id="navbarSupportedContent">
            <div className="d-flex ml-auto flex-column flex-lg-row align-items-center">
              <ul className="navbar-nav">
                <li className={`nav-item ${isActive('/') ? 'active' : ''}`}>
                  <Link className="nav-link" to="/" onClick={closeNav}>Home</Link>
                </li>
                <li className={`nav-item ${isActive('/about') ? 'active' : ''}`}>
                  <Link className="nav-link" to="/about" onClick={closeNav}>About</Link>
                </li>
                <li className={`nav-item ${isActive('/admission') ? 'active' : ''}`}>
                  <Link className="nav-link" to="/admission" onClick={closeNav}>Admission</Link>
                </li>
                <li className={`nav-item ${isActive('/why') ? 'active' : ''}`}>
                  <Link className="nav-link" to="/why" onClick={closeNav}>Why Us</Link>
                </li>
                <li className={`nav-item ${isActive('/gallery') ? 'active' : ''}`}>
                  <Link className="nav-link" to="/gallery" onClick={closeNav}>Gallery</Link>
                </li>
                <li className={`nav-item ${isActive('/news') ? 'active' : ''}`}>
                  <Link className="nav-link" to="/news" onClick={closeNav}>News & Blog</Link>
                </li>
                <li className={`nav-item ${isActive('/contact') ? 'active' : ''}`}>
                  <Link className="nav-link" to="/contact" onClick={closeNav}>Contact Us</Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
