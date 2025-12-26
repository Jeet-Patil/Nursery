import React from 'react';

/**
 * Header Component
 * Simple navigation with logo and section links
 */
function Header({ onNavigate, currentView }) {
  return (
    <header className="header">
      <div className="container header-content">
        <div className="logo-section" onClick={() => onNavigate('home')}>
          {/* Replace with your actual logo.png file in public folder */}
          <img 
            src="/logo.png" 
            alt="Shree Durvankur Greens" 
            className="logo"
            onError={(e) => {
              // Fallback to SVG if PNG not found
              e.target.src = '/logo.svg';
            }}
          />
        </div>
        
        <nav className="nav">
          <button 
            className={currentView === 'home' ? 'active' : ''} 
            onClick={() => onNavigate('home')}
          >
            Home
          </button>
          <button 
            className={currentView === 'plants' ? 'active' : ''} 
            onClick={() => onNavigate('plants')}
          >
            Plants
          </button>
          <button 
            className={currentView === 'advisor' ? 'active' : ''} 
            onClick={() => onNavigate('advisor')}
          >
            Plant Care Advisor
          </button>
          <button 
            className={currentView === 'health' ? 'active' : ''} 
            onClick={() => onNavigate('health')}
          >
            Health Checker
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
