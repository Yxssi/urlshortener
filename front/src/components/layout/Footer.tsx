import React from "react";
import "./Footer.css";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-brand">
          <span>🔗</span>
          <span>Shortify</span>
        </div>
        <div className="footer-links">
          <a href="#features">Features</a>
          <a href="#shorten">Shorten URL</a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
        <p className="footer-copy">© {new Date().getFullYear()} Shortify. Built for fast, reliable links.</p>
      </div>
    </footer>
  );
};

export default Footer;
