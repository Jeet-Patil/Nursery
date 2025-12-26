import React from 'react';

/**
 * PlantCard Component
 * Individual plant card in the grid
 */
function PlantCard({ plant, onClick }) {
  return (
    <div className="plant-card" onClick={onClick}>
      <div className="plant-image">
        <img src={plant.image} alt={plant.name} />
        {plant.careLevel === 'easy' && (
          <span className="badge badge-easy">Good for beginners</span>
        )}
      </div>
      <div className="plant-info">
        <h3>{plant.name}</h3>
        <p className="scientific-name">{plant.scientificName}</p>
        <p className="price">₹{plant.price}</p>
        <button className="btn btn-small">View Details</button>
      </div>
    </div>
  );
}

export default PlantCard;
