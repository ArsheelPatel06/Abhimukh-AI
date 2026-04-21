import React, { useState, useEffect } from 'react';

const MEDIA_STREAMS = {
  industry:       '/images/pollution.png',
  construction:   '/images/pollution1.png',
  traffic:        '/images/pollution.png',
  biomass:        '/images/pollution1.png',
  administrative: '/images/pollution.png',
  residential:    '/images/pollution1.png',
  infrastructure: '/images/pollution.png',
  healthcare:     '/images/pollution1.png',
  commercial:     '/images/pollution.png',
  standby:        '/images/pollution.png',
};

export default function DroneFeedWidget({ activePoint }) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const isTracking = Boolean(activePoint);
  
  // Prioritize the imageUrl provided by the dataset, fallback to generic based on type, or standby
  const streamUrl = isTracking 
    ? (activePoint.imageUrl || MEDIA_STREAMS[activePoint.type] || MEDIA_STREAMS.standby) 
    : MEDIA_STREAMS.standby;

  // Render overlay background when fullscreen
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isFullscreen) setIsFullscreen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isFullscreen]);

  const wrapperClasses = isFullscreen
    ? "fixed inset-4 z-[9999] bg-black/95 border border-[#1f6feb] rounded-xl shadow-[0_0_50px_rgba(31,111,235,0.3)] flex flex-col overflow-hidden animate-slideDown"
    : "w-full h-full bg-black/80 border border-[#30363d] flex flex-col relative overflow-hidden group";

  return (
    <>
      {/* Dim backdrop when fullscreen */}
      {isFullscreen && (
        <div 
          className="fixed inset-0 bg-black/80 z-[9998] backdrop-blur-sm transition-opacity" 
          onClick={() => setIsFullscreen(false)} 
        />
      )}

      <div className={wrapperClasses}>
        {/* Top Right Controls */}
        <div className="absolute top-2 right-2 flex items-center gap-2 z-10">
          <button 
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="bg-black/60 hover:bg-black/80 text-white/70 hover:text-white p-1 rounded backdrop-blur-sm border border-white/10 transition-colors"
            title={isFullscreen ? "Minimize View" : "Fullscreen View"}
          >
            {isFullscreen ? (
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 21m0 0h5.5m-5.5 0v-5.5m15 5.5l-6-6m0 0h5.5m-5.5 0v5.5m6-15l-6 6m0 0V3.5m0 5.5h5.5M9 9L3 3m0 0v5.5M3 3h5.5" /></svg>
            ) : (
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 9l6-6m0 0v5.5m0-5.5h-5.5M9 15l-6 6m0 0v-5.5m0 5.5h5.5m6-15l-6 6m0 0V3.5m0 5.5h5.5M9 9L3 3m0 0v5.5M3 3h5.5" /></svg>
            )}
          </button>
        </div>

        {/* Simulated Video Stream background */}
        <div 
          className="flex-1 bg-contain bg-center bg-no-repeat transition-all duration-700" 
          style={{ backgroundImage: `url(${streamUrl})` }}
        />
      </div>
    </>
  );
}
