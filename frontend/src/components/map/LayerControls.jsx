/**
 * LayerControls.jsx
 * ------------------
 * Toggle buttons for each pollution-type layer — Tailwind version.
 */

// Types match pollutionData.js schema
const LAYER_CONFIG = [
  { type: 'industry',       label: 'Industrial',     icon: '🏭', color: '#9CA3AF' },
  { type: 'construction',   label: 'Construction',   icon: '🏗️', color: '#EAB308' },
  { type: 'traffic',        label: 'Traffic',        icon: '🚗', color: '#EF4444' },
  { type: 'biomass',        label: 'Biomass',        icon: '🔥', color: '#F97316' },
  { type: 'administrative', label: 'Administrative', icon: '🏛️', color: '#2563EB' },
  { type: 'residential',    label: 'Residential',    icon: '🏠', color: '#8B5CF6' },
  { type: 'infrastructure', label: 'Infrastructure', icon: '🛣️', color: '#10B981' },
  { type: 'healthcare',     label: 'Healthcare',     icon: '🏥', color: '#F43F5E' },
  { type: 'commercial',     label: 'Commercial',     icon: '🏢', color: '#F59E0B' },
];

/**
 * @param {{ activeLayers: Set<string>, onToggleLayer: (type: string) => void, horizontal?: boolean }} props
 */
export default function LayerControls({ activeLayers, onToggleLayer, horizontal }) {
  if (horizontal) {
    return (
      <div className="flex items-center gap-3 w-full no-scrollbar">
        {LAYER_CONFIG.map(({ type, label, icon, color }) => {
          const isActive = activeLayers.has(type);
          return (
            <button
              key={type}
              id={`layer-toggle-${type}`}
              onClick={() => onToggleLayer(type)}
              aria-pressed={isActive}
              className={`
                flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap
                border transition-all duration-200 ease-out cursor-pointer shadow-sm
                ${isActive
                  ? 'border-[#30363d] bg-white/10 text-white'
                  : 'border-[#30363d] bg-[#161b22] text-[#8b949e]'
                }
                hover:bg-white/15 hover:text-white hover:border-[#8b949e]
              `}
            >
              <span className="text-base leading-none">{icon}</span>
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-widest text-[#8b949e] mb-3">
        Layers
      </p>
      <ul className="flex flex-col gap-1.5">
        {LAYER_CONFIG.map(({ type, label, icon, color }) => {
          const isActive = activeLayers.has(type);
          return (
            <li key={type}>
              <button
                id={`layer-toggle-${type}`}
                onClick={() => onToggleLayer(type)}
                aria-pressed={isActive}
                className={`
                  flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-sm
                  border transition-all duration-200 ease-out
                  hover:-translate-y-0.5 hover:shadow-md active:translate-y-0
                  ${isActive
                    ? 'border-[#30363d] bg-white/5 text-[#e6edf3]'
                    : 'border-transparent bg-transparent text-[#484f58]'
                  }
                  hover:bg-white/10 hover:border-[#30363d] cursor-pointer
                `}
              >
                <span className="text-base leading-none">{icon}</span>
                <span className="flex-1 text-left text-xs font-medium">{label}</span>
                {/* Active indicator dot */}
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0 transition-all duration-150"
                  style={{ background: isActive ? color : '#30363d' }}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
