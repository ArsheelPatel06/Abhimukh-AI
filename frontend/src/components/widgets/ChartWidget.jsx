import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const TYPE_COLOR = {
  construction: '#eab308', // yellow
  traffic:      '#ef4444', // red
  biomass:      '#f97316', // orange
  industry:     '#9ca3af', // gray
};

export default function ChartWidget({ data }) {
  const chartData = useMemo(() => {
    if (!data) return [];
    
    // Group by type
    const counts = data.filter(d => !d.isCityHighlight).reduce((acc, point) => {
      acc[point.type] = (acc[point.type] || 0) + 1;
      return acc;
    }, {});

    return Object.keys(counts).map(key => ({
      name: key.toUpperCase(),
      value: counts[key],
      color: TYPE_COLOR[key] || '#ffffff'
    }));
  }, [data]);

  return (
    <div className="w-full h-full bg-[#1a1c23]/80 border border-[#333] flex flex-col p-2">
      <div className="text-[#a0aec0] text-xs font-mono mb-2 tracking-wider flex justify-between">
        <span>INCIDENT DISTRIBUTION</span>
        <span className="text-[#38bdf8]">LIVE</span>
      </div>
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              innerRadius="60%"
              outerRadius="90%"
              paddingAngle={2}
              dataKey="value"
              stroke="none"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: '#111', borderColor: '#333', color: '#fff' }}
              itemStyle={{ color: '#fff' }}
            />
            <Legend verticalAlign="middle" align="right" layout="vertical" wrapperStyle={{ fontSize: '10px', fontFamily: 'monospace' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
