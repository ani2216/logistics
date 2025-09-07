import React, { useState } from 'react';
import img from './assets/logo2.png'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLinkClick = () => {
    // Close the menu when a link is clicked
    setIsMenuOpen(false);
  };

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
    }
    handleLinkClick(); // Also close menu on scroll
  };

  return (
    <header>
      <nav className="navbar">
        <a href="#" className="nav-logo">
          <img src={img} alt="Dwivedi Logistics Logo" className="logo-image" />
          {/* <span>Dwivedi Logistics</span> */}
        </a>
        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <li className="nav-item"><a href="#about" onClick={(e) => handleScroll(e, '#about')} className="nav-link">About</a></li>
          {/* ## ADD THIS NEW LINE ## */}
          <li className="nav-item"><a href="#services" onClick={(e) => handleScroll(e, '#services')} className="nav-link">Services</a></li>
          <li className="nav-item"><a href="#work" onClick={(e) => handleScroll(e, '#work')} className="nav-link">Work</a></li>
          <li className="nav-item"><a href="#query" onClick={(e) => handleScroll(e, '#query')} className="nav-link">Query</a></li>
          <li className="nav-item"><a href="#contact" onClick={(e) => handleScroll(e, '#contact')} className="nav-link">Contact Us</a></li>
        </ul>
        <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </nav>
    </header>
  );
};

export default Header;