import React, { useState, useEffect, useCallback } from "react";
import { Loader2 } from "lucide-react";
import SearchBar from "./components/SearchBar.jsx";
import TempGauge from "./components/TempGuage.jsx";
import WeatherIcon from "./components/WeatherIcon.jsx";
import InstrumentRow from "./components/InstrumentRow.jsx";
import HourlyStrip from "./components/HoutlyStrip.jsx";
import DailyList from "./components/DailyList.jsx";
import { getWeather, toF } from "./utils/weather.jsx";
import "./App.css";

const DEFAULT_PLACE = { name: "Lucknow", admin1: "Uttar Pradesh", country: "India", latitude: 26.8467, longitude: 80.9462 };

export default function App() {
  const [place, setPlace] = useState(null);
  const [data, setData] = useState(null);
  const [unit, setUnit] = useState("c");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchWeather = useCallback(async (lat, lon, label) => {
    setLoading(true);
    setError("");
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,surface_pressure,uv_index&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,uv_index_max&timezone=auto&forecast_days=7`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Weather service unavailable");
      const json = await res.json();
      setData(json);
      if (label) setPlace(label);
    } catch (e) {
      setError("Couldn't load weather data. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  const useMyLocation = useCallback(() => {
    if (!navigator.geolocation) return;
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude, { name: "Current location", admin1: "", country: "" }),
      () => { setError("Location access was denied."); setLoading(false); }
    );
  }, [fetchWeather]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude, { name: "Current location", admin1: "", country: "" }),
        () => fetchWeather(DEFAULT_PLACE.latitude, DEFAULT_PLACE.longitude, DEFAULT_PLACE),
        { timeout: 6000 }
      );
    } else {
      fetchWeather(DEFAULT_PLACE.latitude, DEFAULT_PLACE.longitude, DEFAULT_PLACE);
    }
  }, [fetchWeather]);

  const fmtTemp = (c) => Math.round(unit === "c" ? c : toF(c));

  const cur = data?.current;
  const daily = data?.daily;
  const hourly = data?.hourly;
  const info = cur ? getWeather(cur.weather_code) : null;

  let hourlySlice = [];
  if (hourly && cur) {
    let startIdx = hourly.time.findIndex((t) => t === cur.time);
    if (startIdx === -1) startIdx = 0;
    hourlySlice = hourly.time.slice(startIdx, startIdx + 12).map((t, i) => ({
      time: t,
      temp: hourly.temperature_2m[startIdx + i],
      code: hourly.weather_code[startIdx + i],
    }));
  }

  const todayMax = daily?.temperature_2m_max?.[0];
  const todayMin = daily?.temperature_2m_min?.[0];

  return (
    <div className="ws-root">
      <div className="ws-shell">
        <div className="ws-eyebrow"><span className="dot" /> Weather Station · Live Readout</div>

        <SearchBar
          onSelectPlace={(p) => fetchWeather(p.latitude, p.longitude, p)}
          onUseLocation={useMyLocation}
        />

        {loading && (
          <div className="status-msg">
            <Loader2 size={26} style={{ animation: "spin 1s linear infinite" }} />
            <span className="mono small">Reading the instruments…</span>
          </div>
        )}

        {!loading && error && !data && (
          <div className="status-msg"><span className="err mono small">{error}</span></div>
        )}

        {!loading && data && cur && (
          <>
            <div className="hero">
              <div className="hero-top">
                <div>
                  <div className="place-name">{place?.name}</div>
                  <div className="place-sub">{[place?.admin1, place?.country].filter(Boolean).join(" · ") || "—"}</div>
                </div>
                <div className="unit-toggle">
                  <button className={unit === "c" ? "active" : ""} onClick={() => setUnit("c")}>°C</button>
                  <button className={unit === "f" ? "active" : ""} onClick={() => setUnit("f")}>°F</button>
                </div>
              </div>

              <div className="gauge-area">
                <TempGauge temp={cur.temperature_2m} min={todayMin ?? cur.temperature_2m - 5} max={todayMax ?? cur.temperature_2m + 5}>
                  <div className="gauge-center">
                    <div className="temp-big">{fmtTemp(cur.temperature_2m)}<span className="unit">°{unit.toUpperCase()}</span></div>
                    <div className="cond-label"><WeatherIcon type={info.icon} size={18} /> {info.label}</div>
                  </div>
                </TempGauge>
                <div className="hilo">
                  <span>H <b>{fmtTemp(todayMax)}°</b></span>
                  <span>L <b>{fmtTemp(todayMin)}°</b></span>
                </div>
              </div>

              <div className="feels">Feels like {fmtTemp(cur.apparent_temperature)}°{unit.toUpperCase()}</div>
            </div>

            <InstrumentRow current={cur} dailyUvMax={daily?.uv_index_max?.[0]} />
            <HourlyStrip hours={hourlySlice} fmtTemp={fmtTemp} />
            <DailyList daily={daily} fmtTemp={fmtTemp} />

            <div className="footer-note">
              DATA — OPEN-METEO.COM · UPDATED {new Date(cur.time).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}