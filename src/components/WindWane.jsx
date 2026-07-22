import React from "react";
import { compassLabel } from "../utils/weather.jsx";

export default function WindVane({ deg = 0, speed = 0, unit = "km/h" }) {
  return (
    <div className="vane-wrap">
      <svg viewBox="0 0 80 80" width="56" height="56">
        <circle cx="40" cy="40" r="37" fill="none" stroke="var(--slate)" strokeWidth="1" opacity="0.6" />
        <text x="40" y="10" textAnchor="middle" className="vane-n">N</text>
        <g style={{ transform: `rotate(${deg}deg)`, transformOrigin: "40px 40px", transition: "transform 900ms ease" }}>
          <polygon points="40,12 45,42 40,36 35,42" fill="var(--teal)" />
          <line x1="40" y1="42" x2="40" y2="66" stroke="var(--teal)" strokeWidth="2" />
        </g>
        <circle cx="40" cy="40" r="2.5" fill="var(--cloud)" />
      </svg>
      <div className="vane-reading">
        <span className="mono big">{Math.round(speed)}</span>
        <span className="mono small">{unit}</span>
      </div>
      <div className="mono small">{compassLabel(deg)}</div>
    </div>
  );
}