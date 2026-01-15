import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-top">
        <div className="contact-info">
          <span className="phone-icon">📞</span>
          <span className="phone-number">+91 9826352321</span>
        </div>
        <div className="logo">AMRUTAM</div>
        <div className="header-top-right"></div>
      </div>

      <div className="header-bottom">
        <nav className="nav-links">
          <a href="#" className="active">Home</a>
          <a href="#">Find Doctors</a>
          <a href="#">Lab Tests</a>
          <a href="#">Shop</a>
          <a href="#">Forum</a>
          <a href="#">About Us</a>
        </nav>

        <div className="header-icons">
          <div className="icon-wrapper">
            <span className="icon">👛</span>
            <span className="badge">22</span>
          </div>
          <div className="icon-wrapper">
            <span className="icon">🛒</span>
            <span className="badge">1</span>
          </div>
          <div className="icon-wrapper circle">
            <span className="icon">👤</span>
          </div>
          <div className="icon-wrapper circle">
            <span className="icon">🌿</span>
          </div>
          <div className="icon-wrapper arrow">
            <span className="icon">⌵</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
