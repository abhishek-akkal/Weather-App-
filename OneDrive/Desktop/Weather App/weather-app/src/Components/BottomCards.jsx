import React from "react";
import { FaSun, FaCloudRain } from "react-icons/fa";
import { TbSunset2Filled } from "react-icons/tb";
import { IoSpeedometerSharp } from "react-icons/io5";

const BottomCards = ({ weather }) => {
  if (!weather) return null;

  const forecast = weather.forecast.forecastday[0];

  const weatherDetails = [
    {
      title: "Sunrise",
      icon: FaSun,
      value: forecast.astro.sunrise,
    },
    {
      title: "Sunset",
      icon: TbSunset2Filled,
      value: forecast.astro.sunset,
    },
    {
      title: "Chance of Rain",
      icon: FaCloudRain,
      value: `${forecast.day.daily_chance_of_rain}%`,
    },
    {
      title: "Air Quality",
      icon: IoSpeedometerSharp,
      value: `${weather.current.air_quality["us-epa-index"]}`,
    },
  ];

  return (
    <div className="w-[92%] max-w-6xl mx-auto mt-10 px-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 justify-items-center">
      {weatherDetails.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="h-45 w-full max-w-65 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl text-2xl font-bold gap-2 flex flex-col justify-center items-center hover:scale-105 transition-all duration-300"
          >
            <Icon className="text-5xl text-white" />

            <p className="text-xl sm:text-2xl text-center">{item.title}</p>

            <p className="text-xl sm:text-2xl">{item.value}</p>
          </div>
        );
      })}
    </div>
  );
};

export default BottomCards;
