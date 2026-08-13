import React from "react";
import { URLListProps } from "../types/props";
import "./URLList.css";

const URLList: React.FC<URLListProps> = ({ urls, onDeleteUrl }) => {
  if (urls.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">🔗</div>
        <p>No shortened URLs yet. Create your first one above!</p>
      </div>
    );
  }

  return (
    <ul className="list">
      {urls.map((url) => (
        <li key={url.id} className="item">
          <a
            href={url.shortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link"
            title={url.longUrl}
          >
            <span className="short-url">{url.shortUrl}</span>
            <span className="long-url">{url.longUrl}</span>
          </a>
          <button
            className="delete-button"
            onClick={() => onDeleteUrl(url.id)}
            aria-label={`Delete ${url.shortUrl}`}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};

export default URLList;
