import React from 'react';

/**
 * LocationMapWidget
 * Shows a satellite/structure view of the currently selected marker location
 * using an embedded static map tile from OpenStreetMap.
 */
export default function LocationMapWidget({ activePoint }) {
  const hasTarget = Boolean(activePoint);

  // Static tile URL centered on the active point (zoom 16 = street level structure)
  const tileUrl = hasTarget
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${activePoint.longitude - 0.008}%2C${activePoint.latitude - 0.005}%2C${activePoint.longitude + 0.008}%2C${activePoint.latitude + 0.005}&layer=mapnik&marker=${activePoint.latitude}%2C${activePoint.longitude}`
    : null;

  const TYPE_LABELS = {
    construction: '🏗️ CONSTRUCTION ZONE',
    traffic:      '🚗 TRAFFIC HOTSPOT',
    biomass:      '🔥 BIOMASS BURNING',
    industry:     '🏭 INDUSTRIAL AREA',
  };

  return (
    <div className="w-full h-full bg-[#1a1c23]/80 border border-[#30363d] flex flex-col relative overflow-hidden">
      {/* Header */}
      <div className="flex-none bg-[#2d3748] text-[#a0aec0] px-3 py-1.5 flex justify-between border-b border-[#4a5568] z-10 font-mono text-[10px]">
        <span className="font-bold tracking-widest">LOCATION STRUCTURE</span>
        <span>{hasTarget ? 'LOCKED' : 'NO TARGET'}</span>
      </div>

      {hasTarget ? (
        <div className="flex-1 relative">
          <iframe
            title="Location Map"
            src={tileUrl}
            className="w-full h-full border-0"
            loading="lazy"
            style={{ filter: 'hue-rotate(180deg) invert(0.92) contrast(1.1) brightness(0.8)' }}
          />
          {/* Type badge */}
          <div className="absolute bottom-2 left-2 bg-black/70 text-white text-[10px] font-mono px-2 py-1 rounded backdrop-blur z-10">
            {TYPE_LABELS[activePoint.type] || activePoint.type}
          </div>
          <div className="absolute bottom-2 right-2 text-green-500/70 text-[9px] font-mono bg-black/50 px-1.5 py-0.5 rounded z-10">
            {activePoint.latitude.toFixed(4)}°N, {activePoint.longitude.toFixed(4)}°E
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-[#484f58] text-xs font-mono">
          <div className="text-center">
            <div className="text-2xl mb-2 opacity-30">📍</div>
            <div>Click a marker to view<br/>location structure</div>
          </div>
        </div>
      )}
    </div>
  );
}
