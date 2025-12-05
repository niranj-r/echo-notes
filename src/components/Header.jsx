// src/components/Header.jsx
import React from 'react';
import './styles/Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          <div className="logo-icon">📝</div>
          <h1 className="logo-text">Smart Notes Pro</h1>
        </div>
        <p className="tagline">Intelligent note-taking with AI-powered insights</p>
      </div>
    </header>
  );
};

export default Header;
