import axios from 'axios';

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY || 'c8570da5172c41546d5dccc27a2e063d';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    appid: API_KEY,
    units: 'metric',
    lang: 'en'
  }
});

export const fetchWeatherData = async (location) => {
  try {
    // Extract city name if location is an object
    const cityName = typeof location === 'object' ? location.name : location;
    
    const response = await api.get('/weather', {
      params: { q: cityName }
    });
    return response.data;
  } catch (error) {
    console.error('Weather API Error:', error.response?.data || error.message);
    throw new Error('Failed to fetch weather data');
  }
};

export const fetchForecastData = async (location) => {
  try {
    // Extract city name if location is an object
    const cityName = typeof location === 'object' ? location.name : location;
    
    const response = await api.get('/forecast', {
      params: { q: cityName }
    });
    return response.data.list;
  } catch (error) {
    console.error('Forecast API Error:', error.response?.data || error.message);
    throw new Error('Failed to fetch forecast data');
  }
};

// Demo function for testing
export const fetchMockWeatherData = (city) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const conditions = ['Clear', 'Clouds', 'Rain', 'Snow'];
      const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
      
      resolve({
        main: {
          temp: 20 + Math.random() * 15,
          feels_like: 20 + Math.random() * 15,
          temp_min: 15 + Math.random() * 10,
          temp_max: 25 + Math.random() * 10,
          pressure: 1013,
          humidity: 50 + Math.random() * 50
        },
        weather: [{
          main: randomCondition,
          description: randomCondition.toLowerCase(),
          icon: randomCondition === 'Clear' ? '01d' : '03d'
        }],
        wind: { speed: (2 + Math.random() * 10).toFixed(1) },
        visibility: 10000,
        dt: Date.now() / 1000,
        name: typeof city === 'object' ? city.name : city
      });
    }, 500);
  });
};

export const fetchMockForecastData = (city) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const forecast = [];
      const conditions = ['Clear', 'Clouds', 'Rain', 'Snow'];
      
      for (let i = 0; i < 40; i++) {
        const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
        forecast.push({
          dt: Math.floor(Date.now() / 1000) + (i * 10800), // Every 3 hours
          main: {
            temp: 15 + Math.random() * 15,
            temp_min: 10 + Math.random() * 10,
            temp_max: 20 + Math.random() * 10,
            humidity: 40 + Math.random() * 40
          },
          weather: [{
            main: randomCondition,
            description: randomCondition.toLowerCase()
          }]
        });
      }
      resolve(forecast);
    }, 500);
  });
};