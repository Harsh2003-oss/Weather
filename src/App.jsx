import { useState } from 'react'
import './App.css'

function App() {
  const [city, setCity] = useState('')
  const [weatherData, setWeatherData] = useState(null)
  const [error, setError] = useState(null)

  const API_KEY = '0319ca48de5f4f5d9e6174115252109'

  const fetchWeather = async () => {
    try {
      const response = await fetch(
        `http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`
      )
      const data = await response.json()
      
      if (data.error) {
        setError(data.error.message)
        setWeatherData(null)
      } else {
        setWeatherData(data)
        setError(null)
      }
    } catch (err) {
      setError('Failed to fetch weather data')
      setWeatherData(null)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (city.trim()) {
      fetchWeather()
    }
  }

  return (
    <div className="weather-app">
      <h1>Weather App</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
        />
        <button type="submit">Get Weather</button>
      </form>

      {error && <div className="error">{error}</div>}

      {weatherData && (
        <div className="weather-info">
          <h2>{weatherData.location.name}, {weatherData.location.country}</h2>
          <div className="weather-details">
            <img src={weatherData.current.condition.icon} alt="weather icon" />
            <p className="temperature">{weatherData.current.temp_c}°C</p>
            <p className="condition">{weatherData.current.condition.text}</p>
            <div className="additional-info">
              <p>Humidity: {weatherData.current.humidity}%</p>
              <p>Wind: {weatherData.current.wind_kph} km/h</p>
              <p>Feels like: {weatherData.current.feelslike_c}°C</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
