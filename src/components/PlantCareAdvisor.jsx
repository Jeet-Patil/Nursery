import React, { useState } from 'react';
import { getPlantRecommendations } from '../data/plants';

/**
 * PLANT CARE ADVISOR COMPONENT
 * 
 * This is the unique feature of the website.
 * It asks users 3 simple questions and recommends suitable plants.
 * 
 * HOW IT WORKS:
 * 1. User answers 3 questions about their situation
 * 2. Questions cover: light condition, watering ability, and purpose
 * 3. getPlantRecommendations() scores each plant based on these answers
 * 4. Top 2-3 matching plants are shown with reasons
 * 
 * The logic is simple and explainable - no AI, no complex algorithms.
 * Each plant in the database has attributes like lightNeeds, waterFrequency, benefits.
 * We match these attributes to user answers and score accordingly.
 */
function PlantCareAdvisor({ onPlantClick }) {
  // Track current question (1, 2, or 3) and user answers
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [answers, setAnswers] = useState({
    location: null,    // Where plant will be kept
    watering: null,    // How often user can water
    purpose: null      // Why user wants a plant
  });
  const [recommendations, setRecommendations] = useState(null);

  // Question 1: Location/Light condition
  const question1Options = [
    { 
      value: 'indoor', 
      label: 'Indoor', 
      description: 'Inside home, not much direct sun' 
    },
    { 
      value: 'partial', 
      label: 'Partial Sun', 
      description: 'Balcony or window with some sunlight' 
    },
    { 
      value: 'full', 
      label: 'Full Sun', 
      description: 'Terrace or garden with direct sunlight' 
    }
  ];

  // Question 2: Watering frequency
  const question2Options = [
    { 
      value: 'often', 
      label: 'Often', 
      description: 'Can water every few days' 
    },
    { 
      value: 'sometimes', 
      label: 'Sometimes', 
      description: 'Can water once or twice a week or so' 
    },
    { 
      value: 'rarely', 
      label: 'Rarely', 
      description: 'Might forget for a week or two' 
    }
  ];

  // Question 3: Purpose/benefit
  const question3Options = [
    { 
      value: 'decor', 
      label: 'Decor', 
      description: 'Want something that looks good' 
    },
    { 
      value: 'air-purification', 
      label: 'Air Purification', 
      description: 'Want cleaner air' 
    },
    { 
      value: 'low-maintenance', 
      label: 'Low Maintenance', 
      description: 'Want something easy to care for' 
    }
  ];

  // Handle answer selection and move to next question
  const handleAnswer = (questionKey, value) => {
    const newAnswers = { ...answers, [questionKey]: value };
    setAnswers(newAnswers);

    // If this was the last question, get recommendations
    if (currentQuestion === 3) {
      const results = getPlantRecommendations(newAnswers);
      setRecommendations(results);
    } else {
      // Move to next question
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  // Reset the advisor to start over
  const handleReset = () => {
    setCurrentQuestion(1);
    setAnswers({ location: null, watering: null, purpose: null });
    setRecommendations(null);
  };

  // Render recommendations screen
  if (recommendations) {
    return (
      <section className="advisor-section">
        <div className="container">
          <div className="advisor-header">
            <h2>Your Plant Matches</h2>
            <p>Based on your answers, these plants should work well for you:</p>
          </div>

          {recommendations.length === 0 ? (
            <div className="no-recommendations">
              <p>Hmm, couldn't find a perfect match. Try adjusting your preferences or browse all plants.</p>
              <button className="btn btn-secondary" onClick={handleReset}>
                Start Over
              </button>
            </div>
          ) : (
            <>
              <div className="recommendations-grid">
                {recommendations.map(plant => (
                  <div key={plant.id} className="recommendation-card">
                    <div className="rec-image">
                      <img src={plant.image} alt={plant.name} />
                    </div>
                    <div className="rec-content">
                      <h3>{plant.name}</h3>
                      <p className="rec-description">{plant.description}</p>
                      
                      {/* Show why this plant was recommended */}
                      <div className="rec-reasons">
                        <strong>Why this plant:</strong>
                        <ul>
                          {plant.reasons.map((reason, idx) => (
                            <li key={idx}>{reason}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Show care tips */}
                      <div className="rec-tips">
                        <strong>Quick tips:</strong>
                        <ul>
                          {plant.tips.map((tip, idx) => (
                            <li key={idx}>{tip}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="rec-footer">
                        <span className="rec-price">₹{plant.price}</span>
                        <button 
                          className="btn btn-small" 
                          onClick={() => onPlantClick(plant)}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="advisor-actions">
                <button className="btn btn-secondary" onClick={handleReset}>
                  Start Over
                </button>
              </div>
            </>
          )}
        </div>
      </section>
    );
  }

  // Render question screens
  let currentOptions, questionKey, questionText;
  
  if (currentQuestion === 1) {
    currentOptions = question1Options;
    questionKey = 'location';
    questionText = 'Where will you keep the plant?';
  } else if (currentQuestion === 2) {
    currentOptions = question2Options;
    questionKey = 'watering';
    questionText = 'How often can you water plants?';
  } else {
    currentOptions = question3Options;
    questionKey = 'purpose';
    questionText = 'Why do you want a plant?';
  }

  return (
    <section className="advisor-section">
      <div className="container">
        <div className="advisor-intro">
          <h2>Plant Care Advisor</h2>
          <p>Answer 3 quick questions and we'll suggest plants that fit your situation.</p>
        </div>

        <div className="advisor-progress">
          <span className="progress-text">Question {currentQuestion} of 3</span>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${(currentQuestion / 3) * 100}%` }}
            />
          </div>
        </div>

        <div className="question-container">
          <h3 className="question-text">{questionText}</h3>
          
          <div className="options-grid">
            {currentOptions.map(option => (
              <button
                key={option.value}
                className="option-card"
                onClick={() => handleAnswer(questionKey, option.value)}
              >
                <span className="option-label">{option.label}</span>
                <span className="option-description">{option.description}</span>
              </button>
            ))}
          </div>
        </div>

        {currentQuestion > 1 && (
          <div className="advisor-actions">
            <button 
              className="btn btn-secondary" 
              onClick={() => setCurrentQuestion(currentQuestion - 1)}
            >
              Back
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default PlantCareAdvisor;
