import React from "react";
import "./FeaturesSection.css";

const features = [
  {
    icon: "⚡",
    title: "Instant Shortening",
    description: "Generate short links in milliseconds with a single click.",
  },
  {
    icon: "🛡️",
    title: "Reliable Redirects",
    description: "Your links always redirect quickly and securely.",
  },
  {
    icon: "📱",
    title: "Responsive Design",
    description: "Works beautifully on desktop, tablet, and mobile.",
  },
  {
    icon: "🗑️",
    title: "Easy Management",
    description: "Delete links you no longer need in one tap.",
  },
];

const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="features">
      <div className="container">
        <h2 className="section-title">Why choose Shortify?</h2>
        <p className="section-subtitle">
          Everything you need to share links faster, without the clutter.
        </p>
        <div className="features-grid">
          {features.map((feature) => (
            <div key={feature.title} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
