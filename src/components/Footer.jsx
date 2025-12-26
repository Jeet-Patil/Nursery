import React from 'react';

/**
 * Footer Component
 * Simple footer with basic information
 */
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Shree Durvankur Greens</h4>
            <p>Growing healthy plants since day one.</p>
          </div>
          
          <div className="footer-section">
            <h4>Visit Us</h4>
            <p>Open daily: 8 AM - 7 PM</p>
            <p>Call us for plant advice</p>
          </div>
          
          <div className="footer-section">
            <h4>Plant Care</h4>
            <p>We're here to help if you have questions.</p>
            <p>Most plants come with care instructions.</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 Shree Durvankur Greens. Made with care.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
