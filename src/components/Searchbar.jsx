// src/components/SearchBar.jsx
import React from 'react';
import './styles/Searchbar.css';

const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="search-container neu-inset">
      <div className="search-icon">🔍</div>
      <input
        type="text"
        className="search-input"
        placeholder="Search notes by title, content, tags, or mood..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      {searchTerm && (
        <button
          className="search-clear"
          onClick={() => onSearchChange('')}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;
