import React from 'react';

const WeatherDisplay = ({ weatherData }) => {
  const { name, sys, main, weather } = weatherData;
  const weatherIcon = `http://openweathermap.org/img/wn/${weather[0].icon}@4x.png`;

  return (
    <div className="weather-card">
      <h2 className="city-name">
        {name} <span className="country-badge">{sys.country}</span>
      </h2>
      
      <div className="weather-main">
        <img src={weatherIcon} alt={weather[0].description} />
        <div className="temperature">
          {Math.round(main.temp)}°C
        </div>
      </div>
      
      <div className="weather-description">
        {weather[0].description}
      </div>
      
      <div className="feels-like">
        Feels like {Math.round(main.feels_like)}°C
      </div>
    </div>
  );
};

export default WeatherDisplay;