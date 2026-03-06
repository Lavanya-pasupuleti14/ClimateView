import React from 'react';

const ForecastCard = ({ day }) => {
  const date = new Date(day.dt * 1000);
  const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
  const iconUrl = `http://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`;

  return (
    <div className="forecast-card">
      <h4>{dayName}</h4>
      <img src={iconUrl} alt={day.weather[0].description} />
      <div className="forecast-temp">
        <span className="max-temp">{Math.round(day.main.temp_max)}°</span>
        <span className="min-temp">{Math.round(day.main.temp_min)}°</span>
      </div>
      <p className="forecast-desc">{day.weather[0].description}</p>
    </div>
  );
};

export default ForecastCard;