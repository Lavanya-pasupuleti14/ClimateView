// Cute weather icons mapping
export const getCuteWeatherIcon = (weatherCode, isDay) => {
  const timeOfDay = isDay ? 'day' : 'night';
  
  const cuteIcons = {
    // Clear sky
    '01d': '☀️',
    '01n': '🌙',
    
    // Few clouds
    '02d': '⛅',
    '02n': '☁️🌙',
    
    // Scattered clouds
    '03d': '☁️',
    '03n': '☁️',
    
    // Broken clouds
    '04d': '☁️☁️',
    '04n': '☁️☁️',
    
    // Shower rain
    '09d': '🌧️',
    '09n': '🌧️',
    
    // Rain
    '10d': '☔',
    '10n': '☔🌙',
    
    // Thunderstorm
    '11d': '⛈️',
    '11n': '⛈️',
    
    // Snow
    '13d': '❄️',
    '13n': '❄️',
    
    // Mist
    '50d': '🌫️',
    '50n': '🌫️',
  };
  
  return cuteIcons[weatherCode] || '🌈';
};