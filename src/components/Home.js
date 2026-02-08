import React, { useState, useEffect } from 'react';
import { Cloud, CloudRain, Sun, Wind, Droplets, Eye, Gauge, CloudSnow, MapPin } from 'lucide-react';
import WeatherCard from './WeatherCard';

const Home = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchCity, setSearchCity] = useState('');
  const [locationName, setLocationName] = useState('');

  const fetchWeather = async (location) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(
        `https://wttr.in/${encodeURIComponent(location)}?format=j1`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch weather data. Please try another location.');
      }
      
      const data = await response.json();
      
      if (!data.current_condition || data.current_condition.length === 0) {
        throw new Error('No weather data available for this location.');
      }
      
      setWeather(data);
      setLocationName(data.nearest_area?.[0]?.areaName?.[0]?.value || location);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = `${position.coords.latitude},${position.coords.longitude}`;
          fetchWeather(coords);
        },
        (err) => {
          setError('Unable to retrieve your location. Please search for a city manually.');
          setLoading(false);
        }
      );
    } else {
      setError('Geolocation is not supported by your browser. Please search for a city.');
      setLoading(false);
    }
  };

  useEffect(() => {
    getUserLocation();
  }, []);

  const handleSearch = () => {
    if (searchCity.trim()) {
      fetchWeather(searchCity.trim());
      setSearchCity('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const getWeatherIcon = (desc) => {
    const description = desc?.toLowerCase() || '';
    if (description.includes('sunny') || description.includes('clear')) return Sun;
    if (description.includes('rain') || description.includes('drizzle') || description.includes('shower')) return CloudRain;
    if (description.includes('snow') || description.includes('sleet')) return CloudSnow;
    if (description.includes('cloud') || description.includes('overcast') || description.includes('fog') || description.includes('mist')) return Cloud;
    return Cloud;
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading weather data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 px-4">
        <div className="max-w-md w-full">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 shadow-lg">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-red-100 p-2 rounded-full">
                <Cloud className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-red-800">Error</h3>
            </div>
            <p className="text-red-700 mb-4">{error}</p>
            <div className="space-y-3">
              <input
                type="text"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Try: London, Paris, Tokyo, New York..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleSearch}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Search City
              </button>
            </div>
            <button
              onClick={getUserLocation}
              className="w-full mt-3 bg-gray-600 text-white py-2 rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center gap-2"
            >
              <MapPin className="w-4 h-4" />
              Use My Location
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!weather || !weather.current_condition) {
    return null;
  }

  const current = weather.current_condition[0];
  const WeatherIcon = getWeatherIcon(current.weatherDesc?.[0]?.value);

  return (
    <div className="flex-1 bg-gradient-to-br from-blue-50 to-blue-100 py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="flex gap-2 flex-wrap">
            <input
              type="text"
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Search for any city... (e.g., London, Tokyo, Mumbai)"
              className="flex-1 min-w-0 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
            />
            <button
              onClick={handleSearch}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-md whitespace-nowrap"
            >
              Search
            </button>
            <button
              onClick={getUserLocation}
              className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors shadow-md flex items-center gap-2 whitespace-nowrap"
            >
              <MapPin className="w-5 h-5" />
              My Location
            </button>
          </div>
        </div>

        {/* Main Weather Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-6">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              {locationName}
            </h2>
            <p className="text-gray-500">
              {weather.nearest_area?.[0]?.region?.[0]?.value}, {weather.nearest_area?.[0]?.country?.[0]?.value}
            </p>
          </div>

          <div className="flex flex-col items-center mb-8">
            <WeatherIcon className="w-24 h-24 text-blue-600 mb-4" />
            <div className="text-6xl font-bold text-gray-800 mb-2">
              {current.temp_C}°C
            </div>
            <p className="text-xl text-gray-600 capitalize">
              {current.weatherDesc?.[0]?.value}
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Feels like {current.FeelsLikeC}°C
            </p>
          </div>

          {/* Weather Details Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <WeatherCard
              title="Humidity"
              value={`${current.humidity}%`}
              icon={Droplets}
            />
            <WeatherCard
              title="Wind Speed"
              value={`${current.windspeedKmph} km/h`}
              icon={Wind}
            />
            <WeatherCard
              title="Pressure"
              value={`${current.pressure} mb`}
              icon={Gauge}
            />
            <WeatherCard
              title="Visibility"
              value={`${current.visibility} km`}
              icon={Eye}
            />
          </div>

          {/* Additional Weather Info */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-500 mb-1">UV Index</p>
              <p className="text-2xl font-semibold text-blue-600">
                {current.uvIndex}
              </p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-500 mb-1">Wind Direction</p>
              <p className="text-2xl font-semibold text-purple-600">
                {current.winddir16Point}
              </p>
            </div>
            <div className="bg-orange-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-500 mb-1">Precipitation</p>
              <p className="text-2xl font-semibold text-orange-600">
                {current.precipMM} mm
              </p>
            </div>
          </div>

          {/* Cloud Cover */}
          <div className="mt-4 bg-gray-50 rounded-lg p-4">
            <div className="flex justify-between items-center">
              <div className="text-center flex-1">
                <p className="text-sm text-gray-500 mb-1">Cloud Cover</p>
                <p className="text-xl font-semibold text-gray-600">
                  {current.cloudcover}%
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* No API Key Required Notice */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
          <p className="text-green-800 text-sm font-semibold">
            ✅ NO API KEY REQUIRED!
          </p>
          <p className="text-xs text-green-600 mt-1">
            This app uses wttr.in - completely free weather service with no registration needed
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;