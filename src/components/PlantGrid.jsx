import React from 'react';
import PlantCard from './PlantCard';

/**
 * PlantGrid Component
 * Displays plants in a responsive grid
 */
function PlantGrid({ plants, onPlantClick }) {
  if (plants.length === 0) {
    return (
      <div className="container">
        <p className="no-results">No plants found in this category.</p>
      </div>
    );
  }

  return (
    <section className="plant-grid-section">
      <div className="container">
        <div className="plant-grid">
          {plants.map(plant => (
            <PlantCard 
              key={plant.id} 
              plant={plant} 
              onClick={() => onPlantClick(plant)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default PlantGrid;
