import React from 'react';
import { format } from 'date-fns';
import WeatherIcon from './WeatherIcon';


const Forecast = ({ data }) => {
  const dailyForecast = data.filter((_, index) => index % 8 === 0).slice(0, 5);

  return (
    <div className="forecast-container">
      <h3>5-Day Forecast</h3>
      <div className="forecast-grid">
        {dailyForecast.map((day, index) => {
          const date = new Date(day.dt * 1000);
          return (
            <div key={index} className="forecast-card">
              <div className="forecast-date">
                {format(date, 'EEE')}
                <span className="forecast-day">{format(date, 'd')}</span>
              </div>
              <WeatherIcon 
                condition={day.weather[0].main} 
                size={50}
              />
              <div className="forecast-temps">
                <span className="temp-high">{Math.round(day.main.temp_max)}°</span>
                <span className="temp-low">{Math.round(day.main.temp_min)}°</span>
              </div>
              <div className="forecast-condition">
                {day.weather[0].main}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Forecast;