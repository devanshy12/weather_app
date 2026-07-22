import React from "react";
import WeatherIcon from "./WeatherIcon.jsx";
import { getWeather, dayName } from "../utils/weather.jsx";

export default function DailyList({ daily, fmtTemp }) {
  const globalMax = Math.max(...daily.temperature_2m_max);
  const globalMin = Math.min(...daily.temperature_2m_min);
  const span = globalMax - globalMin || 1;

  return (
    <>
      <div className="section-label">7-day outlook</div>
      <div className="daily-list">
        {daily.time.map((t, i) => {
          const di = getWeather(daily.weather_code[i]);
          const max = daily.temperature_2m_max[i];
          const min = daily.temperature_2m_min[i];
          const left = ((min - globalMin) / span) * 100;
          const width = Math.max(8, ((max - min) / span) * 100);
          return (
            <div className="daily-row" key={t}>
              <div className="d-day">{dayName(t, i)}</div>
              <div className="d-icon"><WeatherIcon type={di.icon} size={20} /></div>
              <div className="bar-track">
                <div className="bar-fill" style={{ left: `${left}%`, width: `${width}%` }} />
              </div>
              <div className="d-range">
                <span className="lo">{fmtTemp(min)}°</span>
                <span className="hi">{fmtTemp(max)}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}