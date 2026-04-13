/**
 * MapView.jsx
 * -----------
 * Fullscreen MapmyIndia (Mappls) map.
 * Now using DOM-based HTML markers for compact pills similar to Google Maps.
 */

import { useRef, useEffect } from 'react';
import { useMappls } from '../../hooks/useMappls.js';

const MMI_TOKEN = import.meta.env.VITE_MAPMYINDIA_TOKEN;

const ICONS = {
  industry: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" class="w-3 h-3"><path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>',
  construction: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" class="w-3 h-3"><path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>',
  traffic: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" class="w-3 h-3"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>',
  biomass: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3" class="w-3 h-3"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" /><path stroke-linecap="round" stroke-linejoin="round" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" /></svg>',
  administrative: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" class="w-3 h-3"><path stroke-linecap="round" stroke-linejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>',
  residential: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" class="w-3 h-3"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>',
  infrastructure: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" class="w-3 h-3"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>',
  healthcare: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" class="w-3 h-3"><path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>',
  commercial: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" class="w-3 h-3"><path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>',
};

const TYPE_BG = {
  industry: 'bg-gray-500',
  construction: 'bg-yellow-500',
  traffic: 'bg-red-500',
  biomass: 'bg-orange-500',
  administrative: 'bg-blue-600',
  residential: 'bg-purple-500',
  infrastructure: 'bg-emerald-500',
  healthcare: 'bg-rose-500',
  commercial: 'bg-amber-500',
};

export default function MapView({ pollutionData, flyToTarget, activeLayers, activePointId, onMarkerClick, timeRange, sidebarOpen }) {
  const mapInstanceRef = useRef(null);
  const containerRef   = useRef(null);
  const markersRef     = useRef({}); // Store references to current mappls.Marker instances

  const { isLoaded, error } = useMappls(MMI_TOKEN);

  // Initialize Map
  useEffect(() => {
    if (!isLoaded || mapInstanceRef.current) return;

    mapInstanceRef.current = new window.mappls.Map('mappls-map-container', {
      center: [19.0760, 72.8777], 
      zoom: 11,
      zoomControl: true,
      location: true,
    });
  }, [isLoaded]);

  // Resize observer for sidebar
  useEffect(() => {
    const container = containerRef.current;
    const map = mapInstanceRef.current;
    if (!container || !map) return;

    const observer = new ResizeObserver(() => {
      try {
        if (typeof map.resize === 'function') map.resize();
      } catch (e) { /* noop */ }
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, [isLoaded, sidebarOpen]);

  // FlyTo effect
  useEffect(() => {
    if (!mapInstanceRef.current || !flyToTarget) return;
    try {
      if (typeof mapInstanceRef.current.flyTo === 'function') {
        mapInstanceRef.current.flyTo({
          center: [flyToTarget.longitude, flyToTarget.latitude],
          zoom: flyToTarget.zoom ?? 15,
          duration: 1500
        });
      } else if (typeof mapInstanceRef.current.setCenter === 'function') {
        mapInstanceRef.current.setCenter([flyToTarget.latitude, flyToTarget.longitude]);
        mapInstanceRef.current.setZoom(flyToTarget.zoom ?? 13);
      }
    } catch (err) {
      console.error("Map flyTo error:", err);
    }
  }, [flyToTarget]);

  // Update Map Background/Highlight Layers
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const highlightPoints = pollutionData.filter(p => p.isCityHighlight);
    const highlightGeoJson = {
      type: 'FeatureCollection',
      features: highlightPoints.map((city) => ({
        type: 'Feature',
        geometry: { type: 'Point', coordinates: [city.longitude, city.latitude] },
        properties: { color: city.color },
      })),
    };

    const updateMapSources = () => {
      if (map.getSource('city-highlight-source')) {
        map.getSource('city-highlight-source').setData(highlightGeoJson);
      } else {
        map.addSource('city-highlight-source', { type: 'geojson', data: highlightGeoJson });
        try {
          map.addLayer({
            id: 'city-highlight-layer',
            type: 'circle',
            source: 'city-highlight-source',
            paint: {
              'circle-color': ['get', 'color'],
              'circle-radius': ['interpolate', ['linear'], ['zoom'], 5, 30, 10, 150, 14, 400],
              'circle-blur': 0.8,
              'circle-opacity': 0.55
            }
          });
        } catch (e) { console.warn("Layer Error city-highlight-layer:", e); }
      }
    };

    if (map.isStyleLoaded ? map.isStyleLoaded() : map.loaded()) {
      updateMapSources();
    } else {
      map.on('load', updateMapSources);
    }
  }, [pollutionData]);

  // Handle HTML Pill Markers 
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const now = Date.now();
    const visiblePoints = pollutionData.filter((p) => {
      if (p.isCityHighlight) return false;
      if (activeLayers && !activeLayers.has(p.type)) return false;
      if (timeRange && timeRange !== 'all') {
        const diffHours = (now - new Date(p.timestamp).getTime()) / 3600000;
        if (timeRange === '1h' && diffHours > 1) return false;
        if (timeRange === '6h' && diffHours > 6) return false;
        if (timeRange === '24h' && diffHours > 24) return false;
        if (timeRange === '7d' && diffHours > 168) return false;
      }
      return true;
    });

    const currentMarkerIds = new Set(visiblePoints.map(p => p.id));
    const nextMarkers = {};

    // Remove old markers
    Object.keys(markersRef.current).forEach(id => {
      if (!currentMarkerIds.has(id)) {
        markersRef.current[id].remove();
      } else {
        nextMarkers[id] = markersRef.current[id];
      }
    });

    // Create new markers
    visiblePoints.forEach(p => {
      if (!nextMarkers[p.id]) {
        // Build the pill DOM element
        const el = document.createElement('div');
        // Compact pill styling exactly like user's reference image
        el.className = `flex items-center gap-1.5 text-[10px] rounded-full border border-gray-300 shadow-sm cursor-pointer hover:scale-105 hover:z-50 hover:shadow-md transition-transform group`;
        el.style.backgroundColor = 'white';
        el.style.padding = '4px 6px';
        
        // Active vs Inactive State Handled in another effect, but set initial:
        if (p.id === activePointId) {
          el.style.borderColor = '#1d4ed8'; // blue-700
          el.style.zIndex = '100';
        }

        const iconContainer = document.createElement('div');
        iconContainer.className = `flex items-center justify-center w-4 h-4 rounded-full text-white ${TYPE_BG[p.type] || 'bg-gray-500'}`;
        // Adjust the font size of the emoji to be tiny and centered
        iconContainer.innerHTML = `<span style="font-size: 8px; line-height: 1;">${ICONS[p.type] || '📍'}</span>`;
        
        const labelText = document.createElement('span');
        // Very compact severity output
        let sevText = p.severity ? p.severity.substring(0,3).toUpperCase() : 'N/A';
        labelText.className = 'font-bold text-gray-800 pr-1 tracking-wider leading-none';
        labelText.innerText = sevText;

        el.appendChild(iconContainer);
        el.appendChild(labelText);

        el.onclick = (e) => {
          e.stopPropagation();
          onMarkerClick(p);
        };

        // Mappls SDK expects 'map' and 'position' in the constructor payload
        const markerInstance = new window.mappls.Marker({ 
          map: map, 
          position: { lat: p.latitude, lng: p.longitude },
          html: el.outerHTML,
          width: 32, // standard width if not auto
          height: 32
        });

        // Try to attach the event listener directly on the raw DOM element created by Mappls
        // Since Mappls renders HTML from string, we must attach via map event or wait for render.
        // It's safer to store marker reference and bind click on map, but mappls has a click event:
        markerInstance.addListener('click', (e) => {
          onMarkerClick(p);
        });

        nextMarkers[p.id] = markerInstance;
      }
    });

    markersRef.current = nextMarkers;
  }, [pollutionData, activeLayers, timeRange, onMarkerClick]);

  // Sync Active State highlights visually on markers
  useEffect(() => {
    Object.entries(markersRef.current).forEach(([id, markerInstance]) => {
      const el = markerInstance.getElement();
      if (id === activePointId) {
        el.style.borderColor = '#3b82f6'; // blue-500
        el.style.boxShadow = '0 0 0 2px rgba(59, 130, 246, 0.4)';
        el.style.zIndex = '50';
      } else {
        el.style.borderColor = '#d1d5db'; // gray-300
        el.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
        el.style.zIndex = '0';
      }
    });
  }, [activePointId]);

  if (error) {
    return (
      <div className="absolute inset-0 flex items-center justify-center text-[#f87171] bg-[#1a1c23]">
        <div className="text-center">
          <p className="font-bold mb-2">Error loading map</p>
          <p className="text-sm">{error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative w-full h-full bg-[#1a1c23]">
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="animate-pulse text-[#8b949e] flex items-center gap-2">
            <div className="w-4 h-4 rounded-full border-2 border-t-transparent border-[#8b949e] animate-spin" />
            Loading MapmyIndia...
          </div>
        </div>
      )}
      <div id="mappls-map-container" style={{ width: '100%', height: '100%' }} />
    </div>
  );
}

