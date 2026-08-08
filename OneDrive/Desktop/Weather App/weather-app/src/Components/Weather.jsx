import React from "react";
import { FaDroplet } from "react-icons/fa6";
import { FiWind } from "react-icons/fi";
import { BsSpeedometer2 } from "react-icons/bs";
import { MdVisibility } from "react-icons/md";

const Weather = ({ weather, emoji }) => {
  if (!weather) return null;

  const weatherDetails = [
    {
      icon: FaDroplet,
      title: "Humidity",
      value: `${weather.current.humidity}%`,
    },
    {
      icon: FiWind,
      title: "Wind Speed",
      value: `${weather.current.wind_kph} km/h`,
    },
    {
      icon: BsSpeedometer2,
      title: "Air Pressure",
      value: `${weather.current.pressure_mb} mb`,
    },
    {
      icon: MdVisibility,
      title: "Visibility",
      value: `${weather.current.vis_km} km`,
    },
  ];

  return (
    <div className="w-[92%] max-w-6xl mx-auto mt-10 p-6 sm:p-8 lg:p-10 rounded-2xl backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col lg:flex-row gap-8 lg:gap-10">
      {/* Left Section */}
      <div className="w-full lg:w-1/2 min-w-0 flex flex-col sm:flex-row justify-center items-center gap-6">
        <div className="w-full min-w-0 flex flex-col items-center sm:items-start gap-5">
          <div className="font-bold text-3xl sm:text-4xl lg:text-5xl text-center sm:text-left break-words max-w-full">
            {weather.location.name}, {weather.location.country}
          </div>

          <div className="font-bold text-5xl sm:text-6xl whitespace-nowrap">
            {weather.current.temp_c}°C
          </div>

          <div className="font-bold text-2xl sm:text-3xl text-center sm:text-left">
            {weather.current.condition.text}
          </div>

          <div className="font-bold text-2xl sm:text-3xl whitespace-nowrap">
            Feels like {weather.current.feelslike_c}°C
          </div>
        </div>

        {/* Weather Emoji */}
        <div className="text-7xl sm:text-8xl lg:text-9xl shrink-0">{emoji}</div>
      </div>

      {/* Right Section */}
      <div className="w-full lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {weatherDetails.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="min-h-28 sm:min-h-30 w-full flex flex-col justify-center items-center gap-2 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl hover:scale-105 transition-all duration-300"
            >
              <div className="flex justify-center items-center gap-2 text-center">
                <Icon className="text-2xl sm:text-3xl shrink-0" />

                <div className="text-lg sm:text-xl font-semibold">
                  {item.title}
                </div>
              </div>

              <div className="text-lg sm:text-xl font-bold">{item.value}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Weather;
