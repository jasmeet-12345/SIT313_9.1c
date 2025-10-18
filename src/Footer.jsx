import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      {/* --- Explore Section (Now only has Home) --- */}
      <div className="footer-section">
        <h4>Explore</h4>
        <ul>
          <li><a href="#">Home</a></li>
        </ul>
      </div>

      {/* --- Bottom Bar --- */}
      <div className="footer-bottom">
        <p>Dev@Deakin</p>
        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Code of Conduct</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;