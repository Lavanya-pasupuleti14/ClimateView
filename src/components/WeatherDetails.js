import React from 'react';
import { WiHumidity, WiStrongWind, WiSunrise, WiSunset, WiBarometer, WiThermometer } from 'react-icons/wi';

const WeatherDetails = ({ data }) => {
  const details = [
    { icon: <WiThermometer />, label: 'Feels Like', value: `${Math.round(data.main.feels_like)}°C` },
    { icon: <WiHumidity />, label: 'Humidity', value: `${data.main.humidity}%` },
    { icon: <WiStrongWind />, label: 'Wind Speed', value: `${data.wind.speed} m/s` },
    { icon: <WiBarometer />, label: 'Pressure', value: `${data.main.pressure} hPa` },
    { icon: <WiSunrise />, label: 'Sunrise', value: new Date(data.sys.sunrise * 1000).toLocaleTimeString() },
    { icon: <WiSunset />, label: 'Sunset', value: new Date(data.sys.sunset * 1000).toLocaleTimeString() },
  ];

  return (
    <div className="details-grid">
      {details.map((detail, index) => (
        <div className="detail-card" key={index}>
          <span className="detail-icon">{detail.icon}</span>
          <div className="detail-info">
            <span className="detail-label">{detail.label}</span>
            <span className="detail-value">{detail.value}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default WeatherDetails;