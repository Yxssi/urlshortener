import React from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import HeroSection from "../sections/HeroSection";
import FeaturesSection from "../sections/FeaturesSection";
import ShortenSection from "../sections/ShortenSection";
import "./HomePage.css";

const HomePage: React.FC = () => {
  return (
    <div className="home">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <ShortenSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
