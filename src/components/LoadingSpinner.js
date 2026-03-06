import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="spinner-container">
      <div className="spinner rotating">
        ☁️
      </div>
      <p>Loading weather data...</p>
    </div>
  );
};

export default LoadingSpinner;