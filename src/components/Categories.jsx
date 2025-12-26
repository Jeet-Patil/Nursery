import React from 'react';

/**
 * Categories Section
 * Shows plant categories with simple filtering
 */
function Categories({ onCategorySelect, selectedCategory }) {
  const categories = [
    { id: 'all', label: 'All Plants', icon: '🌿' },
    { id: 'indoor', label: 'Indoor', icon: '🏠' },
    { id: 'outdoor', label: 'Outdoor', icon: '☀️' },
    { id: 'easy-care', label: 'Easy Care', icon: '✓' }
  ];

  return (
    <section className="categories">
      <div className="container">
        <h2>Browse by Type</h2>
        <div className="category-grid">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`category-card ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => onCategorySelect(cat.id)}
            >
              <span className="category-icon">{cat.icon}</span>
              <span className="category-label">{cat.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
