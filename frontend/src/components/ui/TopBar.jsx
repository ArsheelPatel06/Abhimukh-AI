/**
 * TopBar.jsx
 * -----------
 * Google Maps-style floating top bar with search input and right-side controls area.
 * Floats over the map with glassmorphism backing.
 */

import { useState, useEffect } from 'react';

export default function TopBar({ onLocationSelect, children, isInline }) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  // Debounced Open-Meteo search (Very fast, no strict limits)
  useEffect(() => {
    if (query.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&format=json`
        );
        const data = await res.json();
        setSuggestions(data.results || []);
      } catch (err) {
        console.error('Failed to fetch locations:', err);
      } finally {
        setIsSearching(false);
      }
    }, 300); // Shorter debounce for snappier feel

    return () => clearTimeout(timer);
  }, [query]);

  const handleSelect = (place) => {
    // Format full display name for the input field
    const displayName = [place.name, place.admin1, place.country].filter(Boolean).join(', ');
    setQuery(displayName);
    setShowDropdown(false);
    
    if (onLocationSelect) {
      onLocationSelect({
        latitude: place.latitude,
        longitude: place.longitude,
        zoom: 13 // standard zoom for city/area
      });
    }
  };

  return (
    <header className={
      isInline 
        ? "w-full relative z-10 pointer-events-none"
        : "absolute top-4 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:right-auto z-20 md:w-full md:max-w-2xl pointer-events-none"
    }>
      <div className={`
        pointer-events-auto
        flex items-center gap-3
        ${isInline 
          ? 'bg-[#0d1017]/60 border border-[#30363d] rounded-lg px-3 py-2' 
          : 'bg-[#1c2128]/95 backdrop-blur-md border border-[#30363d] rounded-2xl px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.5)]'}
      `}>
        {/* Search icon */}
        <svg
          className="w-4 h-4 text-[#8b949e] shrink-0"
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round"
            d="M21 21l-4.35-4.35M16.65 16.65A7.5 7.5 0 1 0 4.5 4.5a7.5 7.5 0 0 0 12.15 12.15z" />
        </svg>

        {/* Search input */}
        <div className="flex-1 relative">
          <input
            id="topbar-search"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowDropdown(true);
            }}
            onFocus={() => setShowDropdown(true)}
            placeholder="Search location or area (e.g., Mumbai)..."
            className="
              w-full bg-transparent outline-none
              text-[#e6edf3] text-sm placeholder-[#484f58]
              caret-[#58a6ff]
            "
          />
        </div>

        {/* Clear button */}
        {query && (
          <button
            onClick={() => setQuery('')}
            className="text-[#8b949e] hover:text-[#e6edf3] transition-colors"
            aria-label="Clear search"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}

        {children}
      </div>

      {/* Auto-suggestions Dropdown */}
      {showDropdown && (query.trim().length >= 2) && (
        <div className="
          pointer-events-auto mt-2 w-full
          bg-[#1c2128]/95 backdrop-blur-md
          border border-[#30363d] rounded-2xl
          shadow-[0_8px_32px_rgba(0,0,0,0.5)]
          overflow-hidden origin-top animate-slideDown
        ">
          {isSearching ? (
             <div className="p-3 text-sm text-[#8b949e]">Searching...</div>
          ) : suggestions.length > 0 ? (
            <ul className="max-h-60 overflow-y-auto custom-scrollbar">
              {suggestions.map((place) => {
                const displayName = [place.name, place.admin1, place.country].filter(Boolean).join(', ');
                return (
                  <li key={place.id}>
                    <button
                      onClick={() => handleSelect(place)}
                      className="
                        w-full text-left px-4 py-3 text-sm text-[#e6edf3]
                        hover:bg-white/10 hover:px-5 transition-all duration-200
                        border-b border-[#30363d] last:border-0
                        truncate
                      "
                    >
                      {displayName}
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
             <div className="p-3 text-sm text-[#8b949e]">No locations found.</div>
          )}
        </div>
      )}
    </header>
  );
}
