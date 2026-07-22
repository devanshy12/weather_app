import React from "react";

export default function TempGauge({ temp, min, max, children }) {
  const R = 90;
  const C = 2 * Math.PI * R;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const pct = clamp((temp - min) / (max - min || 1), 0, 1);
  const dash = C * 0.75;
  const offset = dash * (1 - pct);

  return (
    <svg viewBox="0 0 220 220" style={{ width: "100%", maxWidth: 260, height: "auto" }}>
      <g transform="rotate(135 110 110)">
        <circle cx="110" cy="110" r={R} fill="none" stroke="var(--slate)" strokeWidth="3" strokeDasharray={`${dash} ${C}`} strokeLinecap="round" opacity="0.5" />
        <circle
          cx="110" cy="110" r={R} fill="none" stroke="var(--amber)" strokeWidth="3"
          strokeDasharray={`${dash} ${C}`} strokeDashoffset={offset} strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 900ms ease" }}
        />
      </g>
      <circle cx="110" cy="110" r="70" fill="none" stroke="var(--mist)" strokeWidth="0.6" opacity="0.25" />
      <circle cx="110" cy="110" r="55" fill="none" stroke="var(--mist)" strokeWidth="0.6" opacity="0.2" />
      <foreignObject x="30" y="65" width="160" height="90">
        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {children}
        </div>
      </foreignObject>
    </svg>
  );
}