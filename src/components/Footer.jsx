// src/components/Footer.jsx
import React from 'react';
import './styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-text">
          © {currentYear} Smart Notes Pro. Crafted with 💚 using React & Neumorphic Design
        </p>
        <div className="footer-links">
          <span className="footer-link">Privacy</span>
          <span className="footer-separator">•</span>
          <span className="footer-link">Terms</span>
          <span className="footer-separator">•</span>
          <span className="footer-link">About</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
