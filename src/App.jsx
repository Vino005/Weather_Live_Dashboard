import React, { useState, useEffect } from 'react';
import './styles/App.css';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import LocationList from './components/LocationList';
import Forecast from './components/Forecast';
import { fetchWeatherData, fetchForecastData } from './services/weatherAPI';
import { DEFAULT_LOCATIONS } from './utils/constants';

function App() {
  const [locations, setLocations] = useState(DEFAULT_LOCATIONS);
  const [selectedLocation, setSelectedLocation] = useState(DEFAULT_LOCATIONS[0]);
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadWeatherData();
    const interval = setInterval(loadWeatherData, 300000); // Update every 5 minutes
    return () => clearInterval(interval);
  }, [selectedLocation]);

  const loadWeatherData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [weather, forecast] = await Promise.all([
        fetchWeatherData(selectedLocation),
        fetchForecastData(selectedLocation)
      ]);
      
      setWeatherData(weather);
      setForecastData(forecast);
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (city) => {
    try {
      setLoading(true);
      const newLocation = { name: city, id: Date.now() };
      const [weather] = await Promise.all([
        fetchWeatherData(city),
        fetchForecastData(city)
      ]);
      
      if (weather) {
        setSelectedLocation(newLocation);
        if (!locations.some(loc => loc.name.toLowerCase() === city.toLowerCase())) {
          setLocations(prev => [...prev, newLocation].slice(-6)); // Keep last 6 locations
        }
      }
    } catch (err) {
      setError('City not found');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveLocation = (id) => {
    setLocations(prev => prev.filter(loc => loc.id !== id));
    if (selectedLocation.id === id && locations.length > 1) {
      setSelectedLocation(locations[1]);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🌤️ Live Weather Dashboard</h1>
        <p>Real-time weather updates for multiple locations</p>
      </header>

      <div className="dashboard">
        <div className="sidebar">
          <SearchBar onSearch={handleSearch} />
          <LocationList
            locations={locations}
            selectedLocation={selectedLocation}
            onSelectLocation={setSelectedLocation}
            onRemoveLocation={handleRemoveLocation}
          />
        </div>

        <div className="main-content">
          {error && <div className="error-message">{error}</div>}
          
          {loading ? (
            <div className="loading">Loading weather data...</div>
          ) : (
            <>
              {weatherData && (
                <WeatherCard 
                  data={weatherData} 
                  location={selectedLocation.name}
                />
              )}
              
              {forecastData.length > 0 && (
                <Forecast data={forecastData} />
              )}
            </>
          )}
        </div>
      </div>

      <footer className="footer">
        <p>Data updates every 5 minutes | Using OpenWeatherMap API</p>
      </footer>
    </div>
  );
}

export default App;