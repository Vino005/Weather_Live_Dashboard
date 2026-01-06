import React from 'react';
import WeatherIcon from './WeatherIcon';
import { format } from 'date-fns';

const WeatherCard = ({ data, location }) => {
  if (!data) return null;

  const { main, weather, wind, visibility, dt } = data;
  const date = new Date(dt * 1000);

  const getTemperatureColor = (temp) => {
    if (temp > 30) return '#ff6b6b';
    if (temp > 20) return '#ffa726';
    if (temp > 10) return '#4ecdc4';
    return '#64b5f6';
  };

  return (
    <div className="weather-card">
      <div className="weather-header">
        <div>
          <h2>{location}</h2>
          <p className="date-time">
            {format(date, 'EEEE, MMMM do')} • {format(date, 'h:mm a')}
          </p>
        </div>
        <div className="weather-condition">
          <p className="condition-text">{weather[0].description}</p>
        </div>
      </div>

      <div className="weather-main">
        <div className="temperature-section">
          <div className="temperature-display">
            <span 
              className="temperature"
              style={{ color: getTemperatureColor(main.temp) }}
            >
              {Math.round(main.temp)}°C
            </span>
            <WeatherIcon 
              condition={weather[0].main} 
              isDay={weather[0].icon.includes('d')}
              size={120}
            />
          </div>
          <div className="feels-like">
            Feels like {Math.round(main.feels_like)}°C
          </div>
        </div>

        <div className="weather-details">
          <div className="detail-item">
            <span className="detail-label">Humidity</span>
            <span className="detail-value">{main.humidity}%</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Pressure</span>
            <span className="detail-value">{main.pressure} hPa</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Wind Speed</span>
            <span className="detail-value">{wind.speed} m/s</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Visibility</span>
            <span className="detail-value">{(visibility / 1000).toFixed(1)} km</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Min Temp</span>
            <span className="detail-value">{Math.round(main.temp_min)}°C</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Max Temp</span>
            <span className="detail-value">{Math.round(main.temp_max)}°C</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;