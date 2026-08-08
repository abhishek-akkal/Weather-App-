import React, { useState } from "react";
import { IoSearch } from "react-icons/io5";
import { MdMyLocation } from "react-icons/md";

import Weather from "./Weather";
import TodaysWeather from "./TodaysWeather";
import WeeklyWeather from "./WeeklyWeather";
import BottomCards from "./BottomCards";
import Footer from "./Footer";

const SearchBar = ({ weather, setWeather, getWeatherEmoji }) => {
  const [city, setCity] = useState("");

  const searchWeather = async () => {
    if (city.trim() === "") return;

    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

    const response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}, India&days=7&aqi=yes`,
    );

    const data = await response.json();

    if (data.error) {
      alert(data.error.message);
      return;
    }

    setWeather(data);
    setCity("");
  };

  const getCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

        const response = await fetch(
          `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${latitude},${longitude}&days=7&aqi=yes`,
        );

        const data = await response.json();

        if (data.error) {
          alert(data.error.message);
          return;
        }

        setWeather(data);
      },
      (error) => {
        alert("Unable to get your location.");
        console.log(error);
      },
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    searchWeather();
  };

  return (
    <div className="w-full">
      {/* Search Bar */}
      <form
        onSubmit={handleSubmit}
        className="w-full flex flex-col sm:flex-row justify-center items-center gap-3 px-4 pt-20"
      >
        <div className="w-full sm:w-2/3 lg:w-1/2 h-13 px-4 shadow-2xl rounded-2xl flex items-center bg-gray-700/70 text-white text-xl">
          <IoSearch className="text-2xl shrink-0" />

          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter Your City"
            className="w-full h-full px-3 bg-transparent outline-none border-none text-lg placeholder:text-white/70"
          />
        </div>

        <button
          type="submit"
          className="h-13 px-7 shadow-2xl rounded-2xl bg-blue-700 hover:bg-blue-800 text-white text-xl font-bold cursor-pointer active:scale-95 transition-all"
        >
          Search
        </button>

        <button
          type="button"
          onClick={getCurrentLocation}
          className="h-13 w-13 shadow-2xl rounded-2xl flex justify-center items-center bg-gray-700 hover:bg-gray-800 text-white text-2xl cursor-pointer active:scale-95 transition-all"
        >
          <MdMyLocation />
        </button>
      </form>

      {/* Main Weather */}
      <Weather weather={weather} emoji={getWeatherEmoji()} />

      {/* Today's Weather */}
      <div className="mt-10 text-2xl sm:text-3xl text-center flex justify-center items-center font-bold">
        Today's Weather
      </div>

      <TodaysWeather weather={weather} />

      {/* 7 Days Forecast */}
      <div className="mt-10 text-2xl sm:text-3xl text-center flex justify-center items-center font-bold">
        7-Days Forecast
      </div>

      <WeeklyWeather weather={weather} />

      {/* Bottom Cards */}
      <BottomCards weather={weather} />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default SearchBar;
