import React from "react";
import "./HeroSection.css";

const HeroSection: React.FC = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="badge">
            <span>✨</span>
            <span>Simple, fast, and reliable</span>
          </div>
          <h1>
            Make your links
            <br />
            <span>shorter and smarter</span>
          </h1>
          <p>
            Transform long, messy URLs into clean, shareable links in seconds.
            Perfect for social media, emails, and campaigns.
          </p>
          <a href="#shorten" className="hero-cta">Start Shortening</a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
