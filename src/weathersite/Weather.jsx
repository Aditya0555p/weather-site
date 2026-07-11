import Navbar from './Navbar'
import React, { useState } from "react";
import './weather.css'

const Weather = () => {
  const [cityName, setCityName] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (cityName.trim() === "") {
      setError("Please enter city name");
      setWeatherData(null);
      return;
    }

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=d1845658f92b31c64bd94f06f7188c9c&units=metric`
      );

      const data = await response.json();
      console.log(data);

      if (data.cod != 200) {
        setError("City not found");
        setWeatherData(null);
        return;
      }

      setWeatherData(data);
      setError("");
    } catch (err) {
      setError("Something went wrong");
      setWeatherData(null);
    }
  };

  return (
    <div className="weather-container">
      <h1>Weather App</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name"
          value={cityName}
          onChange={(e) => setCityName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              getWeather();
            }
          }}
        />

        <button onClick={getWeather}>Search</button>
      </div>

      {error && <h2>{error}</h2>}

      {weatherData && (
        <div className="weather-card">
          <img
            src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
            alt={weatherData.weather[0].description}
          />

          <h2>
            {weatherData.name}, {weatherData.sys.country}
          </h2>

          <h1>{weatherData.main.temp} °C</h1>

          <p>{weatherData.weather[0].description}</p>

          <p>Feels Like: {weatherData.main.feels_like} °C</p>

          <p>Humidity: {weatherData.main.humidity}%</p>

          <p>Wind: {(weatherData.wind.speed * 3.6).toFixed(1)} km/h</p>

          <p>Clouds: {weatherData.clouds.all}%</p>
        </div>
      )}
    </div>
  );
};

export default Weather;