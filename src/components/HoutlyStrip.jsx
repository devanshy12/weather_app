import React from "react";
import WeatherIcon from "./WeatherIcon.jsx";
import { getWeather, hourLabel } from "../utils/weather.jsx";

export default function HourlyStrip({ hours, fmtTemp }) {
  return (
    <>
      <div className="section-label">Next 12 hours</div>
      <div className="hourly-strip">
        {hours.map((h, i) => {
          const hi = getWeather(h.code);
          return (
            <div className="hour-col" key={h.time}>
              <div className="h-time">{i === 0 ? "Now" : hourLabel(h.time)}</div>
              <div className="h-icon"><WeatherIcon type={hi.icon} size={20} /></div>
              <div className="h-temp">{fmtTemp(h.temp)}°</div>
            </div>
          );
        })}
      </div>
    </>
  );
}