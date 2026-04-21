import { useState, useCallback, useMemo, useEffect } from 'react';
import TopBar from '../components/ui/TopBar.jsx';
import FloatingControls from '../components/ui/FloatingControls.jsx';
import LayerControls from '../components/map/LayerControls.jsx';
import MapView from '../components/map/MapView.jsx';
import MarkerPopup from '../components/ui/MarkerPopup.jsx';
import AlertPanel from '../components/ui/AlertPanel.jsx';
import TimeFilter from '../components/ui/TimeFilter.jsx';

import ChartWidget from '../components/widgets/ChartWidget.jsx';
import DroneFeedWidget from '../components/widgets/DroneFeedWidget.jsx';
import DataTableWidget from '../components/widgets/DataTableWidget.jsx';
import LocationMapWidget from '../components/widgets/LocationMapWidget.jsx';

// All layer types available in the schema
const ALL_LAYERS = new Set(['construction', 'traffic', 'biomass', 'industry']);

export default function Dashboard() {
  const [pollutionData, setPollutionData] = useState([]);
  const [activeLayers, setActiveLayers]   = useState(new Set(ALL_LAYERS));
  const [activePoint, setActivePoint]     = useState(null);
  const [flyToTarget, setFlyToTarget]     = useState(null);
  const [timeRange, setTimeRange]         = useState('all');
  const [isBooting, setIsBooting]         = useState(true);
  const [sidebarOpen, setSidebarOpen]     = useState(true);
  const [dataPanelOpen, setDataPanelOpen] = useState(true);

  // Global boot sequence
  useEffect(() => {
    const fetchPollutionData = async () => {
      try {
        const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5005';
        const res = await fetch(`${API_BASE}/api/pollution-data`);
        let data = await res.json();
        
        // Map subclass categories purely into construction
        const mergeIntoConstruction = ['residential', 'infrastructure', 'administrative', 'healthcare', 'commercial'];
        data = data.map(p => {
          if (mergeIntoConstruction.includes(p.type)) {
            return { ...p, originalType: p.type, type: 'construction' };
          }
          return p;
        });

        setPollutionData(data);
      } catch (err) {
        console.error("Failed to fetch pollution data from backend:", err);
      }
    };

    fetchPollutionData();
    const timer = setTimeout(() => setIsBooting(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredAlerts = useMemo(() => {
    const now = Date.now();
    return pollutionData
      .filter((p) => {
        if (!activeLayers.has(p.type)) return false;
        if (timeRange !== 'all') {
          const diffHours = (now - new Date(p.timestamp).getTime()) / 3600000;
          if (timeRange === '1h' && diffHours > 1) return false;
          if (timeRange === '6h' && diffHours > 6) return false;
          if (timeRange === '24h' && diffHours > 24) return false;
          if (timeRange === '7d' && diffHours > 168) return false;
        }
        return true;
      })
      .map((p) => ({
        ...p,
        label: p.name && p.details ? `${p.name} - ${p.details}` : `${p.type.charAt(0).toUpperCase() + p.type.slice(1)} event reported in this area.`,
      }))
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [pollutionData, activeLayers, timeRange]);

  const handleToggleLayer = useCallback((type) => {
    setActiveLayers((prev) => {
      const next = new Set(prev);
      next.has(type) ? next.delete(type) : next.add(type);
      return next;
    });
  }, []);

  const handleMarkerClick = useCallback((point) => {
    setActivePoint(point);
    setFlyToTarget({ longitude: point.longitude, latitude:  point.latitude });
  }, []);

  const handleLocationSelect = useCallback((coords) => {
    setActivePoint(null);
    setFlyToTarget({ latitude: coords.latitude, longitude: coords.longitude, zoom: coords.zoom || 14 });
  }, []);

  return (
    <div className="w-screen h-screen overflow-y-auto overflow-x-hidden bg-[#0d1017] text-[#e6edf3] font-sans flex flex-col custom-scrollbar">
      
      {/* ── z-50: Global Booting Screen ── */}
      {isBooting && (
        <div className="fixed inset-0 z-50 bg-[#0d1017] flex flex-col items-center justify-center transition-opacity duration-500">
          <span className="text-6xl mb-4 drop-shadow-xl animate-bounce">🌍</span>
          <h1 className="text-2xl font-bold font-mono tracking-widest text-red-500">GLOBAL MONITOR</h1>
          <p className="text-xs mt-2 text-[#8b949e] uppercase tracking-[0.3em] font-mono animate-pulse">Establishing Uplink...</p>
        </div>
      )}

      {/* ── HEADER NAVBAR (sticky) ── */}
      <div className="sticky top-0 z-30 flex-none h-14 flex items-center justify-between px-4 bg-[#161b22]/95 backdrop-blur-md border-b border-[#30363d]">
        <div className="flex items-center gap-4">
          <div className="text-red-500 font-bold font-mono text-lg tracking-widest flex items-center gap-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
            MONITOR
          </div>
          <div className="text-[#8b949e] font-mono text-xs px-2 border-l border-[#30363d]">v3.1.0 // ABHIMUKH</div>
        </div>
        
        <div className="flex-1 max-w-lg mx-8 relative">
           <TopBar onLocationSelect={handleLocationSelect} isInline />
        </div>

        <div className="flex items-center gap-4">
          <TimeFilter value={timeRange} onChange={setTimeRange} />
          <div className="text-[#58a6ff] text-[10px] font-mono tracking-widest bg-[#58a6ff]/10 px-2 py-1 border border-[#58a6ff]/20 rounded">
            SENSORS: {pollutionData.length} LIVE
          </div>
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1 text-[#8b949e] hover:text-white transition-colors bg-[#30363d]/50 rounded border border-[#30363d]"
            title="Toggle Sidebar"
          >
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-4 h-4" strokeWidth={2}>
              {sidebarOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* ── FILTER TABS (sticky) ── */}
      <div className="sticky top-14 z-20 flex-none h-14 flex items-center px-4 bg-[#0d1017]/95 backdrop-blur-md border-b border-[#30363d] overflow-x-auto custom-scrollbar">
        <LayerControls activeLayers={activeLayers} onToggleLayer={handleToggleLayer} horizontal />
      </div>

      {/* ══════════════════════════════════════════════ */}
      {/* SECTION 1: MAP (takes ~70vh, always visible)  */}
      {/* ══════════════════════════════════════════════ */}
      <div className="flex-none p-2 pb-0">
        <div className={`flex gap-2 transition-all duration-500`} style={{ height: 'calc(100vh - 8rem)' }}>
          
          {/* Map Panel */}
          <div className={`${sidebarOpen ? 'w-3/5' : 'w-full'} bg-[#161b22] border border-[#30363d] relative overflow-hidden transition-all duration-500`}>
            <div className="absolute top-2 left-2 z-10 font-mono text-[10px] text-gray-400 bg-black/60 px-2 py-1 rounded border border-[#333] shadow-lg backdrop-blur">GLOBAL SITUATION</div>
            <MapView
              pollutionData={pollutionData}
              flyToTarget={flyToTarget}
              activeLayers={activeLayers}
              activePointId={activePoint?.id ?? null}
              onMarkerClick={handleMarkerClick}
              timeRange={timeRange}
              sidebarOpen={sidebarOpen}
            />
            {activePoint && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[120%] z-20 pointer-events-none">
                 <MarkerPopup point={activePoint} onClose={() => setActivePoint(null)} inline />
              </div>
            )}
          </div>

          {/* Sidebar: Controls & Alerts */}
          {sidebarOpen && (
            <div className="w-2/5 flex flex-col gap-2 min-h-0 animate-slideDown">
              <div className="flex-none border border-[#30363d] overflow-hidden rounded-md" style={{ height: '220px' }}>
                 <DroneFeedWidget activePoint={activePoint} />
              </div>
              <div className="flex-1 bg-[#161b22] border border-[#30363d] min-h-0 flex flex-col overflow-hidden rounded-md group">
                 {/* Alerts (Pills format) */}
                 <AlertPanel alerts={filteredAlerts} activeAlertId={activePoint?.id} onAlertClick={handleMarkerClick} inline />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════ */}
      {/* DATA PANEL TOGGLE BAR                             */}
      {/* ══════════════════════════════════════════════════ */}
      <div className="flex-none px-2">
        <button
          onClick={() => setDataPanelOpen(!dataPanelOpen)}
          className="w-full flex items-center justify-center gap-2 py-1.5 bg-[#161b22] hover:bg-[#1c2128] border border-[#30363d] text-[#8b949e] hover:text-white text-[10px] font-mono tracking-widest transition-all"
        >
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={`w-3 h-3 transition-transform ${dataPanelOpen ? 'rotate-180' : ''}`} strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
          {dataPanelOpen ? 'COLLAPSE DATA PANEL' : 'EXPAND DATA PANEL'}
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={`w-3 h-3 transition-transform ${dataPanelOpen ? 'rotate-180' : ''}`} strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* ══════════════════════════════════════════════════════ */}
      {/* SECTION 2: DATA PANELS (collapsible)                 */}
      {/* ══════════════════════════════════════════════════════ */}
      {dataPanelOpen && (
        <div className="flex-none p-2 pt-0 animate-slideDown flex flex-col gap-2">
          {/* Row 1: Chart | Location Map */}
          <div className="grid grid-cols-12 gap-2" style={{ height: '200px' }}>
            <div className="col-span-12 lg:col-span-6">
              <ChartWidget data={pollutionData} />
            </div>
            <div className="col-span-12 lg:col-span-6">
              <LocationMapWidget activePoint={activePoint} />
            </div>
          </div>
          {/* Row 2: Full-width scrollable table */}
          <div className="bg-[#161b22] border border-[#30363d] overflow-hidden" style={{ maxHeight: '350px' }}>
            <DataTableWidget data={pollutionData} fullTable />
          </div>
        </div>
      )}

    </div>
  );
}
