import React, { useState } from 'react';
import { plantIssues } from '../data/plantIssues';

function PlantHealthChecker() {
  const [selectedSymptoms, setSelectedSymptoms] = useState(['yellowLeaves']);

  const toggleSymptom = (id) => {
    setSelectedSymptoms((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const clearSelection = () => setSelectedSymptoms([]);

  const selectedIssues = plantIssues.filter((issue) =>
    selectedSymptoms.includes(issue.id)
  );

  return (
    <section className="health-checker-section">
      <div className="container">
        <div className="health-header">
          <p className="eyebrow">Beginner Mode</p>
          <h1>Plant Health Checker</h1>
          <p className="subtitle">
            Choose what you see. Get a simple cause, what to do now, and how to prevent it next time.
          </p>
          <div className="health-steps">
            <div className="step">1. Pick symptoms</div>
            <div className="step">2. Read the fix</div>
            <div className="step">3. Keep the plant happy</div>
          </div>
        </div>

        <div className="symptom-panel">
          <div className="symptom-header">
            <h3>Select symptoms</h3>
            <div className="symptom-actions">
              <span className="hint">No typing. Just tap the ones you see.</span>
              <button className="link-button" onClick={clearSelection}>
                Clear all
              </button>
            </div>
          </div>
          <div className="symptom-grid">
            {plantIssues.map((issue) => (
              <button
                key={issue.id}
                type="button"
                className={`symptom-chip ${selectedSymptoms.includes(issue.id) ? 'active' : ''}`}
                onClick={() => toggleSymptom(issue.id)}
              >
                <span className="chip-icon" aria-hidden="true">{issue.icon}</span>
                <span>{issue.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="diagnosis-area">
          {selectedIssues.length === 0 ? (
            <div className="diagnosis-empty">
              <p>Select a symptom to see the likely cause and quick fix.</p>
            </div>
          ) : (
            selectedIssues.map((issue) => (
              <div key={issue.id} className="diagnosis-card">
                <div className="diagnosis-header">
                  <div className="title-group">
                    <span className="chip-icon" aria-hidden="true">{issue.icon}</span>
                    <h4>{issue.label}</h4>
                  </div>
                  <span className="badge-soft">Beginner tip</span>
                </div>
                <div className="diagnosis-body">
                  <div className="diagnosis-block">
                    <p className="label">Possible cause</p>
                    <p className="text">{issue.cause}</p>
                  </div>
                  <div className="diagnosis-block">
                    <p className="label">What to do now</p>
                    <p className="text">{issue.fix}</p>
                  </div>
                  <div className="diagnosis-block">
                    <p className="label">Prevent next time</p>
                    <p className="text">{issue.prevent}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default PlantHealthChecker;
