import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SearchBar from './components/SearchBar';
import WeatherDisplay from './components/WeatherDisplay';
import WeatherDetails from './components/WeatherDetails';
import ForecastCard from './components/ForecastCard';
import ThemeToggle from './components/ThemeToggle';
import LoadingSpinner from './components/LoadingSpinner';
import './App.css';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [recentSearches, setRecentSearches] = useState([]);

  const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

  useEffect(() => {
    const savedSearches = localStorage.getItem('recentSearches');
    if (savedSearches) {
      setRecentSearches(JSON.parse(savedSearches));
    }

    // Create rain drops
    createRainDrops();
  }, []);

  const createRainDrops = () => {
    const rainContainer = document.createElement('div');
    rainContainer.className = 'rain-drops';
    
    for (let i = 0; i < 50; i++) {
      const drop = document.createElement('div');
      drop.className = 'drop';
      drop.style.left = `${Math.random() * 100}%`;
      drop.style.animationDuration = `${Math.random() * 2 + 1}s`;
      drop.style.animationDelay = `${Math.random() * 2}s`;
      rainContainer.appendChild(drop);
    }
    
    document.body.appendChild(rainContainer);
  };

  const fetchWeatherData = async (city) => {
    try {
      setLoading(true);
      setError(null);
      
      const weatherResponse = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      
      const forecastResponse = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
      );
      
      setWeatherData(weatherResponse.data);
      setForecastData(forecastResponse.data);
      
      const updatedSearches = [city, ...recentSearches.filter(s => s !== city)].slice(0, 5);
      setRecentSearches(updatedSearches);
      localStorage.setItem('recentSearches', JSON.stringify(updatedSearches));
      
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || 'City not found. Please try again.');
      setLoading(false);
      setWeatherData(null);
      setForecastData(null);
    }
  };

  return (
    <>
      {/* Floating Clouds Background */}
      <div className="cloud-background">
        <div className="cloud cloud1"></div>
        <div className="cloud cloud2"></div>
        <div className="cloud cloud3"></div>
      </div>
      
      {/* Sun Rays */}
      <div className="sun-rays"></div>
      
      {/* Decorative Elements */}
      <div className="decoration">⛅</div>
      <div className="decoration-right">🌊</div>
      
      <div className="app">
        <h1 className="app-title">
          <span className="title-icon">☀️</span>
          SkyWeather
          <span className="title-icon">🌤️</span>
        </h1>
        
        <SearchBar onSearch={fetchWeatherData} />
        
        {recentSearches.length > 0 && (
          <div className="recent-searches">
            <p>📍 Recent:</p>
            {recentSearches.map((city, index) => (
              <button
                key={index}
                className="recent-btn"
                onClick={() => fetchWeatherData(city)}
              >
                {city}
              </button>
            ))}
          </div>
        )}
        
        {loading && <LoadingSpinner />}
        
        {error && (
          <div className="error-container">
            <span className="error-icon">🌧️</span>
            <p className="error-message">{error}</p>
            <p style={{color: '#4A7A8C', marginTop: '10px'}}>Please try another city</p>
          </div>
        )}
        
        {weatherData && !loading && (
          <div className="weather-container">
            <WeatherDisplay weatherData={weatherData} />
            <WeatherDetails data={weatherData} />
            
            {forecastData && (
              <div className="forecast-section">
                <h3 className="section-title">
                  <span>📅</span> 5-Day Forecast <span>🌅</span>
                </h3>
                <div className="forecast-container">
                  {forecastData.list.filter((_, index) => index % 8 === 0).map((day, index) => (
                    <ForecastCard key={index} day={day} index={index} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export default App;