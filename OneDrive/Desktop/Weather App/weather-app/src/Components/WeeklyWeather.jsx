import React from "react";

const WeeklyWeather = ({ weather }) => {
  if (!weather) return null;

  const weeklyForecast = weather.forecast.forecastday;

  const getWeatherEmoji = (code, isDay) => {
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
    <div className="mt-5 px-4 flex flex-wrap justify-center items-center gap-5">
      {weeklyForecast.map((item) => {
        const date = new Date(item.date);

        const day = date.toLocaleDateString("en-IN", {
          weekday: "short",
        });

        const emoji = getWeatherEmoji(item.day.condition.code, item.day.is_day);

        return (
          <div
            key={item.date}
            className="h-60 w-35 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl text-2xl gap-5 flex flex-col justify-center items-center hover:scale-105 transition-all duration-300"
          >
            <p>{day}</p>

            <p className="text-5xl">{emoji}</p>

            <p>
              {Math.round(item.day.maxtemp_c)}°/
              {Math.round(item.day.mintemp_c)}°
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default WeeklyWeather;
