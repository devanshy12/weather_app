import React from "react";

export default function WeatherIcon({ type, size = 28, className = "" }) {
  const s = { width: size, height: size };
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };

  switch (type) {
    case "sun":
      return (
        <svg viewBox="0 0 32 32" style={s} className={className} {...common}>
          <circle cx="16" cy="16" r="7" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line key={a} x1="16" y1="3" x2="16" y2="6.5" transform={`rotate(${a} 16 16)`} />
          ))}
        </svg>
      );
    case "sun-cloud":
      return (
        <svg viewBox="0 0 32 32" style={s} className={className} {...common}>
          <circle cx="13" cy="12" r="5.5" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <line key={a} x1="13" y1="3.5" x2="13" y2="6" transform={`rotate(${a} 13 12)`} />
          ))}
          <path d="M10 26h13a5 5 0 0 0 .6-9.97A7 7 0 0 0 10.2 19.1 4.5 4.5 0 0 0 10 26Z" />
        </svg>
      );
    case "cloud":
      return (
        <svg viewBox="0 0 32 32" style={s} className={className} {...common}>
          <path d="M7 25h16a5.5 5.5 0 0 0 .7-10.95A8 8 0 0 0 8.1 17.3 5 5 0 0 0 7 25Z" />
        </svg>
      );
    case "fog":
      return (
        <svg viewBox="0 0 32 32" style={s} className={className} {...common}>
          <path d="M7 15h16a5.5 5.5 0 0 0 .3-11" />
          <line x1="5" y1="21" x2="27" y2="21" />
          <line x1="8" y1="26" x2="24" y2="26" />
        </svg>
      );
    case "rain":
      return (
        <svg viewBox="0 0 32 32" style={s} className={className} {...common}>
          <path d="M7 18h16a5.5 5.5 0 0 0 .6-10.97A8 8 0 0 0 8.1 10.3 5 5 0 0 0 7 18Z" />
          <line x1="11" y1="23" x2="9.5" y2="27.5" />
          <line x1="17" y1="23" x2="15.5" y2="27.5" />
          <line x1="23" y1="23" x2="21.5" y2="27.5" />
        </svg>
      );
    case "snow":
      return (
        <svg viewBox="0 0 32 32" style={s} className={className} {...common}>
          <path d="M7 16h16a5.5 5.5 0 0 0 .6-10.97A8 8 0 0 0 8.1 8.3 5 5 0 0 0 7 16Z" />
          <g strokeWidth="1.4">
            <line x1="11" y1="22" x2="11" y2="28" />
            <line x1="8.2" y1="23.5" x2="13.8" y2="26.5" />
            <line x1="13.8" y1="23.5" x2="8.2" y2="26.5" />
            <line x1="21" y1="22" x2="21" y2="28" />
            <line x1="18.2" y1="23.5" x2="23.8" y2="26.5" />
            <line x1="23.8" y1="23.5" x2="18.2" y2="26.5" />
          </g>
        </svg>
      );
    case "storm":
      return (
        <svg viewBox="0 0 32 32" style={s} className={className} {...common}>
          <path d="M7 15h16a5.5 5.5 0 0 0 .3-11" />
          <polyline points="16,20 12,26 16,26 13,31" strokeWidth="1.6" />
        </svg>
      );
    default:
      return null;
  }
}