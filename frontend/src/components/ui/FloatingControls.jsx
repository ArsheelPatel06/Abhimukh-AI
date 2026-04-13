/**
 * FloatingControls.jsx
 * ---------------------
 * Left-side floating panel for layer toggles.
 * Minimal for now — ready to accept LayerControls or other panels.
 */

import LayerControls from '../map/LayerControls.jsx';

/**
 * @param {{
 *   activeLayers: Set<string>,
 *   onToggleLayer: (type: string) => void,
 * }} props
 */
export default function FloatingControls({ activeLayers, onToggleLayer, inline }) {
  return (
    <div className={
      inline 
        ? "w-full flex flex-col gap-2"
        : "absolute left-4 top-24 z-20 flex flex-col gap-3"
    }>
      {/* Layer visibility panel */}
      <div className={
        inline
          ? "w-full"
          : "bg-[#1c2128]/95 backdrop-blur-md border border-[#30363d] rounded-2xl p-4 shadow-[0_8px_32px_rgba(0,0,0,0.5)] min-w-[180px]"
      }>
        <LayerControls activeLayers={activeLayers} onToggleLayer={onToggleLayer} />
      </div>
    </div>
  );
}
