import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import PlantGrid from './components/PlantGrid';
import PlantDetail from './components/PlantDetail';
import PlantCareAdvisor from './components/PlantCareAdvisor';
import PlantHealthChecker from './components/PlantHealthChecker';
import Footer from './components/Footer';
import { getPlantsByCategory } from './data/plants';

/**
 * Main App Component
 * 
 * Manages the overall application state and navigation.
 * Uses simple state management (no router library needed for this demo).
 * 
 * Views:
 * - 'home': Home page with hero and categories
 * - 'plants': Plant listing with category filter
 * - 'advisor': Plant Care Advisor feature
 * - 'health': Plant Health Checker (Beginner Mode)
 * - 'detail': Individual plant detail page
 */
function App() {
  // Current view/page
  const [currentView, setCurrentView] = useState('home');
  
  // Selected category for filtering plants
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  // Selected plant for detail view
  const [selectedPlant, setSelectedPlant] = useState(null);

  // Get filtered plants based on category
  const plants = getPlantsByCategory(selectedCategory);

  // Navigation handler
  const handleNavigate = (view) => {
    setCurrentView(view);
    setSelectedPlant(null);
    
    // Scroll to top when navigating
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Category selection handler
  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setCurrentView('plants');
  };

  // Plant click handler - show detail view
  const handlePlantClick = (plant) => {
    setSelectedPlant(plant);
    setCurrentView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Close detail view
  const handleCloseDetail = () => {
    setSelectedPlant(null);
    setCurrentView('plants');
  };

  return (
    <div className="app">
      <Header currentView={currentView} onNavigate={handleNavigate} />
      
      <main className="main-content">
        {/* HOME VIEW */}
        {currentView === 'home' && (
          <>
            <Hero onNavigate={handleNavigate} />
            <Categories 
              onCategorySelect={handleCategorySelect}
              selectedCategory={selectedCategory}
            />
            <section className="home-preview">
              <div className="container">
                <h2>Some of our plants</h2>
                <PlantGrid 
                  plants={plants.slice(0, 6)} 
                  onPlantClick={handlePlantClick}
                />
                <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                  <button 
                    className="btn btn-primary"
                    onClick={() => handleNavigate('plants')}
                  >
                    See All Plants
                  </button>
                </div>
              </div>
            </section>
            
            {/* Preview of Plant Care Advisor */}
            <section className="advisor-preview">
              <div className="container">
                <div className="advisor-preview-content">
                  <h2>Not sure which plant to get?</h2>
                  <p>
                    Our Plant Care Advisor asks you 3 simple questions 
                    and suggests plants that match your situation.
                  </p>
                  <button 
                    className="btn btn-secondary"
                    onClick={() => handleNavigate('advisor')}
                  >
                    Try Plant Care Advisor
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {/* PLANTS VIEW */}
        {currentView === 'plants' && (
          <>
            <section className="page-header">
              <div className="container">
                <h1>Our Plants</h1>
                <p>Browse our collection and find what works for your space</p>
              </div>
            </section>
            <Categories 
              onCategorySelect={handleCategorySelect}
              selectedCategory={selectedCategory}
            />
            <PlantGrid plants={plants} onPlantClick={handlePlantClick} />
          </>
        )}

        {/* PLANT CARE ADVISOR VIEW */}
        {currentView === 'advisor' && (
          <PlantCareAdvisor onPlantClick={handlePlantClick} />
        )}

        {/* PLANT HEALTH CHECKER VIEW */}
        {currentView === 'health' && (
          <PlantHealthChecker />
        )}

        {/* PLANT DETAIL VIEW */}
        {currentView === 'detail' && selectedPlant && (
          <PlantDetail plant={selectedPlant} onClose={handleCloseDetail} />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
