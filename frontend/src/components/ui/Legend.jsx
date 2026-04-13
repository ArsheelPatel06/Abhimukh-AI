/**
 * Legend.jsx
 * -----------
 * Static floating legend explaining pollution marker colors.
 * Positioned bottom-left of the map.
 */

const LEGEND_ITEMS = [
  { color: '#EAB308', label: 'Construction' },
  { color: '#EF4444', label: 'Traffic'       },
  { color: '#F97316', label: 'Biomass Burning' },
  { color: '#9CA3AF', label: 'Industry'      },
];

export default function Legend() {
  return (
    <div
      className="
        hidden md:block
        absolute bottom-6 left-4 z-20
        bg-[#1c2128]/90 backdrop-blur-md
        border border-[#30363d] rounded-2xl
        px-4 py-3
        shadow-[0_4px_20px_rgba(0,0,0,0.5)]
      "
      aria-label="Map legend"
    >
      <p className="text-[10px] font-semibold uppercase tracking-widest text-[#8b949e] mb-2.5">
        Legend
      </p>

      <ul className="flex flex-col gap-2">
        {LEGEND_ITEMS.map(({ color, label }) => (
          <li key={label} className="flex items-center gap-2.5">
            {/* Color dot */}
            <span
              className="shrink-0 rounded-full"
              style={{ width: 10, height: 10, background: color }}
            />
            <span className="text-xs text-[#e6edf3]">{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
