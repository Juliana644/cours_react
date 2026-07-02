import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherDisplay from "./components/WeatherDisplay";
import "./App.css"; // Pour les styles
const API_KEY = "998bcd8de04471e6c285710b1e04ba25";

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

function App() {
  const name = "julie";
  return (
    <div className="App">
      <h1>Météo des Villes {name}</h1>
    </div>
  );
}
export default App;
