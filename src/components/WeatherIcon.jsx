import React from 'react';
import '../styles/WeatherIcon.css';

const WeatherIcon = ({ condition, isDay = true, size = 64 }) => {
  const getIconClass = () => {
    const baseClass = 'weather-icon animated';
    
    switch(condition.toLowerCase()) {
      case 'clear':
        return `${baseClass} ${isDay ? 'sun' : 'moon'}`;
      case 'clouds':
        return `${baseClass} clouds`;
      case 'rain':
      case 'drizzle':
        return `${baseClass} rain`;
      case 'thunderstorm':
        return `${baseClass} thunderstorm`;
      case 'snow':
        return `${baseClass} snow`;
      case 'mist':
      case 'smoke':
      case 'haze':
      case 'fog':
        return `${baseClass} mist`;
      default:
        return `${baseClass} clouds`;
    }
  };

  const renderIcon = () => {
    const iconClass = getIconClass();
    
    return (
      <div className={iconClass} style={{ width: size, height: size }}>
        {iconClass.includes('sun') && <div className="sun-rays"></div>}
        {iconClass.includes('rain') && <div className="raindrops"></div>}
        {iconClass.includes('snow') && <div className="snowflakes"></div>}
        {iconClass.includes('thunderstorm') && <div className="lightning"></div>}
        {iconClass.includes('mist') && <div className="mist-lines"></div>}
      </div>
    );
  };

  return renderIcon();
};

export default WeatherIcon;