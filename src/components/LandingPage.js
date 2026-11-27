import React from 'react';

function LandingPage({ assessmentSession, onStartAssessment, onStartPractice }) {
  const active = assessmentSession?.status === 'active';

  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <h1 id="hero-heading" className="hero-title">Coding assessment</h1>
      <p className="hero-description">
        Solve two problems in a 60-minute fullscreen assessment, or practice at your own pace.
      </p>
      <div className="hero-cta-group">
        <button className="btn-primary hero-btn" onClick={() => onStartAssessment()}>
          {active ? 'Resume assessment' : 'Start Timed Assessment'}
        </button>
        <button className="btn-secondary hero-btn" onClick={() => onStartPractice(0)}>
          Practice Mode
        </button>
      </div>
    </section>
  );
}

export default LandingPage;
