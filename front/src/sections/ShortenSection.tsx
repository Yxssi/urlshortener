import React from "react";
import URLForm from "../components/URLForm";
import URLList from "../components/URLList";
import Alert from "../components/Alert";
import { useURLShortener } from "../hooks/useURLShortener";
import "./ShortenSection.css";

const ShortenSection: React.FC = () => {
  const { urls, addUrl, removeUrl, isLoading, error, clearError } = useURLShortener();

  return (
    <section id="shorten" className="shorten-section">
      <div className="container">
        <div className="shorten-card">
          {error && <Alert message={error} onDismiss={clearError} />}
          <URLForm onAddUrl={addUrl} isLoading={isLoading} />
          <URLList urls={urls} onDeleteUrl={removeUrl} />
        </div>
      </div>
    </section>
  );
};

export default ShortenSection;
