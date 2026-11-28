import React from 'react';
import { SearchIcon, CloseIcon } from './Icons';

export default function SearchBar({ searchTerm, onSearchChange, onClear, onQuickTagClick }) {
  const quickTags = ['React', 'Python', 'AWS', 'TypeScript', 'Remote', 'Kubernetes'];

  return (
    <div className="search-bar-container">
      <div className="search-input-wrapper">
        <SearchIcon size={20} className="search-input-icon" />
        <input
          type="text"
          className="search-input"
          placeholder="Search by job title, company, or skill (e.g., React, Python, Vercel)..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search jobs"
        />
        {searchTerm && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={onClear}
            aria-label="Clear search query"
          >
            <CloseIcon size={16} />
          </button>
        )}
      </div>

      <div className="search-quick-tags">
        <span className="quick-tags-label">Popular tags:</span>
        <div className="quick-tags-list">
          {quickTags.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`quick-tag-btn ${searchTerm.toLowerCase().includes(tag.toLowerCase()) ? 'quick-tag-btn--active' : ''}`}
              onClick={() => onQuickTagClick(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
