// src/components/Sidebar.jsx
import React from 'react';
import './styles/Sidebar.css';

const Sidebar = ({
  theme,
  onThemeToggle,
  sortBy,
  onSortChange,
  onExportJSON,
  onExportTXT,
  onImport
}) => {
  const handleFileImport = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const importedNotes = JSON.parse(event.target.result);
          onImport(importedNotes);
        } catch (error) {
          alert("Error importing file. Please make sure it's a valid JSON file.");
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <aside className="sidebar neu-raised">
      <div className="sidebar-section">
        <h3 className="sidebar-title">Theme</h3>
        <button
          className="theme-toggle neu-flat"
          onClick={onThemeToggle}
          aria-label="Toggle theme"
        >
          <span className="theme-icon">
            {theme === 'light' ? '🌙' : '☀️'}
          </span>
          <span className="theme-text">
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </span>
        </button>
      </div>

      <div className="sidebar-section">
        <h3 className="sidebar-title">Sort By</h3>
        <div className="sort-buttons">
          <button
            className={`sort-button neu-flat ${
              sortBy === 'newest' ? 'active' : ''
            }`}
            onClick={() => onSortChange('newest')}
          >
            ⬇️ Newest
          </button>
          <button
            className={`sort-button neu-flat ${
              sortBy === 'oldest' ? 'active' : ''
            }`}
            onClick={() => onSortChange('oldest')}
          >
            ⬆️ Oldest
          </button>
        </div>
      </div>

      <div className="sidebar-section">
        <h3 className="sidebar-title">Export Notes</h3>
        <button className="export-button neu-flat" onClick={onExportJSON}>
          📄 Export as JSON
        </button>
        <button className="export-button neu-flat" onClick={onExportTXT}>
          📝 Export as TXT
        </button>
      </div>

      <div className="sidebar-section">
        <h3 className="sidebar-title">Import Notes</h3>
        <label className="import-button neu-flat">
          📂 Import JSON
          <input
            type="file"
            accept=".json"
            onChange={handleFileImport}
            style={{ display: 'none' }}
          />
        </label>
      </div>
    </aside>
  );
};

export default Sidebar;
