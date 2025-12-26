import React from 'react';

/**
 * Hero Section
 * Clean introduction without marketing fluff
 */
function Hero({ onNavigate }) {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1>Plants for your space</h1>
          <p className="hero-text">
            We grow and sell plants that work for real homes. 
            Whether you're new to plants or just looking for something specific, 
            we can help you find what fits.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => onNavigate('plants')}>
              Browse Plants
            </button>
            <button className="btn btn-secondary" onClick={() => onNavigate('advisor')}>
              Get Plant Suggestions
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
