import React, { useEffect, useState } from "react";
import SearchBar from "./Components/SearchBar";

import ClearNight from "./assets/ClearNight.png";
import ClearDay from "./assets/ClearDay.png";
import PartlyCloudy from "./assets/PartlyCloudy.png";
import Cloudy from "./assets/Cloudy.png";
import Mist from "./assets/Mist.png";
import LightRain from "./assets/LightRain.png";
import HeavyRain from "./assets/HeavyRain.png";
import Thunderstorm from "./assets/Thunderstorm.png";
import Snow from "./assets/Snow.png";
import Sunrise from "./assets/Sunrise.png";
import Sunset from "./assets/Sunset.png";

const App = () => {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const getWeather = async () => {
      const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

      const response = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=Pune, India&days=7&aqi=yes`,
      );

      const data = await response.json();

      console.log(data);
      setWeather(data);
    };

    getWeather();
  }, []);

  const getWeatherImage = () => {
    if (!weather) {
      return ClearDay;
    }

    const code = weather.current.condition.code;
    const isDay = weather.current.is_day;

    // Clear
    if (code === 1000) {
      return isDay ? ClearDay : ClearNight;
    }

    // Partly cloudy
    if (code === 1003) {
      return PartlyCloudy;
    }

    // Cloudy / Overcast
    if (code === 1006 || code === 1009) {
      return Cloudy;
    }

    // Mist / Fog / Haze
    if (code === 1030 || code === 1135 || code === 1147) {
      return Mist;
    }

    // Light rain / drizzle
    if (
      code === 1063 ||
      code === 1150 ||
      code === 1153 ||
      code === 1180 ||
      code === 1183 ||
      code === 1240
    ) {
      return LightRain;
    }

    // Heavy rain
    if (
      code === 1186 ||
      code === 1189 ||
      code === 1192 ||
      code === 1195 ||
      code === 1243 ||
      code === 1246
    ) {
      return HeavyRain;
    }

    // Thunderstorm
    if (code === 1087) {
      return Thunderstorm;
    }

    // Snow
    if (
      code === 1066 ||
      code === 1069 ||
      code === 1072 ||
      code === 1114 ||
      code === 1117 ||
      code === 1204 ||
      code === 1207 ||
      code === 1210 ||
      code === 1213 ||
      code === 1216 ||
      code === 1219 ||
      code === 1222 ||
      code === 1225 ||
      code === 1237 ||
      code === 1249 ||
      code === 1252 ||
      code === 1255 ||
      code === 1258 ||
      code === 1261 ||
      code === 1264
    ) {
      return Snow;
    }

    // Fallback
    return isDay ? ClearDay : ClearNight;
  };

  const getWeatherEmoji = () => {
    if (!weather) return "☀️";

    const code = weather.current.condition.code;
    const isDay = weather.current.is_day;

    if (code === 1000) {
      return isDay ? "☀️" : "🌙";
    }

    if (code === 1003) {
      return "⛅";
    }

    if (code === 1006 || code === 1009) {
      return "☁️";
    }

    if (code === 1030 || code === 1135 || code === 1147) {
      return "🌫️";
    }

    if (
      code === 1063 ||
      code === 1150 ||
      code === 1153 ||
      code === 1180 ||
      code === 1183 ||
      code === 1240
    ) {
      return "🌦️";
    }

    if (
      code === 1186 ||
      code === 1189 ||
      code === 1192 ||
      code === 1195 ||
      code === 1243 ||
      code === 1246
    ) {
      return "🌧️";
    }

    if (code === 1087) {
      return "⛈️";
    }

    if (
      code === 1066 ||
      code === 1069 ||
      code === 1072 ||
      code === 1114 ||
      code === 1117 ||
      code === 1204 ||
      code === 1207 ||
      code === 1210 ||
      code === 1213 ||
      code === 1216 ||
      code === 1219 ||
      code === 1222 ||
      code === 1225 ||
      code === 1237 ||
      code === 1249 ||
      code === 1252 ||
      code === 1255 ||
      code === 1258 ||
      code === 1261 ||
      code === 1264
    ) {
      return "❄️";
    }

    return isDay ? "☀️" : "🌙";
  };

  return (
    <div
      className="min-h-screen text-white flex justify-center bg-cover bg-center bg-fixed bg-no-repeat"
      style={{
        backgroundImage: `url(${getWeatherImage()})`,
      }}
    >
      <SearchBar
        weather={weather}
        setWeather={setWeather}
        getWeatherEmoji={getWeatherEmoji}
      />
    </div>
  );
};

export default App;
