import React from 'react';
import CandidateLoginCard from './CandidateLoginCard';

function LoginPage({
  setCurrentView,
  currentUser,
  onProfileConfigured,
  onLoginSuccess,
  onLogout
}) {
  const handleProfileConfigured = (profileData) => {
    const callback = onProfileConfigured || onLoginSuccess;
    if (callback) {
      callback(profileData);
    }
    setCurrentView('contests');
  };

  return (
    <div className="login-page-view">
      <div className="login-page-header">
        <button
          type="button"
          className="btn-back-home"
          onClick={() => setCurrentView('home')}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          <span>Back to Landing Page</span>
        </button>


      </div>

      <div className="login-card-wrapper">
        <CandidateLoginCard
          currentUser={currentUser}
          onProfileConfigured={handleProfileConfigured}
          onLoginSuccess={handleProfileConfigured}
          onLogout={onLogout}
          onNavigateToContests={() => setCurrentView('contests')}
        />
      </div>


    </div>
  );
}

export default LoginPage;
