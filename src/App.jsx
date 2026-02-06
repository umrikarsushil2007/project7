import React from 'react'
import'./App.css'
const API_KEY=`919a0520dce0927a97a4608f29c9f146`


export default function App() {
  const[city,setCity]=React.useState("");
  const[weather,setWeather]=React.useState(null);
  const[error,setError]=React.useState("");

  const getWeather=async()=>{
    if(!city){
      setError("Please enter a city name");
      return;
    }
    try{
      const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
      if(!response.ok){
        throw new Error("City not found");
      }
      const data=await response.json();
      setWeather(data);
      
    }catch(err){
      setError(err.message);
      setWeather(null);
    }
  }
  return (
    <div>
      <div className='header'>
        <h1>Weather App</h1>
      </div>
      <div className='section'>
        <div className='search'>
          <input type="text" placeholder='Enter city name' value={city} onChange={(e)=>setCity(e.target.value)} required/>
          <button type='submit' placeholder='submit' onClick={getWeather}>Search</button>
        </div>
        {error && <p className='error'>{error}</p>}
        {weather && (
          <div className='weather-info'>
            <h2>{weather.name}, {weather.sys.country}</h2>
            <p>Temperature: {weather.main.temp}°C</p>
            <p>Weather: {weather.weather[0].description}</p>
            <p>Humidity: {weather.main.humidity}%</p>
            <p>Wind Speed: {weather.wind.speed} m/s</p>
          </div>
        )}  
      </div>
      <div className='footer'>
        <p>copyright.@ Umrikar Sushil Amit - 2500030941</p>
      </div>
    </div>
  )
}