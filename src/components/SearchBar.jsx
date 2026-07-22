import React, { useState, useEffect, useCallback, useRef } from "react";
import { Search, MapPin } from "lucide-react";

export default function SearchBar({ onSelectPlace, onUseLocation }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggest, setShowSuggest] = useState(false);
  const timer = useRef(null);
  const wrapRef = useRef(null);

  const geocode = useCallback(async (name) => {
    if (!name || name.trim().length < 2) {
      setSuggestions([]);
      return;
    }
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=5&language=en&format=json`
      );
      const json = await res.json();
      setSuggestions(json.results || []);
      setShowSuggest(true);
    } catch (e) {
      setSuggestions([]);
    }
  }, []);

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => geocode(query), 350);
    return () => clearTimeout(timer.current);
  }, [query, geocode]);

  useEffect(() => {
    const onClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setShowSuggest(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const pick = (p) => {
    setQuery(`${p.name}${p.admin1 ? ", " + p.admin1 : ""}`);
    setShowSuggest(false);
    onSelectPlace(p);
  };

  return (
    <div className="search-wrap" ref={wrapRef}>
      <div className="search-box">
        <Search size={16} color="var(--mist)" />
        <input
          type="text"
          placeholder="Search a city…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => suggestions.length && setShowSuggest(true)}
          aria-label="Search for a city"
        />
        <button className="icon-btn" onClick={() => { setQuery(""); onUseLocation(); }} aria-label="Use my current location" title="Use my location">
          <MapPin size={17} />
        </button>
      </div>
      {showSuggest && suggestions.length > 0 && (
        <div className="suggest-list" role="listbox">
          {suggestions.map((s) => (
            <div
              key={s.id}
              className="suggest-item"
              role="option"
              tabIndex={0}
              onClick={() => pick(s)}
              onKeyDown={(e) => e.key === "Enter" && pick(s)}
            >
              <span>{s.name}{s.admin1 ? `, ${s.admin1}` : ""}</span>
              <span className="sub">{s.country}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}