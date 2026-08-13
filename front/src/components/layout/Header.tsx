import React from "react";
import "./Header.css";

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <span className="logo-icon">🔗</span>
          <span>Shortify</span>
        </div>
        <nav className="nav">
          <a href="#features">Features</a>
          <a href="#shorten">Shorten</a>
          <a href="#shorten" className="cta-button">Get Started</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
