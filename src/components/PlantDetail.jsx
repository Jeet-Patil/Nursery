import React from 'react';

/**
 * PlantDetail Component
 * Shows detailed information about a selected plant
 */
function PlantDetail({ plant, onClose }) {
  return (
    <section className="plant-detail-section">
      <div className="container">
        <button className="back-button" onClick={onClose}>
          ← Back to Plants
        </button>
        
        <div className="plant-detail">
          <div className="detail-image">
            <img src={plant.image} alt={plant.name} />
          </div>
          
          <div className="detail-content">
            <div className="detail-header">
              <div>
                <h1>{plant.name}</h1>
                <p className="scientific-name">{plant.scientificName}</p>
              </div>
              <span className="detail-price">₹{plant.price}</span>
            </div>

            {plant.careLevel === 'easy' && (
              <div className="detail-badge">
                <span className="badge badge-easy">Good for beginners</span>
              </div>
            )}

            <div className="detail-description">
              <h3>About this plant</h3>
              <p>{plant.description}</p>
            </div>

            <div className="detail-care">
              <h3>Care Tips</h3>
              <ul>
                {plant.tips.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </div>

            <div className="detail-specs">
              <div className="spec">
                <strong>Care Level:</strong>
                <span>{plant.careLevel === 'easy' ? 'Easy' : 'Moderate'}</span>
              </div>
              <div className="spec">
                <strong>Category:</strong>
                <span>{plant.category === 'indoor' ? 'Indoor' : 'Outdoor'}</span>
              </div>
              <div className="spec">
                <strong>Watering:</strong>
                <span>
                  {plant.waterFrequency === 'rarely' && 'Rarely - once every 2-3 weeks'}
                  {plant.waterFrequency === 'sometimes' && 'Sometimes - once or twice a week'}
                  {plant.waterFrequency === 'often' && 'Often - every few days'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PlantDetail;
