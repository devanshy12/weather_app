import React from "react";
import { Droplets, Gauge, Sun as SunLucide } from "lucide-react";
import WindVane from "./WindWane";

export default function InstrumentRow({ current, dailyUvMax }) {
  return (
    <div className="instrument-row">
      <div className="instrument-card">
        <div className="ic-label">Wind</div>
        <WindVane deg={current.wind_direction_10m} speed={current.wind_speed_10m} unit="km/h" />
      </div>
      <div className="instrument-card">
        <Droplets size={18} color="var(--teal)" />
        <div className="ic-label">Humidity</div>
        <div className="ic-value">{current.relative_humidity_2m}%</div>
      </div>
      <div className="instrument-card">
        <Gauge size={18} color="var(--mist)" />
        <div className="ic-label">Pressure</div>
        <div className="ic-value">{Math.round(current.surface_pressure)}</div>
        <div className="mono small">hPa</div>
      </div>
      <div className="instrument-card">
        <SunLucide size={18} color="var(--amber)" />
        <div className="ic-label">UV Index</div>
        <div className="ic-value">{Math.round(current.uv_index ?? dailyUvMax ?? 0)}</div>
      </div>
    </div>
  );
}