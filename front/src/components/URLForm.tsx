import React, { useState } from "react";
import { URLFormProps } from "../types/props";
import "./URLForm.css";

const URLForm: React.FC<URLFormProps> = ({ onAddUrl, isLoading }) => {
  const [url, setUrl] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim() || isLoading) return;
    await onAddUrl(url.trim());
    setUrl("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="url"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://example.com/very/long/url"
        required
        disabled={isLoading}
        aria-label="Long URL"
      />
      <button type="submit" disabled={isLoading || !url.trim()}>
        {isLoading ? (
          <>
            <span className="spinner" />
            <span>Shortening...</span>
          </>
        ) : (
          "Shorten URL"
        )}
      </button>
    </form>
  );
};

export default URLForm;
