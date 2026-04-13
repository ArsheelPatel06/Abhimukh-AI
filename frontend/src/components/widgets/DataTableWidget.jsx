import React from 'react';

export default function DataTableWidget({ data, fullTable }) {
  const allRows = (data || []).filter(d => !d.isCityHighlight);
  const rows = fullTable ? allRows : allRows.slice(0, 50);

  return (
    <div className="w-full h-full overflow-auto bg-[#1a1c23]/80 border-0 font-mono text-[10px] sm:text-[11px] relative custom-scrollbar">
      <div className="sticky top-0 bg-[#1c2128] text-[#a0aec0] px-4 py-2.5 flex justify-between border-b border-[#30363d] shadow-sm z-10">
        <span className="font-bold tracking-widest uppercase text-[#e6edf3]">COMPLETE EVENT LOG</span>
        <span className="text-[#8b949e]">{rows.length} records</span>
      </div>
      <table className="w-full text-left border-collapse">
        <thead className="bg-[#1a1c23] text-[#718096] sticky top-[41px] z-10 shadow-md">
          <tr>
            <th className="px-3 py-2 border-b border-[#333] font-normal w-24">ID</th>
            <th className="px-3 py-2 border-b border-[#333] font-normal">TYPE</th>
            <th className="px-3 py-2 border-b border-[#333] font-normal">SEVERITY</th>
            <th className="px-3 py-2 border-b border-[#333] font-normal">COORDINATES</th>
            <th className="px-3 py-2 border-b border-[#333] font-normal text-right">TIMESTAMP</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#333]">
          {rows.map((row) => (
            <tr key={row.id} className="hover:bg-[#2d3748]/50 text-gray-300 transition-colors">
              <td className="px-3 py-1.5 truncate max-w-[80px] text-gray-500">{row.id}</td>
              <td className="px-3 py-1.5 uppercase font-bold" style={{
                  color: row.type === 'traffic' ? '#ef4444' : 
                         row.type === 'construction' ? '#eab308' : 
                         row.type === 'biomass' ? '#f97316' : '#9ca3af'
              }}>
                {row.type}
              </td>
              <td className="px-3 py-1.5 uppercase">
                <span className={`px-1 rounded ${row.severity === 'high' ? 'bg-red-900/40 text-red-400' : 'text-gray-400'}`}>
                  {row.severity}
                </span>
              </td>
              <td className="px-3 py-1.5 text-gray-400 truncate max-w-[150px]">
                {row.name ? <span className="font-bold text-gray-300">{row.name}</span> : null}
                <div className="text-[9px] opacity-70">
                  {row.latitude?.toFixed(4)}, {row.longitude?.toFixed(4)}
                </div>
              </td>
              <td className="px-3 py-1.5 text-gray-500 text-right">
                {new Date(row.timestamp).toLocaleTimeString([], { hour12: false })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
