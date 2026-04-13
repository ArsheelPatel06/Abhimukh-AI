import React, { useState, useEffect } from 'react';

const MEDIA_STREAMS = {
  biomass:        'https://images.unsplash.com/photo-1602491453631-e2a5fc83ea74?q=80&w=1000&auto=format&fit=crop',
  industry:       'https://images.unsplash.com/photo-1611273426858-450d873c254b?q=80&w=1000&auto=format&fit=crop',
  traffic:        'https://images.unsplash.com/photo-1549420959-1e140d34208a?q=80&w=1000&auto=format&fit=crop',
  construction:   'https://images.unsplash.com/photo-1541888087405-ebad38f3221e?q=80&w=1000&auto=format&fit=crop',
  administrative: 'https://images.unsplash.com/photo-1588612154425-4eb8bf08304c?q=80&w=1000&auto=format&fit=crop',
  residential:    'https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1000&auto=format&fit=crop',
  infrastructure: 'https://images.unsplash.com/photo-1468160408544-d4efba5a7f5a?q=80&w=1000&auto=format&fit=crop',
  healthcare:     'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1000&auto=format&fit=crop',
  commercial:     'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop',
  standby:        'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop',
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
        {/* Tactical Header */}
        <div className={`absolute top-2 left-2 ${isTracking ? 'bg-red-600/90' : 'bg-orange-500/90'} text-white text-[10px] px-1.5 py-0.5 rounded font-mono font-bold flex items-center gap-1.5 z-10 shadow-lg`}>
          <div className={`w-1.5 h-1.5 bg-white rounded-full ${isTracking ? 'animate-pulse' : 'animate-ping'}`} /> {isTracking ? 'LIVE UAV' : 'STANDBY'}
        </div>
        
        {/* Top Right Controls */}
        <div className="absolute top-2 right-2 flex items-center gap-2 z-10">
          <div className="text-white/50 text-[10px] font-mono tracking-widest bg-black/50 px-1 backdrop-blur-sm">
            {isTracking ? `TRK // ${activePoint.id.split('-').pop().toUpperCase()}` : 'SEEKING TARGET'}
          </div>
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
        
        {/* Tactical Overlay Lines */}
        <div className="absolute inset-0 pointer-events-none border-[1px] border-white/5 z-0" />
        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/10 z-0" />
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-white/10 z-0" />
        <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 border ${isTracking ? 'border-red-500/50' : 'border-white/20'} rounded-full z-0 transition-colors`} />
        <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 ${isTracking ? 'bg-red-500/80 shadow-[0_0_8px_rgba(239,68,68,1)]' : 'bg-white/50'} rounded-full z-0`} />

        {/* Footer data stream */}
        <div className="absolute bottom-2 left-2 right-2 flex justify-between text-green-500/70 text-[9px] sm:text-xs font-mono z-10 drop-shadow-[0_2px_2px_rgba(0,0,0,1)] bg-black/30 backdrop-blur-[1px] px-1 rounded">
          <span>{isTracking ? 'ALT: 452m' : 'ALT: 600m'}</span>
          <span>{isTracking ? 'SPD: 12kn' : 'SPD: 34kn'}</span>
          <span className="blur-[0.2px]">
            {isTracking ? `LAT: ${activePoint.latitude.toFixed(4)} LNG: ${activePoint.longitude.toFixed(4)}` : 'SCANNING VECTOR'}
          </span>
        </div>
      </div>
    </>
  );
}
